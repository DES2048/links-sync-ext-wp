export const SAVE_TOPIC = "SAVE_TOPIC";
export const OPEN_ALL_TOPICS = "OPEN_ALL_TOPICS";
export const STATUS_OK = "OK";
export const STATUS_ERR = "ERROR";

export interface Message {
    type: string,
    status: string,
    payload?: any
    error?: any
}

export function sendMessage(msg:Message) {
    chrome.runtime.sendMessage(msg);
}