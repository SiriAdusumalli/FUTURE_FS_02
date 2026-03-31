const router = require("express").Router();

// In a real app these would come from a secure store or DB.
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "password123";

router.post("/login", (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      const err = new Error("email and password are required");
      err.statusCode = 400;
      throw err;
    }

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // For this mini app, we just return a simple token-like flag.
      return res.json({ token: "dummy-admin-token" });
    }

    const err = new Error("Invalid credentials");
    err.statusCode = 401;
    throw err;
  } catch (err) {
    return next(err);
  }
});

module.exports = router;

