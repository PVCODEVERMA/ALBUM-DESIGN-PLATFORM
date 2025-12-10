// server/routes/upload.js
import express from 'express';
import { protect } from '../middleware/auth.js';
import { uploadMultiple, handleUploadError } from '../middleware/upload.js';
import { uploadToCloudinary } from '../config/cloudinary.js';

const router = express.Router();

// Upload route (protected)
router.post('/', 
  protect,
  uploadMultiple,
  handleUploadError,
  async (req, res) => {
    try {
      const files = req.files;
      
      if (!files || files.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'No files uploaded'
        });
      }

      const uploadResults = [];

      // Upload each file to Cloudinary
      for (const file of files) {
        try {
          const result = await uploadToCloudinary(
            file.buffer,
            'picera-uploads',
            'auto'
          );

          uploadResults.push({
            originalName: file.originalname,
            url: result.url,
            publicId: result.public_id,
            format: result.format,
            size: result.bytes,
            width: result.width,
            height: result.height
          });

        } catch (uploadError) {
          console.error('Upload error:', uploadError);
          uploadResults.push({
            originalName: file.originalname,
            error: uploadError.message
          });
        }
      }

      res.json({
        success: true,
        message: `${uploadResults.length} files uploaded`,
        files: uploadResults
      });

    } catch (error) {
      console.error('Upload route error:', error);
      res.status(500).json({
        success: false,
        error: 'Server error during upload'
      });
    }
  }
);

export default router;