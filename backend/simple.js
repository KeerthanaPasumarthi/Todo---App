const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello World");
});

server.listen(5000, () => {
    console.log("HTTP Server Running");
});

process.on("exit", (code) => {
    console.log("Exit Code:", code);
});