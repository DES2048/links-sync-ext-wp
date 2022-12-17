import React from 'react'
import {createRoot} from 'react-dom/client'
import Options from './Options'

export const CONFIG_AUTH_TOKEN = "AUTH_TOKEN";

export interface ExtOptions {
    AuthToken?: string
}

export async function getExtOptions() {
    return new Promise((resolve) => {
        const extOptions: ExtOptions = {}
        chrome.storage.sync.get(CONFIG_AUTH_TOKEN, (data:{[key:string]:any}) => {
            extOptions.AuthToken = data[CONFIG_AUTH_TOKEN]
            resolve(extOptions);
        })
    }) as Promise<ExtOptions>
    
}


getExtOptions().then(options=> {
    createRoot(document.getElementById("root")!)
        .render(<Options options={options}/>)
})

