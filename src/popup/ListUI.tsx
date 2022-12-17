import React from "react";
import { MessageType } from "../message";
import { NotifyProvider } from "./Popup";

/**
 * send message to active tab 
 */
function sendMessageToActiveTab(payload:any, response_cb?:(response:any)=>void) {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0]?.id!, payload, response_cb);
      });
}

export interface ListUIProps extends NotifyProvider {
   
}

export default function ListUI(props: ListUIProps) {
    
    const {setError, setInfo} = props;

    // events
    const onSaveNonVisited = () =>{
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
        <button onClick={() =>
            sendMessageToActiveTab({ type:MessageType.OpenAllTopics })}>Open topics</button>
        <button onClick={onSaveNonVisited}>Save non visited topics</button>
        <button onClick={onSaveAllTopics}>Save all topics</button>
        </>
    )
}