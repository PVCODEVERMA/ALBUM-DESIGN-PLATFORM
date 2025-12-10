
import Album from '../models/Album.js';
import Template from '../models/Template.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';

// @desc    Create new album
// @route   POST /api/albums
// @access  Private
export const createAlbum = async (req, res) => {
  try {
    const { title, designMode, templateId, size, pageCount, description } = req.body;

    // Create album
    const album = await Album.create({
      title,
      clientId: req.user.id,
      designMode,
      templateId,
      size: size || '12x12',
      pageCount: pageCount || 20,
      description,
      status: 'draft'
    });

    // If using template, increment usage count
    if (templateId) {
      await Template.findByIdAndUpdate(templateId, {
        $inc: { usageCount: 1 }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Album created successfully',
      album
    });

  } catch (error) {
    console.error('Create album error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Server error'
    });
  }
};

// @desc    Get all albums for user
// @route   GET /api/albums
// @access  Private
export const getAlbums = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    
    // Build query
    let query = { clientId: req.user.id };
    
    // Filter by status
    if (status) {
      query.status = status;
    }
    
    // Search functionality
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    // Pagination
    const skip = (page - 1) * limit;
    
    const albums = await Album.find(query)
      .populate('templateId', 'name category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Album.countDocuments(query);

    res.json({
      success: true,
      count: albums.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      albums
    });

  } catch (error) {
    console.error('Get albums error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Get single album
// @route   GET /api/albums/:id
// @access  Private
export const getAlbum = async (req, res) => {
  try {
    const album = await Album.findById(req.params.id)
      .populate('clientId', 'name email avatar')
      .populate('editorId', 'name email avatar')
      .populate('templateId', 'name category layout')
      .populate('comments.userId', 'name avatar');

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Check ownership
    if (album.clientId._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this album'
      });
    }

    res.json({
      success: true,
      album
    });

  } catch (error) {
    console.error('Get album error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Update album
// @route   PUT /api/albums/:id
// @access  Private
export const updateAlbum = async (req, res) => {
  try {
    const { title, description, status, pages, images } = req.body;
    
    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Check ownership
    if (album.clientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this album'
      });
    }

    // Update fields
    if (title) album.title = title;
    if (description) album.description = description;
    if (status) album.status = status;
    if (pages) album.pages = pages;
    if (images) album.images = images;

    // Add to revisions if major update
    if (pages || images) {
      album.currentRevision += 1;
      album.revisions.push({
        version: album.currentRevision,
        changes: 'Manual design update',
        createdBy: req.user.id,
        createdAt: new Date()
      });
    }

    await album.save();

    res.json({
      success: true,
      message: 'Album updated successfully',
      album
    });

  } catch (error) {
    console.error('Update album error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Delete album
// @route   DELETE /api/albums/:id
// @access  Private
export const deleteAlbum = async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Check ownership
    if (album.clientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this album'
      });
    }

    // Delete images from Cloudinary
    for (const image of album.images) {
      if (image.cloudinaryId) {
        await deleteFromCloudinary(image.cloudinaryId);
      }
    }

    // Soft delete
    await album.softDelete();

    res.json({
      success: true,
      message: 'Album deleted successfully'
    });

  } catch (error) {
    console.error('Delete album error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Upload images to album
// @route   POST /api/albums/:id/upload
// @access  Private
export const uploadImages = async (req, res) => {
  try {
    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Check ownership
    if (album.clientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to upload to this album'
      });
    }

    const files = req.files;
    
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No files uploaded'
      });
    }

    const uploadedImages = [];

    // Upload each file to Cloudinary
    for (const file of files) {
      try {
        const uploadResult = await uploadToCloudinary(
          file.buffer,
          `picera-albums/${album._id}`,
          'image'
        );

        uploadedImages.push({
          url: uploadResult.url,
          cloudinaryId: uploadResult.public_id,
          filename: file.originalname,
          originalName: file.originalname,
          size: file.size,
          format: uploadResult.format,
          width: uploadResult.width,
          height: uploadResult.height
        });

      } catch (uploadError) {
        console.error('Cloudinary upload error:', uploadError);
        // Continue with other files
      }
    }

    // Add images to album
    album.images = [...album.images, ...uploadedImages];
    await album.save();

    // Update user storage stats
    const totalSize = uploadedImages.reduce((sum, img) => sum + (img.size || 0), 0);
    await User.findByIdAndUpdate(req.user.id, {
      $inc: {
        'stats.totalImages': uploadedImages.length,
        'stats.storageUsed': totalSize / (1024 * 1024) // Convert to MB
      }
    });

    res.json({
      success: true,
      message: `${uploadedImages.length} images uploaded successfully`,
      images: uploadedImages,
      album
    });

  } catch (error) {
    console.error('Upload images error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error during upload'
    });
  }
};

// @desc    Add comment to album
// @route   POST /api/albums/:id/comments
// @access  Private
export const addComment = async (req, res) => {
  try {
    const { text, pageNumber, x, y } = req.body;

    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Add comment
    album.comments.push({
      userId: req.user.id,
      text,
      pageNumber,
      x,
      y
    });

    await album.save();

    // Populate user info
    const updatedAlbum = await Album.findById(req.params.id)
      .populate('comments.userId', 'name avatar');

    const newComment = updatedAlbum.comments[updatedAlbum.comments.length - 1];

    res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      comment: newComment
    });

  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Update album status
// @route   PUT /api/albums/:id/status
// @access  Private
export const updateStatus = async (req, res) => {
  try {
    const { status, feedback } = req.body;

    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Update status
    album.status = status;

    // Add approval record
    if (status === 'approved' || status === 'rejected') {
      album.approvals.push({
        userId: req.user.id,
        status,
        feedback,
        date: new Date()
      });
    }

    await album.save();

    res.json({
      success: true,
      message: `Album status updated to ${status}`,
      album
    });

  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};

// @desc    Share album
// @route   POST /api/albums/:id/share
// @access  Private
export const shareAlbum = async (req, res) => {
  try {
    const { isPublic, password, expiresAt, allowedUsers } = req.body;

    const album = await Album.findById(req.params.id);

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Update share settings
    album.shareSettings = {
      isPublic: isPublic || false,
      password,
      expiresAt: expiresAt ? new Date(expiresAt) : undefined,
      allowedUsers
    };

    await album.save();

    // Generate share link
    const shareToken = require('crypto').randomBytes(20).toString('hex');
    const shareLink = `${process.env.FRONTEND_URL}/shared/${album._id}?token=${shareToken}`;

    res.json({
      success: true,
      message: 'Album sharing settings updated',
      shareLink,
      album
    });

  } catch (error) {
    console.error('Share album error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
};