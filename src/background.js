import {SAVE_TOPIC, STATUS_ERR, STATUS_OK} from './message_types.js';

const contDomain = process.env.CONTENT_DOMAIN;

const showActionRule = {
    conditions: [
        new chrome.declarativeContent.PageStateMatcher({
            pageUrl: {
                urlMatches: `https://${contDomain}/forum/(viewforum|tracker|viewtopic).php`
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

function setBadge(color, text, tabId) {
    chrome.action.setBadgeBackgroundColor(
        {color, tabId}
    );

    chrome.action.setBadgeText({
        text, tabId
    })
}

function setBadgeOk(tabId) {
    setBadge("green", "ok", tabId);
}

function setBadgeErr(tabId) {
    setBadge("red", "err", tabId);
}

// messaging
chrome.runtime.onMessage.addListener((message, sender, reply) => {
    switch (message.type) {
        case SAVE_TOPIC:
            if(message.status == STATUS_OK) {
                setBadgeOk(sender.tab.id);
                console.log(message.topicId, "saved");
            } else if (message.status == STATUS_ERR) {
                setBadgeErr(sender.tab.id);
            }
            break;  
        default:
            break;
    }
    return true;
});