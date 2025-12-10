// server/routes/users.js
import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  updateUserPreferences,
  updateUserSubscription,
  getUserStats,
  getUserAlbums,
  getUserActivity,
  uploadAvatar,
  deleteAccount,
  getAllUsers,
  getUserById,
  updateUserRole,
  deactivateUser,
  searchUsers
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  validateUpdateProfile,
  validateUpdatePreferences,
  validateUpdateSubscription,
  validateId,
  validatePagination,
  validateUpdateRole,
  validateSearchQuery
} from '../middleware/validation.js';
import { uploadSingle } from '../middleware/upload.js';
import { catchAsync } from '../middleware/errorHandler.js';

const router = express.Router();

// All routes are protected
router.use(protect);

// ==================== USER ROUTES ====================

// Get current user profile
router.get('/me', catchAsync(getUserProfile));

// Update current user profile
router.put('/me', 
  validateUpdateProfile,
  catchAsync(updateUserProfile)
);

// Update user preferences
router.put('/me/preferences', 
  validateUpdatePreferences,
  catchAsync(updateUserPreferences)
);

// Update subscription
router.put('/me/subscription', 
  validateUpdateSubscription,
  catchAsync(updateUserSubscription)
);

// Get user statistics
router.get('/me/stats', catchAsync(getUserStats));

// Get user's albums
router.get('/me/albums', 
  validatePagination,
  catchAsync(getUserAlbums)
);

// Get user activity
router.get('/me/activity', 
  validatePagination,
  catchAsync(getUserActivity)
);

// Upload avatar
router.post('/me/avatar', 
  uploadSingle,
  catchAsync(uploadAvatar)
);

// Delete account
router.delete('/me', catchAsync(deleteAccount));

// ==================== ADMIN ROUTES ====================

router.use(authorize('admin'));

// Get all users (admin only)
router.get('/', 
  validatePagination,
  catchAsync(getAllUsers)
);

// Search users (admin only)
router.get('/search', 
  validateSearchQuery,
  catchAsync(searchUsers)
);

// Get user by ID (admin only)
router.get('/:id', 
  validateId,
  catchAsync(getUserById)
);

// Update user role (admin only)
router.put('/:id/role', 
  validateId,
  validateUpdateRole,
  catchAsync(updateUserRole)
);

// Deactivate user (admin only)
router.put('/:id/deactivate', 
  validateId,
  catchAsync(deactivateUser)
);

// ==================== PUBLIC PROFILES ====================

// Get public user profile
router.get('/profile/:username', 
  catchAsync(async (req, res) => {
    const { username } = req.params;
    
    // Find user by username (using email or name for now)
    // In production, you might want to add a username field
    const user = await User.findOne({
      $or: [
        { email: username },
        { name: { $regex: username, $options: 'i' } }
      ],
      isActive: true
    }).select('name avatar bio company location stats');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    // Get user's public albums
    const publicAlbums = await Album.find({
      clientId: user._id,
      'shareSettings.isPublic': true,
      status: { $in: ['completed', 'approved'] }
    })
    .select('title description coverImage images views downloads')
    .limit(6)
    .sort({ createdAt: -1 });

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        avatar: user.avatar,
        bio: user.bio,
        company: user.company,
        location: user.location,
        stats: {
          albumsCreated: user.stats?.albumsCreated || 0,
          totalImages: user.stats?.totalImages || 0
        }
      },
      publicAlbums
    });
  })
);

// ==================== USER NOTIFICATIONS ====================

// Get user notifications
router.get('/me/notifications', 
  validatePagination,
  catchAsync(async (req, res) => {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    // In production, you might have a Notification model
    // For now, we'll return sample notifications
    const notifications = [
      {
        id: '1',
        type: 'album_approved',
        title: 'Album Approved',
        message: 'Your "Wedding Album" has been approved by the client.',
        read: false,
        createdAt: new Date(Date.now() - 3600000) // 1 hour ago
      },
      {
        id: '2',
        type: 'new_comment',
        title: 'New Comment',
        message: 'John commented on your portfolio album.',
        read: true,
        createdAt: new Date(Date.now() - 86400000) // 1 day ago
      }
    ];

    // Filter by read/unread if requested
    const filteredNotifications = req.query.read === 'false' 
      ? notifications.filter(n => !n.read)
      : notifications;

    const paginated = filteredNotifications.slice(skip, skip + parseInt(limit));

    res.json({
      success: true,
      count: paginated.length,
      total: filteredNotifications.length,
      totalPages: Math.ceil(filteredNotifications.length / limit),
      currentPage: parseInt(page),
      notifications: paginated
    });
  })
);

// Mark notification as read
router.put('/me/notifications/:id/read', 
  catchAsync(async (req, res) => {
    const { id } = req.params;
    
    // In production, update in database
    // For now, return success
    
    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  })
);

// Mark all notifications as read
router.put('/me/notifications/read-all', 
  catchAsync(async (req, res) => {
    // In production, update all user notifications in database
    
    res.json({
      success: true,
      message: 'All notifications marked as read'
    });
  })
);

// ==================== USER TEAMS ====================

