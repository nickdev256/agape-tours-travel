const express = require("express");

const {
  subscribe,
  getSubscribers
} = require("../controllers/newsletterController");

const router = express.Router();

// Public
router.post("/subscribe", subscribe);

// Admin
router.get("/", getSubscribers);

module.exports = router;