
import Template from '../models/Template.js';
import { catchAsync } from '../middleware/errorHandler.js';

// @desc    Get all templates
// @route   GET /api/templates
// @access  Public
export const getTemplates = catchAsync(async (req, res) => {
  const { 
    category, 
    search, 
    page = 1, 
    limit = 12,
    sortBy = 'popular',
    minPrice,
    maxPrice,
    minPages,
    maxPages
  } = req.query;
  
  let query = { isActive: true };
  
  // Filter by category
  if (category) {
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
    query.category = category;
  }
  
  // Search functionality
  if (search && search.trim().length >= 2) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { tags: { $regex: search, $options: 'i' } }
    ];
  }
  
  // Price filter
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }
  
  // Page count filter
  if (minPages || maxPages) {
    query.pageCount = {};
    if (minPages) query.pageCount.$gte = parseInt(minPages);
    if (maxPages) query.pageCount.$lte = parseInt(maxPages);
  }

  // Build sort options
  let sortOptions = {};
  switch(sortBy) {
    case 'newest':
      sortOptions = { createdAt: -1 };
      break;
    case 'oldest':
      sortOptions = { createdAt: 1 };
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
    case 'name':
      sortOptions = { name: 1 };
      break;
    case 'popular':
    default:
      sortOptions = { downloads: -1, rating: -1 };
  }

  const skip = (page - 1) * limit;
  
  const templates = await Template.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Template.countDocuments(query);

  // Get metadata for filters
  const metadata = {
    categories: await Template.distinct('category', { isActive: true }),
    minPrice: await Template.findOne({ isActive: true }).sort({ price: 1 }).select('price'),
    maxPrice: await Template.findOne({ isActive: true }).sort({ price: -1 }).select('price'),
    minPages: await Template.findOne({ isActive: true }).sort({ pageCount: 1 }).select('pageCount'),
    maxPages: await Template.findOne({ isActive: true }).sort({ pageCount: -1 }).select('pageCount')
  };

  res.json({
    success: true,
    count: templates.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: parseInt(page),
    templates,
    metadata
  });
});

// @desc    Get single template
// @route   GET /api/templates/:id
// @access  Public
export const getTemplate = catchAsync(async (req, res) => {
  const template = await Template.findById(req.params.id);

  if (!template) {
    return res.status(404).json({
      success: false,
      error: 'Template not found'
    });
  }

  // Increment views
  template.views = (template.views || 0) + 1;
  await template.save();

  res.json({
    success: true,
    template
  });
});

// @desc    Create template (Admin only)
// @route   POST /api/templates
// @access  Private/Admin
export const createTemplate = catchAsync(async (req, res) => {
  // Set default values
  const templateData = {
    ...req.body,
    createdBy: req.user.id,
    lastUpdatedBy: req.user.id,
    isActive: true,
    downloads: 0,
    views: 0,
    rating: 0,
    ratingsCount: 0,
    usageCount: 0
  };

  const template = await Template.create(templateData);

  res.status(201).json({
    success: true,
    message: 'Template created successfully',
    template
  });
});

// @desc    Update template (Admin only)
// @route   PUT /api/templates/:id
// @access  Private/Admin
export const updateTemplate = catchAsync(async (req, res) => {
  const template = await Template.findByIdAndUpdate(
    req.params.id,
    {
      ...req.body,
      lastUpdatedBy: req.user.id,
      updatedAt: Date.now()
    },
    { new: true, runValidators: true }
  );

  if (!template) {
    return res.status(404).json({
      success: false,
      error: 'Template not found'
    });
  }

  res.json({
    success: true,
    message: 'Template updated successfully',
    template
  });
});

// @desc    Delete template (Admin only)
// @route   DELETE /api/templates/:id
// @access  Private/Admin
export const deleteTemplate = catchAsync(async (req, res) => {
  const template = await Template.findByIdAndUpdate(
    req.params.id,
    { isActive: false },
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
    message: 'Template deleted successfully'
  });
});

// @desc    Add rating to template
// @route   POST /api/templates/:id/rating
// @access  Private
export const addRating = catchAsync(async (req, res) => {
  const { rating } = req.body;
  
  if (rating < 1 || rating > 5) {
    return res.status(400).json({
      success: false,
      error: 'Rating must be between 1 and 5'
    });
  }

  const template = await Template.findById(req.params.id);

  if (!template) {
    return res.status(404).json({
      success: false,
      error: 'Template not found'
    });
  }

  // Calculate new average rating
  const newTotalRating = (template.rating * template.ratingsCount) + rating;
  const newRatingsCount = template.ratingsCount + 1;
  const newAverageRating = newTotalRating / newRatingsCount;

  // Update template
  template.rating = newAverageRating;
  template.ratingsCount = newRatingsCount;
  await template.save();

  res.json({
    success: true,
    message: 'Rating added successfully',
    averageRating: template.rating,
    ratingsCount: template.ratingsCount
  });
});

