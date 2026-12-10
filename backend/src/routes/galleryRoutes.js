const express = require("express");
const supabase = require("../config/supabase");

const router = express.Router();

router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("gallery")
    .select("*");

  if (error) {
    console.error("Gallery error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve gallery items.",
    });
  }

  res.json({ success: true, gallery: data });
});

module.exports = router;