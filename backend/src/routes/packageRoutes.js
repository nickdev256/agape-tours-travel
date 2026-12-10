const express = require("express");
const requireAdmin = require("../middleware/requireAdmin");

const {
  getPackages,
  getAdminPackages,
  createPackage,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");

const router = express.Router();

router.get("/", getPackages);
router.get("/admin", requireAdmin, getAdminPackages);
router.post("/", requireAdmin, createPackage);
router.put("/:id", requireAdmin, updatePackage);
router.delete("/:id", requireAdmin, deletePackage);

module.exports = router;