import { getSettings } from "./settings";

type TopicsData = {
    ids: number[]
}

export type Topic = {
    id: number,
    title?:string
}

async function doPost(endpoint:string, payload:any): Promise<Response> {
    
    // TODO get from config
    const {authToken, apiEndpoint} = await getSettings(); 

    if (!authToken) {
        throw new Error("Invalid auth token");
    }
    const url = new URL(endpoint, apiEndpoint);

    return await fetch(url.toString(), {
        method: "POST",
        body: JSON.stringify(payload),
        headers: {
            'Authorization': `Token ${authToken}`,
            'Content-Type': 'application/json;charset=utf-8',
        }
    });
}

/**
 * Сохраняет информацию о посещенном топике
 */
 export async function saveTopicIds(topicsData:Topic[]):Promise<void> {
    
    const resp = await doPost("save-links", topicsData);

    // TODO error handling
    if(!resp.ok){
        const error = await resp.text();
        throw new Error(error)
    }
}

export async function getVisitedTopics(topicIds:number[]):Promise<number[]> {
    
    const data = {
        ids: topicIds
    }

    const resp = await doPost("get-links", data);

    if(!resp.ok){
        const error = await resp.text();
        throw new Error(error)
    }

    const fetchData = await resp.json() as TopicsData;

    return fetchData.ids
}