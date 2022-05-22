const MSG_SAVE_TOPIC_DATA = "SAVE_TOPIC_DATA";

export function cleanTopicIds(topicIds) {

}

export async function getActiveTabUrl() {
    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    
    return tab.url;
}

export function getTopicIdFromUrl(url) {
    return +(new URL(url).searchParams.get("t"));
}