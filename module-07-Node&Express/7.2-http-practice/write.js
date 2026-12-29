import fs from "node:fs/promises";

await fs.writeFile("out.txt", "First line\n");
await fs.appendFile("out.txt", "Second line\n");

const text = await fs.readFile("out.txt", "utf8");
console.log(text);