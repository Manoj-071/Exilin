import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { runGemini } from "./utils/gemini.js";
import analyzeRoute from "./routes/analyze.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Gemini Legal Explainer Backend Running 🚀");
});

app.use("/api/analyze", analyzeRoute);


app.get("/test-gemini", async (req, res) => {
  try {
    const output = await runGemini("Say: Gemini API key is working!");
    res.json({ success: true, output });
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});
app.get("/list-models", async (req, res) => {
  try {
    const models = await genAI.listModels();
    res.json(models);
  } catch (err) {
    res.json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
