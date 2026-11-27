const express = require("express");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const upload =
  require("../middleware/upload");

const router = express.Router();

const {
  analyzeResume,
  generateVivaQuestions,
  generateRoadmap,
  evaluateHRAnswer,
} = require("../services/aiService");

/* ===================================
   RESUME ANALYZER
=================================== */

router.post(
  "/resume",
  upload.single("resume"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          success: false,
          message:
            "Resume file is required",
        });
      }

      const {
        jobRole,
        requiredSkills,
        jobDescription,
      } = req.body;

      if (
        !jobRole ||
        !jobRole.trim()
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Target job role is required",
        });
      }

      let resumeText = "";

      if (
        req.file.mimetype ===
        "application/pdf"
      ) {
        const pdfData =
          await pdfParse(
            req.file.buffer
          );

        resumeText =
          pdfData.text;
      }

      else if (
        req.file.mimetype.includes(
          "word"
        ) ||
        req.file.originalname.endsWith(
          ".docx"
        )
      ) {
        const result =
          await mammoth.extractRawText({
            buffer:
              req.file.buffer,
          });

        resumeText =
          result.value;
      }

      else {
        return res.status(400).json({
          success: false,
          message:
            "Only PDF and DOCX files are supported",
        });
      }

      if (
        !resumeText ||
        resumeText.trim().length <
          20
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Could not extract resume content",
        });
      }

      const result =
        await analyzeResume(
          resumeText,
          jobRole,
          requiredSkills,
          jobDescription
        );

      return res.json({
        success: true,
        result,
      });

    } catch (error) {
      console.error(
        "Resume Analysis Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to analyze resume",
      });
    }
  }
);

/* ===================================
   PROJECT VIVA
=================================== */

router.post(
  "/viva",
  async (req, res) => {
    try {
      const {
        projectName,
        description,
      } = req.body;

      if (
        !projectName ||
        !description
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Project name and description are required",
        });
      }

      const result =
        await generateVivaQuestions(
          req.body
        );

      return res.json({
        success: true,
        result,
      });

    } catch (error) {
      console.error(
        "Viva Generation Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to generate viva questions",
      });
    }
  }
);

/* ===================================
   CAREER ROADMAP
=================================== */

router.post(
  "/roadmap",
  async (req, res) => {
    try {
      const {
        dreamRole,
      } = req.body;

      if (!dreamRole) {
        return res.status(400).json({
          success: false,
          message:
            "dreamRole is required",
        });
      }

      const result =
        await generateRoadmap(
          req.body
        );

      return res.json({
        success: true,
        result,
      });

    } catch (error) {
      console.error(
        "Roadmap Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to generate roadmap",
      });
    }
  }
);

/* ===================================
   HR ROUND
=================================== */

router.post(
  "/hr",
  async (req, res) => {
    try {
      const { answer } =
        req.body;

      if (!answer) {
        return res.status(400).json({
          success: false,
          message:
            "answer is required",
        });
      }

      const result =
        await evaluateHRAnswer(
          answer
        );

      return res.json({
        success: true,
        result,
      });

    } catch (error) {
      console.error(
        "HR Evaluation Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to evaluate HR answer",
      });
    }
  }
);

/* ===================================
   HEALTH CHECK
=================================== */

router.get(
  "/health",
  (req, res) => {
    return res.json({
      success: true,
      message:
        "Preparation APIs Working",
    });
  }
);

module.exports = router;

