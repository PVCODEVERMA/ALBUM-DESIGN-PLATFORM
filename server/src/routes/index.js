import express from 'express';
import authRoutes from './auth.js';
import albumRoutes from './albums.js';
import templateRoutes from './templates.js';
import userRoutes from './users.js';
import uploadRoutes from './upload.js';

const router = express.Router();

// API version
const API_PREFIX = '/api/v1';

// Mount all modules
router.use(`${API_PREFIX}/auth`, authRoutes);
router.use(`${API_PREFIX}/albums`, albumRoutes);
router.use(`${API_PREFIX}/templates`, templateRoutes);
router.use(`${API_PREFIX}/users`, userRoutes);
router.use(`${API_PREFIX}/upload`, uploadRoutes);

// API Docs
router.get(`${API_PREFIX}/docs`, (req, res) => {
  res.json({
    success: true,
    message: 'PicEra Album Design API Documentation',
    version: '1.0.0',

    endpoints: {
      auth: {
        register: 'POST /api/v1/auth/register',
        login: 'POST /api/v1/auth/login',
        profile: 'GET /api/v1/auth/me',
        logout: 'POST /api/v1/auth/logout',
      },

      albums: {
        list: 'GET /api/v1/albums',
        create: 'POST /api/v1/albums',
        single: 'GET /api/v1/albums/:id',
        update: 'PUT /api/v1/albums/:id',
        delete: 'DELETE /api/v1/albums/:id',
        upload: 'POST /api/v1/albums/:id/upload',
        comment: 'POST /api/v1/albums/:id/comments',
      },

      templates: {
        list: 'GET /api/v1/templates',
        single: 'GET /api/v1/templates/:id',
        search: 'GET /api/v1/templates/search',
        featured: 'GET /api/v1/templates/featured',
        popular: 'GET /api/v1/templates/popular',
        byCategory: 'GET /api/v1/templates/category/:category',
      },

      upload: {
        single: 'POST /api/v1/upload',
      },
    },
  });
});

export default router;
