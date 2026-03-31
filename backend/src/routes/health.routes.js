const router = require("express").Router();

// Simple health endpoint to confirm the server is running.
router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

module.exports = router;

