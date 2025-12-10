// import React, { useState, useRef, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   Eye, Download, Share2,
//   Maximize2, X, ChevronLeft, ChevronRight,
//   ZoomIn, ZoomOut, Grid, Eye as EyeIcon,
//   Play, Pause, Heart, Bookmark,
//   Facebook, Twitter, Instagram, MessageCircle,
//   Mail as MailIcon, QrCode, Link2,
//   BookOpen, Check, Printer, ExternalLink
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import toast from 'react-hot-toast';

// const AlbumPreview = ({ 
//   selectedImages, 
//   albumName, 
//   albumSize, 
//   pageCount,
//   onBackToUpload,
//   onExportAlbum
// }) => {
//   const navigate = useNavigate();
//   const [previewUrl] = useState('https://app.albumdraft.com/albums/KcDOfv_Yjrq0HoVt#page=24');
//   const [viewMode, setViewMode] = useState('book');
  
//   // Full image viewer states
//   const [showFullImage, setShowFullImage] = useState(false);
//   const [selectedFullImage, setSelectedFullImage] = useState(null);
//   const [currentFullImageIndex, setCurrentFullImageIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [playInterval, setPlayInterval] = useState(null);
//   const [fullViewMode, setFullViewMode] = useState('single');
//   const [fullZoom, setFullZoom] = useState(100);
  
//   const previewRef = useRef(null);
//   const fullImageRef = useRef(null);

//   const sizes = [
//     { value: '10x10', label: '10" × 10" Square', aspect: 'aspect-square', popular: true },
//     { value: '12x12', label: '12" × 12" Square', aspect: 'aspect-square', popular: false },
//     { value: '11x14', label: '11" × 14" Portrait', aspect: 'aspect-[11/14]', popular: false },
//     { value: '14x11', label: '14" × 11" Landscape', aspect: 'aspect-[14/11]', popular: false },
//   ];

//   const handleShareAlbum = () => {
//     navigator.clipboard.writeText(previewUrl);
//     toast.success('Album link copied to clipboard!');
//   };

//   const handleExport = () => {
//     if (onExportAlbum) {
//       onExportAlbum();
//     } else {
//       toast.success('🎉 Album exported successfully!');
//       navigate('/dashboard');
//     }
//   };

//   const toggleFullscreen = () => {
//     if (!document.fullscreenElement) {
//       previewRef.current.requestFullscreen();
//     } else {
//       document.exitFullscreen();
//     }
//   };

//   // Full Image Viewer Functions
//   const openFullImage = (imageSrc, imageIndex) => {
//     setSelectedFullImage(imageSrc);
//     setCurrentFullImageIndex(imageIndex);
//     setShowFullImage(true);
//     setFullZoom(100);
//   };

//   const closeFullImage = () => {
//     setShowFullImage(false);
//     setSelectedFullImage(null);
//     setIsPlaying(false);
//     if (playInterval) {
//       clearInterval(playInterval);
//       setPlayInterval(null);
//     }
//   };

//   const nextFullImage = () => {
//     if (currentFullImageIndex < selectedImages.length - 1) {
//       const nextIndex = currentFullImageIndex + 1;
//       setCurrentFullImageIndex(nextIndex);
//       setSelectedFullImage(selectedImages[nextIndex]);
//     }
//   };

//   const prevFullImage = () => {
//     if (currentFullImageIndex > 0) {
//       const prevIndex = currentFullImageIndex - 1;
//       setCurrentFullImageIndex(prevIndex);
//       setSelectedFullImage(selectedImages[prevIndex]);
//     }
//   };

//   const togglePlaySlideshow = () => {
//     if (isPlaying) {
//       setIsPlaying(false);
//       if (playInterval) {
//         clearInterval(playInterval);
//         setPlayInterval(null);
//       }
//     } else {
//       setIsPlaying(true);
//       const interval = setInterval(() => {
//         if (currentFullImageIndex < selectedImages.length - 1) {
//           nextFullImage();
//         } else {
//           setIsPlaying(false);
//           clearInterval(interval);
//           setPlayInterval(null);
//         }
//       }, 3000);
//       setPlayInterval(interval);
//     }
//   };

