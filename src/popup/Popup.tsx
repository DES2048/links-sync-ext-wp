import React, { useEffect, useState } from 'react';

import {getActiveTabUrl} from '../utils';

import './popup.css';
import TopicUI from './TopicUI';
import ListUI from './ListUI';

/**
 * Проверяет что текущая вкладка-это список топиков
 */
async function isTopicsList(): Promise<boolean> {
    // проверим что это список топиков
    const topicListRe = /forum\/(tracker|viewforum|search).php/
    let tabUrl = await getActiveTabUrl();

    return topicListRe.test(tabUrl!)
}

export interface NotifyProvider {
    setError: (err:string)=>void
    setInfo: (msg:string)=>void
}

export default function Popup() {
    // data
    const [error, setError] = useState("")
    const [info, setInfo] = useState("")
    const [isTopicList, setIsTopicList] = useState(false)
    const [ready, setReady] = useState(false)

    useEffect(()=>{
        const effect = async () => {
            const isList = await isTopicsList();
            setIsTopicList(isList);
            setReady(true);
           
        }
        effect()
    })
     
    return (
        <>
        <h2>Link saver</h2>
        {info && (<div className="info">{info}</div>)}
        {ready && <div id="actions">
            {
                isTopicList ? 
                    <ListUI setError={setError} setInfo={setInfo}/>: <TopicUI setError={setError} setInfo={setInfo}/>
            }
        </div>}
        {error && ( <div className="errors">{error}</div>)}
        </>
    )
}