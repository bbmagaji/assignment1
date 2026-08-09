
const http = require("http");
const fs = require("fs");
const os = require("os");

const PORT = 3000;
function writeLog(url) {
    const now = new Date();

    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    const log = `${day}-${month}-${year}:${hours}:${minutes}${ampm}-url:${url}\n`;

    fs.appendFile("grafana.txt", log, (err) => {
        if (err) {
            console.log("Error writing log:", err);
        }
    });
}

const server = http.createServer((req, res) => {

    
    writeLog(req.url);

    
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to the Server");
    }

    else if (req.url === "/health") {

        const health = {
            uptime: `${os.uptime()} seconds`,
            type: os.type(),
            freememory: `${(os.freemem() / 1024 / 1024).toFixed(2)} MB`
        };

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(health, null, 2));
    }


    else {
        res.writeHead(404, { "Content-Type": "application/json" });

        res.end(JSON.stringify({
            status: 404,
            message: "Page Not Found"
        }));
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});