//   const handleFullZoomIn = () => {
//     setFullZoom(prev => Math.min(prev + 25, 300));
//   };

//   const handleFullZoomOut = () => {
//     setFullZoom(prev => Math.max(prev - 25, 50));
//   };

//   const resetFullZoom = () => {
//     setFullZoom(100);
//   };

//   // Handle keyboard navigation
//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (!showFullImage) return;
      
//       switch(e.key) {
//         case 'ArrowRight':
//         case ' ':
//           e.preventDefault();
//           nextFullImage();
//           break;
//         case 'ArrowLeft':
//           e.preventDefault();
//           prevFullImage();
//           break;
//         case 'Escape':
//           closeFullImage();
//           break;
//         case '+':
//         case '=':
//           e.preventDefault();
//           handleFullZoomIn();
//           break;
//         case '-':
//           e.preventDefault();
//           handleFullZoomOut();
//           break;
//         case '0':
//           e.preventDefault();
//           resetFullZoom();
//           break;
//       }
//     };

//     window.addEventListener('keydown', handleKeyDown);
//     return () => window.removeEventListener('keydown', handleKeyDown);
//   }, [showFullImage, currentFullImageIndex]);

//   // Cleanup interval on unmount
//   useEffect(() => {
//     return () => {
//       if (playInterval) {
//         clearInterval(playInterval);
//       }
//     };
//   }, [playInterval]);

//   return (
//     <>
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-8">
//           <motion.div
//             initial={{ scale: 0 }}
//             animate={{ scale: 1 }}
//             className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 px-4 py-2 rounded-full mb-4"
//           >
//             <Eye className="w-4 h-4 text-green-600" />
//             <span className="text-sm font-medium text-green-600">PREVIEW & SHARE</span>
//           </motion.div>
//           <h2 className="text-4xl font-bold mb-4 text-gray-800">
//             Album Preview & Sharing
//           </h2>
//           <p className="text-gray-600 text-lg">
//             Click any image to view it in fullscreen
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-3 gap-8">
//           {/* Main Preview Area - 2/3 width */}
//           <div className="lg:col-span-2">
//             <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
//               {/* Preview Controls */}
//               <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
//                 <div className="flex items-center space-x-4">
//                   <h3 className="text-xl font-bold text-gray-800">{albumName}</h3>
//                   <div className="flex items-center space-x-2">
//                     <button 
//                       onClick={() => setViewMode('book')}
//                       className={`p-2 rounded-lg ${viewMode === 'book' ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}
//                     >
//                       <BookOpen className="w-5 h-5" />
//                     </button>
//                     <button 
//                       onClick={() => setViewMode('grid')}
//                       className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-green-100 text-green-600' : 'text-gray-500 hover:bg-gray-100'}`}
//                     >
//                       <Grid className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-4">
//                   <button 
//                     onClick={toggleFullscreen}
//                     className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer"
//                   >
//                     <Maximize2 className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>

//               {/* Album Preview */}
//               <div 
//                 ref={previewRef}
//                 className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 mb-6 min-h-[600px] overflow-y-auto"
//               >
//                 {viewMode === 'book' ? (
//                   // Book View - 50% visible images
//                   <div className="space-y-8 p-4">
//                     {[...Array(Math.ceil(selectedImages.length / 2))].map((_, pairIndex) => {
//                       const leftIndex = pairIndex * 2;
//                       const rightIndex = leftIndex + 1;
                      
