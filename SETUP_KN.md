# JANASEVA 360 — Gemini AI ಸೆಟಪ್ (ಕನ್ನಡ)

ಈ ಪ್ಯಾಕೇಜ್‌ನಲ್ಲಿ:
- `index.html` — JANASEVA 360 ವೆಬ್‌ಸೈಟ್
- `worker.js` — Gemini API ಕೀ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸರ್ವರ್‌ನಲ್ಲಿ ಇಟ್ಟುಕೊಳ್ಳುವ Cloudflare Worker

## 1. Cloudflare Worker ರಚಿಸಿ
1. Cloudflare ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ.
2. **Workers & Pages → Create → Worker** ಆಯ್ಕೆಮಾಡಿ.
3. Worker ಹೆಸರನ್ನು `janaseva360-ai` ಎಂದು ನೀಡಿ.
4. Worker code editor ತೆರೆಯಿರಿ. `worker.js` ಫೈಲ್‌ನ ಸಂಪೂರ್ಣ ಕೋಡ್ ಅನ್ನು paste ಮಾಡಿ ಮತ್ತು Deploy ಮಾಡಿ.

## 2. Gemini API Key ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸೇರಿಸಿ
1. Worker → **Settings → Variables and Secrets** ತೆರೆಯಿರಿ.
2. Secret ಸೇರಿಸಿ:
   - Name: `GEMINI_API_KEY`
   - Value: ನಿಮ್ಮ Google Gemini API key
3. `ALLOWED_ORIGIN` ಎಂಬ ಸಾಮಾನ್ಯ variable ಸೇರಿಸಿ. ನಿಮ್ಮ GitHub Pages ಮೂಲ ವಿಳಾಸವನ್ನು ಮಾತ್ರ ನೀಡಿ. ಉದಾಹರಣೆ: `https://YOUR-USERNAME.github.io` (ನಿಮ್ಮ ನಿಜವಾದ ವಿಳಾಸದಿಂದ ಬದಲಾಯಿಸಿ; ಕೊನೆಯಲ್ಲಿ `/` ಬೇಡ).
4. Save ಮಾಡಿ; ಅಗತ್ಯವಿದ್ದರೆ redeploy ಮಾಡಿ.

**ಮುಖ್ಯ:** Gemini API Key ಅನ್ನು `index.html`, GitHub repository, ಅಥವಾ ಸಾರ್ವಜನಿಕ JavaScript‌ನಲ್ಲಿ ಹಾಕಬೇಡಿ. Worker Secret‌ನಲ್ಲೇ ಇರಲಿ.

## 3. Worker URL ಅನ್ನು HTML ನಲ್ಲಿ ಸೇರಿಸಿ
1. Cloudflare Worker Deploy ಆದ ನಂತರ ಅದರ URL ಸಾಮಾನ್ಯವಾಗಿ `https://janaseva360-ai.YOUR-SUBDOMAIN.workers.dev` ರೂಪದಲ್ಲಿರುತ್ತದೆ.
2. `index.html` ನಲ್ಲಿ `JANASEVA_AI_ENDPOINT` ಹುಡುಕಿ.
3. ಈ ಸಾಲಿನ placeholder ಅನ್ನು ನಿಮ್ಮ Worker URL‌ನಿಂದ ಬದಲಾಯಿಸಿ:
   `const JANASEVA_AI_ENDPOINT = "PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE";`
4. ಫೈಲ್ ಉಳಿಸಿ.

## 4. GitHub Pages ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ
1. `index.html` ಅನ್ನು ನಿಮ್ಮ GitHub Pages repositoryಗೆ upload ಮಾಡಿ (ಹಳೆಯ `index.html` ಅನ್ನು ಬದಲಾಯಿಸಿ).
2. Worker ಫೈಲ್ ಅನ್ನು GitHub Pages root‌ಗೆ upload ಮಾಡಬೇಕಾಗಿಲ್ಲ; ಅದನ್ನು Cloudflare Worker editorನಲ್ಲಿ deploy ಮಾಡಬೇಕು.
3. GitHub Pages deploy ಆದ ನಂತರ Jobs, Career Plan, Scholarships ಮೂರು ವಿಭಾಗಗಳನ್ನೂ ಪರೀಕ್ಷಿಸಿ.

## 5. API ಕಾರ್ಯನಿರ್ವಹಣೆ
- Jobs: ಹೆಸರು, ವಯಸ್ಸು, ಸ್ಥಳ ಮತ್ತು ಇಚ್ಛಿತ ಉದ್ಯೋಗ ಪ್ರಕಾರ.
- Career Plan: ಹೆಸರು, ವಯಸ್ಸು ಮತ್ತು ಬಯಸುವ ವೃತ್ತಿ.
- Scholarships: ಹೆಸರು, ವಯಸ್ಸು ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆ.

Gemini ಉತ್ತರಗಳು ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಉದ್ಯೋಗ ಖಾಲಿ ಹುದ್ದೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮೊತ್ತ, ಅರ್ಹತೆ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ. API ಬಳಕೆಗೆ Google ಖಾತೆಯ ಯೋಜನೆ/ಬಳಕೆ ಮಿತಿಗಳು ಅನ್ವಯಿಸಬಹುದು.

## ಗಮನಿಸಿ
ಈ ಫೈಲ್‌ಗಳನ್ನು ಇಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ; ನಿಮ್ಮ Cloudflare ಖಾತೆಯಲ್ಲಿ Worker deploy ಮಾಡುವುದು ಮತ್ತು Secret ಸೇರಿಸುವುದು ನಿಮ್ಮ ಖಾತೆಯೊಳಗೆ ನೀವು ಮಾಡಬೇಕಾದ ಹಂತಗಳು. ಅದನ್ನು ಮಾಡಿದ ನಂತರವೇ ಲೈವ್ Gemini ಸಂಪರ್ಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.
