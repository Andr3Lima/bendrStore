//server.js
const express = require("express");
const path = require("path");

const app = express();
const root = __dirname; //folder that contains index.html

//serve static files
app.use(express.static(path.join(__dirname, "public")));

//SPA fallback
app.get("*", (req, resp) => {
    resp.sendFile(path.join(root, "index.html"));
});

const port = 3000;
app.listen(port, () => {
    console.log("Working in progress...");
})
