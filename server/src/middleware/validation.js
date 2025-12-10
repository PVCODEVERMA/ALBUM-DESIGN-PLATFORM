
import { body, param, query, validationResult } from 'express-validator';

// Validation error handler
const validate = (validations) => {
  return async (req, res, next) => {
    // Run all validations
    await Promise.all(validations.map(validation => validation.run(req)));

    // Check for errors
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    // Format errors
    const extractedErrors = errors.array().map(err => ({
      field: err.path,
      message: err.msg,
      value: err.value
    }));

    return res.status(400).json({
      success: false,
      error: 'Validation Error',
      details: extractedErrors
    });
  };
};

// User validation rules
export const validateRegister = validate([
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2-50 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase, one lowercase, and one number'),
  
  body('role')
    .optional()
    .isIn(['client', 'editor', 'admin']).withMessage('Invalid role'),
  
  body('phone')
    .optional()
    .matches(/^[+]?[\d\s\-\(\)]+$/).withMessage('Invalid phone number')
]);

export const validateLogin = validate([
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  
  body('password')
    .notEmpty().withMessage('Password is required')
]);

// export const validateUpdateProfile = validate([
//   body('name')
//     .optional()
//     .trim()
//     .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2-50 characters'),
  
//   body('phone')
//     .optional()
//     .matches(/^[+]?[\d\s\-\(\)]+$/).withMessage('Invalid phone number'),
  
//   body('bio')
//     .optional()
//     .trim()
//     .isLength({ max: 500 }).withMessage('Bio cannot exceed 500 characters'),
  
//   body('location')
//     .optional()
//     .trim()
//     .isLength({ max: 100 }).withMessage('Location cannot exceed 100 characters'),
  
//   body('company')
//     .optional()
//     .trim()
//     .isLength({ max: 100 }).withMessage('Company name cannot exceed 100 characters')
// ]);

// Album validation rules
export const validateCreateAlbum = validate([
  body('title')
    .trim()
    .notEmpty().withMessage('Album title is required')
    .isLength({ min: 2, max: 100 }).withMessage('Title must be between 2-100 characters'),
  
  body('designMode')
    .isIn(['automated', 'manual']).withMessage('Design mode must be automated or manual'),
  
  body('size')
    .optional()
    .isIn(['10x10', '12x12', '11x14', '14x11']).withMessage('Invalid album size'),
  
  body('pageCount')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Page count must be between 1-100'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  
  body('templateId')
    .optional()
    .isMongoId().withMessage('Invalid template ID')
]);

export const validateUpdateAlbum = validate([
  body('title')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Title must be between 2-100 characters'),
  
  body('status')
    .optional()
    .isIn(['draft', 'in-review', 'approved', 'completed', 'archived'])
    .withMessage('Invalid status'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters')
]);

// Comment validation
export const validateComment = validate([
  body('text')
    .trim()
    .notEmpty().withMessage('Comment text is required')
    .isLength({ min: 1, max: 500 }).withMessage('Comment must be between 1-500 characters'),
  
  body('pageNumber')
    .optional()
    .isInt({ min: 1 }).withMessage('Page number must be a positive integer'),
  
  body('x')
    .optional()
    .isFloat().withMessage('X coordinate must be a number'),
  
  body('y')
    .optional()
    .isFloat().withMessage('Y coordinate must be a number')
]);

// Query validation for pagination
export const validatePagination = validate([
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer')
    .toInt(),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1-100')
    .toInt(),
  
  query('search')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Search query cannot exceed 100 characters'),
  
  query('sort')
    .optional()
    .isIn(['newest', 'oldest', 'title', 'status']).withMessage('Invalid sort option'),
  
  query('status')
    .optional()
    .isIn(['draft', 'in-review', 'approved', 'completed', 'archived'])
    .withMessage('Invalid status filter')
]);

// File upload validation
export const validateFileUpload = validate([
  body().custom((value, { req }) => {
    if (!req.files || req.files.length === 0) {
      throw new Error('No files uploaded');
    }
    return true;
  })
]);

// MongoDB ID validation
export const validateId = validate([
  param('id')
    .notEmpty().withMessage('ID is required')
    .isMongoId().withMessage('Invalid ID format')
]);

// Password reset validation
export const validateResetPassword = validate([
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase, one lowercase, and one number'),
  
  body('confirmPassword')
    .notEmpty().withMessage('Confirm password is required')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    })
]);

