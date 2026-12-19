# JANASEVA 360 Hybrid System – setup

## Included files
- `index.html`: website with verified-record display, basic admin form, and SSLC/PUC/ITI/Diploma/Degree/PG/Other education options.
- `worker.js`: keeps the Gemini assistant endpoint and adds D1-backed read/admin endpoints.
- `jobs.json`, `careers.json`, `scholarships.json`: empty starter catalogues. No fabricated live records are included.

## Cloudflare Worker setup
1. Open Worker `janaseva-360-ai` and replace its code with this `worker.js`.
2. Keep the existing `GEMINI_API_KEY` secret.
3. Keep the `DB` D1 binding connected to `janaseva360-db`.
4. Add a new Worker **Secret** named `ADMIN_TOKEN` with a long, random password (at least 32 random characters). Do not put this value in GitHub or HTML.
5. Set `ALLOWED_ORIGIN` to the exact GitHub Pages origin, e.g. `https://USERNAME.github.io` (origin only; no repository path or trailing slash).
6. Deploy the Worker. The Worker creates its D1 table automatically on the first API request.

## Publish website
Upload the updated `index.html` to the repository root, replacing the existing `index.html`. Keep the three JSON starter files in the repository root. GitHub Pages must be configured for `main` and `/(root)`.

## Admin use
Open the website, expand **Admin – manage verified information**, enter the `ADMIN_TOKEN`, choose a record type, add a title and HTTPS official source URL. Save as `pending` until the source and details have been manually checked. Only choose `verified` after checking the official notice yourself. Verified records appear in the public sections. The admin token is sent only to the Worker in an Authorization header; it is not stored in the page.

## Important limits
- This update does not scrape every government website or guarantee automatic vacancy/scholarship discovery. Many official sites block automated access or publish PDFs/manual notices. Automatic expiry is not yet scheduled; dates are displayed as information and must be reviewed.
- `jobs.json`, `careers.json`, and `scholarships.json` are starter files for source-controlled data; the live admin API stores records in D1. It does not automatically commit changes back into GitHub JSON files.
- Do not mark a record verified unless the official source, eligibility, amount, deadline and current status have been checked. Do not enter personal or sensitive citizen data in public records.
- The Worker uses Gemini 2.5 Flash through the `generateContent` API. If the Gemini project does not have access to this model, use a currently available model name from Google AI Studio.
