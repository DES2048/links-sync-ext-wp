import { saveTopicIds, getVisitedTopics } from './api';
import { getTopicIdFromUrl } from './utils';
import { MessageType, sendMessage, MessageStatus } from './message';
import './list.css';

// TODO refactor

/**
 * Обертка над querySelectorAll, только возвращающая Array
 * @returns {Array<HTMLElement>}
 */
function querySelectorAllArray(querySelector: string): HTMLElement[] {
    return [].slice.call(document.querySelectorAll(querySelector))
}

function getTopicIdsFromPage() {
    return [].map.call(document.querySelectorAll("a.torTopic"), (el: HTMLAnchorElement) => {
        return getTopicIdFromUrl(el.href)
    });
}

/**
 * В зависимости от страницы, находит элементы с информацией о топиках
 * и возвращает массив
 * @returns {Array<HTMLAnchorElement>}
 */
function getTopicElementsFromPage() {
    // gather links elements
    // try for tLink class
    let links = querySelectorAllArray("a.tLink")

    // maybe in search page
    if (!links.length) {
        links = querySelectorAllArray("a.topictitle")
    }

    // viewforum first page
    if (!links.length) {
        links = querySelectorAllArray("tr.topicTr~tr a.torTopic")
    }

    if (!links.length) {
        links = querySelectorAllArray("a.torTopic")
    }

    return links

}

/**
 * Находит tr с заголовком "Топики" и помечает его класом "topicTr", это нужно чтобы
 * потом можно было найти только сами топики, без закрепленного и объявлений и пр
 */
function markTopicTr() {
    const topicSepTd = [].find.call(document.querySelectorAll("td.topicSep"), (el: HTMLElement) => {
        return el.innerText == "Топики"
    });

    if (!topicSepTd) {
        return
    }

    topicSepTd.closest("tr").classList.add("topicTr");
}

/**
 * Находит все ссылки с топиками, посылает запрос чтобы узнать какие посещенны
 * и помечает их
 */
function markVisitedTopics() {

    const links = getTopicElementsFromPage() as HTMLAnchorElement[]

    const linksWithIds = links.map((el => {
        return {
            topicId: getTopicIdFromUrl(el.href),
            elem: el
        }
    }));

    // exctract topic ids
    const topicIds = linksWithIds.map(el => el.topicId);

    // query visited links
    getVisitedTopics(topicIds)
        .then(data => {
            // for all links enforce visited style
            const visited = new Set(data)

            let newTopicsCount = 0;
            for (let link of linksWithIds) {
                if (visited.has(link.topicId)) {
                    link.elem.classList.add("_visited");
                } else {
                    newTopicsCount++
                }
            }
            sendMessage({
                type: MessageType.FetchTopicIds,
                status: MessageStatus.Ok,
                payload: {
                    newTopicsCount
                }
            });
        }).catch((err: Error) => {
            console.error(err);
            sendMessage({
                type: MessageType.FetchTopicIds,
                status: MessageStatus.Error,
                error: err.message
            });
        });
}

/**
 * Находит все непосещенные топики и открывает их в новых окнах
 * но не больше чем в topicsCount
 */
// TODO timeout to settings
function openAllTopics(topicsCount?:number) {
    const links = getTopicElementsFromPage()
        .filter(elem => !elem.classList.contains("_visited"))
        .slice(0, topicsCount);

    links.forEach((el: HTMLAnchorElement, idx) => setTimeout(() => {
        const popup = window.open(el.href);
        popup?.blur();
        window.focus();
     }, idx * 500));
}

function saveAllTopics() {
    const topicElems = getTopicElementsFromPage() as HTMLAnchorElement[];

    if (!topicElems.length) {
        return
    }

    const topicData = topicElems.map(el => {
        return {
            id: getTopicIdFromUrl(el.href),
            title: el.innerText
        }
    })

    return saveTopicIds(topicData);
}

function saveNonVisitedTopics() {
    let topicElems = getTopicElementsFromPage() as HTMLAnchorElement[];

    topicElems =topicElems.filter(elem=>{
        return !elem.classList.contains("_visited")
    })

    if (!topicElems.length) {
        return
    }

    const topicData = topicElems.map(el => {
        return {
            id: getTopicIdFromUrl(el.href),
            title: el.innerText
        }
    })

    return saveTopicIds(topicData);
}

function registerMessageListener() {

    chrome.runtime.onMessage.addListener(
        function (request, sender, sendResponse) {

            switch (request.type) {
                case MessageType.OpenAllTopics:
                    openAllTopics(request.topicsCount);
                    break;
                case MessageType.SaveAllTopics:
                    saveAllTopics()! 
                        .then(() => {
                        console.log("topic ids saved");
                        sendResponse({ status: "ok" })
                    })
                    .catch(err => sendResponse({ status: "error", error: err }))
                    break;
                case MessageType.SaveNonVisitedTopics:
                    saveNonVisitedTopics()! 
                        .then(() => {
                        console.log("topic ids saved");
                        sendResponse({ status: "ok" })
                    })
                    .catch(err => sendResponse({ status: "error", error: err }))
                    break;
                default:
                    break;
            }
            return true;
        }
    );
}

function entry() {
    registerMessageListener();
    // нужно чтобы отделить только топики, от прилепленных тем и прочего
    markTopicTr();
    markVisitedTopics();
}

entry()

