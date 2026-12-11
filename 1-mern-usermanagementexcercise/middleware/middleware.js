const errorMiddleware = (err, req, res, next) => {
  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: Object.values(err.errors).map((e) => e.message),
    });
  }

  // Duplicate email error
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Email already exists",
    });
  }

  // Custom errors (400 / 404) or fallback 500
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Server Error",
    ...(err.errors && { errors: err.errors }),
  });
};

module.exports = errorMiddleware;