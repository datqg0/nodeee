const fs = require("fs");
const express = require("express");
const path = require("path");

// MIME types
let mimetypes = {
    "css": "text/css",
    "html": "text/html"
};
app = express();
//get
app.get('',(req, res)=> {
    req.url = "homepage.html";

    // Read requested file
    fs.readFile(path.join(__dirname, req.url), function (err, content) {

        if (err) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.write("File Not Found");
        } else {
            let ext = path.extname(req.url).split(".")[1];
            res.writeHead(200, {
                "Content-Type": mimetypes[ext] || "text/plain"
            });
            res.write(content);
        }

        res.end();
    });
});

// Correct listen syntax
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});