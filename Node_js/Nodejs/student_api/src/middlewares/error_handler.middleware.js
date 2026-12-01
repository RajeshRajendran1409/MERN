const multer = require("multer");

const error_handler = (err, req, res, next) => {

  if (err instanceof multer.MulterError) {

    return res.status(400).json({

      success: false,

      message: err.message

    });

  }

  if (err.name === "CastError") {

    return res.status(400).json({

      success: false,

      message: `Invalid ${err.path}: ${err.value}`

    });

  }

  if (err.name === "ValidationError") {

    const messages = Object.values(err.errors).map((val) => val.message);

    return res.status(400).json({

      success: false,

      message: messages.join(", ")

    });

  }

  const statusCode = err.statusCode || err.status || 500;

  if (statusCode === 500) {
    console.error(err);
  }

  res.status(statusCode).json({

    success: false,

    message: statusCode === 500 ? "internal server error." : err.message

  });

};

module.exports = { error_handler };

