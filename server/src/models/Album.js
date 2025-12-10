
import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: [true, 'Please provide comment text'],
    trim: true,
    maxlength: [500, 'Comment cannot exceed 500 characters']
  },
  x: Number,
  y: Number,
  pageNumber: Number,
  replies: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now }
});

const ImageSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  cloudinaryId: {
    type: String,
    required: true
  },
  filename: String,
  originalName: String,
  size: Number, // in bytes
  format: String,
  width: Number,
  height: Number,
  pageNumber: {
    type: Number,
    default: 1
  },
  position: {
    x: { type: Number, default: 0 },
    y: { type: Number, default: 0 }
  },
  rotation: { type: Number, default: 0 },
  scale: { type: Number, default: 1 },
  metadata: mongoose.Schema.Types.Mixed
});

const PageSchema = new mongoose.Schema({
  pageNumber: {
    type: Number,
    required: true
  },
  layout: {
    type: String,
    enum: ['single', 'collage', 'grid', 'full'],
    default: 'single'
  },
  background: {
    type: String,
    default: '#FFFFFF'
  },
  images: [ImageSchema],
  texts: [{
    content: String,
    fontFamily: String,
    fontSize: Number,
    color: String,
    position: { x: Number, y: Number },
    rotation: Number
  }],
  elements: mongoose.Schema.Types.Mixed
});

const AlbumSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide album title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  editorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // Design Mode
  designMode: {
    type: String,
    enum: ['automated', 'manual'],
    default: 'automated'
  },
  
  // Template Reference (for automated albums)
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Template'
  },
  
  // Album Specifications
  size: {
    type: String,
    enum: ['10x10', '12x12', '11x14', '14x11'],
    default: '12x12'
  },
  
  pageCount: {
    type: Number,
    default: 20,
    min: [1, 'Album must have at least 1 page'],
    max: [100, 'Album cannot exceed 100 pages']
  },
  
  // Images
  images: [ImageSchema],
  
  // Pages (for manual design)
  pages: [PageSchema],
  
  // Status & Workflow
  status: {
    type: String,
    enum: ['draft', 'in-review', 'approved', 'completed', 'archived'],
    default: 'draft'
  },
  
  currentRevision: {
    type: Number,
    default: 1
  },
  
  revisions: [{
    version: Number,
    changes: String,
    createdAt: { type: Date, default: Date.now },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],
  
  // Comments & Feedback
  comments: [CommentSchema],
  
  // Approval Process
  approvals: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['pending', 'approved', 'rejected'] },
    feedback: String,
    date: { type: Date, default: Date.now }
  }],
  
  // Sharing
  shareSettings: {
    isPublic: { type: Boolean, default: false },
    password: String,
    expiresAt: Date,
    allowedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  
  // Metadata
  tags: [String],
  description: String,
  coverImage: String,
  
  // Stats
  views: { type: Number, default: 0 },
  downloads: { type: Number, default: 0 },
  
  // Export Settings
  exportSettings: {
    format: { type: String, enum: ['pdf', 'jpg', 'png'], default: 'pdf' },
    quality: { type: String, default: 'high' },
    watermark: { type: Boolean, default: false }
  },
  
  // Timestamps
  deletedAt: Date
  
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for better performance
AlbumSchema.index({ clientId: 1, createdAt: -1 });
AlbumSchema.index({ status: 1 });
AlbumSchema.index({ 'shareSettings.isPublic': 1 });
AlbumSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Virtual for total images count
AlbumSchema.virtual('totalImages').get(function() {
  return this.images.length;
});

// Virtual for client details
AlbumSchema.virtual('client', {
  ref: 'User',
  localField: 'clientId',
  foreignField: '_id',
  justOne: true
});

// Virtual for editor details
AlbumSchema.virtual('editor', {
  ref: 'User',
  localField: 'editorId',
  foreignField: '_id',
  justOne: true
});

// Soft delete method
AlbumSchema.methods.softDelete = function() {
  this.deletedAt = new Date();
  return this.save();
};

// Restore method
AlbumSchema.methods.restore = function() {
  this.deletedAt = undefined;
  return this.save();
};

const Album = mongoose.model('Album', AlbumSchema);
export default Album;