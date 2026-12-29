import fs from "node:fs/promises";
import path from "node:path";
import http from "node:http";

const page = path.join(import.meta.dirname, "index.html");

const server = http.createServer(async (req, res) => {
    if (req.url === "/") {
        const html = await fs.readFile(page, "utf8");
        res.setHeader("Content-Type", "text/html");
        res.end(html);
    } else {
        res.statusCode = 404;
        res.end("Not found");
  }
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000")
});