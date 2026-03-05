# Revive&Chill Landing

Static landing page (`public/index.html`) + serverless email endpoint (`api/contact.js`).

## Preview the UI
Open `public/index.html` in your browser.

> Note: email delivery works only when deployed (e.g., Vercel) because the form posts to `/api/contact`.

## Deploy on Vercel (for real email)
1) Push this repo to GitHub.
2) Import the repo in Vercel.
3) Add environment variables (see `.env.example`).
4) Deploy.

## Email delivery
The form submits to `/api/contact`, which sends an email via SMTP using Nodemailer.
