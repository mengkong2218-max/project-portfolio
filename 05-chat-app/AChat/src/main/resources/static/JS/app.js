import { Dom } from "./dom.js";

console.log("hello, World");
const avatar = document.getElementById("have-avatar-class");
avatar.setAttribute("aria-hidden", "true");
avatar.className = "avatar";
const img = Dom.createImage("https://imgs.search.brave.com/2fT6_dKXNRostiHPmYA2wlIEEmiHpzQEFkVl79URKk0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvdGh1bWJu/YWlsL3JpbXVydS1w/ZnAtd2l0aC1zdGFy/cy1hbmQtc3Bhcmts/ZXMtdHYxamRlcTBp/d29vdXVsbS5qcGc", "Hiyaku");
const peerName = Dom.createH1("peer-name", "Hiyaku");

avatar.append(img, peerName);
const chatHeader = document.getElementById("have-chat-header-class");
chatHeader.append(avatar);