import {Message, MessageStatus, MessageType} from './message';

const contDomain = process.env.CONTENT_DOMAIN;

const showActionRule = {
    conditions: [
        new chrome.declarativeContent.PageStateMatcher({
            pageUrl: {
                urlMatches: `https?://${contDomain}/forum/(viewforum|tracker|viewtopic).php`
            },
        }),
    ],
    actions: [new chrome.declarativeContent.ShowAction()
    ]
};

chrome.runtime.onInstalled.addListener(function (details) {
    
    chrome.action.disable();

    chrome.declarativeContent.onPageChanged.removeRules(undefined, function () {
        chrome.declarativeContent.onPageChanged.addRules([showActionRule]);
    });
});

function setBadge(color:string, text:string, tabId:number) {
    chrome.action.setBadgeBackgroundColor(
        {color, tabId}
    );

    chrome.action.setBadgeText({
        text, tabId
    })
}

function setBadgeOk(tabId:number) {
    setBadge("green", "ok", tabId);
}

function setBadgeErr(tabId:number) {
    setBadge("red", "err", tabId);
}

// messaging
chrome.runtime.onMessage.addListener((message:Message, sender, reply) => {
    switch (message.status) {
        case MessageStatus.Ok:
            if (sender.tab && sender.tab.id){
                if (message.type === MessageType.FetchTopicIds) {
                    if(message.payload && message.payload.newTopicsCount > 0) {
                        setBadge("green", message.payload.newTopicsCount.toString(), sender.tab.id);
                    } else {
                        setBadgeOk(sender.tab.id);
                    }
                } else {
                    setBadgeOk(sender.tab.id);
                }    
                
            }
            break;
        case MessageStatus.Error:
            if (sender.tab && sender.tab.id){    
                setBadgeErr(sender.tab.id);
            } 
            break;  
        default:
            break;
    }
    return true;
});