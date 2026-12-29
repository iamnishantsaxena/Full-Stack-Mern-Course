import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const messages = [];

app.get("/", (req, res) => {
    res.send("Welcome to my API");
});

app.get("/api/time", (req, res) => {
    res.json({ time: new Date().toISOString() });
});

app.post("/api/echo", (req, res) => {
    res.status(201).json({ youSent: req.body });
});

app.post("/api/messages", (req, res) => {
    const msg = { id: messages.length + 1, ...req.body };
    messages.push(msg);
    res.status(201).json(msg);
});

app.get("/api/messages", (req, res) => {
    res.json(messages);
});

app.get("/api/messages/count", (req, res) => {
    res.json({ count: messages.length });
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});