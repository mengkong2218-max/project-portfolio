export class Dom {

    static createElement(element) {
        if (!element) {
            console.log(`Can not create this element: ${element}`);
            return;
        }
        return document.createElement(element);
    }

    static createElementWithClass(element, className) {
        const ele = Dom.createElement(element);
        if (!ele) {
            console.log(`Can not create this element: ${ele}`);
            return;
        }
        if (className === null || className === undefined) return ele;
        ele.className = className;
        return ele;
    }

    static createImage(src, alt) {
        const img = Dom.createElement("img");
        img.src = src;
        img.alt = alt;
        return img;
    }

    static createH1(h1Class, text) {
        const h1 = Dom.createElement("h1");
        h1.className = h1Class;
        h1.textContent = text;
        return h1;
    }

    static createActionButton(btnType, btnClass, btnAriaLabel, text) {
        const btn = Dom.createElement("button");
        btn.type = btnType;
        btn.className = btnClass;
        btn.setAttribute("aria-label", btnAriaLabel);
        btn.textContent = text;
        return btn;
    }

    static createBubbleMessageUi(classAction, message, date) {
        if (classAction !== "sent" && classAction !== "received") {
            alert("Unable to perform ClassAction.");
            console.log(`Undefined Class Action: ${classAction} was not the right type.`);
            return;
        }
        const bubble = this.#createChatBubble(message, date);
        const messageAction = this.#createModifyButton();
        const li = Dom.createElementWithClass("li", `message ${classAction}`);
        li.append(bubble, messageAction);
        return li;
    }

    static #createChatBubble(message, date) {
        const bubble = Dom.createElementWithClass("div", "bubble");
        bubble.tabIndex = "0";
        const messageText = Dom.createElementWithClass("p", "message-text");
        messageText.textContent = message;
        const messageTime = Dom.createElementWithClass("time", "message-time");
        messageTime.setAttribute("datetime", date);
        messageTime.textContent = this.#getDateLocalTime();
        bubble.append(messageText, messageTime);
        return bubble;
    }

    static #createModifyButton() {
        const editBtn = Dom.createActionButton("button", "action-btn", "Edit message", "Edit");
        const delBtn = Dom.createActionButton("button", "action-btn action-btn--danger", "Delete message", "Delete");

        const messageActions = Dom.createElementWithClass("div", "message-actions");
        messageActions.role = "group";
        messageActions.setAttribute("aria-label", "Message actions");
        messageActions.append(editBtn, delBtn);
        return messageActions;
    }

    static getDateTimeISO() {
        return new Date().toISOString();
    }

    static #getDateLocalTime() {
        return new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });
    }
}