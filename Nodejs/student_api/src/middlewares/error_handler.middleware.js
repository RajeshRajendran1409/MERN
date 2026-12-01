const error_handler = (err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}: ${err.value}`
    });
  }

  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((value) => value.message);
    return res.status(400).json({
      success: false,
      message: messages.join(", ")
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error." : err.message
  });
};

module.exports = { error_handler };
