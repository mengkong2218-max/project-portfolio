import {Dom} from "./dom.js";

async function loadMessages() {
    try {
        const res = await fetch("/api/load-message");
        if (!res.ok) {
            alert("Couldn't load the message");
            return;
        }

        const messages = await res.json();
        const chatMessages = document.querySelector(".messages");
        let lastBubble = null;

        for (const item of messages) {
            const bubble = Dom.createBubbleMessageUi(item.type, item.message, item.date);
            chatMessages.append(bubble);
            lastBubble = bubble;
        }

        lastBubble?.scrollIntoView({
            behavior: "auto",
            block: "end",
        });
    } catch (error) {
        alert("Check the Console");
        console.error(error);
    }
}
// <!-- ===== Top bar ===== -->
const chatHeader = document.getElementById("have-chat-header-class");

function chatHeaderProfile(srcImg, username) {
    const divClass = Dom.createElement("div");
    divClass.className = "avatar";
    divClass.setAttribute("aria-hidden", "true");
    const img = Dom.createImage(srcImg, username);
    const peerName = Dom.createH1("peer-name", username);

    divClass.append(img);
    chatHeader.append(divClass, peerName);
}


// <!-- ===== Composer ===== -->
async function sendMessage(messageOption) {
    const textMessage = document.getElementById("message-input");
    if (textMessage.value.trim() === "") {
        return;
    }
    const msgInfo = {
        "type": messageOption,
        "message": textMessage.value.trim()
    }
    try {
        const postResponse = await fetch("/api/sent-message", {
            method: "POST",
            headers: {
                "content-type": "application/json"
            }, body: JSON.stringify(msgInfo)
        });
        if (!postResponse.ok) {
            if (postResponse.status === 400) {
                alert("Bad Request!!!");
                return;
            }
            alert("Something went wrong.");
            return;
        }
        const savedMessage = await postResponse.json();

        const msg = Dom.createBubbleMessageUi(messageOption, textMessage.value.trim(), savedMessage.date);
        const chatMessages = document.querySelector(".messages");
        chatMessages.append(msg);
        msg.scrollIntoView({
            behavior: "auto",
            block: "end"
        });
        textMessage.value = "";
    } catch (error) {
        console.log(error);
    }
}

// Main (Where the code run):
chatHeaderProfile("https://imgs.search.brave.com/pb_MNlTQAIIg04nBbgrfJmq6tn7SnVMxf-tgLIfPeyg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sdWZm/eXBmcC5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjYvMDQv/YmxlYWNoLXBmcC1h/ZXN0aGV0aWMtMS0x/LndlYnA", "Ichigo Kurosaki");

const formComposer = document.getElementById("composer");
formComposer.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
        const messageOption = formComposer.elements["message-option"].value;
        sendMessage(messageOption);
    } catch (error) {
        console.log(error);
    }
});

document.addEventListener("DOMContentLoaded", () => {
    loadMessages();
});
