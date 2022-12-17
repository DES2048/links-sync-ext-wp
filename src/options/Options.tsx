import React, { useState } from 'react'
import { ExtOptions } from './index';
import {CONFIG_AUTH_TOKEN} from './index'

export default function Options(props:{options:ExtOptions}) {
    const [apiToken, setApiToken] = useState(props.options.AuthToken ? 
        props.options.AuthToken : "")
    const [show, setShow] = useState(false)

    function onShowHideClick() {
        setShow(!show);
    }

    function onSaveClick() {
        const apiTokenVal = apiToken.trim();
    
        if (!apiTokenVal) {
            return;
        }
    
        chrome.storage.sync.set({[CONFIG_AUTH_TOKEN]: apiTokenVal});
    }
    return (<>
        <h2>Options</h2>
        <div>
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