// Get user's team members (for editors/admins)
router.get('/me/team', 
  catchAsync(async (req, res) => {
    if (req.user.role !== 'admin' && req.user.role !== 'editor') {
      return res.status(403).json({
        success: false,
        error: 'Only admins and editors can access team information'
      });
    }

    // Find users in the same company or assigned as editors
    const teamMembers = await User.find({
      $or: [
        { company: req.user.company },
        { role: { $in: ['editor', 'admin'] } }
      ],
      _id: { $ne: req.user.id },
      isActive: true
    })
    .select('name email avatar role company lastLogin stats')
    .limit(20);

    res.json({
      success: true,
      count: teamMembers.length,
      team: teamMembers
    });
  })
);

// Invite team member
router.post('/me/team/invite', 
  catchAsync(async (req, res) => {
    const { email, role } = req.body;

    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Only admins can invite team members'
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'User already exists with this email'
      });
    }

    // Generate invitation token
    const invitationToken = require('crypto').randomBytes(20).toString('hex');
    const invitationLink = `${process.env.FRONTEND_URL}/invite/${invitationToken}`;

    // Send invitation email
    const { sendEmail, emailTemplates } = await import('../utils/emailService.js');
    
    await sendEmail({
      to: email,
      subject: 'Invitation to join PicEra Team',
      html: `
        <h2>Team Invitation</h2>
        <p>You've been invited by ${req.user.name} to join their team on PicEra.</p>
        <p>Role: ${role}</p>
        <a href="${invitationLink}" style="
          display: inline-block;
          padding: 12px 24px;
          background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%);
          color: white;
          text-decoration: none;
          border-radius: 8px;
          font-weight: bold;
        ">Accept Invitation</a>
      `
    });

    res.json({
      success: true,
      message: 'Invitation sent successfully',
      invitationLink // For testing
    });
  })
);

// ==================== USER EXPORT ====================

// Export user data
router.get('/me/export', 
  catchAsync(async (req, res) => {
    const user = await User.findById(req.user.id)
      .select('-password -resetPasswordToken -resetPasswordExpire -verificationToken');
    
    const albums = await Album.find({ clientId: req.user.id })
      .select('-images -pages -comments -revisions');
    
    const data = {
      user,
      albums,
      metadata: {
        exportedAt: new Date().toISOString(),
        totalAlbums: albums.length,
        totalImages: user.stats?.totalImages || 0
      }
    };

    // Set headers for JSON download
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', `attachment; filename="picera-data-${Date.now()}.json"`);
    
    res.send(JSON.stringify(data, null, 2));
  })
);

// ==================== USER DASHBOARD ====================

// Get dashboard data
router.get('/me/dashboard', 
  catchAsync(async (req, res) => {
    const userId = req.user.id;
    
    // Get recent albums
    const recentAlbums = await Album.find({ clientId: userId })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('title status coverImage updatedAt');

    // Get album statistics
    const albumStats = await Album.aggregate([
      { $match: { clientId: mongoose.Types.ObjectId(userId) } },
      { $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Get storage usage
    const storageResult = await Album.aggregate([
      { $match: { clientId: mongoose.Types.ObjectId(userId) } },
      { $unwind: '$images' },
      { $group: {
          _id: null,
          totalStorage: { $sum: '$images.size' }
        }
      }
    ]);

    const totalStorage = storageResult[0]?.totalStorage || 0;
    const storageLimit = 10 * 1024 * 1024 * 1024; // 10GB
    const storagePercentage = Math.min((totalStorage / storageLimit) * 100, 100);

    // Get recent activity
    const recentActivity = await Album.aggregate([
      { $match: { clientId: mongoose.Types.ObjectId(userId) } },
      { $sort: { updatedAt: -1 } },
      { $limit: 10 },
      { $project: {
          title: 1,
          status: 1,
          updatedAt: 1,
          activityType: {
            $cond: {
              if: { $eq: ['$status', 'approved'] },
              then: 'album_approved',
              else: {
                $cond: {
                  if: { $eq: ['$status', 'in-review'] },
                  then: 'album_in_review',
                  else: 'album_updated'
                }
              }
            }
          }
        }
      }
    ]);

    res.json({
      success: true,
      dashboard: {
        recentAlbums,
        albumStats: albumStats.reduce((acc, curr) => {
          acc[curr._id] = curr.count;
          return acc;
        }, {}),
        storage: {
          used: totalStorage,
          usedFormatted: formatBytes(totalStorage),
          limit: storageLimit,
          limitFormatted: formatBytes(storageLimit),
          percentage: storagePercentage,
          remaining: storageLimit - totalStorage,
          remainingFormatted: formatBytes(storageLimit - totalStorage)
        },
        recentActivity,
        quickStats: {
          totalAlbums: recentAlbums.length,
          inReview: albumStats.find(s => s._id === 'in-review')?.count || 0,
          approved: albumStats.find(s => s._id === 'approved')?.count || 0,
          storageUsed: formatBytes(totalStorage)
        }
      }
    });
  })
);

// Helper function to format bytes
const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Import models
import User from '../models/User.js';
import Album from '../models/Album.js';
import mongoose from 'mongoose';

export default router;