import React from 'react'
import {createRoot} from 'react-dom/client'
import Options from './Options'
import {getSettings} from '../settings'

export async function getExtOptions() {
    return await getSettings()
}


getExtOptions().then(options=> {
    createRoot(document.getElementById("root")!)
        .render(<Options options={options}/>)
})

