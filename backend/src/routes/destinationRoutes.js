const express = require("express");

const {
  getDestinations,
  getDestinationBySlug,
} = require("../controllers/destinationController");

const router = express.Router();

router.get("/", getDestinations);
router.get("/:slug", getDestinationBySlug);

module.exports = router;