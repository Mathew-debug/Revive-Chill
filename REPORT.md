Tools
- ChatGPT (UI/UX improvements, copy polishing, animations, and email delivery via a serverless endpoint)

Project Requirements (clean brief)
Build a one-page landing website in English for a U.S. appliance repair company.


The page must include:

A header with navigation
A services section with at least 4 services
A booking form with validation for:
Name
Phone (US format)
Problem description
A footer


Additional requirements (quality):
Modern, clean visual design (business-like, not playful)
Subtle, tasteful animations (no heavy effects)
Remove awkward phrasing and avoid repeating the same idea more than twice
The form must send submissions to email: lebedevas.matvii@gmail.com


Deliverables:

GitHub repository link
A short explanation (Loom 3–5 min OR text) describing:
how AI was used
prompts used
what was edited manually


AI Prompts Used (improved, copy-paste friendly)
Prompt 1 — Design upgrade
Improve this single-file HTML landing page for an appliance repair company in the US.
Keep the layout: header nav, services, process/how it works, booking form, footer.
Make the design look modern, professional, and clean. Use subtle depth, better spacing, and consistent typography.
Keep it responsive and accessible. Avoid gimmicky visuals.

Prompt 2 — Animation (tasteful)
Add lightweight animations: hover transitions, soft button effects, and scroll-reveal for sections.
Keep performance high and respect prefers-reduced-motion.
No aggressive motion, no distracting effects.

Prompt 3 — Copy rewrite (formal English)
Rewrite the page text in formal American English suitable for a real business.
Keep the tone professional and clear.
Remove casual wording and avoid repeating the same message more than twice.

Prompt 4 — Form validation (client-side)
Implement client-side validation for name, US phone number, and issue description.
Show inline errors, focus the first invalid field, and show a success state on valid submission.

Prompt 5 — Real email delivery
Replace the “demo success only” behavior with real email delivery.
Use a serverless endpoint suitable for Vercel deployment (/api/contact).
Validate again on the server side, protect secrets with environment variables, and return clean JSON responses.

Prompt 6 — Packaging & handoff

Prepare a GitHub-ready project structure and provide a ZIP archive.
Include README.md, .env.example, and REPORT.md explaining AI usage and manual edits.
