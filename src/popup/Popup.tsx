import React, { useEffect, useState } from 'react';

import {getActiveTab, isTopicsListUrl} from '../utils';

import './popup.css';
import TopicUI from './TopicUI';
import ListUI from './ListUI';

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
            const {url} = await getActiveTab()
            const isList = isTopicsListUrl(url!);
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