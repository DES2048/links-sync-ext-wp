import React, {useState } from "react";
import { Message, MessageStatus, MessageType } from "../message";
import OpenTopicsOptions from "./OpenTopicsOptions";
import { NotifyProvider } from "./Popup";

/**
 * send message to active tab 
 */
// TODO payload type
function sendMessageToActiveTab(payload:Message, response_cb?:(response:any)=>void) {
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
    const onOpenTopics = () => {
        setError("")

        sendMessageToActiveTab({ 
            type:MessageType.OpenAllTopics, 
            status:MessageStatus.Ok,
            payload:{topicsCount} }
        )

    }
    const onSaveNonVisited = () =>{
        if (!confirm("Are you sure for saving non visited topics?")) {
            return
        }

        setError("")
        setInfo("Saving non visited topics...")

        sendMessageToActiveTab({
            type: MessageType.SaveNonVisitedTopics,
            status: MessageStatus.Ok
        }, function(response) {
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

        sendMessageToActiveTab({
            type: MessageType.SaveAllTopics,
            status:MessageStatus.Ok
        }, function(response) {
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
            <button onClick={onOpenTopics}>Open topics</button>
            <OpenTopicsOptions topicsCount={topicsCount} setTopicsCount={setTopicsCount}/>
        </div>
        <button onClick={onSaveNonVisited}>Save non visited topics</button>
        <button onClick={onSaveAllTopics}>Save all topics</button>
        </>
    )
}