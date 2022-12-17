import React, {useState } from "react";
import { MessageType } from "../message";
import OpenTopicsOptions from "./OpenTopicsOptions";
import { NotifyProvider } from "./Popup";

/**
 * send message to active tab 
 */
// TODO payload type
function sendMessageToActiveTab(payload:any, response_cb?:(response:any)=>void) {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0]?.id!, payload, response_cb);
      });
}

export interface ListUIProps extends NotifyProvider {
   
}

export default function ListUI(props: ListUIProps) {
    
    const {setError, setInfo} = props;
    const [topicsCount, setTopicsCount] = useState<number>()

    // events
    const onSaveNonVisited = () =>{
        if (!confirm("Are you sure for saving non visited topics?")) {
            return
        }

        setError("")
        setInfo("Saving non visited topics...")

        sendMessageToActiveTab({type: MessageType.SaveNonVisitedTopics}, function(response) {
            if (response.status === "ok") {
                setInfo("Non visited topics saved!")               
            } else {
                setError(response.error.message);
            }
        })
    
    }

    const onSaveAllTopics = ()=>{
        if (!confirm("Are you sure for saving ALL topics?")) {
            return
        }
        setError("");
        setInfo("Saving all topics...")

        sendMessageToActiveTab({type: MessageType.SaveAllTopics}, function(response) {
            if (response.status === "ok") {
                setInfo("All topics saved!")
            } else {
                setError(response.error.message);
            }
        })
    
    }

    return (
        <>
        <div>
            <button onClick={() =>
                sendMessageToActiveTab({ type:MessageType.OpenAllTopics, topicsCount })}>Open topics</button>
            <OpenTopicsOptions topicsCount={topicsCount} setTopicsCount={setTopicsCount}/>
        </div>
        <button onClick={onSaveNonVisited}>Save non visited topics</button>
        <button onClick={onSaveAllTopics}>Save all topics</button>
        </>
    )
}