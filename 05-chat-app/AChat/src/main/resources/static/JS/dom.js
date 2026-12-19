export class Dom {
    static createElement(element) {
        if (element === null || element === undefined) {
            console.log(`${element} was not found and won't created`);
            return;
        }
        return document.createElement(element);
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
}