// @desc    Get featured templates
// @route   GET /api/templates/featured
// @access  Public
export const getFeaturedTemplates = catchAsync(async (req, res) => {
  const templates = await Template.find({
    isFeatured: true,
    isActive: true
  })
  .sort({ rating: -1, downloads: -1 })
  .limit(8);

  res.json({
    success: true,
    count: templates.length,
    templates
  });
});

// @desc    Get popular templates
// @route   GET /api/templates/popular
// @access  Public
export const getPopularTemplates = catchAsync(async (req, res) => {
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
});

// @desc    Get templates by category
// @route   GET /api/templates/category/:category
// @access  Public
export const getTemplatesByCategory = catchAsync(async (req, res) => {
  const { category } = req.params;
  const { limit = 12 } = req.query;
  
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
    isActive: true
  })
  .limit(parseInt(limit))
  .sort({ rating: -1, downloads: -1 });
  
  res.json({
    success: true,
    count: templates.length,
    templates
  });
});

// @desc    Get similar templates
// @route   GET /api/templates/:id/similar
// @access  Public
export const getSimilarTemplates = catchAsync(async (req, res) => {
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
  .sort({ rating: -1, downloads: -1 });
  
  res.json({
    success: true,
    count: similarTemplates.length,
    templates: similarTemplates
  });
});

// @desc    Increment download count
// @route   POST /api/templates/:id/download
// @access  Public
export const incrementDownloadCount = catchAsync(async (req, res) => {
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
});

// @desc    Search templates
// @route   GET /api/templates/search
// @access  Public
export const searchTemplates = catchAsync(async (req, res) => {
  const { q, page = 1, limit = 12 } = req.query;
  
  if (!q || q.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Search query must be at least 2 characters'
    });
  }
  
  // Create text search index (ensure this is created in MongoDB)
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
  .select('name category price rating')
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
});

// @desc    Get template statistics (admin only)
// @route   GET /api/templates/stats/overview
// @access  Private/Admin
export const getTemplateStats = catchAsync(async (req, res) => {
  // Total templates by category
  const categoryStats = await Template.aggregate([
    { $match: { isActive: true } },
    { $group: {
        _id: '$category',
        count: { $sum: 1 },
        totalDownloads: { $sum: '$downloads' },
        totalUsage: { $sum: '$usageCount' },
        avgRating: { $avg: '$rating' },
        totalRevenue: { $sum: { $multiply: ['$price', '$usageCount'] } }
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
        totalUsage: { $sum: '$usageCount' },
        featuredCount: { 
          $sum: { $cond: [{ $eq: ['$isFeatured', true] }, 1, 0] }
        },
        freeCount: { 
          $sum: { $cond: [{ $eq: ['$isFree', true] }, 1, 0] }
        },
        paidCount: { 
          $sum: { $cond: [{ $eq: ['$isFree', false] }, 1, 0] }
        },
        totalRevenue: { 
          $sum: { $multiply: ['$price', '$usageCount'] }
        }
      }
    }
  ]);
  
  // Monthly download trend (last 6 months)
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
  
  const monthlyStats = await Template.aggregate([
    { 
      $match: { 
        isActive: true,
        updatedAt: { $gte: sixMonthsAgo }
      }
    },
    { 
      $group: {
        _id: { 
          year: { $year: '$updatedAt' },
          month: { $month: '$updatedAt' }
        },
        downloads: { $sum: '$downloads' },
        newTemplates: { $sum: 1 },
        revenue: { $sum: { $multiply: ['$price', '$usageCount'] } }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    { $limit: 6 }
  ]);
  
  // Format monthly stats
  const formattedMonthlyStats = monthlyStats.map(stat => ({
    month: `${stat._id.year}-${String(stat._id.month).padStart(2, '0')}`,
    downloads: stat.downloads,
    newTemplates: stat.newTemplates,
    revenue: stat.revenue || 0
  }));
  
  res.json({
    success: true,
    stats: {
      categoryStats,
      overallStats: overallStats[0] || {},
      monthlyStats: formattedMonthlyStats
    }
  });
});