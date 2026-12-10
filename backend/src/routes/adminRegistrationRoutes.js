const express = require("express");
const crypto = require("node:crypto");
const nodemailer = require("nodemailer");

const supabase = require("../config/supabase");

const router = express.Router();

const CODE_LIFETIME_MS = 10 * 60 * 1000;
const RESEND_WAIT_MS = 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_REQUESTS_PER_HOUR = 10;

// For local development. Codes are lost when the backend restarts.
const pendingCodes = new Map();
const requestCounts = new Map();
const sendingEmails = new Set();
const codeSecret = crypto.randomBytes(32);

const mailer = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_APP_PASSWORD,
  },
});

function normalizeEmail(value) {
  return typeof value === "string"
    ? value.trim().toLowerCase()
    : "";
}

function validEmail(email) {
  return (
    email.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function codeDigest(requestId, email, code) {
  return crypto
    .createHmac("sha256", codeSecret)
    .update(`${requestId}:${email}:${code}`)
    .digest();
}

function clearExpiredEntries() {
  const now = Date.now();

  for (const [id, entry] of pendingCodes) {
    if (entry.expiresAt <= now) {
      pendingCodes.delete(id);
    }
  }

  for (const [key, entry] of requestCounts) {
    if (entry.resetAt <= now) {
      requestCounts.delete(key);
    }
  }
}

function countFor(key) {
  const entry = requestCounts.get(key);

  if (!entry || entry.resetAt <= Date.now()) {
    return 0;
  }

  return entry.count;
}

function recordRequest(key) {
  const now = Date.now();
  const entry = requestCounts.get(key);

  if (!entry || entry.resetAt <= now) {
    requestCounts.set(key, {
      count: 1,
      resetAt: now + 60 * 60 * 1000,
    });
    return;
  }

  entry.count += 1;
}

/*
  POST /api/admin-registration/send-code
  Sends a six-digit verification code using Gmail.
  Also handles "Send a new code" from the registration page.
*/
router.post("/send-code", async (req, res) => {
  clearExpiredEntries();

  const email = normalizeEmail(req.body?.email);

  if (!validEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid email address.",
    });
  }

  if (!process.env.SMTP_USER || !process.env.SMTP_APP_PASSWORD) {
    console.error("Gmail SMTP credentials are missing.");

    return res.status(503).json({
      success: false,
      message: "Email service is not configured yet.",
    });
  }

  const now = Date.now();

  const existing = [...pendingCodes.values()].find(
    (entry) => entry.email === email
  );

  if (existing && now - existing.sentAt < RESEND_WAIT_MS) {
    return res.status(429).json({
      success: false,
      message: "Please wait one minute before requesting another code.",
    });
  }

  if (sendingEmails.has(email)) {
    return res.status(429).json({
      success: false,
      message: "A code is already being sent. Please wait.",
    });
  }

  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const emailRateKey = `email:${email}`;
  const ipRateKey = `ip:${ip}`;

  if (
    countFor(emailRateKey) >= MAX_REQUESTS_PER_HOUR ||
    countFor(ipRateKey) >= MAX_REQUESTS_PER_HOUR
  ) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  }

  recordRequest(emailRateKey);
  recordRequest(ipRateKey);
  sendingEmails.add(email);

  const requestId = crypto.randomUUID();

  const code = crypto
    .randomInt(0, 1_000_000)
    .toString()
    .padStart(6, "0");

  try {
    await mailer.sendMail({
      from: {
        name: "Agape Tours & Travels",
        address: process.env.SMTP_USER,
      },
      to: email,
      subject: "Your Agape CMS verification code",
      text:
        `Your verification code is ${code}.\n\n` +
        "This code expires in 10 minutes. " +
        "If you did not request an account, ignore this email.",
      html:
        "<h2>Verify your email</h2>" +
        "<p>Enter this code on the Agape Tours &amp; Travels " +
        "CMS registration page:</p>" +
        `<p style="font-size:28px;font-weight:bold;letter-spacing:4px;">${code}</p>` +
        "<p>This code expires in 10 minutes.</p>",
    });

    // The most recently sent code replaces earlier codes for this email.
    for (const [id, entry] of pendingCodes) {
      if (entry.email === email) {
        pendingCodes.delete(id);
      }
    }

    const sentAt = Date.now();

    pendingCodes.set(requestId, {
      email,
      digest: codeDigest(requestId, email, code),
      sentAt,
      expiresAt: sentAt + CODE_LIFETIME_MS,
      attempts: 0,
      busy: false,
    });

    return res.json({
      success: true,
      requestId,
      message: "A verification code has been sent.",
    });
  } catch (error) {
    console.error("Unable to send registration email:", error);

    return res.status(502).json({
      success: false,
      message: "Unable to send the code. Check the email settings.",
    });
  } finally {
    sendingEmails.delete(email);
  }
});

