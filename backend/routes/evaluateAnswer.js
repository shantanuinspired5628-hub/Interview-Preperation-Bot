const express = require("express");

const router = express.Router();

const {
evaluateInterview,
} = require("../services/aiService");

/* ==================================
GET /api/evaluate
================================== */

router.get("/", (req, res) => {
return res.status(200).json({
success: true,
message: "Evaluation Route Working",
timestamp: new Date().toISOString(),
});
});

/* ==================================
POST /api/evaluate
================================== */

router.post("/", async (req, res) => {
try {
const {
role,
interviewData,
} = req.body;


/* ==========================
   Validation
========================== */

if (
  !role ||
  typeof role !== "string" ||
  !role.trim()
) {
  return res.status(400).json({
    success: false,
    message: "Valid role is required",
  });
}

if (
  !Array.isArray(interviewData)
) {
  return res.status(400).json({
    success: false,
    message:
      "Interview data must be an array",
  });
}

if (
  interviewData.length === 0
) {
  return res.status(400).json({
    success: false,
    message:
      "No interview answers provided",
  });
}

console.log(
  "\n================================="
);

console.log(
  "Interview Evaluation Started"
);

console.log(
  "Role:",
  role
);

console.log(
  "Total Questions:",
  interviewData.length
);

console.log(
  "=================================\n"
);

/* ==========================
   AI Evaluation
========================== */

const evaluation =
  await evaluateInterview(
    role,
    interviewData
  );

if (!evaluation) {
  throw new Error(
    "Evaluation service returned empty result"
  );
}

console.log(
  "\n================================="
);

console.log(
  "Interview Evaluation Completed"
);

console.log(
  "Overall Score:",
  evaluation.overall
);

console.log(
  "Recommendation:",
  evaluation.recommendation
);

console.log(
  "=================================\n"
);

/* ==========================
   Success Response
========================== */

return res.status(200).json({
  success: true,
  role,
  totalQuestions:
    interviewData.length,
  evaluation,
});


} catch (error) {
console.error(
"\n================================="
);


console.error(
  "Evaluate Route Error"
);

console.error(error);

console.error(
  "=================================\n"
);

return res.status(500).json({
  success: false,
  message:
    "Failed to evaluate interview",
  error:
    process.env.NODE_ENV ===
    "development"
      ? error.message
      : undefined,
});


}
});

module.exports = router;
