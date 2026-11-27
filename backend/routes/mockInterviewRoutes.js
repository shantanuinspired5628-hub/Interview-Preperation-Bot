const express = require("express");
const { GoogleGenAI } = require("@google/genai");

const router = express.Router();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/explain", async (req, res) => {
  try {
    const { role, experience, topic, question } = req.body;

    const prompt = `
You are an expert technical interviewer.

Role: ${role}
Experience: ${experience} years
Topic: ${topic}

Question:
${question}

Provide:
1. Model Answer
2. Why Interviewers Ask This
3. Key Concepts
4. Common Mistakes
5. Tips To Improve
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    console.log("FULL RESPONSE:");
    console.dir(response, { depth: null });

    return res.json({
      success: true,
      result: response.text,
    });

  } catch (error) {
    console.error("MOCK INTERVIEW ERROR:");
    console.error(error);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;