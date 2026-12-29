import fs from "node:fs/promises";

const notes = [{ id: 1, title: "Buy milk" }];

await fs.writeFile("notes.json", JSON.stringify(notes, null, 2));

const raw = await fs.readFile("notes.json", "utf8");
const loaded = JSON.parse(raw);
console.log(loaded[0].title);