//                       return (
//                         <div key={pairIndex} className="flex items-center justify-center space-x-8">
//                           {/* Left Page - 50% visible */}
//                           <motion.div
//                             initial={{ opacity: 0, x: -20 }}
//                             animate={{ opacity: 1, x: 0 }}
//                             transition={{ delay: pairIndex * 0.1 }}
//                             className=" bg-white shadow-xl rounded-l-2xl rounded-r overflow-hidden relative border-r border-gray-200 group cursor-pointer"
//                             onClick={() => openFullImage(selectedImages[leftIndex], leftIndex)}
//                           >
//                             {/* 50% visible image with gradient overlay */}
//                             <div className="relative w-full h-full overflow-hidden">
//                               <div className="absolute inset-0 w-1/2 overflow-hidden">
//                                 <img 
//                                   src={selectedImages[leftIndex] || ''} 
//                                   alt={`Page ${leftIndex + 1}`}
//                                   className="w-full h-full object-cover"
//                                 />
//                               </div>
//                               <div className="absolute right-0 inset-y-0 w-1/2 bg-gradient-to-r from-gray-900/80 to-transparent flex items-center justify-center">
//                                 <div className="text-center p-8">
//                                   <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
//                                     <Eye className="w-8 h-8 text-white" />
//                                   </div>
//                                   <h4 className="text-xl font-bold text-white mb-2">View Full Image</h4>
//                                   <p className="text-gray-300 mb-4">Click to view 100%</p>
//                                   <div className="px-4 py-2 bg-white/20 rounded-lg">
//                                     <span className="text-white font-semibold">50% Visible</span>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                             <div className="absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
//                               Page {leftIndex + 1}
//                             </div>
//                           </motion.div>
                          
//                           {/* Right Page - 50% visible */}
//                           {rightIndex < selectedImages.length && (
//                             <motion.div
//                               initial={{ opacity: 0, x: 20 }}
//                               animate={{ opacity: 1, x: 0 }}
//                               transition={{ delay: pairIndex * 0.1 + 0.05 }}
//                               className="w-96 h-[400px] bg-white shadow-xl rounded-r-2xl rounded-l overflow-hidden relative border-l border-gray-200 group cursor-pointer"
//                               onClick={() => openFullImage(selectedImages[rightIndex], rightIndex)}
//                             >
//                               <div className="relative w-full h-full overflow-hidden">
//                                 <div className="absolute inset-0 w-1/2 left-1/2 overflow-hidden">
//                                   <img 
//                                     src={selectedImages[rightIndex]} 
//                                     alt={`Page ${rightIndex + 1}`}
//                                     className="w-full h-full object-cover"
//                                   />
//                                 </div>
//                                 <div className="absolute left-0 inset-y-0 w-1/2 bg-gradient-to-l from-gray-900/80 to-transparent flex items-center justify-center">
//                                   <div className="text-center p-8">
//                                     <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
//                                       <Eye className="w-8 h-8 text-white" />
//                                     </div>
//                                     <h4 className="text-xl font-bold text-white mb-2">View Full Image</h4>
//                                     <p className="text-gray-300 mb-4">Click to view 100%</p>
//                                     <div className="px-4 py-2 bg-white/20 rounded-lg">
//                                       <span className="text-white font-semibold">50% Visible</span>
//                                     </div>
//                                   </div>
//                                 </div>
//                               </div>
//                               <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
//                                 Page {rightIndex + 1}
//                               </div>
//                             </motion.div>
//                           )}
//                         </div>
//                       );
//                     })}
//                   </div>
//                 ) : (
//                   // Grid View - 50% visible images
//                   <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4">
//                     {selectedImages.map((img, index) => (
//                       <motion.div
//                         key={index}
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         transition={{ delay: index * 0.05 }}
//                         className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer shadow-lg"
//                         onClick={() => openFullImage(img, index)}
//                       >
//                         {/* 50% visible image with gradient overlay */}
//                         <div className="relative w-full h-full">
//                           <div className="absolute inset-0 w-1/2 overflow-hidden">
//                             <img 
//                               src={img} 
//                               alt={`Image ${index + 1}`}
//                               className="w-full h-full object-cover"
//                             />
//                           </div>
//                           <div className="absolute right-0 inset-y-0 w-1/2 bg-gradient-to-r from-gray-900/80 to-transparent flex items-center justify-center">
//                             <div className="text-center p-4">
//                               <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
//                                 <Eye className="w-6 h-6 text-white" />
//                               </div>
//                               <p className="text-white text-sm font-medium">View Full</p>
//                               <div className="mt-2 px-3 py-1 bg-white/20 rounded-full">
//                                 <span className="text-white text-xs">50%</span>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                         <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
//                           {index + 1}
//                         </div>
//                       </motion.div>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Image Count and Actions */}
//               <div className="flex items-center justify-between">
//                 <div className="text-sm text-gray-600">
//                   <span className="font-semibold">{selectedImages.length}</span> images • 
//                   <span className="ml-2">Click any image to view fullscreen</span>
//                 </div>
//                 <div className="flex items-center space-x-3">
//                   <button 
//                     onClick={() => openFullImage(selectedImages[0], 0)}
//                     className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-green-500/30"
//                   >
//                     <Maximize2 className="w-4 h-4" />
//                     <span>View All Fullscreen</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Sharing Section - 1/3 width */}
//           <div className="space-y-8">
//             {/* Share Card */}
//             <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
//               <h3 className="text-xl font-bold text-gray-800 mb-6">Share Your Album</h3>
              
