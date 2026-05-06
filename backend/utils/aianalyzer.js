import fetch from "node-fetch";

const DEFAULT_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS || 45000);
const MAX_RETRIES = 3;
const MAX_RESUME_CHARS = Number(process.env.AI_MAX_RESUME_CHARS || 12000);

const mockResult = () => ({
  overall_score: 75,
  ats_score: 70,
  skills_score: 80,
  experience_score: 65,
  education_score: 85,
  strengths: ["Good technical foundation"],
  weaknesses: ["Needs more measurable achievements"],
  suggestions: [
    "Add quantified results",
    "Improve formatting consistency",
    "Include more relevant keywords"
  ],
  skills_found: ["React", "Node.js"],
  missing_skills: ["Docker", "CI/CD"]
});

function extractJsonFromText(text) {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    const candidate = text.slice(start, end + 1);
    try {
      return JSON.parse(candidate);
    } catch (e) {
      return null;
    }
  }
  return null;
}

function normalizeResumeText(text) {
  const safe = String(text || "").trim();
  if (safe.length <= MAX_RESUME_CHARS) return safe;
  // Keep the start of the resume where core identity/skills/experience summaries usually appear.
  return safe.slice(0, MAX_RESUME_CHARS);
}

export const analyzeResumeWithAI = async (resumeText, jobRole) => {
  if (!process.env.AI_API_KEY) {
    console.log("⚠️ No AI API key found. Returning mock data.");
    return mockResult();
  }

  const currentYear = new Date().getFullYear();
  const normalizedResumeText = normalizeResumeText(resumeText);
  const prompt = `
You are an expert ATS resume analyzer for fresher-level candidates.

Assume the current year is ${currentYear}.
Do NOT treat dates up to ${currentYear} as future dates.
If a date represents expected graduation or ongoing education, do not flag it as an error.
Only flag years beyond ${currentYear} as future dates.

Resume Text:
${normalizedResumeText}

Target Job Role:
${jobRole || "Not specified"}

Return ONLY valid JSON in this format:

{
  "overall_score": number,
  "ats_score": number,
  "skills_score": number,
  "experience_score": number,
  "education_score": number,
  "strengths": [],
  "weaknesses": [],
  "suggestions": [],
  "skills_found": [],
  "missing_skills": []
}
`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.AI_API_KEY}`;

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: "application/json"
          }
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      const raw = await res.text();

      if (!res.ok) {
        console.error(`Gemini HTTP ${res.status}:`, raw);
        // Retry on 5xx, otherwise break and fallback
        if (res.status >= 500 && attempt < MAX_RETRIES) {
          const backoff = 500 * Math.pow(2, attempt) + Math.floor(Math.random() * 200);
          await new Promise(r => setTimeout(r, backoff));
          continue;
        }
        break;
      }

      let data = null;
      try {
        data = JSON.parse(raw);
      } catch (e) {
        // Not JSON; keep raw for extraction below
      }

      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? raw;
      const clean = String(text).replace(/```json|```/g, "").trim();

      try {
        const parsed = JSON.parse(clean);
        return parsed;
      } catch (err) {
        // Try to extract JSON object from noisy text
        const extracted = extractJsonFromText(clean);
        if (extracted) return extracted;
        console.error("JSON Parse Error on attempt", attempt, "raw output:", clean);
        // If we can retry, do so
        if (attempt < MAX_RETRIES) {
          const backoff = 500 * Math.pow(2, attempt) + Math.floor(Math.random() * 200);
          await new Promise(r => setTimeout(r, backoff));
          continue;
        }
        break;
      }

    } catch (err) {
      clearTimeout(timeout);
      // Abort or network error
      console.error(`Gemini request failed on attempt ${attempt}:`, err && err.message ? err.message : err);
      if (attempt < MAX_RETRIES) {
        const backoff = 500 * Math.pow(2, attempt) + Math.floor(Math.random() * 200);
        await new Promise(r => setTimeout(r, backoff));
        continue;
      }
      break;
    }
  }

  console.error("Gemini calls failed after retries — returning mock data as fallback.");
  return mockResult();
};