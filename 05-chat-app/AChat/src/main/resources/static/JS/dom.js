export class Dom {

    static createElement(element) {
        if (element === null || element === undefined) {
            console.log(`${element} was not found and won't created`);
            return;
        }
        return document.createElement(element);
    }

    static createElementWithClass(element, className) {
        const ele = Dom.createElement(element);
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
        btn.ariaLabel = btnAriaLabel;
        btn.textContent = text;
        return btn;
    }

    static createBubbleMessageUi(classAction, message) {
        if (classAction !== "sent" && classAction !== "received" ) {
            alert("Unable to perform ClassAction.");
            console.log(`Undefined Class Action: ${classAction} was not the right type.`);
            return;
        }
        const li = Dom.createElementWithClass("li", `message ${classAction}`);
        const bubble = Dom.createElementWithClass("div", "bubble");
        bubble.tabIndex = "0";
        const messageText = Dom.createElementWithClass("p", "message-text");
        messageText.textContent = message;

        const timeISO = this.#getDateTimeISO();
        const messageTime = Dom.createElementWithClass("time", "message-time");
        messageTime.setAttribute("datetime", timeISO.slice(0, 16));
        messageTime.textContent = timeISO.slice(11, 16);

        bubble.append(messageText, messageTime);
        li.append(bubble);
        return li;
    }

    static #getDateTimeISO() {
        return new Date().toISOString();
    }
}