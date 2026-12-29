import express from "express";

const router = express.Router();

let nextId = 3;
const notes = [
    { id: 1, title: "Learn Express", text: "Routes" },
    { id: 2, title: "Build the lab", text: "Notes" },
];

router.get("/", (req, res) => {
    const { search } = req.query;

    if (search) {
        const term = search.toLowerCase();
        return res.json(notes.filter((n) => n.title.toLowerCase().includes(term)));
    }

    res.json(notes);
});

router.get("/:id", (req, res) => {
    const note = notes.find((n) => n.id === Number(req.params.id));

    if (!note) return res.status(404).json({ error: "Note not found" });

    res.json(note);
});

router.post("/", (req, res) => {
    const { title, text } = req.body ?? {};

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ error: "Title is required" });
    }

    const note = { id: nextId++, title: title.trim(), text: text || "" };
    notes.push(note);
    res.status(201).json(note);
});

export default router;