import { getVisitedTopics } from './api';
import {getActiveTabUrl, getTopicIdFromUrl} from './utils';
import { OPEN_ALL_TOPICS } from './message_types';

import './popup.css';

// elems
const actionsDiv = document.getElementById("actions")!;
const saveTopicBtn = document.getElementById("saveTopicId")!;
let saveAllTopicsBtn:HTMLButtonElement|null = null;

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

function sendMessageToActiveTab(payload:any, response_cb?:(response:any)=>void) {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0]?.id!, payload, response_cb);
      });
}

function sendSaveAllTopicsMessage() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        chrome.tabs.sendMessage(tabs[0]?.id!, {type: "saveAllTopics"}, function(response) {
          if (response.status === "ok") {
              if(saveAllTopicsBtn){
                saveAllTopicsBtn.innerHTML="Saved!"
              }
             
          } else {
              displayErrors(response.error.message);
          }
        });
      });
}



/**
 * Формирует UI в popup
 */
async function renderUI() {
    // проверим что это список топиков
    const topicListRe = /forum\/(tracker|viewforum|search).php/
    let tabUrl = await getActiveTabUrl();

    const isTopicList = topicListRe.test(tabUrl!)
    
    console.log("tab url", tabUrl);
    console.log(isTopicList);

    if (isTopicList) {
        // open all topics
        const openAllTopics = document.createElement("button")
        openAllTopics.innerText = "Open topics"
        
        openAllTopics.addEventListener("click", () => {
            sendMessageToActiveTab({ type:OPEN_ALL_TOPICS })
        });

        actionsDiv.append(openAllTopics);

        // save all topics
        const saveAllTopicsBtn = document.createElement("button");
        saveAllTopicsBtn.innerText = "Save all topics";

        saveAllTopicsBtn.addEventListener("click", ()=>{
            clearErrors();
        
            sendSaveAllTopicsMessage();
        
        });

        actionsDiv.append(saveAllTopicsBtn);
    }

}

checkTopicAlreadySaved();
renderUI();
