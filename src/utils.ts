// const MSG_SAVE_TOPIC_DATA = "SAVE_TOPIC_DATA";

export async function getActiveTab() {
    let queryOptions:chrome.tabs.QueryInfo = { active: true, currentWindow: true };

    let [tab] = await chrome.tabs.query(queryOptions)
    return tab;
}

// TODO null return type
export function getTopicIdFromUrl(url:string):number {
    return +(new URL(url).searchParams.get("t")!);
}

/**
 * Проверяет что текущая вкладка-это список топиков
 */
export function isTopicsListUrl(url:string): boolean {
    // проверим что это список топиков
    const topicListRe = /forum\/(tracker|viewforum|search).php/

    return topicListRe.test(url)
}

/* проверяет что url это топик */
export function isTopicUrl(url:string):boolean {
    return /forum\/viewtopic.php/.test(url)
}