/*
  POST /api/admin-registration/verify
  Checks the code, creates the Supabase Auth user, then adds
  a pending CMS record. Pending accounts cannot enter the CMS.
*/
router.post("/verify", async (req, res) => {
  clearExpiredEntries();

  const email = normalizeEmail(req.body?.email);
  const { requestId, code, password } = req.body || {};

  if (
    !validEmail(email) ||
    typeof requestId !== "string" ||
    typeof code !== "string" ||
    !/^\d{6}$/.test(code) ||
    typeof password !== "string" ||
    password.length < 12
  ) {
    return res.status(400).json({
      success: false,
      message:
        "Enter a valid code and a password of at least 12 characters.",
    });
  }

  const entry = pendingCodes.get(requestId);

  if (!entry || entry.email !== email) {
    return res.status(400).json({
      success: false,
      message: "Code expired or invalid. Request a new code.",
    });
  }

  if (entry.busy) {
    return res.status(409).json({
      success: false,
      message: "Verification is already in progress.",
    });
  }

  entry.attempts += 1;

  if (entry.attempts > MAX_ATTEMPTS) {
    pendingCodes.delete(requestId);

    return res.status(429).json({
      success: false,
      message: "Too many attempts. Request a new code.",
    });
  }

  const suppliedDigest = codeDigest(requestId, email, code);

  if (!crypto.timingSafeEqual(entry.digest, suppliedDigest)) {
    return res.status(400).json({
      success: false,
      message: "Incorrect code. Please try again.",
    });
  }

  entry.busy = true;

  try {
    // Only the backend uses the Supabase service role key.
    // The email has already been verified through our Gmail OTP.
    const { data: created, error: createError } =
      await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });

    if (createError) {
      console.error("Unable to create verified account:", createError);

      return res.status(409).json({
        success: false,
        message:
          createError.code === "email_exists"
            ? "This email already has an account. Please sign in instead."
            : "Unable to create your account. Please try again.",
      });
    }

    const userId = created?.user?.id;

    if (!userId) {
      throw new Error("Supabase did not return a user ID.");
    }

    const { error: pendingError } = await supabase
      .from("cms_admins")
      .insert({
        user_id: userId,
        status: "pending",
      });

    if (pendingError) {
      console.error("Unable to save pending CMS account:", pendingError);

      // Undo the newly created Auth user so registration can be retried.
      const { error: deleteError } =
        await supabase.auth.admin.deleteUser(userId);

      if (deleteError) {
        console.error(
          "Unable to undo incomplete registration:",
          deleteError
        );
      }

      return res.status(500).json({
        success: false,
        message:
          "Unable to complete registration. Please try again.",
      });
    }

    pendingCodes.delete(requestId);

    return res.status(201).json({
      success: true,
      message:
        "Email verified. Your CMS account is pending approval.",
    });
  } catch (error) {
    console.error("Registration verification error:", error);

    return res.status(500).json({
      success: false,
      message:
        "Unable to complete registration. Please try again.",
    });
  } finally {
    entry.busy = false;
  }
});

module.exports = router;