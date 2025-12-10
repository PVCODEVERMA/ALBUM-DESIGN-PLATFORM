
import express from 'express';
import {
  getTemplates,
  getTemplate,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  addRating
} from '../controllers/templateController.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  validateId,
  validatePagination,
  validateCreateTemplate,
  validateUpdateTemplate,
  validateRating
} from '../middleware/validation.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = express.Router();

// Public routes
router.get('/', 
  validatePagination,
  catchAsync(getTemplates)
);

router.get('/:id', 
  validateId,
  catchAsync(getTemplate)
);

// Protected routes
router.use(protect);

// Rating route (available to all authenticated users)
router.post('/:id/rating', 
  validateId,
  validateRating,
  catchAsync(addRating)
);

// Admin routes
router.use(authorize('admin'));

router.post('/', 
  validateCreateTemplate,
  catchAsync(createTemplate)
);

router.put('/:id', 
  validateId,
  validateUpdateTemplate,
  catchAsync(updateTemplate)
);

router.delete('/:id', 
  validateId,
  catchAsync(deleteTemplate)
);

// Get templates by category
router.get('/category/:category', 
  catchAsync(async (req, res) => {
    const { category } = req.params;
    const { limit = 12 } = req.query;
    
    // Validate category
    const validCategories = [
      'wedding', 'portfolio', 'event', 'travel', 
      'family', 'corporate', 'baby', 'anniversary'
    ];
    
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid category'
      });
    }
    
    const templates = await Template.find({
      category,
      isActive: true,
      isFeatured: true
    })
    .limit(parseInt(limit))
    .sort({ rating: -1, downloads: -1 });
    
    res.json({
      success: true,
      count: templates.length,
      templates
    });
  })
);

// Get featured templates
router.get('/featured/featured', 
  catchAsync(async (req, res) => {
    const templates = await Template.find({
      isFeatured: true,
      isActive: true
    })
    .limit(8)
    .sort({ rating: -1 });
    
    res.json({
      success: true,
      count: templates.length,
      templates
    });
  })
);

// Get popular templates (most downloaded)
router.get('/popular/popular', 
  catchAsync(async (req, res) => {
    const templates = await Template.find({
      isActive: true
    })
    .sort({ downloads: -1, rating: -1 })
    .limit(10);
    
    res.json({
      success: true,
      count: templates.length,
      templates
    });
  })
);

// Get similar templates
router.get('/:id/similar', 
  validateId,
  catchAsync(async (req, res) => {
    const template = await Template.findById(req.params.id);
    
    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Template not found'
      });
    }
    
    const similarTemplates = await Template.find({
      _id: { $ne: template._id },
      category: template.category,
      isActive: true
    })
    .limit(6)
    .sort({ rating: -1 });
    
    res.json({
      success: true,
      count: similarTemplates.length,
      templates: similarTemplates
    });
  })
);

// Get templates with filters
router.get('/filter/filter', 
  catchAsync(async (req, res) => {
    const { 
      categories, 
      minPages, 
      maxPages, 
      minPrice, 
      maxPrice,
      sortBy = 'popular',
      page = 1,
      limit = 12
    } = req.query;
    
    // Build query
    let query = { isActive: true };
    
    // Filter by categories
    if (categories) {
      const categoryArray = categories.split(',');
      query.category = { $in: categoryArray };
    }
    
    // Filter by page count
    if (minPages || maxPages) {
      query.pageCount = {};
      if (minPages) query.pageCount.$gte = parseInt(minPages);
      if (maxPages) query.pageCount.$lte = parseInt(maxPages);
    }
    
    // Filter by price
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }
    
    // Build sort options
    let sortOptions = {};
    switch(sortBy) {
      case 'newest':
        sortOptions = { createdAt: -1 };
        break;
      case 'price-low':
        sortOptions = { price: 1 };
        break;
      case 'price-high':
        sortOptions = { price: -1 };
        break;
      case 'rating':
        sortOptions = { rating: -1 };
        break;
      case 'popular':
      default:
        sortOptions = { downloads: -1, rating: -1 };
    }
    
    // Pagination
    const skip = (page - 1) * limit;
    
    const templates = await Template.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Template.countDocuments(query);
    
    // Get filter options for UI
    const filterOptions = {
      categories: await Template.distinct('category', { isActive: true }),
      minPages: await Template.findOne({ isActive: true }).sort({ pageCount: 1 }).select('pageCount'),
      maxPages: await Template.findOne({ isActive: true }).sort({ pageCount: -1 }).select('pageCount'),
      minPrice: await Template.findOne({ isActive: true }).sort({ price: 1 }).select('price'),
      maxPrice: await Template.findOne({ isActive: true }).sort({ price: -1 }).select('price')
    };
    
    res.json({
      success: true,
      count: templates.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      templates,
      filterOptions
    });
  })
);

// Increment download count
router.post('/:id/download', 
  validateId,
  catchAsync(async (req, res) => {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );
    
    if (!template) {
      return res.status(404).json({
        success: false,
        error: 'Template not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Download count incremented',
      downloads: template.downloads
    });
  })
);

// Get template statistics (admin only)
router.get('/stats/stats', 
  authorize('admin'),
  catchAsync(async (req, res) => {
    // Total templates by category
    const categoryStats = await Template.aggregate([
      { $match: { isActive: true } },
      { $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalDownloads: { $sum: '$downloads' },
          avgRating: { $avg: '$rating' }
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    // Overall statistics
    const overallStats = await Template.aggregate([
      { $match: { isActive: true } },
      { $group: {
          _id: null,
          totalTemplates: { $sum: 1 },
          totalDownloads: { $sum: '$downloads' },
          featuredCount: { 
            $sum: { $cond: [{ $eq: ['$isFeatured', true] }, 1, 0] }
          },
          freeCount: { 
            $sum: { $cond: [{ $eq: ['$isFree', true] }, 1, 0] }
          },
          paidCount: { 
            $sum: { $cond: [{ $eq: ['$isFree', false] }, 1, 0] }
          }
        }
      }
    ]);
    
    // Monthly download trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const monthlyStats = await Template.aggregate([
      { $match: { 
          isActive: true,
          updatedAt: { $gte: sixMonthsAgo }
        }
      },
      { $group: {
          _id: { 
            year: { $year: '$updatedAt' },
            month: { $month: '$updatedAt' }
          },
          downloads: { $sum: '$downloads' },
          newTemplates: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 6 }
    ]);
    
    res.json({
      success: true,
      stats: {
        categoryStats,
        overallStats: overallStats[0] || {},
        monthlyStats
      }
    });
  })
);

// Search templates
router.get('/search/search', 
  catchAsync(async (req, res) => {
    const { q, page = 1, limit = 12 } = req.query;
    
    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Search query must be at least 2 characters'
      });
    }
    
    const searchQuery = {
      $text: { $search: q },
      isActive: true
    };
    
    const skip = (page - 1) * limit;
    
    const templates = await Template.find(searchQuery)
      .sort({ score: { $meta: 'textScore' } })
      .skip(skip)
      .limit(parseInt(limit));
    
    const total = await Template.countDocuments(searchQuery);
    
    // Get search suggestions
    const suggestions = await Template.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { tags: { $regex: q, $options: 'i' } }
      ],
      isActive: true
    })
    .select('name category')
    .limit(5);
    
    res.json({
      success: true,
      query: q,
      count: templates.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      templates,
      suggestions
    });
  })
);

// Import Template model
import Template from '../models/Template.js';

export default router;