//               {/* Share Link */}
//               <div className="mb-6">
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Shareable Link
//                 </label>
//                 <div className="flex items-center space-x-2">
//                   <input
//                     type="text"
//                     value={previewUrl}
//                     readOnly
//                     className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-800 bg-gray-50 text-sm"
//                   />
//                   <motion.button
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     onClick={handleShareAlbum}
//                     className="px-4 py-2 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-lg font-semibold flex items-center space-x-2"
//                   >
//                     <Link2 className="w-4 h-4" />
//                     <span>Copy</span>
//                   </motion.button>
//                 </div>
//               </div>

//               {/* Quick Share Buttons */}
//               <div className="space-y-4">
//                 <h4 className="font-semibold text-gray-800">Share Instantly</h4>
//                 <div className="grid grid-cols-2 gap-3">
//                   {[
//                     { icon: <Facebook className="w-5 h-5" />, label: 'Facebook', color: 'bg-blue-500 hover:bg-blue-600' },
//                     { icon: <Twitter className="w-5 h-5" />, label: 'Twitter', color: 'bg-sky-500 hover:bg-sky-600' },
//                     { icon: <Instagram className="w-5 h-5" />, label: 'Instagram', color: 'bg-pink-500 hover:bg-pink-600' },
//                     { icon: <MessageCircle className="w-5 h-5" />, label: 'WhatsApp', color: 'bg-green-500 hover:bg-green-600' },
//                     { icon: <MailIcon className="w-5 h-5" />, label: 'Email', color: 'bg-gray-500 hover:bg-gray-600' },
//                     { icon: <QrCode className="w-5 h-5" />, label: 'QR Code', color: 'bg-purple-500 hover:bg-purple-600' },
//                   ].map((social, index) => (
//                     <motion.button
//                       key={index}
//                       whileHover={{ scale: 1.02, y: -2 }}
//                       whileTap={{ scale: 0.98 }}
//                       className={`${social.color} text-white rounded-lg p-3 flex flex-col items-center justify-center transition-all`}
//                     >
//                       {social.icon}
//                       <span className="text-xs mt-1">{social.label}</span>
//                     </motion.button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Export Card */}
//             <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
//               <h3 className="text-xl font-bold text-gray-800 mb-4">Export Options</h3>
//               <div className="space-y-4">
//                 <button 
//                   onClick={handleExport}
//                   className="w-full py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-lg font-semibold flex items-center justify-center space-x-3 hover:shadow-lg hover:shadow-green-500/30"
//                 >
//                   <Download className="w-5 h-5" />
//                   <span>Export Album</span>
//                 </button>
//                 <button className="w-full py-3 border-2 border-[#ff4d00] text-[#ff4f00] rounded-lg font-semibold hover:bg-green-50 cursor-pointer">
//                   Print Album
//                 </button>
//               </div>
//             </div>

