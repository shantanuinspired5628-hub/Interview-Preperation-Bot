// Single place to control which Gemini models are used.
// Set GEMINI_MODEL in Vercel env vars to change the primary model without a code change.
const PRIMARY = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const GEMINI_MODELS = [
  ...new Set([
    PRIMARY,
    "gemini-3.8-flash",
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
  ]),
];

module.exports = { GEMINI_MODELS, PRIMARY_MODEL: PRIMARY };
