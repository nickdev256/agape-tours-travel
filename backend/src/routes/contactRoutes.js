const express = require("express");
const supabase = require("../config/supabase");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all contact fields.",
      });
    }

    const { error } = await supabase.from("contacts").insert({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
    });

    if (error) {
      console.error("Save contact error:", error);
      return res.status(500).json({
        success: false,
        message: "Unable to send your message right now.",
      });
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been received.",
    });
  } catch (error) {
    console.error("Contact route error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to send your message right now.",
    });
  }
});

module.exports = router;