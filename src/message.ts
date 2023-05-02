export enum MessageType {
    SaveTopic = "SAVE_TOPIC",
    SaveAllTopics = "SAVE_All_TOPICS",
    SaveNonVisitedTopics = "SAVE_NON_VISITED_TOPICS",
    OpenAllTopics = "OPEN_ALL_TOPICS",
    FetchTopicIds = "FETCH_IDS"
}

export enum MessageStatus {
    Ok = "OK",
    Error = "Error"
}

export interface Message {
    type: string,
    status: string,
    payload?: any
    error?: any
}

export interface PayloadTopicSaved {
    topicId:number,
    referrer?:string
} 

export function setBadgeText(text:string) {
    ;;;
}
export function sendMessage(msg:Message) {
    chrome.runtime.sendMessage(msg);
}

export function sendTopicSaved(payload:PayloadTopicSaved, status:MessageStatus=MessageStatus.Ok, error?: Error) {
    chrome.runtime.sendMessage<Message>({
        type: MessageType.SaveTopic,
        status,
        payload,
        error
    },(r)=>true)
}