
import express from 'express';
import {
  createAlbum,
  getAlbums,
  getAlbum,
  updateAlbum,
  deleteAlbum,
  uploadImages,
  addComment,
  updateStatus,
  shareAlbum
} from '../controllers/albumController.js';
import { protect, checkOwnership } from '../middleware/auth.js';
import { uploadMultiple } from '../middleware/upload.js';
import Album from '../models/Album.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// Album CRUD routes
router.route('/')
  .post(createAlbum)
  .get(getAlbums);

router.route('/:id')
  .get(checkOwnership(Album), getAlbum)
  .put(checkOwnership(Album), updateAlbum)
  .delete(checkOwnership(Album), deleteAlbum);

// Upload images
router.post('/:id/upload', 
  checkOwnership(Album),
  uploadMultiple,
  uploadImages
);

// Comments
router.post('/:id/comments', checkOwnership(Album), addComment);

// Status update
router.put('/:id/status', checkOwnership(Album), updateStatus);

// Sharing
router.post('/:id/share', checkOwnership(Album), shareAlbum);

// Get shared album (public access)
router.get('/shared/:id', async (req, res) => {
  try {
    const album = await Album.findById(req.params.id)
      .populate('clientId', 'name')
      .select('title description images pages shareSettings');

    if (!album) {
      return res.status(404).json({
        success: false,
        error: 'Album not found'
      });
    }

    // Check if album is shared
    if (!album.shareSettings.isPublic && 
        !album.shareSettings.allowedUsers.includes(req.user?.id)) {
      return res.status(403).json({
        success: false,
        error: 'This album is not publicly shared'
      });
    }

    // Check expiry
    if (album.shareSettings.expiresAt && 
        new Date() > album.shareSettings.expiresAt) {
      return res.status(403).json({
        success: false,
        error: 'Share link has expired'
      });
    }

    res.json({
      success: true,
      album
    });

  } catch (error) {
    console.error('Get shared album error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

export default router;