// Email validation
export const validateEmail = validate([
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email')
]);


// server/middleware/validation.js (Add these to existing file)

// Template validation rules
export const validateCreateTemplate = validate([
  body('name')
    .trim()
    .notEmpty().withMessage('Template name is required')
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
  
  body('category')
    .isIn(['wedding', 'portfolio', 'event', 'travel', 'family', 'corporate', 'baby', 'anniversary'])
    .withMessage('Invalid category'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  
  body('size')
    .isIn(['10x10', '12x12', '11x14', '14x11'])
    .withMessage('Invalid album size'),
  
  body('pageCount')
    .isInt({ min: 1, max: 100 }).withMessage('Page count must be between 1-100'),
  
  body('imageCapacity')
    .isInt({ min: 1 }).withMessage('Image capacity must be at least 1'),
  
  body('layout')
    .isIn(['grid', 'collage', 'storyboard', 'full-page', 'mixed'])
    .withMessage('Invalid layout type'),
  
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  
  body('isFree')
    .optional()
    .isBoolean().withMessage('isFree must be a boolean'),
  
  body('isFeatured')
    .optional()
    .isBoolean().withMessage('isFeatured must be a boolean'),
  
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array'),
  
  body('features')
    .optional()
    .isArray().withMessage('Features must be an array')
]);

export const validateUpdateTemplate = validate([
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 }).withMessage('Name must be between 2-100 characters'),
  
  body('category')
    .optional()
    .isIn(['wedding', 'portfolio', 'event', 'travel', 'family', 'corporate', 'baby', 'anniversary'])
    .withMessage('Invalid category'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  
  body('size')
    .optional()
    .isIn(['10x10', '12x12', '11x14', '14x11'])
    .withMessage('Invalid album size'),
  
  body('pageCount')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Page count must be between 1-100'),
  
  body('imageCapacity')
    .optional()
    .isInt({ min: 1 }).withMessage('Image capacity must be at least 1'),
  
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  
  body('isFree')
    .optional()
    .isBoolean().withMessage('isFree must be a boolean'),
  
  body('isFeatured')
    .optional()
    .isBoolean().withMessage('isFeatured must be a boolean'),
  
  body('isActive')
    .optional()
    .isBoolean().withMessage('isActive must be a boolean'),
  
  body('tags')
    .optional()
    .isArray().withMessage('Tags must be an array')
]);

export const validateRating = validate([
  body('rating')
    .isFloat({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
]);


// server/middleware/validation.js (Add these)

// User validation rules
export const validateUpdateProfile = validate([
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2-50 characters'),
  
  body('phone')
    .optional()
    .matches(/^[+]?[\d\s\-\(\)]{10,}$/).withMessage('Invalid phone number'),
  
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Company name cannot exceed 100 characters'),
  
  body('location')
    .optional()
    .trim()
    .isLength({ max: 100 }).withMessage('Location cannot exceed 100 characters'),
  
  body('bio')
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage('Bio cannot exceed 500 characters')
]);

export const validateUpdatePreferences = validate([
  body('theme')
    .optional()
    .isIn(['light', 'dark', 'auto']).withMessage('Invalid theme'),
  
  body('notifications.email')
    .optional()
    .isBoolean().withMessage('Email notifications must be boolean'),
  
  body('notifications.push')
    .optional()
    .isBoolean().withMessage('Push notifications must be boolean')
]);

export const validateUpdateSubscription = validate([
  body('plan')
    .isIn(['free', 'basic', 'pro', 'enterprise']).withMessage('Invalid plan')
]);

export const validateUpdateRole = validate([
  body('role')
    .isIn(['client', 'editor', 'admin']).withMessage('Invalid role')
]);

export const validateSearchQuery = validate([
  query('q')
    .trim()
    .notEmpty().withMessage('Search query is required')
    .isLength({ min: 2 }).withMessage('Search query must be at least 2 characters'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1-100')
    .toInt()
]);

// Export validation middleware
export default {
  validateRegister,
  validateLogin,
  validateUpdateProfile,
  validateCreateAlbum,
  validateUpdateAlbum,
  validateComment,
  validatePagination,
  validateFileUpload,
  validateId,
  validateResetPassword,
  validateEmail
};