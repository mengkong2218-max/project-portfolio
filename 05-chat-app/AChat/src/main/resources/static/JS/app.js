import {Dom} from "./dom.js";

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
