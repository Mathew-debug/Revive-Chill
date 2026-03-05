const nodemailer = require("nodemailer");

function normalizeDigits(s) {
  return (s || "").replace(/\D/g, "");
}

function isValidUSPhone(raw) {
  const d = normalizeDigits(raw);
  return d.length === 10 || (d.length === 11 && d.startsWith("1"));
}

function isValidName(name) {
  const v = (name || "").trim();
  if (v.length < 2 || v.length > 60) return false;
  return /^[A-Za-zÀ-ž'’\-\s]+$/.test(v);
}

function isValidIssue(issue) {
  return ((issue || "").trim().length >= 10);
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { name, phone, issue } = req.body || {};

    if (!isValidName(name) || !isValidUSPhone(phone) || !isValidIssue(issue)) {
      return res.status(400).json({ error: "Invalid form data." });
    }

    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      FROM_EMAIL,
      TO_EMAIL
    } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !TO_EMAIL) {
      return res.status(500).json({ error: "Email service is not configured." });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    });

    const ip =
      (req.headers["x-forwarded-for"] || "").toString().split(",")[0].trim() ||
      req.socket?.remoteAddress ||
      "unknown";

    const ua = (req.headers["user-agent"] || "").toString();

    const subject = `New service request — Revive&Chill (${new Date().toLocaleString("en-US")})`;

    const text =
`New service request

Name: ${name}
Phone: ${phone}

Issue:
${issue}

Meta:
IP: ${ip}
User-Agent: ${ua}
`;

    await transporter.sendMail({
      from: FROM_EMAIL || SMTP_USER,
      to: TO_EMAIL,
      replyTo: SMTP_USER,
      subject,
      text
    });

    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "Failed to send email." });
  }
};
