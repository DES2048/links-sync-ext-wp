import React, { useEffect, useState } from 'react';
import { getVisitedTopics, saveTopicIds } from '../api';
import { getActiveTab, getTopicIdFromUrl } from '../utils';
import { NotifyProvider } from './Popup';

export interface TopicUIProps extends NotifyProvider {

}

// Certain topic UI component
export default function TopicUI(props:TopicUIProps) {
    
    // data
    const [ready, setReady] = useState(false)

    const {setError, setInfo} = props;

    async function onSaveTopicId () {
        setError("");

        // get active tab url
        const {url:tabUrl} = await getActiveTab();
        
        if(!tabUrl) {
            setError("No tab url!")
            return;
        }
        // get topic id from url
        const topicId = getTopicIdFromUrl(tabUrl);
        
        // save id to backend
        if (topicId) {
            
            setInfo(`Saving topic with id ${topicId}...`)
            
            try {

                await saveTopicIds([{id:topicId}])

                setInfo(`Topic with id ${topicId} saved`)
            
            } catch(err) {
                setError(err.message);
            }
        
        } else {
            setError("Can't find topic id in url");
        }
    }

    useEffect(()=> {
        const effect = async ()=> {
            /**
                    * Проверяет сохранен ли уже топик с активной страницы на сервере
                */

                // get active tab url
                const {url:tabUrl} = await getActiveTab();

                // get topic id from url
                const topicId = getTopicIdFromUrl(tabUrl!);
                
                setInfo(`check topic with id: ${topicId}`)

                getVisitedTopics([topicId])
                    .then(data=>{
                        if (data.find(el=>el===topicId)) {
                            setInfo(`Topic with id ${topicId} saved`)
                        }
                }).catch(err=>setError(err.message))
                .finally(()=>setReady(true));

        }
        effect()
    }, [])
    return <>{ready && (<button onClick={onSaveTopicId}>Save topic ID</button>)}</>
}