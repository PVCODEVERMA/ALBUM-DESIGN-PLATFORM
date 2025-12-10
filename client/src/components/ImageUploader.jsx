// src/components/ImageUploader.jsx
import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Image as ImageIcon, Check } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const ImageUploader = ({ onUpload, multiple = true, maxFiles = 50 }) => {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      status: 'pending'
    }));

    setFiles(prev => [...prev, ...newFiles]);
    if (onUpload) {
      onUpload(newFiles);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp', '.heic']
    },
    maxFiles
  });

  const removeFile = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const simulateUpload = () => {
    if (files.length === 0) return;
    
    setUploading(true);
    setFiles(prev => prev.map(f => ({ ...f, status: 'uploading' })));
    
    setTimeout(() => {
      setFiles(prev => prev.map(f => ({ ...f, status: 'completed' })));
      setUploading(false);
    }, 2000);
  };

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <motion.div
        {...getRootProps()}
        whileHover={{ scale: 1.01 }}
        className={`
          border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer
          transition-all duration-200
          ${isDragActive 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
          }
        `}
      >
        <input {...getInputProps()} />
        
        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        
        {isDragActive ? (
          <p className="text-lg font-medium text-primary-600">
            Drop the images here...
          </p>
        ) : (
          <>
            <p className="text-lg font-medium text-gray-700">
              Drag & drop images here
            </p>
            <p className="text-gray-500 mt-2">or click to browse</p>
          </>
        )}
        
        <p className="text-sm text-gray-400 mt-4">
          Supports JPG, PNG, GIF, WEBP, HEIC (Max {maxFiles} files)
        </p>
      </motion.div>

      {/* Uploaded Files Preview */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Selected Images ({files.length})
            </h3>
            <button
              onClick={() => setFiles([])}
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Clear all
            </button>
          </div>

          {/* Files Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {files.map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="relative group"
              >
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                  <img
                    src={file.preview}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => removeFile(file.id)}
                      className="p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {/* Status Indicator */}
                  {file.status === 'uploading' && (
                    <div className="absolute top-2 right-2">
                      <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  
                  {file.status === 'completed' && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full">
                      <Check className="w-4 h-4" />
                    </div>
                  )}
                </div>
                
                <div className="mt-2">
                  <p className="text-xs font-medium truncate">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Upload Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={simulateUpload}
            disabled={uploading}
            className="w-full py-3 bg-gradient-primary text-white rounded-xl font-semibold disabled:opacity-70"
          >
            {uploading ? 'Uploading...' : `Upload ${files.length} Images`}
          </motion.button>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;