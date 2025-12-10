import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, Image as ImageIcon, 
  Eye, Download, Share2, Save,
  ChevronLeft, Plus, Minus, Settings, Check,
  ArrowRight, Link2, QrCode, Facebook, Twitter, 
  Instagram, MessageCircle, Mail as MailIcon, 
  Globe as GlobeIcon, ChevronRight, Maximize2,
  BookOpen, Grid, ZoomIn, ZoomOut,
  Heart, MessageSquare, Bookmark, Printer,
  X, ExternalLink, ChevronUp, ChevronDown,
  Play, Pause, Volume2, VolumeX,
  RotateCw, Columns, Rows
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ManualDesign = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedImages, setSelectedImages] = useState(Array.from({ length: 24 }, (_, i) => `https://picsum.photos/seed/album${i+1}/800/600`));
  const [albumName, setAlbumName] = useState('My Wedding Album');
  const [albumSize, setAlbumSize] = useState('12x12');
  const [pageCount, setPageCount] = useState(24);
  const [previewUrl, setPreviewUrl] = useState('https://app.albumdraft.com/albums/KcDOfv_Yjrq0HoVt#page=24');
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  const [currentPage, setCurrentPage] = useState(24);
  const [viewMode, setViewMode] = useState('book');
  const [zoomLevel, setZoomLevel] = useState(100);
  
  // Full image viewer states
  const [showFullImage, setShowFullImage] = useState(false);
  const [selectedFullImage, setSelectedFullImage] = useState(null);
  const [currentFullImageIndex, setCurrentFullImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playInterval, setPlayInterval] = useState(null);
  const [muted, setMuted] = useState(false);
  const [fullViewMode, setFullViewMode] = useState('single'); // 'single' or 'grid'
  const [fullZoom, setFullZoom] = useState(100);
  
  const previewRef = useRef(null);
  const fullImageRef = useRef(null);

  const steps = [
    { number: 1, title: 'Setup Album', icon: <Settings />, color: 'from-[#FF4D00] to-orange-600' },
    { number: 2, title: 'Upload Images', icon: <Upload />, color: 'from-blue-500 to-cyan-500' },
    { number: 3, title: 'Preview & Share', icon: <Eye />, color: 'from-green-500 to-emerald-600' },
  ];

  const sizes = [
    { value: '10x10', label: '10" × 10" Square', aspect: 'aspect-square', popular: true },
    { value: '12x12', label: '12" × 12" Square', aspect: 'aspect-square', popular: false },
    { value: '11x14', label: '11" × 14" Portrait', aspect: 'aspect-[11/14]', popular: false },
    { value: '14x11', label: '14" × 11" Landscape', aspect: 'aspect-[14/11]', popular: false },
  ];

  const handleImageUpload = (files) => {
    const newImages = Array.from(files).slice(0, 50);
    const imageUrls = newImages.map(file => URL.createObjectURL(file));
    setSelectedImages(prev => [...prev, ...imageUrls]);
    toast.success(`${newImages.length} images uploaded successfully!`);
  };

  const handleGeneratePreview = () => {
    if (selectedImages.length === 0) {
      toast.error('Please upload at least one image first!');
      return;
    }
    
    setIsGeneratingPreview(true);
    toast.loading('Generating album preview...');
    
    setTimeout(() => {
      setIsGeneratingPreview(false);
      setCurrentStep(3);
      toast.success('🎉 Album preview generated successfully!');
    }, 1500);
  };

  const handleShareAlbum = () => {
    navigator.clipboard.writeText(previewUrl);
    toast.success('Album link copied to clipboard!');
  };

  const handleExportAlbum = () => {
    toast.success('🎉 Album exported successfully!');
    navigate('/dashboard');
  };

  const handleNextPage = () => {
    if (currentPage < pageCount) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 25, 200));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 25, 50));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      previewRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  // Full Image Viewer Functions
  const openFullImage = (imageSrc, imageIndex) => {
    setSelectedFullImage(imageSrc);
    setCurrentFullImageIndex(imageIndex);
    setShowFullImage(true);
    setFullZoom(100);
  };

  const closeFullImage = () => {
    setShowFullImage(false);
    setSelectedFullImage(null);
    setIsPlaying(false);
    if (playInterval) {
      clearInterval(playInterval);
      setPlayInterval(null);
    }
  };

  const nextFullImage = () => {
    if (currentFullImageIndex < selectedImages.length - 1) {
      const nextIndex = currentFullImageIndex + 1;
      setCurrentFullImageIndex(nextIndex);
      setSelectedFullImage(selectedImages[nextIndex]);
    }
  };

  const prevFullImage = () => {
    if (currentFullImageIndex > 0) {
      const prevIndex = currentFullImageIndex - 1;
      setCurrentFullImageIndex(prevIndex);
      setSelectedFullImage(selectedImages[prevIndex]);
    }
  };

  const togglePlaySlideshow = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (playInterval) {
        clearInterval(playInterval);
        setPlayInterval(null);
      }
    } else {
      setIsPlaying(true);
      const interval = setInterval(() => {
        if (currentFullImageIndex < selectedImages.length - 1) {
          nextFullImage();
        } else {
          setIsPlaying(false);
          clearInterval(interval);
          setPlayInterval(null);
        }
      }, 3000); // 3 seconds per image
      setPlayInterval(interval);
    }
  };

  const handleFullZoomIn = () => {
    setFullZoom(prev => Math.min(prev + 25, 300));
  };

  const handleFullZoomOut = () => {
    setFullZoom(prev => Math.max(prev - 25, 50));
  };

  const resetFullZoom = () => {
    setFullZoom(100);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!showFullImage) return;
      
      switch(e.key) {
        case 'ArrowRight':
        case ' ':
          nextFullImage();
          break;
        case 'ArrowLeft':
          prevFullImage();
          break;
        case 'Escape':
          closeFullImage();
          break;
        case '+':
        case '=':
          handleFullZoomIn();
          break;
        case '-':
          handleFullZoomOut();
          break;
        case '0':
          resetFullZoom();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showFullImage, currentFullImageIndex]);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (playInterval) {
        clearInterval(playInterval);
      }
    };
  }, [playInterval]);

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center space-x-2 bg-linear-to-r from-[#FF4D00]/10 to-orange-500/10 border border-[#FF4D00]/20 px-4 py-2 rounded-full mb-4"
        >
          <Settings className="w-4 h-4 text-[#FF4D00]" />
          <span className="text-sm font-medium text-[#FF4D00]">SETUP ALBUM</span>
        </motion.div>
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Album Setup & Configuration
        </h2>
        <p className="text-gray-600 text-lg">
          Configure your album settings before uploading images
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Album Information */}
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Album Information</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Album Name *
              </label>
              <input
                type="text"
                value={albumName}
                onChange={(e) => setAlbumName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 text-gray-800 rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20"
                placeholder="Enter album name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Album Description
              </label>
              <textarea
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-800 focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20"
                placeholder="Describe your album..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Pages
              </label>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => setPageCount(prev => Math.max(prev - 2, 4))}
                  className="p-2 border border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 text-gray-800"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <div className="text-3xl font-bold text-gray-900">{pageCount}</div>
                <button 
                  onClick={() => setPageCount(prev => prev + 2)}
                  className="p-2 border border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 text-gray-800"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-gray-500 mt-2">Including cover pages</p>
            </div>
          </div>
        </div>

        {/* Size Selection */}
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-8 border border-gray-100">
          <h3 className="text-2xl font-bold mb-6 text-gray-800">Select Album Size</h3>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {sizes.map((size) => (
              <motion.button
                key={size.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAlbumSize(size.value)}
                className={`
                  p-4 rounded-xl border-2 flex flex-col items-center transition-all
                  ${albumSize === size.value 
                    ? 'border-[#FF4D00] bg-linear-to-br from-[#FF4D00]/5 to-orange-500/5' 
                    : 'border-gray-200 hover:border-[#FF4D00]/50'
                  }
                `}
              >
                <div className={`w-20 h-20 ${size.aspect} ${albumSize === size.value ? 'bg-linear-to-br from-[#FF4D00]/20 to-orange-500/20' : 'bg-gray-100'} rounded-lg mb-3 flex items-center justify-center`}>
                  <div className={`text-xl font-bold ${albumSize === size.value ? 'text-[#FF4D00]' : 'text-gray-400'}`}>
                    {size.value.split('x')[0]}×{size.value.split('x')[1]}
                  </div>
                </div>
                <span className="font-medium text-center text-sm text-gray-800">{size.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setCurrentStep(2)}
          className="px-10 py-4 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-[#FF4D00]/30 transition-all flex items-center mx-auto space-x-3 cursor-pointer"
        >
          <span>Continue to Upload Images</span>
          <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="text-center mb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center space-x-2 bg-linear-to-r from-[#FF4D00]/10 to-orange-500/10 border border-[#FF4D00]/20 px-4 py-2 rounded-full mb-4"
        >
          <Upload className="w-4 h-4 text-[#FF4D00]" />
          <span className="text-sm font-medium text-[#FF4D00]">UPLOAD IMAGES</span>
        </motion.div>
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Upload Your Photos
        </h2>
        <p className="text-gray-600 text-lg">
          Upload images for your album. Drag & drop supported.
        </p>
      </div>

      {/* Upload Area */}
      <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#FF4D00] transition-all p-12 mb-8">
        <div className="text-center">
          <div className="w-24 h-24 bg-linear-to-br from-[#FF4D00]/10 to-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Upload className="w-12 h-12 text-[#FF4D00]" />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Drop your images here</h3>
          <p className="text-gray-600 mb-6">
            Drag & drop images or click to browse. Supports JPG, PNG, HEIC
          </p>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleImageUpload(Array.from(e.target.files))}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="px-8 py-3 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold cursor-pointer hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all inline-block">
            Browse Files
          </label>
          <p className="text-sm text-gray-500 mt-4">Maximum 120 images, up to 50MB each</p>
        </div>
      </div>

      {/* Uploaded Images Preview */}
      {selectedImages.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">
              Uploaded Images ({selectedImages.length})
            </h3>
            <button 
              onClick={() => setSelectedImages([])}
              className="text-red-600 hover:text-red-700 text-sm font-medium"
            >
              Clear All
            </button>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {selectedImages.slice(0, 6).map((img, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden relative group">
                <img 
                  src={img} 
                  alt={`Uploaded ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {index === 5 && selectedImages.length > 6 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold">+{selectedImages.length - 6}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <motion.button
          whileHover={{ x: -5 }}
          onClick={() => setCurrentStep(1)}
          className="px-6 py-3 border-2 border-gray-200 rounded-xl font-medium hover:border-gray-300 transition-colors flex items-center text-gray-800"
        >
          <ChevronLeft className="w-5 h-5 mr-2" />
          Back to Setup
        </motion.button>
        <div className="text-sm text-gray-500 text-center">
          {selectedImages.length} images uploaded • Size: {sizes.find(s => s.value === albumSize)?.label}
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGeneratePreview}
          disabled={selectedImages.length === 0 || isGeneratingPreview}
          className="px-8 py-3 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold flex items-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {isGeneratingPreview ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <span>Generate Preview</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="max-w-7xl mx-auto"
  >
    <div className="text-center mb-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="inline-flex items-center space-x-2 bg-linear-to-r from-[#FF4D00]/10 to-orange-500/10 border border-[#FF4D00]/20 px-4 py-2 rounded-full mb-4"
      >
        <Eye className="w-4 h-4 text-[#FF4D00]" />
        <span className="text-sm font-medium text-[#FF4D00]">DESIGN & CUSTOMIZE</span>
      </motion.div>
      <h2 className="text-4xl font-bold mb-4 text-gray-800">
        Album Design Preview
      </h2>
      <p className="text-gray-600 text-lg">
        View your album layout. Click any page to navigate through images
      </p>
    </div>

    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Preview Area - 2/3 width */}
      <div className="lg:col-span-2">
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
          {/* Preview Controls */}
          <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
            <div className="flex items-center space-x-4">
              <h3 className="text-xl font-bold text-gray-800">{albumName}</h3>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setViewMode('book')}
                  className={`p-2 rounded-lg ${viewMode === 'book' ? 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <BookOpen className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/20' : 'text-gray-500 hover:bg-gray-100'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button 
                  onClick={handleZoomOut}
                  className="p-1.5 text-gray-600 hover:bg-gray-200 rounded cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-sm font-medium w-12 text-center">{zoomLevel}%</span>
                <button 
                  onClick={handleZoomIn}
                  className="p-1.5 text-gray-600 hover:bg-gray-200 rounded cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={toggleFullscreen}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Album Preview */}
          <div 
            ref={previewRef}
            className="relative bg-linear-to-br from-gray-50 to-gray-100 rounded-xl p-4 mb-6 min-h-[600px] overflow-y-auto"
            style={{ zoom: `${zoomLevel}%` }}
          >
            {viewMode === 'book' ? (
              // Book View - Single page view that navigates through array
              <div className="flex flex-col items-center justify-center p-8">
                {/* Current image counter */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center space-x-4 bg-linear-to-br from-[#FF4D00]/10 to-orange-500/10 px-6 py-3 rounded-full">
                    <span className="text-2xl font-bold text-[#FF4D00]">{currentPage}</span>
                    <span className="text-gray-500">of</span>
                    <span className="text-2xl font-bold text-gray-800">{selectedImages.length}</span>
                    <span className="text-gray-500">images</span>
                  </div>
                </div>
                
                {/* Single page view - simulates turning pages */}
                <div className="relative">
                  {/* Book container */}
                  <div className="relative">
                    {/* Previous page (peeking from left) */}
                    {currentPage > 1 && (
                      <motion.div
                        initial={{ x: -50, opacity: 0.3 }}
                        animate={{ x: 0, opacity: 0.7 }}
                        className="absolute -left-24 top-0 w-[300px] h-[400px] bg-white shadow-lg rounded-r-lg rounded-l-2xl overflow-hidden border border-gray-200/50 cursor-pointer z-10"
                        onClick={() => {
                          setCurrentPage(prev => prev - 1);
                          setCurrentFullImageIndex(currentPage - 2);
                        }}
                      >
                        <div className="absolute inset-4 rounded-lg overflow-hidden">
                          <img 
                            src={selectedImages[currentPage - 2]} 
                            alt={`Previous page`}
                            className="w-full h-full object-cover opacity-70"
                          />
                        </div>
                        <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                          {currentPage - 1}
                        </div>
                        <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 text-gray-500 text-sm">
                          ← Prev
                        </div>
                      </motion.div>
                    )}
                    
                    {/* Current main page */}
                    <motion.div
                      key={currentPage}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="w-[400px] h-[500px] bg-white shadow-2xl rounded-lg overflow-hidden relative border border-gray-200 cursor-pointer"
                      onClick={() => openFullImage(selectedImages[currentPage - 1], currentPage - 1)}
                    >
                      {/* Main image */}
                      <div className="absolute inset-4 rounded-lg overflow-hidden">
                        <img 
                          src={selectedImages[currentPage - 1]} 
                          alt={`Page ${currentPage}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <div className="text-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                          <div className="w-16 h-16 bg-linear-to-br from-[#FF4D00] to-orange-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Eye className="w-8 h-8 text-white" />
                          </div>
                          <span className="text-white font-semibold text-lg">View Full Screen</span>
                        </div>
                      </div>
                      
                      {/* Page number */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Page {currentPage}
                      </div>
                      
                      {/* Navigation hints */}
                      <div className="absolute top-1/2 -left-12 transform -translate-y-1/2 text-gray-500 text-sm">
                        {currentPage > 1 && "← Click for previous"}
                      </div>
                      <div className="absolute top-1/2 -right-12 transform -translate-y-1/2 text-gray-500 text-sm text-right">
                        {currentPage < selectedImages.length && "Click for next →"}
                      </div>
                    </motion.div>
                    
                    {/* Next page (peeking from right) */}
                    {currentPage < selectedImages.length && (
                      <motion.div
                        initial={{ x: 50, opacity: 0.3 }}
                        animate={{ x: 0, opacity: 0.7 }}
                        className="absolute -right-24 top-0 w-[300px] h-[400px] bg-white shadow-lg rounded-l-lg rounded-r-2xl overflow-hidden border border-gray-200/50 cursor-pointer z-10"
                        onClick={() => {
                          setCurrentPage(prev => prev + 1);
                          setCurrentFullImageIndex(currentPage);
                        }}
                      >
                        <div className="absolute inset-4 rounded-lg overflow-hidden">
                          <img 
                            src={selectedImages[currentPage]} 
                            alt={`Next page`}
                            className="w-full h-full object-cover opacity-70"
                          />
                        </div>
                        <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                          {currentPage + 1}
                        </div>
                        <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 text-gray-500 text-sm">
                          Next →
                        </div>
                      </motion.div>
                    )}
                  </div>
                  
                  {/* Image preview strip */}
                  <div className="mt-12">
                    <div className="text-center mb-4">
                      <h4 className="text-lg font-semibold text-gray-700 mb-2">All Images</h4>
                      <p className="text-sm text-gray-500">Click any thumbnail to jump to that image</p>
                    </div>
                    <div className="flex items-center justify-center space-x-2 overflow-x-auto pb-4 max-w-3xl mx-auto">
                      {selectedImages.map((img, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ scale: 1.1, y: -5 }}
                          onClick={() => {
                            setCurrentPage(index + 1);
                            setCurrentFullImageIndex(index);
                          }}
                          className={`shrink-0 w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-2 ${
                            currentPage === index + 1 
                              ? 'border-[#FF4D00] ring-2 ring-[#FF4D00]/30' 
                              : 'border-transparent'
                          }`}
                        >
                          <img 
                            src={img} 
                            alt={`Thumb ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-black/80 text-white text-xs rounded-full flex items-center justify-center">
                            {index + 1}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Page navigation controls */}
                <div className="flex items-center justify-center space-x-8 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setCurrentPage(prev => Math.max(prev - 1, 1));
                      setCurrentFullImageIndex(currentPage - 2);
                    }}
                    disabled={currentPage <= 1}
                    className="px-6 py-3 bg-linear-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-semibold flex items-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer border border-gray-300"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Previous Image</span>
                  </motion.button>
                  
                  <div className="flex flex-col items-center">
                    <div className="text-lg font-bold text-gray-800">
                      {currentPage} / {selectedImages.length}
                    </div>
                    <div className="text-sm text-gray-500">Images</div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setCurrentPage(prev => Math.min(prev + 1, selectedImages.length));
                      setCurrentFullImageIndex(currentPage);
                    }}
                    disabled={currentPage >= selectedImages.length}
                    className="px-6 py-3 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold flex items-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>Next Image</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
                
                {/* Progress bar */}
                <div className="w-full max-w-lg mt-6">
                  <input
                    type="range"
                    min="1"
                    max={selectedImages.length}
                    value={currentPage}
                    onChange={(e) => {
                      const page = parseInt(e.target.value);
                      setCurrentPage(page);
                      setCurrentFullImageIndex(page - 1);
                    }}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF4D00]"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-1">
                    <span>Image 1</span>
                    <span>Image {selectedImages.length}</span>
                  </div>
                </div>
              </div>
            ) : (
              // Grid View
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4">
                {selectedImages.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                    onClick={() => {
                      openFullImage(img, index);
                      setCurrentPage(index + 1);
                    }}
                  >
                    <img 
                      src={img} 
                      alt={`Image ${index + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center">
                        <div className="w-10 h-10 bg-linear-to-br from-[#FF4D00] to-orange-600 rounded-full flex items-center justify-center mx-auto mb-1">
                          <Eye className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white text-sm font-medium">View Full</span>
                      </div>
                    </div>
                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                      {index + 1}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Image Count and Actions */}
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <span className="font-semibold">{selectedImages.length}</span> images • 
              <span className="ml-2">Current: Image {currentPage}</span>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => openFullImage(selectedImages[currentPage - 1], currentPage - 1)}
                className="px-4 py-2 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-[#FF4D00]/30 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
                <span>View Full Screen</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sharing Section - 1/3 width */}
      <div className="space-y-8">
        {/* Share Card */}
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Share Your Album</h3>
          
          {/* Share Link */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Shareable Link
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={previewUrl}
                readOnly
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-gray-50 text-sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShareAlbum}
                className="px-4 py-2 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-lg font-semibold flex items-center space-x-2 cursor-pointer"
              >
                <Link2 className="w-4 h-4" />
                <span>Copy</span>
              </motion.button>
            </div>
          </div>

          {/* Quick Share Buttons */}
          <div className="space-y-4">
            <h4 className="font-semibold text-gray-800">Share Instantly</h4>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <Facebook className="w-5 h-5" />, label: 'Facebook', color: 'bg-blue-500 hover:bg-blue-600' },
                { icon: <Twitter className="w-5 h-5" />, label: 'Twitter', color: 'bg-sky-500 hover:bg-sky-600' },
                { icon: <Instagram className="w-5 h-5" />, label: 'Instagram', color: 'bg-pink-500 hover:bg-pink-600' },
                { icon: <MessageCircle className="w-5 h-5" />, label: 'WhatsApp', color: 'bg-green-500 hover:bg-green-600' },
                { icon: <MailIcon className="w-5 h-5" />, label: 'Email', color: 'bg-gray-500 hover:bg-gray-600' },
                { icon: <QrCode className="w-5 h-5" />, label: 'QR Code', color: 'bg-purple-500 hover:bg-purple-600' },
              ].map((social, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`${social.color} text-white rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer`}
                >
                  {social.icon}
                  <span className="text-xs mt-1">{social.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Export Card */}
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Export Options</h3>
          <div className="space-y-4">
            <button 
              onClick={handleExportAlbum}
              className="w-full py-3 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-lg font-semibold flex items-center justify-center space-x-3 hover:shadow-lg hover:shadow-[#FF4D00]/30 cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>Export Album</span>
            </button>
            <button className="w-full py-3 border-2 border-[#FF4D00] text-[#FF4D00] rounded-lg font-semibold hover:bg-[#FF4D00]/5 cursor-pointer">
              Print Album
            </button>
          </div>
        </div>

        {/* Album Info Card */}
        <div className="bg-linear-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Album Info</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Album Name:</span>
              <span className="font-semibold text-gray-800">{albumName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Size:</span>
              <span className="font-semibold text-gray-800">{sizes.find(s => s.value === albumSize)?.label}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Images:</span>
              <span className="font-semibold text-gray-800">{selectedImages.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Current Image:</span>
              <span className="font-semibold text-gray-800">{currentPage} of {selectedImages.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">View Mode:</span>
              <span className="font-semibold text-gray-800">{viewMode === 'book' ? 'Book View' : 'Grid View'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Navigation */}
    <div className="flex justify-between items-center mt-8 pt-8 border-t border-gray-200">
      <motion.button
        whileHover={{ x: -5 }}
        onClick={() => setCurrentStep(2)}
        className="px-6 py-3 border-2 border-gray-200 rounded-xl font-medium hover:border-gray-300 transition-colors flex items-center cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5 mr-2" />
        Back to Upload
      </motion.button>
      <div className="text-sm text-gray-500 text-center">
        Click images to navigate • {selectedImages.length} images loaded
      </div>
    </div>
  </motion.div>
);

  return (
    <div className="overflow-hidden bg-linear-to-b from-gray-50 to-white min-h-screen">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-linear-to-br from-[#FF4D00]/10 to-orange-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-linear-to-br from-green-400/10 to-emerald-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" />
      
      {/* Main Content */}
      <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        {/* Progress Steps - Fixed at top */}
        <div className="mb-8 sticky top-20 z-30 bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Manual Album Design
              </h1>
              <p className="text-gray-600">
                Upload images and view them in beautiful 50% preview
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:border-gray-400">
                <Save className="w-5 h-5" />
              </button>
              <button className="px-6 py-2 bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold">
                Save Draft
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 transform -translate-y-1/2 rounded-full"></div>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: (currentStep - 1) / (steps.length - 1) }}
              className="absolute top-1/2 left-0 h-1 bg-linear-to-r from-[#FF4D00] to-orange-600 transform -translate-y-1/2 origin-left rounded-full"
            />
            
            {/* Step Indicators */}
            <div className="relative flex justify-between">
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center relative z-10 cursor-pointer"
                  onClick={() => {
                    if (step.number <= currentStep) setCurrentStep(step.number);
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className={`
                      w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold
                      ${currentStep >= step.number 
                        ? `bg-linear-to-br ${step.color} text-white shadow-lg` 
                        : 'bg-white border-2 border-gray-300 text-gray-400'
                      }
                      transition-all duration-300
                    `}
                  >
                    {currentStep > step.number ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      step.icon
                    )}
                  </motion.div>
                  
                  <span className={`mt-3 text-sm font-medium ${currentStep >= step.number ? 'text-gray-900' : 'text-gray-500'}`}>
                    {step.title}
                  </span>
                  
                  {/* Step Number */}
                  <div className={`
                    absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                    ${currentStep >= step.number 
                      ? 'bg-white text-[#FF4D00] border-2 border-white' 
                      : 'bg-gray-300 text-gray-700'
                    }
                    shadow-lg
                  `}>
                    {step.number}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 p-8 mb-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>
      </div>

      {/* Full Image Viewer Modal */}
      <AnimatePresence>
        {showFullImage && selectedFullImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
            onClick={closeFullImage}
          >
            {/* Top Controls Bar */}
            <div className="absolute top-0 left-0 right-0 z-20 bg-linear-to-br from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={closeFullImage}
                    className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  <div className="text-white">
                    <h3 className="font-semibold">{albumName}</h3>
                    <p className="text-sm text-gray-300">
                      Image {currentFullImageIndex + 1} of {selectedImages.length}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {/* View Mode Toggle */}
                  <button
                    onClick={() => setFullViewMode(fullViewMode === 'single' ? 'grid' : 'single')}
                    className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70"
                  >
                    {fullViewMode === 'single' ? <Grid className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                  
                  {/* Zoom Controls */}
                  <div className="flex items-center space-x-2 bg-black/50 rounded-lg p-1">
                    <button onClick={handleFullZoomOut} className="p-2 text-white hover:bg-black/70 rounded">
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-white text-sm w-12 text-center">{fullZoom}%</span>
                    <button onClick={handleFullZoomIn} className="p-2 text-white hover:bg-black/70 rounded">
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button onClick={resetFullZoom} className="p-2 text-white hover:bg-black/70 rounded text-sm">
                      100%
                    </button>
                  </div>
                  
                  {/* Slideshow Controls */}
                  <button
                    onClick={togglePlaySlideshow}
                    className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                  
                  {/* Download Button */}
                  <button className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Main Image Area */}
            <div className="absolute inset-0 flex items-center justify-center p-4 pt-20 pb-20">
              {fullViewMode === 'single' ? (
                // Single Image View
                <motion.div
                  key={currentFullImageIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative max-w-full max-h-full"
                  style={{ transform: `scale(${fullZoom / 100})` }}
                  ref={fullImageRef}
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={selectedFullImage}
                    alt={`Full Image ${currentFullImageIndex + 1}`}
                    className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                  />
                  
                  {/* Image Info Overlay */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                    {currentFullImageIndex + 1} / {selectedImages.length}
                  </div>
                </motion.div>
              ) : (
                // Grid View - All images 100% visible
                <div className="w-full h-full overflow-y-auto">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
                    {selectedImages.map((img, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="relative group cursor-pointer"
                        onClick={() => {
                          setCurrentFullImageIndex(index);
                          setSelectedFullImage(img);
                          setFullViewMode('single');
                        }}
                      >
                        <img
                          src={img}
                          alt={`Image ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-all duration-300"
                        />
                        <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-semibold ${
                          index === currentFullImageIndex 
                            ? 'bg-green-600 text-white' 
                            : 'bg-black/70 text-white'
                        }`}>
                          {index + 1}
                        </div>
                        {index === currentFullImageIndex && (
                          <div className="absolute inset-0 border-2 border-green-500 rounded-lg pointer-events-none"></div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 z-20 bg-linear-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                {/* Navigation Arrows */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={prevFullImage}
                    disabled={currentFullImageIndex === 0}
                    className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  
                  <button
                    onClick={nextFullImage}
                    disabled={currentFullImageIndex === selectedImages.length - 1}
                    className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
                
                {/* Image Counter */}
                <div className="text-white text-center">
                  <div className="text-2xl font-bold">{currentFullImageIndex + 1}</div>
                  <div className="text-sm text-gray-300">of {selectedImages.length}</div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex items-center space-x-2">
                  <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
                    <Bookmark className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <input
                  type="range"
                  min="0"
                  max={selectedImages.length - 1}
                  value={currentFullImageIndex}
                  onChange={(e) => {
                    const index = parseInt(e.target.value);
                    setCurrentFullImageIndex(index);
                    setSelectedFullImage(selectedImages[index]);
                  }}
                  className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManualDesign;