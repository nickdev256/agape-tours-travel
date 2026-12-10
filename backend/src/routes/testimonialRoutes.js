const express = require("express");
const supabase = require("../config/supabase");

const router = express.Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*");

  if (error) {
    console.error("Testimonials error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve testimonials.",
    });
  }

  res.json({ success: true, testimonials: data });
});

module.exports = router;