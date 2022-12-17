import { getVisitedTopics } from './api';
import {getActiveTabUrl, getTopicIdFromUrl} from './utils';
import { MessageType } from './message';

import './popup.css';

// elems
const actionsDiv = document.getElementById("actions")!;
// TODO to render ui
const saveTopicBtn = document.getElementById("saveTopicId")!;

const errorsCont = document.getElementById("errors")!;


// functions

function clearErrors() {
    errorsCont.innerHTML = ""
}

function displayErrors(error:string) {
    errorsCont.innerHTML = error;
}

/**
 * Проверяет сохранен ли уже топик с активной страницы на сервере
 */
async function checkTopicAlreadySaved() {
    // get active tab url
    const tabUrl = await getActiveTabUrl();

    // get topic id from url
    const topicId = getTopicIdFromUrl(tabUrl!);

    getVisitedTopics([topicId])
        .then(data=>{
            if (data.find(el=>el===topicId)) {
                saveTopicBtn.innerHTML = "Saved!";
            }
        }).catch(err=>displayErrors(err.message));
}

/*
saveTopicBtn.addEventListener("click", async ()=> {
    
    clearErrors();

    // get active tab url
    const tabUrl = await getActiveTabUrl();

    // get topic id from url
    const topicId = getTopicIdFromUrl(tabUrl);
    
    // save id to backend
    if (topicId) {
       
        try {

            saveTopicIds([+topicId])

            saveTopicBtn.innerHTML = "Saved!"
        
        } catch(err) {
            displayErrors(err.message);
        }
    
    } else {
        displayErrors("Can't find topic id in url");
    }
});
*/

// messaging
/**
 * send message to active tab 
 */
function sendMessageToActiveTab(payload:any, response_cb?:(response:any)=>void) {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0]?.id!, payload, response_cb);
      });
}


/**
 * Проверяет что текущая вкладка-это список топиков
 */
async function isTopicsList(): Promise<boolean> {
    // проверим что это список топиков
    const topicListRe = /forum\/(tracker|viewforum|search).php/
    let tabUrl = await getActiveTabUrl();

    return topicListRe.test(tabUrl!)
}

/**
 * Формирует UI в popup
 */
async function renderUI() {
    
    const isTopicList =  await isTopicsList()
    // topics list ui
    if (isTopicList) {
        // open all topics button
        const openAllTopics = document.createElement("button")
        openAllTopics.innerText = "Open topics"
        
        openAllTopics.addEventListener("click", () => {
            sendMessageToActiveTab({ type:MessageType.OpenAllTopics })
        });

        actionsDiv.append(openAllTopics);

        // save non visited topics buton
        const saveNonVisitedTopicsBtn = document.createElement("button");
        saveNonVisitedTopicsBtn.innerText = "Save non visited topics";

        saveNonVisitedTopicsBtn.addEventListener("click", ()=>{
            clearErrors();
        
            sendMessageToActiveTab({type: MessageType.SaveNonVisitedTopics}, function(response) {
                if (response.status === "ok") {
                    if(saveNonVisitedTopicsBtn){
                      saveNonVisitedTopicsBtn.innerHTML="Saved!"
                    }
                   
                } else {
                    displayErrors(response.error.message);
                }
            })
        
        });
        actionsDiv.append(saveNonVisitedTopicsBtn)
        
        // save all topics button
        const saveAllTopicsBtn = document.createElement("button");
        saveAllTopicsBtn.innerText = "Save all topics";

        saveAllTopicsBtn.addEventListener("click", ()=>{
            clearErrors();
        
            sendMessageToActiveTab({type: MessageType.SaveAllTopics}, function(response) {
                if (response.status === "ok") {
                    if(saveAllTopicsBtn){
                      saveAllTopicsBtn.innerHTML="Saved!"
                    }
                   
                } else {
                    displayErrors(response.error.message);
                }
            })
        
        });

        actionsDiv.append(saveAllTopicsBtn);
    }

}

checkTopicAlreadySaved();
renderUI();
