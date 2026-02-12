
import "./env.js";
import express from "express";
import cors from "cors";
import errorHandler from "./middlewares/errorHandler.js";
import groupsRouter from "./routes/groupsRoutes.js";
import wordsRouter from "./routes/wordsRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/groups", groupsRouter);
app.use("/api/words", wordsRouter);

app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Spelling Bee API running 🐝")
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});