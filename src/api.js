const API_BASE = process.env.API_BASE;

async function doPost(endpoint, payload) {
    
    // TODO get from config
    const {AUTH_TOKEN} = await chrome.storage.sync.get(); 

    if (!AUTH_TOKEN) {
        throw new Error("Invalid auth token");
    }
    return await fetch(new URL(endpoint, API_BASE), {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
            'Authorization': `Token ${AUTH_TOKEN}`,
            'Content-Type': 'application/json;charset=utf-8',
        }
    });
}

/**
 * Сохраняет информацию о посещенном топике
 */
 export async function saveTopicIds(topicsData) {
    
    const resp = await doPost("save-links", topicsData);

    // TODO error handling
    if(!resp.ok){
        const error = await resp.text();
        throw new Error(error)
    }
}

export async function getVisitedTopics(topicIds) {
    const data = {
        ids: topicIds
    }

    const resp = await doPost("get-links", data);

    if(!resp.ok){
        const error = await resp.text();
        throw new Error(error)
    }

    const fetchData = await resp.json();

    return fetchData.ids;
}