//             {/* Album Info Card */}
//             <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
//               <h3 className="text-xl font-bold text-gray-800 mb-4">Album Info</h3>
//               <div className="space-y-3">
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Album Name:</span>
//                   <span className="font-semibold text-gray-800">{albumName}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Size:</span>
//                   <span className="font-semibold text-gray-800">
//                     {sizes.find(s => s.value === albumSize)?.label || albumSize}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Pages:</span>
//                   <span className="font-semibold text-gray-800">{pageCount}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">Images:</span>
//                   <span className="font-semibold text-gray-800">{selectedImages.length}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-600">View Mode:</span>
//                   <span className="font-semibold text-gray-800">{viewMode === 'book' ? 'Book View' : 'Grid View'}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Navigation */}
//         <div className="flex justify-between items-center mt-8 pt-8 border-t border-gray-200">
//           <motion.button
//             whileHover={{ x: -5 }}
//             onClick={onBackToUpload}
//             className="px-6 py-3 border-2 border-gray-200 rounded-xl font-medium hover:border-gray-300 transition-colors flex items-center"
//           >
//             <ChevronLeft className="w-5 h-5 mr-2" />
//             Back to Upload
//           </motion.button>
//           <div className="text-sm text-gray-500 text-center">
//             Click any image to view fullscreen • {selectedImages.length} images loaded
//           </div>
//         </div>
//       </div>

//       {/* Full Image Viewer Modal */}
//       <AnimatePresence>
//         {showFullImage && selectedFullImage && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 bg-black"
//             onClick={closeFullImage}
//           >
//             {/* Top Controls Bar */}
//             <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-black/80 to-transparent p-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center space-x-4">
//                   <button
//                     onClick={closeFullImage}
//                     className="p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
//                   >
//                     <X className="w-6 h-6" />
//                   </button>
//                   <div className="text-white">
//                     <h3 className="font-semibold">{albumName}</h3>
//                     <p className="text-sm text-gray-300">
//                       Image {currentFullImageIndex + 1} of {selectedImages.length}
//                     </p>
//                   </div>
//                 </div>
                
//                 <div className="flex items-center space-x-2">
//                   {/* View Mode Toggle */}
//                   <button
//                     onClick={() => setFullViewMode(fullViewMode === 'single' ? 'grid' : 'single')}
//                     className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70"
//                   >
//                     {fullViewMode === 'single' ? <Grid className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
//                   </button>
                  
//                   {/* Zoom Controls */}
//                   <div className="flex items-center space-x-2 bg-black/50 rounded-lg p-1">
//                     <button onClick={handleFullZoomOut} className="p-2 text-white hover:bg-black/70 rounded">
//                       <ZoomOut className="w-4 h-4" />
//                     </button>
//                     <span className="text-white text-sm w-12 text-center">{fullZoom}%</span>
//                     <button onClick={handleFullZoomIn} className="p-2 text-white hover:bg-black/70 rounded">
//                       <ZoomIn className="w-4 h-4" />
//                     </button>
//                     <button onClick={resetFullZoom} className="p-2 text-white hover:bg-black/70 rounded text-sm">
//                       100%
//                     </button>
//                   </div>
                  
//                   {/* Slideshow Controls */}
//                   <button
//                     onClick={togglePlaySlideshow}
//                     className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70"
//                   >
//                     {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
//                   </button>
                  
