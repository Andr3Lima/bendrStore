import home from "./logo.js"

export default function header() {

    const header = document.createElement("header");

    const nav = document.createElement("nav");
    nav.innerHTML = `<a href="/">Goodies</a>
                     <a href="/aftermath">Aftermath</a>
                     `;
    
    header.appendChild(home());
    header.appendChild(nav);
    
    return header;

}