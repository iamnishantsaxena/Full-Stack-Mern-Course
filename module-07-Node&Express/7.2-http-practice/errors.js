import fs from "node:fs/promises";

try {
    const text = await fs.readFile("missing.txt", "utf8");
    console.log(text);
} catch (err) {
    if (err.code === "ENOENT") {
        console.log("That file does not exist");
    } else if (err.code === "MODULE_NOT_FOUND") {
        console.log("That Module does not exist")
    } else {
        throw err;
    }
}