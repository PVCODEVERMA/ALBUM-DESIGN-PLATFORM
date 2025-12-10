
import mongoose from 'mongoose';

const TemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide template name'],
    trim: true
  },
  
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  
  category: {
    type: String,
    enum: ['wedding', 'portfolio', 'event', 'travel', 'family', 'corporate', 'baby', 'anniversary'],
    required: true
  },
  
  // Template Specifications
  size: {
    type: String,
    enum: ['10x10', '12x12', '11x14', '14x11'],
    default: '12x12'
  },
  
  pageCount: {
    type: Number,
    required: true,
    min: [1, 'Template must have at least 1 page']
  },
  
  imageCapacity: {
    type: Number,
    required: true,
    min: [1, 'Template must support at least 1 image']
  },
  
  // Layout Configuration
  layout: {
    type: String,
    enum: ['grid', 'collage', 'storyboard', 'full-page', 'mixed'],
    default: 'mixed'
  },
  
  // Pages Configuration
  pages: [{
    pageNumber: Number,
    layout: String,
    imageSlots: Number,
    textSlots: Number
  }],
  
  // Preview Images
  previewImages: [{
    url: String,
    thumbnailUrl: String,
    description: String
  }],
  
  // Design Assets
  assets: {
    coverDesign: String,
    pageBackgrounds: [String],
    fonts: [String],
    colorPalette: [String]
  },
  
  // Pricing
  price: {
    type: Number,
    default: 0
  },
  
  isFree: {
    type: Boolean,
    default: true
  },
  
  // Usage Stats
  usageCount: {
    type: Number,
    default: 0
  },
  
  downloads: {
    type: Number,
    default: 0
  },
  
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  
  ratingsCount: {
    type: Number,
    default: 0
  },
  
  // Features
  features: [{
    name: String,
    description: String,
    icon: String
  }],
  
  // Tags for search
  tags: [String],
  
  // Status
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  lastUpdatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
  
}, {
  timestamps: true
});

// Indexes
TemplateSchema.index({ category: 1, isActive: 1 });
TemplateSchema.index({ isFeatured: 1 });
TemplateSchema.index({ name: 'text', description: 'text', tags: 'text' });

// Virtual for average rating
TemplateSchema.virtual('averageRating').get(function() {
  return this.ratingsCount > 0 ? this.rating / this.ratingsCount : 0;
});

// Method to update rating
TemplateSchema.methods.addRating = function(newRating) {
  this.rating = ((this.rating * this.ratingsCount) + newRating) / (this.ratingsCount + 1);
  this.ratingsCount += 1;
  return this.save();
};

const Template = mongoose.model('Template', TemplateSchema);
export default Template;