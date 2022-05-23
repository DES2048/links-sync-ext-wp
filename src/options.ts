// TODO get save from config
const CONFIG_AUTH_TOKEN = "AUTH_TOKEN";

const apiTokenInput = document.getElementById("apiTokenInput")! as HTMLInputElement;
const saveButton = document.getElementById("saveButton")!;

saveButton.addEventListener("click", ()=> {
    const apiTokenVal = apiTokenInput.value.trim();
    
    if (!apiTokenVal) {
        return;
    }

    chrome.storage.sync.set({[CONFIG_AUTH_TOKEN]: apiTokenVal});
});

chrome.storage.sync.get(CONFIG_AUTH_TOKEN, (data)=> {
    if (data[CONFIG_AUTH_TOKEN]) {
        apiTokenInput.value = data[CONFIG_AUTH_TOKEN];
    }  
});
