const express = require("express");

const router = express.Router();

const {
  generateQuestions,
} = require("../services/aiService");

router.post("/", async (req, res) => {
  try {
    const {
      role,
      difficulty = "Medium",
      company = "Google",
    } = req.body;

    if (!role) {
      return res.status(400).json({
        success: false,
        message: "Role is required",
      });
    }

    console.log("=================================");
    console.log("Generating Interview Questions");
    console.log("Role:", role);
    console.log("Difficulty:", difficulty);
    console.log("Company:", company);
    console.log("=================================");

    const questions =
      await generateQuestions(
        role,
        difficulty,
        company
      );

    if (
      !questions ||
      !Array.isArray(questions)
    ) {
      console.error(
        "Invalid questions returned:",
        questions
      );

      return res.status(500).json({
        success: false,
        message:
          "AI returned invalid question format",
      });
    }

    return res.status(200).json({
      success: true,
      role,
      difficulty,
      company,
      totalQuestions:
        questions.length,
      questions,
    });
  } catch (error) {
    console.error(
      "Generate Question Error:"
    );

    console.error(error);

    return res.status(500).json({
      success: false,
      message:
        "Failed to generate interview questions",
      error:
        error.message ||
        "Unknown error",
    });
  }
});

module.exports = router;