// const MSG_SAVE_TOPIC_DATA = "SAVE_TOPIC_DATA";

export async function getActiveTabUrl() {
    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    
    return tab.url;
}

// TODO null return type
export function getTopicIdFromUrl(url:string):number {
    return +(new URL(url).searchParams.get("t")!);
}