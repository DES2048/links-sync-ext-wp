import {getTopicIdFromUrl} from './utils';
import {SAVE_TOPIC, STATUS_OK, STATUS_ERR} from './message_types';
import {saveTopicIds} from './api'

console.log("topic script injected");

function sendTopicSaveOk(topicId:number) {
    chrome.runtime.sendMessage({
        type: SAVE_TOPIC,
        status: STATUS_OK,
        topicId
    });
}

function sendTopicSaveErr(topicId:number|null, error:string) {
    chrome.runtime.sendMessage({
        type: SAVE_TOPIC,
        status: STATUS_ERR,
        topicId,
        error: error
    });
}

/**
 * Находит данные топика и сохрняет их на сервер, иначе выводит ошибку на консоль
 */
function saveTopicData() {
    const topicId = getTopicIdFromUrl(window.location.toString())

    if (!topicId) {
        sendTopicSaveErr(null,"Can't find topic id in url");
        return
    }

    const topicTitleElem = document.querySelector("#topic-title") as HTMLElement;

    if (!topicTitleElem) {
        sendTopicSaveErr(topicId, "Cant'find topic title in the page")
        return
    }

    const topicData = [{
        id: topicId,
        title: topicTitleElem.innerText
    }]

    saveTopicIds(topicData)
        .then(() => {
            sendTopicSaveOk(topicId);
        })
        .catch(err => sendTopicSaveErr(topicId, err.message))

}

saveTopicData();


