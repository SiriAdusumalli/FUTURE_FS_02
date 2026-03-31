// Central Express error handler (keeps controllers/routes clean).
module.exports = (err, req, res, next) => {
  // If we already sent a response, delegate to the default handler.
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal Server Error";

  console.error("API Error:", {
    message,
    statusCode,
    stack: process.env.NODE_ENV === "production" ? undefined : err.stack,
  });

  return res.status(statusCode).json({ message });
};

