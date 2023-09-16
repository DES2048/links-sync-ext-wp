import React, { useState } from 'react'
import {ExtSettings, saveSettings} from '../settings'

export default function Options(props:{options:ExtSettings}) {
    const [apiToken, setApiToken] = useState(props.options.authToken ? 
        props.options.authToken : "")
    const [apiEndpoint, setApiEndpoint] = useState(props.options.apiEndpoint ? 
        props.options.apiEndpoint : "")
    const [show, setShow] = useState(false)

    function onShowHideClick() {
        setShow(!show);
    }

    function onSaveClick() {
        const apiTokenVal = apiToken.trim();
        const apiEndpointVal = apiEndpoint.trim()
        if (!apiTokenVal) {
            return;
        }
    
        saveSettings({
            authToken: apiTokenVal,
            apiEndpoint:apiEndpointVal
        });
    }
    return (<>
        <h2>Options</h2>
        <div>
        <p>
            <span>API Endpoint</span>
            <input type="text" size={40} value={apiEndpoint} 
                onChange={(e)=>setApiEndpoint(e.target.value)}/>
        </p>
        <p>
            <span>API Token</span>
            <input type={show? "text":"password"} size={40} value={apiToken} 
                onChange={(e)=>setApiToken(e.target.value)}/>
            <button onClick={onShowHideClick}>{show? "Hide": "Show"}</button>
        </p>
        <button onClick={onSaveClick}>Save</button>
    </div>
    </>)
}