const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const healthRoutes = require("./routes/health.routes");
const leadRoutes = require("./routes/lead.routes");
const authRoutes = require("./routes/auth.routes");
const authMiddleware = require("./middleware/auth");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

function createApp() {
  const app = express();
  const allowedOrigins = (
    process.env.CLIENT_ORIGIN || "http://localhost:5173,http://localhost:5174"
  )
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(
    cors({
      origin(origin, callback) {
        // Allow non-browser tools like curl/postman (no origin header).
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("CORS origin not allowed"));
      },
    })
  );
  app.use(express.json());
  app.use(morgan("dev"));

  // API routes (v1 prefix can be added later).
  app.use("/api", healthRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/leads", authMiddleware, leadRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };

