
import User from '../models/User.js';
import Album from '../models/Album.js';
import { uploadToCloudinary, deleteFromCloudinary } from '../config/cloudinary.js';
import mongoose from 'mongoose';

// Helper function to format bytes
const formatBytes = (bytes, decimals = 2) => {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Utility to parse integer safely
const toInt = (value, fallback = 0) => {
  const n = parseInt(value, 10);
  return Number.isNaN(n) ? fallback : n;
};

// ---------------------------
// USER (Private)
// ---------------------------

// @desc    Get user profile
// @route   GET /api/users/me
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -resetPasswordToken -resetPasswordExpire -verificationToken');

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, user: user.getProfile() });
  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/me
export const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, company, location, bio } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    // Update only if provided
    if (name !== undefined) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (company !== undefined) user.company = company;
    if (location !== undefined) user.location = location;
    if (bio !== undefined) user.bio = bio;

    await user.save();

    res.json({ success: true, message: 'Profile updated successfully', user: user.getProfile() });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Update user preferences
// @route   PUT /api/users/me/preferences
export const updateUserPreferences = async (req, res) => {
  try {
    const { theme, notifications } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    if (theme !== undefined) {
      // validate theme if needed: 'light'|'dark'|'auto'
      user.preferences.theme = theme;
    }

    if (notifications !== undefined && typeof notifications === 'object') {
      user.preferences.notifications.email = notifications.email !== undefined ? notifications.email : user.preferences.notifications.email;
      user.preferences.notifications.push = notifications.push !== undefined ? notifications.push : user.preferences.notifications.push;
    }

    await user.save();

    res.json({ success: true, message: 'Preferences updated successfully', preferences: user.preferences });
  } catch (error) {
    console.error('Update preferences error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Update user subscription
// @route   PUT /api/users/me/subscription
export const updateUserSubscription = async (req, res) => {
  try {
    const { plan } = req.body;
    const validPlans = ['free', 'basic', 'pro', 'enterprise'];

    if (!validPlans.includes(plan)) {
      return res.status(400).json({ success: false, error: 'Invalid plan' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    user.subscription = { plan, expiresAt, status: 'active' };
    await user.save();

    res.json({ success: true, message: 'Subscription updated successfully', subscription: user.subscription });
  } catch (error) {
    console.error('Update subscription error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get user statistics
// @route   GET /api/users/me/stats
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const albumStats = await Album.aggregate([
      { $match: { clientId: mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const storageResult = await Album.aggregate([
      { $match: { clientId: mongoose.Types.ObjectId(userId) } },
      { $unwind: { path: '$images', preserveNullAndEmptyArrays: true } },
      { $group: { _id: null, totalStorage: { $sum: { $ifNull: ['$images.size', 0] } } } }
    ]);

    const totalStorage = storageResult[0]?.totalStorage || 0;
    const storageLimit = 10 * 1024 * 1024 * 1024; // 10GB

    const recentAlbums = await Album.find({ clientId: userId })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('title status updatedAt');

    const stats = {
      albums: albumStats.reduce((acc, curr) => { acc[curr._id] = curr.count; return acc; }, {}),
      storage: {
        used: totalStorage,
        usedFormatted: formatBytes(totalStorage),
        limit: storageLimit,
        limitFormatted: formatBytes(storageLimit),
        percentage: Math.min((totalStorage / storageLimit) * 100, 100),
        remaining: Math.max(storageLimit - totalStorage, 0),
        remainingFormatted: formatBytes(Math.max(storageLimit - totalStorage, 0))
      },
      recentActivity: recentAlbums.map(album => ({ title: album.title, status: album.status, updatedAt: album.updatedAt }))
    };

    res.json({ success: true, stats });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get user's albums (with pagination, filter, search)
// @route   GET /api/users/me/albums
export const getUserAlbums = async (req, res) => {
  try {
    const page = Math.max(toInt(req.query.page, 1), 1);
    const limit = Math.max(toInt(req.query.limit, 10), 1);
    const { status, search } = req.query;

    const query = { clientId: req.user.id };

    if (status) query.status = status;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    const [albums, total] = await Promise.all([
      Album.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Album.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: albums.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      albums
    });
  } catch (error) {
    console.error('Get user albums error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get user activity
// @route   GET /api/users/me/activity
export const getUserActivity = async (req, res) => {
  try {
    const page = Math.max(toInt(req.query.page, 1), 1);
    const limit = Math.max(toInt(req.query.limit, 20), 1);
    const skip = (page - 1) * limit;

    const albumActivity = await Album.find({ clientId: req.user.id })
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('title status updatedAt');

    // Fetch albums that have comments
    const commentedAlbums = await Album.find({
      clientId: req.user.id,
      'comments.0': { $exists: true }
    }).select('title comments');

    // Flatten activities
    const activity = [
      ...albumActivity.map(album => ({
        type: 'album_update',
        title: `Album "${album.title}" updated`,
        description: `Status: ${album.status}`,
        timestamp: album.updatedAt,
        albumId: album._id
      })),
      ...commentedAlbums.flatMap(album =>
        (album.comments || []).map(comment => ({
          type: 'new_comment',
          title: `New comment on "${album.title}"`,
          description: comment.text,
          timestamp: comment.createdAt,
          albumId: album._id
        }))
      )
    ]
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);

    res.json({ success: true, count: activity.length, activity });
  } catch (error) {
    console.error('Get user activity error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Upload user avatar
// @route   POST /api/users/me/avatar
export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Please upload an image' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    // Try to delete old avatar if it was uploaded to Cloudinary and has a recognizable public_id
    if (user.avatar && user.avatar.includes('cloudinary')) {
      try {
        // Attempt robust publicId extraction from url or stored public_id pattern
        // Example URL patterns:
        // https://res.cloudinary.com/<cloud>/image/upload/v12345/folder/name.jpg
        const parts = user.avatar.split('/');
        const lastPart = parts[parts.length - 1] || '';
        const publicIdCandidate = lastPart.split('.').slice(0, -1).join('.') || null;

        // If you used a folder when uploading (recommended), include folder in deletion id:
        // e.g., 'picera-avatars/<publicIdCandidate>'
        if (publicIdCandidate) {
          await deleteFromCloudinary(`picera-avatars/${publicIdCandidate}`).catch(err => {
            // don't fail the whole request if deletion fails
            console.warn('Could not delete old avatar from Cloudinary:', err.message || err);
          });
        }
      } catch (err) {
        console.warn('Error while trying to delete old avatar:', err);
      }
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer, 'picera-avatars', 'image');

    user.avatar = uploadResult.url || uploadResult.secure_url || user.avatar;
    await user.save();

    res.json({ success: true, message: 'Avatar uploaded successfully', avatar: user.avatar });
  } catch (error) {
    console.error('Upload avatar error:', error);
    res.status(500).json({ success: false, error: 'Server error during upload' });
  }
};

// @desc    Delete user account (self)
// @route   DELETE /api/users/me
export const deleteAccount = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    // Soft delete fields (add fields even if not present in schema)
    user.isActive = false;
    user.deletedAt = new Date();
    await user.save();

    // Soft-delete albums
    await Album.updateMany({ clientId: user._id }, { deletedAt: new Date(), status: 'archived' });

    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// ==================== ADMIN FUNCTIONS ====================

// @desc    Get all users (admin only)
// @route   GET /api/users
export const getAllUsers = async (req, res) => {
  try {
    const page = Math.max(toInt(req.query.page, 1), 1);
    const limit = Math.max(toInt(req.query.limit, 20), 1);
    const { role, search } = req.query;

    const query = { isActive: true };

    if (role) query.role = role;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-password -resetPasswordToken -resetPasswordExpire -verificationToken')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(query)
    ]);

    res.json({
      success: true,
      count: users.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Get user by ID (admin only)
// @route   GET /api/users/:id
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -resetPasswordToken -resetPasswordExpire -verificationToken');

    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    const albumsCount = await Album.countDocuments({ clientId: user._id });

    res.json({ success: true, user: { ...user.toObject(), albumsCount } });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Update user role (admin only)
// @route   PUT /api/users/:id/role
export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    // Align with your schema roles: 'user' and 'admin'
    const validRoles = ['user', 'admin'];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, error: 'Invalid role' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true, runValidators: true }).select('-password');

    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    res.json({ success: true, message: 'User role updated successfully', user });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Search users (admin only)
// @route   GET /api/users/search
export const searchUsers = async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    const limit = Math.max(toInt(req.query.limit, 10), 1);

    if (!q || q.length < 2) {
      return res.status(400).json({ success: false, error: 'Search query must be at least 2 characters' });
    }

    const users = await User.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { company: { $regex: q, $options: 'i' } }
      ],
      isActive: true
    })
      .select('name email avatar role company')
      .limit(limit);

    res.json({ success: true, count: users.length, users });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
};

// @desc    Deactivate user account (admin or self)
// @route   PUT /api/users/:id/deactivate
export const deactivateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const currentUser = req.user;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    // Authorization: admin can deactivate anyone, users only themselves
    if (currentUser.role !== 'admin' && String(currentUser.id || currentUser._id) !== String(userId)) {
      return res.status(403).json({ success: false, error: 'Not authorized to deactivate this user' });
    }

    // Prevent deactivating last active admin (exclude the target user from the count)
    if (user.role === 'admin') {
      const otherActiveAdmins = await User.countDocuments({
        role: 'admin',
        isActive: true,
        _id: { $ne: user._id }
      });

      if (otherActiveAdmins <= 0) {
        return res.status(400).json({ success: false, error: 'Cannot deactivate the last admin user' });
      }
    }

    // Build deactivation data
    const deactivationData = {
      deactivatedBy: currentUser.id || currentUser._id,
      deactivatedAt: new Date(),
      reason: req.body.reason || 'User requested deactivation',
      previousStatus: {
        isActive: user.isActive,
        lastLogin: user.lastLogin,
        subscription: user.subscription
      },
      permanentDelete: !!req.body.permanentDelete
    };

    user.isActive = false;
    user.deactivatedAt = new Date();
    user.deactivationData = deactivationData;
    user.lastLogin = new Date(); // optional update

    // If permanentDelete requested, scrub some PII (based on your policy)
    if (req.body.permanentDelete === true) {
      user.name = 'Deleted User';
      user.email = `deleted_${user._id}@picera.com`;
      user.phone = '';
      user.company = '';
      user.location = '';
      user.bio = '';
      user.avatar = '';
    }

    await user.save();

    // Archive user's albums (soft delete)
    await Album.updateMany({ clientId: user._id }, { deletedAt: new Date(), status: 'archived' });

    // Send deactivation email (best-effort)
    if (user.email && user.isVerified) {
      try {
        const { sendEmail } = await import('../utils/emailService.js');
        await sendEmail({
          to: user.email,
          subject: 'Account Deactivated - PicEra Album Design',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: #f3f4f6; padding: 30px; text-align: center;">
                <h1 style="color: #374151;">Account Deactivated</h1>
              </div>
              <div style="padding: 30px; background: white;">
                <h2>Hello ${user.name || 'User'},</h2>
                <p>Your PicEra account has been deactivated.</p>
                <div style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0;">
                  <strong>Deactivation Details:</strong>
                  <p>Date: ${new Date().toLocaleDateString()}</p>
                  <p>Initiated by: ${currentUser.role === 'admin' ? 'Administrator' : 'You'}</p>
                  ${req.body.reason ? `<p>Reason: ${req.body.reason}</p>` : ''}
                </div>
                <h3>What happens next?</h3>
                <ul>
                  <li>You will no longer be able to log in</li>
                  <li>Your albums have been archived</li>
                  <li>Your data will be retained for ${req.body.permanentDelete ? '30 days' : '6 months'} as per our data retention policy</li>
                </ul>
                <h3>Want to reactivate?</h3>
                <p>Your account can be reactivated within ${req.body.permanentDelete ? '30 days' : '6 months'} by contacting support.</p>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="mailto:support@picera.com" style="display: inline-block; padding: 12px 24px; background: #8b5cf6; color: white; text-decoration: none; border-radius: 6px;">Contact Support</a>
                </div>
              </div>
              <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
                <p>This is an automated message. Please do not reply.</p>
                <p>&copy; ${new Date().getFullYear()} PicEra Album Design</p>
              </div>
            </div>
          `
        });
      } catch (emailError) {
        console.error('Failed to send deactivation email:', emailError);
      }
    }

    console.log('👤 User deactivated:', {
      userId: user._id,
      email: user.email,
      deactivatedBy: currentUser.id || currentUser._id,
      reason: req.body.reason,
      permanentDelete: !!req.body.permanentDelete,
      timestamp: new Date().toISOString()
    });

    const retentionDays = deactivationData.permanentDelete ? 30 : 180;
    const canReactivateUntil = new Date(Date.now() + retentionDays * 24 * 60 * 60 * 1000);

    res.json({
      success: true,
      message: req.body.permanentDelete ? 'User account permanently deactivated' : 'User account deactivated successfully',
      data: {
        userId: user._id,
        deactivatedAt: user.deactivatedAt,
        canReactivateUntil,
        albumsArchived: await Album.countDocuments({ clientId: user._id })
      }
    });
  } catch (error) {
    console.error('Deactivate user error:', error);
    res.status(500).json({ success: false, error: 'Server error during deactivation' });
  }
};

// @desc    Reactivate user account (admin only)
// @route   PUT /api/users/:id/reactivate
export const reactivateUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, error: 'User not found' });

    if (user.isActive) return res.status(400).json({ success: false, error: 'User account is already active' });

    const deactivationDate = user.deactivatedAt || user.updatedAt || user.createdAt;
    const wasPermanentDelete = !!user.deactivationData?.permanentDelete;
    const retentionPeriod = wasPermanentDelete ? 30 : 180; // days

    const maxReactivationDate = new Date(deactivationDate);
    maxReactivationDate.setDate(maxReactivationDate.getDate() + retentionPeriod);

    if (new Date() > maxReactivationDate) {
      return res.status(400).json({ success: false, error: `Account cannot be reactivated after ${retentionPeriod} days of deactivation` });
    }

    user.isActive = true;
    user.deactivatedAt = null;
    user.reactivatedAt = new Date();
    user.reactivationData = {
      reactivatedBy: req.user.id || req.user._id,
      reactivatedAt: new Date(),
      reason: req.body.reason || 'Admin requested reactivation'
    };

    await user.save();

    // Restore albums that were archived/soft-deleted
    await Album.updateMany(
      { clientId: user._id, deletedAt: { $ne: null } },
      { deletedAt: null, status: 'draft' }
    );

    // Send reactivation email
    if (user.email && user.isVerified) {
      try {
        const { sendEmail } = await import('../utils/emailService.js');
        await sendEmail({
          to: user.email,
          subject: 'Account Reactivated - PicEra Album Design',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <div style="background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); padding: 30px; text-align: center; color: white;">
                <h1 style="margin: 0;">Account Reactivated 🎉</h1>
              </div>
              <div style="padding: 30px; background: white;">
                <h2>Welcome back, ${user.name || 'User'}!</h2>
                <p>Your PicEra account has been reactivated successfully.</p>
                <div style="background: #d1fae5; border-left: 4px solid #10b981; padding: 15px; margin: 20px 0;">
                  <strong>Account Status:</strong>
                  <p>✅ Account is now active</p>
                  <p>✅ All your albums have been restored</p>
                  <p>✅ You can log in immediately</p>
                </div>
                <div style="text-align: center; margin: 30px 0;">
                  <a href="${process.env.FRONTEND_URL || '#'} /login" style="display: inline-block; padding: 12px 24px; background: linear-gradient(135deg, #8b5cf6 0%, #10b981 100%); color: white; text-decoration: none; border-radius: 6px; font-weight: bold;">Log In Now</a>
                </div>
                <p><strong>Need help?</strong> Contact our support team if you have any questions.</p>
              </div>
              <div style="background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 14px;">
                <p>This is an automated message. Please do not reply.</p>
                <p>&copy; ${new Date().getFullYear()} PicEra Album Design</p>
              </div>
            </div>
          `
        });
      } catch (emailError) {
        console.error('Failed to send reactivation email:', emailError);
      }
    }

    res.json({
      success: true,
      message: 'User account reactivated successfully',
      data: {
        userId: user._id,
        reactivatedAt: user.reactivatedAt,
        albumsRestored: await Album.countDocuments({ clientId: user._id })
      }
    });
  } catch (error) {
    console.error('Reactivate user error:', error);
    res.status(500).json({ success: false, error: 'Server error during reactivation' });
  }
};
