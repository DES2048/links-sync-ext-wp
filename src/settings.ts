// work with settings of the extension
const EXT_SETTINGS_KEY = "EXT_SETTINGS"
export interface ExtSettings {
    authToken?: string
    apiEndpoint?: string
}

export function getSettings():Promise<ExtSettings> {
    return chrome.storage.local.get(EXT_SETTINGS_KEY)
        .then((data:{[EXT_SETTINGS_KEY]?:ExtSettings})=>{
            if(!data[EXT_SETTINGS_KEY]) {
                return {
                    apiEndpoint: "",
                    authToken: ""
                } as ExtSettings
            } else {
                return data[EXT_SETTINGS_KEY]!
            }
        })    
}

export function saveSettings(settings:ExtSettings) {
    return chrome.storage.local.set({[EXT_SETTINGS_KEY]:settings})
}