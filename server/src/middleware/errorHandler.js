class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

// MongoDB duplicate key error
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `Duplicate field value: ${value}. Please use another value for ${field}.`;
  return new ErrorResponse(message, 400);
};

// MongoDB validation error
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map(el => el.message);
  const message = `Invalid input data: ${errors.join('. ')}`;
  return new ErrorResponse(message, 400);
};

// JWT errors
const handleJWTError = () => 
  new ErrorResponse('Invalid token. Please log in again.', 401);

const handleJWTExpiredError = () => 
  new ErrorResponse('Your token has expired. Please log in again.', 401);

// Cloudinary errors
const handleCloudinaryError = (err) => {
  let message = 'Image upload failed';
  if (err.message.includes('File size too large')) {
    message = 'File size too large. Maximum size is 50MB';
  } else if (err.message.includes('Invalid image file')) {
    message = 'Invalid image format. Supported formats: JPEG, PNG, GIF, WEBP, HEIC';
  }
  return new ErrorResponse(message, 400);
};

// Multer errors
const handleMulterError = (err) => {
  let message = 'File upload error';
  if (err.code === 'LIMIT_FILE_SIZE') {
    message = 'File size too large. Maximum size is 50MB';
  } else if (err.code === 'LIMIT_FILE_COUNT') {
    message = 'Too many files. Maximum is 50 files';
  } else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    message = 'Unexpected field in upload';
  }
  return new ErrorResponse(message, 400);
};

// Main error handler middleware
export const errorHandler = (err, req, res, next) => {
  console.error(' Error:', {
    name: err.name,
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method,
    ip: req.ip,
    timestamp: new Date().toISOString()
  });

  // Default error response
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';
  err.message = err.message || 'Something went wrong';

  // Send different responses based on environment
  if (process.env.NODE_ENV === 'development') {
    // Development: Send full error details
    res.status(err.statusCode).json({
      success: false,
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack
    });
  } else {
    // Production: Send limited error details

    // MongoDB duplicate key error
    if (err.code === 11000) {
      const error = handleDuplicateKeyError(err);
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    // MongoDB validation error
    if (err.name === 'ValidationError') {
      const error = handleValidationError(err);
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    // JWT errors
    if (err.name === 'JsonWebTokenError') {
      const error = handleJWTError();
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    if (err.name === 'TokenExpiredError') {
      const error = handleJWTExpiredError();
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    // Cloudinary errors
    if (err.name === 'CloudinaryError') {
      const error = handleCloudinaryError(err);
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    // Multer errors
    if (err.name === 'MulterError') {
      const error = handleMulterError(err);
      return res.status(error.statusCode).json({
        success: false,
        message: error.message
      });
    }

    // Operational errors (trusted errors)
    if (err.isOperational) {
      return res.status(err.statusCode).json({
        success: false,
        message: err.message
      });
    }

    // Programming or unknown errors
    console.error(' UNEXPECTED ERROR:', err);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.'
    });
  }
};

// Async error wrapper (for async functions)
export const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

// 404 Not Found handler
export const notFound = (req, res, next) => {
  const error = new ErrorResponse(`Not Found - ${req.originalUrl}`, 404);
  next(error);
};


export { ErrorResponse };