//                   {/* Download Button */}
//                   <button className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
//                     <Download className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Main Image Area */}
//             <div className="absolute inset-0 flex items-center justify-center p-4 pt-20 pb-20">
//               {fullViewMode === 'single' ? (
//                 // Single Image View
//                 <motion.div
//                   key={currentFullImageIndex}
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   className="relative max-w-full max-h-full"
//                   style={{ transform: `scale(${fullZoom / 100})` }}
//                   ref={fullImageRef}
//                   onClick={(e) => e.stopPropagation()}
//                 >
//                   <img
//                     src={selectedFullImage}
//                     alt={`Full Image ${currentFullImageIndex + 1}`}
//                     className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
//                   />
                  
//                   {/* Image Info Overlay */}
//                   <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
//                     {currentFullImageIndex + 1} / {selectedImages.length}
//                   </div>
//                 </motion.div>
//               ) : (
//                 // Grid View - All images 100% visible
//                 <div className="w-full h-full overflow-y-auto">
//                   <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
//                     {selectedImages.map((img, index) => (
//                       <motion.div
//                         key={index}
//                         initial={{ opacity: 0, scale: 0.9 }}
//                         animate={{ opacity: 1, scale: 1 }}
//                         transition={{ delay: index * 0.05 }}
//                         className="relative group cursor-pointer"
//                         onClick={() => {
//                           setCurrentFullImageIndex(index);
//                           setSelectedFullImage(img);
//                           setFullViewMode('single');
//                         }}
//                       >
//                         <img
//                           src={img}
//                           alt={`Image ${index + 1}`}
//                           className="w-full h-48 object-cover rounded-lg shadow-lg group-hover:shadow-2xl transition-all duration-300"
//                         />
//                         <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-semibold ${
//                           index === currentFullImageIndex 
//                             ? 'bg-green-600 text-white' 
//                             : 'bg-black/70 text-white'
//                         }`}>
//                           {index + 1}
//                         </div>
//                         {index === currentFullImageIndex && (
//                           <div className="absolute inset-0 border-2 border-green-500 rounded-lg pointer-events-none"></div>
//                         )}
//                       </motion.div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Bottom Controls Bar */}
//             <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-black/80 to-transparent p-4">
//               <div className="flex items-center justify-between">
//                 {/* Navigation Arrows */}
//                 <div className="flex items-center space-x-4">
//                   <button
//                     onClick={prevFullImage}
//                     disabled={currentFullImageIndex === 0}
//                     className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     <ChevronLeft className="w-6 h-6" />
//                   </button>
                  
//                   <button
//                     onClick={nextFullImage}
//                     disabled={currentFullImageIndex === selectedImages.length - 1}
//                     className="p-3 bg-black/50 text-white rounded-full hover:bg-black/70 disabled:opacity-50 disabled:cursor-not-allowed"
//                   >
//                     <ChevronRight className="w-6 h-6" />
//                   </button>
//                 </div>
                
//                 {/* Image Counter */}
//                 <div className="text-white text-center">
//                   <div className="text-2xl font-bold">{currentFullImageIndex + 1}</div>
//                   <div className="text-sm text-gray-300">of {selectedImages.length}</div>
//                 </div>
                
//                 {/* Action Buttons */}
//                 <div className="flex items-center space-x-2">
//                   <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
//                     <Heart className="w-5 h-5" />
//                   </button>
//                   <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
//                     <Share2 className="w-5 h-5" />
//                   </button>
//                   <button className="p-2 bg-black/50 text-white rounded-lg hover:bg-black/70">
//                     <Bookmark className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
              
//               {/* Progress Bar */}
//               <div className="mt-4">
//                 <input
//                   type="range"
//                   min="0"
//                   max={selectedImages.length - 1}
//                   value={currentFullImageIndex}
//                   onChange={(e) => {
//                     const index = parseInt(e.target.value);
//                     setCurrentFullImageIndex(index);
//                     setSelectedFullImage(selectedImages[index]);
//                   }}
//                   className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
//                 />
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// };

// export default AlbumPreview;