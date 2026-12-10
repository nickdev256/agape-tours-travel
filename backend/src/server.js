const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const contactRoutes = require("./routes/contactRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");
const destinationRoutes = require("./routes/destinationRoutes");
const packageRoutes = require("./routes/packageRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const galleryRoutes = require("./routes/galleryRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const adminRegistrationRoutes = require("./routes/adminRegistrationRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Agape Tours & Travels API is running",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Agape Tours & Travels backend is healthy",
    timestamp: new Date().toISOString(),
  });
});

function mountRoute(path, router, filename) {
  if (typeof router !== "function") {
    throw new TypeError(
      `${filename} must export an Express router with module.exports = router`
    );
  }

  app.use(path, router);
}

mountRoute("/api/auth", authRoutes, "authRoutes.js");
mountRoute("/api/bookings", bookingRoutes, "bookingRoutes.js");
mountRoute("/api/contact", contactRoutes, "contactRoutes.js");
mountRoute("/api/newsletter", newsletterRoutes, "newsletterRoutes.js");
mountRoute(
  "/api/destinations",
  destinationRoutes,
  "destinationRoutes.js"
);
mountRoute("/api/packages", packageRoutes, "packageRoutes.js");
mountRoute("/api/services", serviceRoutes, "serviceRoutes.js");
mountRoute("/api/gallery", galleryRoutes, "galleryRoutes.js");
mountRoute(
  "/api/testimonials",
  testimonialRoutes,
  "testimonialRoutes.js"
);
mountRoute(
  "/api/admin-registration",
  adminRegistrationRoutes,
  "adminRegistrationRoutes.js"
);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

app.use((error, req, res, next) => {
  console.error("Unhandled API error:", error);

  res.status(500).json({
    success: false,
    message: "An unexpected server error occurred.",
  });
});

app.listen(PORT, () => {
  console.log("========================================");
  console.log("AGAPE TOURS & TRAVELS BACKEND");
  console.log(`Server running on: http://localhost:${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log("========================================");
});