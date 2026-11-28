
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20kb" }));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.static(__dirname));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "Kisan Sathi" });
});

app.post("/api/ask", async (req, res) => {
  try {
    const question = req.body.question;

    if (typeof question !== "string" ||
        !question.trim() ||
        question.length > 2000) {
      return res.status(400).json({
        error: "Please enter a valid farming question."
      });
    }

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: `
You are Kisan Sathi, a helpful farming assistant
for Indian farmers.

Answer in simple Hindi or English according to
the language of the farmer.

Give practical, clear and safe farming guidance.
Ask for crop, district, soil and crop age when needed.
Never invent weather information or claim certainty
about plant diseases.
Never recommend dangerous pesticide dosages.
Recommend a local agricultural expert or KVK
when the issue needs professional confirmation.
`,
      input: question.trim()
    });

    res.json({ answer: response.output_text });

  } catch (error) {
    console.error("AI request failed:", error.message);
    res.status(500).json({
      error: "Sorry, Kisan Sathi is temporarily unavailable."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Kisan Sathi running on port ${PORT}`);
});
