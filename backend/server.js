require("dotenv").config();
console.log("DEBUG - API KEY LOADED:", process.env.GEMINI_API_KEY ? "YES, length=" + process.env.GEMINI_API_KEY.length : "MISSING/EMPTY");

const express = require("express");
const cors = require("cors");

const questionRoute = require("./routes/generateQuestion");
const evaluationRoute = require("./routes/evaluateAnswer");
const preparationRoute = require("./routes/preparation");
const mockInterviewRoutes = require("./routes/mockInterviewRoutes");

const { GoogleGenAI } = require("@google/genai");

const app = express();

/* =====================================
MIDDLEWARE
===================================== */

app.use(
cors({
origin: "*",
credentials: true,
})
);

app.use(
express.json({
limit: "10mb",
})
);

app.use(
express.urlencoded({
extended: true,
limit: "10mb",
})
);

/* =====================================
HEALTH CHECK
===================================== */

app.get("/", (req, res) => {
res.status(200).json({
success: true,
application: "InterVue",
version: "2.0.0",
status: "Running",
message: "InterVue AI Backend Running 🚀",
});
});

/* =====================================
GEMINI TEST ROUTE
===================================== */

app.get("/test-ai", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const model = "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: "Reply with: Gemini Connected Successfully" }],
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.error?.message || "Gemini request failed");
    }

    const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    res.status(200).json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Gemini Test Error:", error);

    res.status(500).json({
      success: false,
      message: "Gemini connection failed",
      error: error.message,
    });
  }
});

/* =====================================
API ROUTES
===================================== */

// Interview Module
app.use("/api/question", questionRoute);
app.use("/api/evaluate", evaluationRoute);

// Preparation Hub
app.use("/api/preparation", preparationRoute);

// Mock Interview AI
app.use(
"/api/mock-interview",
mockInterviewRoutes
);

/* =====================================
404 HANDLER
===================================== */

app.use((req, res) => {
res.status(404).json({
success: false,
message: "Route Not Found",
path: req.originalUrl,
});
});

/* =====================================
GLOBAL ERROR HANDLER
===================================== */

app.use((err, req, res, next) => {
console.error("Global Error:", err);

res.status(500).json({
success: false,
message: "Internal Server Error",
error:
process.env.NODE_ENV === "development"
? err.message
: undefined,
});
});


// hello
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`
=============

🚀 InterVue Backend Started
🌐 URL: [http://localhost:${PORT}](https://api.intervue.site)

Available APIs:

POST /api/question
POST /api/evaluate

POST /api/preparation/resume
POST /api/preparation/viva
POST /api/preparation/roadmap
POST /api/preparation/hr

POST /api/mock-interview/explain

GET  /test-ai

=========================================
`);
});
