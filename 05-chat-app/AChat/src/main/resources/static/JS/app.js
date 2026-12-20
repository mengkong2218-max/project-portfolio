import {Dom} from "./dom.js";

const chatHeader = document.getElementById("have-chat-header-class");

// <!-- ===== Top bar ===== -->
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
const sendBtn = document.querySelector(".send-btn");

function sendMessage() {
    const textMessage = document.getElementById("message-input");
    if (textMessage.value.trim() === "") {
        alert("Error Message Input");
        return;
    }
    const msg = Dom.createBubbleMessageUi("sent", textMessage.value.trim());
    const chatMessages = document.querySelector(".messages");
    chatMessages.append(msg);
    textMessage.value = "";
}

// Main (Where the code run):
chatHeaderProfile("https://imgs.search.brave.com/pb_MNlTQAIIg04nBbgrfJmq6tn7SnVMxf-tgLIfPeyg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sdWZm/eXBmcC5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjYvMDQv/YmxlYWNoLXBmcC1h/ZXN0aGV0aWMtMS0x/LndlYnA", "Ichigo Kurosaki");
sendBtn.addEventListener("click", () => {
    try {
        sendMessage();
    } catch (error) {
        console.log(error);
    }
});