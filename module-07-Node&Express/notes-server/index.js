import "dotenv/config";
import express from "express";
import path from "node:path";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler1.js";
import notesRouter from "./routes/notes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));

app.use("/api/notes", notesRouter);

// testing only: delete before you submit
// app.get("/api/crash", () => {
//   throw new Error("Test crash");
// });

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});