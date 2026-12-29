import fs from "node:fs/promises";

const text = await fs.readFile("hello.txt", "utf8");
console.log(text);