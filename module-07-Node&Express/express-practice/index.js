import path from "node:path";
import express from "express";
import morgan from "morgan";

//pretend database
const products = [
    { id: 1, name: "Notebook", category: "stationery", price: 120 },
    { id: 2, name: "Pen", category: "stationery", price: 20 },
    { id: 3, name: "JavaScript Book", category: "books", price: 450 },
    { id: 4, name: "Backpack", category: "bags", price: 900 },
];

//variables
const app = express();
const PORT = 3000;
const messages = [];

// function logger(req, res, next) {
//     const start = Date.now();

//     res.on("finish", () => {
//         const ms = Date.now() - start;
//         console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`);
//     });

//     next();
// }

// app.use(logger);
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(import.meta.dirname, "public")));

app.get("/", (req, res) => {
    res.send("Hello from Express");
});

app.get("/about", (req, res) => {
    res.send("<h1>About</h1><p>I am learning Express.</p>");
});

app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello", time: new Date() });
});

app.get("/api/greet/:name", (req, res) => {
    res.json({ message: `Hello, ${req.params.name}` });
});

app.get("/debug", (req, res) => {
    console.log(req.method, req.path);
    console.log(req.headers);
    res.send("Check the terminal");
});

app.post("/api/messages", (req, res) => {
    const msg = { id: messages.length + 1, ...req.body };
    messages.push(msg);
    res.status(201).json(msg);
});

app.get("/api/messages", (req, res) => {
    res.json(messages);
});

app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find((p) => p.id === id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
});

app.get("/api/products", (req, res) => {
    const { category, max } = req.query;
    let list = products;

    if (category) {
        list = list.filter((p) => p.category === category);
    }

    if (max) {
        list = list.filter((p) => p.price <= Number(max));
    }

    res.json(list);
});

function requireKey(req, res, next) {
  if (req.get("x-api-key") !== "secret123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}

app.get("/api/admin", requireKey, (req, res) => {
  res.json({ secret: "Only for people with the key" });
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
});