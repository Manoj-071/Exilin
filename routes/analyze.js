import express from "express";
import { runGemini } from "../utils/gemini.js";

const router = express.Router();

/* -------------------------------
   POST: Analyze Legal Document
-------------------------------- */
router.post("/", async (req, res) => {
  try {
    const { text, mode } = req.body;

    if (!text) {
      return res.status(400).json({ error: "No document text provided" });
    }

    const prompt = `
You are LegalLens AI.

User Mode: ${mode}

TASK:
1. Explain the document in simple language.
2. Highlight risky clauses:
   - GREEN = Safe
   - YELLOW = Be careful
   - RED = Dangerous
3. Provide actionable summary:
   ✅ What you agree to
   ❌ What you give up
   📌 What to check before accepting

Return output clearly.

DOCUMENT:
${text}
`;

    const output = await runGemini(prompt);

    res.json({ result: output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* -------------------------------
   POST: Compare Two Policies
-------------------------------- */
router.post("/compare", async (req, res) => {
  try {
    const { doc1, doc2 } = req.body;

    if (!doc1 || !doc2) {
      return res.status(400).json({ error: "Both documents required" });
    }

    const prompt = `
Compare these two policies.

Return:
1. Which is safer for the user
2. Key differences
3. Red flags in each

DOCUMENT 1:
${doc1}

DOCUMENT 2:
${doc2}
`;

    const output = await runGemini(prompt);

    res.json({ comparison: output });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
