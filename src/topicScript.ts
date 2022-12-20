import {getTopicIdFromUrl} from './utils';
import {MessageType, MessageStatus, sendMessage} from './message';
import {saveTopicIds} from './api'

function sendTopicSaveOk(topicId:number) {
    sendMessage({
        type: MessageType.SaveTopic,
        status: MessageStatus.Ok,
        payload: {topicId}
    });
}

function sendTopicSaveErr(topicId:number|null, error:string) {
    sendMessage({
        type: MessageType.SaveTopic,
        status: MessageStatus.Error,
        payload: {topicId},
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
function entry() {
    // scroll to header of topic
    document.querySelector(".post-user-message>span")?.scrollIntoView();

    // save topic data
    saveTopicData();
}

entry();

