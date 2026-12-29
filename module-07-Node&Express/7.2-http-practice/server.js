import http from "node:http";

const server = http.createServer((req, res) => {
    console.log(req.method, req.url);

    if (req.url === "/") {
        res.end("Hello from my server");
    } else if (req.url === "/about") {
        res.end("I am Nish");
    } else if (req.url === "/api/time") {
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ time: new Date().toISOString() }));
    } else {
        res.statusCode = 404;
        res.end("Page not found");
    }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});