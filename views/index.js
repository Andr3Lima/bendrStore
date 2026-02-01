import header from "./components/header.js";
import router from "../router.js";

window.addEventListener("DOMContentLoaded", () => {

    initPages();
    
});

const initPages = () => {
    const app = document.getElementById("app");

    const pageHeader = header();

    const main = document.createElement("main");
    main.id = "main-content";

    app.appendChild(pageHeader);
    app.appendChild(main);

    router.start();

}