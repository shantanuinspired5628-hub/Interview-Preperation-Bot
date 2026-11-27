
const { GoogleGenAI } = require("@google/genai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error(
    "GEMINI_API_KEY missing in .env"
  );
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

/* ==================================
   HELPERS
================================== */

const sleep = (ms) =>
  new Promise((resolve) =>
    setTimeout(resolve, ms)
  );

const cleanJSON = (text = "") => {
  return text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
};

const getResponseText = (
  response
) => {
  if (!response) return "";

  if (
    typeof response.text ===
    "function"
  ) {
    return response.text();
  }

  return response.text || "";
};

const callGemini = async (
  prompt
) => {
  const models = [
    "gemini-2.5-flash",
    "gemini-2.0-flash",
    "gemini-1.5-flash",
  ];

  for (const model of models) {
    try {
      const response =
        await ai.models.generateContent({
          model,
          contents: prompt,
        });

      const text =
        getResponseText(response);

      if (text) {
        return text;
      }
    } catch (error) {
      console.log(
        `${model} failed:`,
        error.message
      );

      await sleep(1000);
    }
  }

  throw new Error(
    "All Gemini models failed"
  );
};

/* ==================================
   FALLBACK QUESTIONS
================================== */

const fallbackQuestions = {
  "Frontend Developer": [
    "Explain React Virtual DOM.",
    "How does useEffect work?",
    "Difference between State and Props?",
    "Explain React Reconciliation.",
    "How would you optimize a React application?",
  ],

  "Backend Developer": [
    "What is middleware in Express?",
    "Explain JWT authentication.",
    "Difference between SQL and NoSQL?",
    "What is REST API?",
    "How does Node.js handle concurrency?",
  ],

  "Full Stack Developer": [
    "Explain MERN architecture.",
    "What is CORS?",
    "How does frontend communicate with backend?",
    "How would you secure a full-stack application?",
    "Explain client-server architecture.",
  ],

  "React Developer": [
    "Explain React Fiber.",
    "What are React Hooks?",
    "Difference between useEffect and useLayoutEffect?",
    "Explain Context API.",
    "What is React.memo?",
  ],

  "Node.js Developer": [
    "Explain Event Loop.",
    "What are Streams in Node.js?",
    "Difference between nextTick and setImmediate?",
    "What is Clustering?",
    "How does async programming work?",
  ],
};

/* ==================================
   MOCK INTERVIEW QUESTIONS
================================== */

const generateQuestions =
  async (
    role,
    difficulty,
    company
  ) => {
    try {
      const prompt = `
You are a Senior ${company} Software Engineer.

Generate exactly 5 technical interview questions.

Role:
${role}

Difficulty:
${difficulty}

Rules:
- Technical questions only
- Modern concepts
- Practical scenarios
- No duplicates
- Return ONLY valid JSON array

Example:

[
 "Question 1",
 "Question 2",
 "Question 3",
 "Question 4",
 "Question 5"
]
`;

      const text =
        await callGemini(
          prompt
        );

      const parsed =
        JSON.parse(
          cleanJSON(text)
        );

      if (
        Array.isArray(parsed)
      ) {
        return parsed;
      }

      throw new Error(
        "Invalid AI format"
      );
    } catch (error) {
      console.log(
        "Using fallback questions"
      );

      return (
        fallbackQuestions[
          role
        ] ||
        fallbackQuestions[
          "Frontend Developer"
        ]
      );
    }
  };

/* ==================================
   INTERVIEW EVALUATION
================================== */

const evaluateInterview =
  async (
    role,
    interviewData
  ) => {
    try {
      const prompt = `
You are a Senior Technical Interviewer.

Role:
${role}

Candidate Answers:
${JSON.stringify(
        interviewData,
        null,
        2
      )}

Return ONLY JSON:

{
"technical":0,
"communication":0,
"confidence":0,
"problemSolving":0,
"overall":0,
"recommendation":"",
"strengths":[],
"improvements":[],
"feedback":"",
"questionAnalysis":[]
}
`;

      const text =
        await callGemini(
          prompt
        );

      return JSON.parse(
        cleanJSON(text)
      );
    } catch (error) {
      console.log(
        "Using fallback evaluation"
      );

      return {
        technical: 6,
        communication: 6,
        confidence: 6,
        problemSolving: 6,
        overall: 60,
        recommendation:
          "Borderline",
        strengths: [
          "Completed interview",
        ],
        improvements: [
          "Provide deeper answers",
          "Use practical examples",
        ],
        feedback:
          "Fallback evaluation used.",
        questionAnalysis: [],
      };
    }
  };

/* ==================================
   RESUME ANALYZER
================================== */

const analyzeResume =
  async (
    resumeText,
    jobRole,
    requiredSkills,
    jobDescription
  ) => {
    const prompt = `
You are an expert ATS Resume Analyzer and Technical Recruiter hiring for a specific role.

Target Job Role:
${jobRole}

Required Skills / Key Requirements:
${requiredSkills || "Not specified — infer typical requirements for this role."}

Job Description (if provided):
${jobDescription || "Not provided."}

Candidate Resume:
${resumeText}

Evaluate the resume STRICTLY against the target job role above, not in general. Every score and comment must be judged by how well this resume matches the requirements of "${jobRole}".

Provide the analysis in the following structure:

1. ATS Match Score (/100) — how well this resume matches the target role and required skills
2. Role Fit Summary — 2-3 sentences on whether this candidate is a strong, moderate, or weak fit for "${jobRole}"
3. Matching Strengths — skills/experience in the resume that directly align with the target role
4. Missing Skills & Keywords — required skills/keywords for "${jobRole}" that are absent or weak in the resume
5. Section-by-Section Analysis — brief feedback on Summary, Skills, Experience, Projects, Education as they relate to the target role
6. Improvement Recommendations — specific, actionable changes to better align the resume with "${jobRole}"
7. Interview Readiness Assessment — is the candidate ready to interview for this role, or what gaps remain

Format the response in clean markdown with headings for each section above.
`;

    return await callGemini(
      prompt
    );
  };

/* ==================================
   PROJECT VIVA
================================== */

const generateVivaQuestions =
  async (data) => {
    const prompt = `
Generate project viva questions.

Role:
${data.role}

Experience:
${data.experience}

Project Name:
${data.projectName}

Description:
${data.description}

Tech Stack:
${data.techStack}

Generate:

15 Viva Questions

Ideal Answers
`;

    return await callGemini(
      prompt
    );
  };

/* ==================================
   CAREER ROADMAP
================================== */

const generateRoadmap =
  async (data) => {
    const prompt = `
Create a detailed roadmap.

Dream Role:
${data.dreamRole}

Experience:
${data.experience}

Current Skills:
${data.skills}

Provide:

Phase 1

Phase 2

Phase 3

Projects

Certifications

Interview Preparation Plan
`;

    return await callGemini(
      prompt
    );
  };

/* ==================================
   HR ROUND
================================== */

const evaluateHRAnswer =
  async (answer) => {
    const prompt = `
You are a Senior HR Manager.

Candidate Answer:

${answer}

Provide:

Score /10

Strengths

Weaknesses

Improved Answer

Interview Tips
`;

    return await callGemini(
      prompt
    );
  };

/* ==================================
   EXPORTS
================================== */

module.exports = {
  generateQuestions,
  evaluateInterview,

  analyzeResume,
  generateVivaQuestions,
  generateRoadmap,
  evaluateHRAnswer,
};

