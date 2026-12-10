const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");

const router = express.Router();

router.get("/me", requireAdmin, (req, res) => {
  res.json({
    success: true,
    admin: req.admin,
  });
});

module.exports = router;