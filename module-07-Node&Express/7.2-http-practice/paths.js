import path from "node:path";

const file = path.join("data", "today.txt");
console.log(file);
console.log(path.basename(file));
console.log(path.extname(file));
console.log(import.meta.dirname);