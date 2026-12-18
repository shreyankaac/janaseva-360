/**
 * JANASEVA 360 - Cloudflare Worker proxy for the Gemini API.
 * Configure Worker secrets: GEMINI_API_KEY
 * Configure Worker variable: ALLOWED_ORIGIN (your GitHub Pages origin)
 */
const MODEL = "gemini-3.8-flash";
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8" };

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = env.ALLOWED_ORIGIN || "";
    const corsOrigin = allowedOrigin === "*" ? "*" : (origin === allowedOrigin ? origin : "");
    const cors = {
      "Access-Control-Allow-Origin": corsOrigin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, cors);
    if (allowedOrigin && origin !== allowedOrigin) return json({ error: "Origin not allowed." }, 403, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "Server is missing GEMINI_API_KEY secret." }, 500, cors);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Invalid JSON request." }, 400, cors); }

    const { type, data, language } = body || {};
    const allowedTypes = ["jobs", "career", "scholarships"];
    if (!allowedTypes.includes(type) || !data || typeof data !== "object") {
      return json({ error: "Invalid request type or form data." }, 400, cors);
    }

    const clean = (value, max = 140) => String(value ?? "").trim().slice(0, max);
    const age = Number(data.age);
    if (!Number.isInteger(age) || age < 5 || age > 100 || !clean(data.name, 70)) {
      return json({ error: "Please provide a valid name and age." }, 400, cors);
    }

    let profile = "";
    let task = "";
    if (type === "jobs") {
      const place = clean(data.place, 100);
      if (!place) return json({ error: "Please enter your place or district." }, 400, cors);
      profile = `Name: ${clean(data.name,70)}\nAge: ${age}\nPlace: ${place}\nPreferred job type: ${clean(data.jobType,60) || "Any suitable job"}`;
      task = "Suggest realistic job categories and opportunities suitable for this person in India, prioritizing Karnataka when location is in Karnataka. Include eligibility, minimum education/skills if known, how to apply, and official job portal links only when you are confident they are genuine. Distinguish government, private, apprenticeship and work-from-home options where relevant. Do not claim a vacancy is currently open unless verified. Suggest next steps.";
    } else if (type === "career") {
      const goal = clean(data.desiredCareer, 120);
      if (!goal) return json({ error: "Please enter the desired career." }, 400, cors);
      profile = `Name: ${clean(data.name,70)}\nAge: ${age}\nDesired career: ${goal}`;
      task = "Create a practical career roadmap for India. Explain suitable school/college stream or education route, qualifications, courses, entrance/competitive exams, useful skills, approximate sequence by stage, and legitimate official information links when known. If current education is unknown, clearly state the assumption and ask the user to compare with their present qualification. Do not invent exam rules or guaranteed outcomes.";
    } else {
      const qualification = clean(data.qualification, 120);
      if (!qualification) return json({ error: "Please enter your qualification." }, 400, cors);
      profile = `Name: ${clean(data.name,70)}\nAge: ${age}\nQualification/current class: ${qualification}`;
      task = "Identify scholarship schemes in India, prioritizing Karnataka and central government schemes where relevant. For each possible match provide scheme name, brief details, eligibility, scholarship amount only if reliably known, required documents, application deadline only if officially confirmed (otherwise say check current notice), and official application URL only when confident. Clearly label likely matches versus options needing more information. Never invent deadlines, amounts, eligibility or URLs.";
    }

    const outputLanguage = language === "kn" ? "Kannada" : "English";
    const prompt = `You are JANASEVA 360's public-service guidance assistant. Respond in clear ${outputLanguage}.\n\nUser profile:\n${profile}\n\nTask:\n${task}\n\nImportant: Give helpful, structured headings and bullet points. Do not guarantee eligibility, selection, jobs, or scholarship approval. Personal data is supplied only for this request; do not ask for Aadhaar, bank details, passwords, OTPs, or other sensitive identifiers. Tell the user to verify current rules on official government websites before applying.`;

    try {
      const apiResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify({ model: MODEL, input: prompt, store: false })
      });
      const result = await apiResponse.json().catch(() => ({}));
      if (!apiResponse.ok) {
        const message = result?.error?.message || "Gemini API returned an error.";
        return json({ error: message }, apiResponse.status, cors);
      }
      const answer = result.output_text || (Array.isArray(result.steps) ? result.steps.flatMap(s => s.content || []).map(c => c.text || "").filter(Boolean).join("\n") : "");
      if (!answer) return json({ error: "Gemini returned an empty response. Please try again." }, 502, cors);
      return json({ answer, model: MODEL }, 200, cors);
    } catch (error) {
      return json({ error: "Could not reach Gemini API. Please try again later." }, 502, cors);
    }
  }
};

function json(data, status, cors) {
  return new Response(JSON.stringify(data), { status, headers: { ...JSON_HEADERS, ...cors } });
}
