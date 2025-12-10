import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Filter, Star, Download,
  Eye, Calendar, Users, TrendingUp,
  Grid, List, BookOpen, Sparkles,
  Heart, Share2, Zap, Clock,
  ChevronRight, Plus, Award, Crown,
  Layers, Palette, Target, ArrowUpRight,
  CheckCircle, Trophy, Medal, Globe,
  Camera, Bookmark, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Templates = () => {
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState('grid');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [favorites, setFavorites] = useState([1, 3, 5]);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Templates', icon: <Layers className="w-4 h-4" />, count: 48 },
    { id: 'wedding', name: 'Wedding', icon: <Camera className="w-4 h-4" />, count: 12 },
    { id: 'portfolio', name: 'Portfolio', icon: <Palette className="w-4 h-4" />, count: 8 },
    { id: 'event', name: 'Event', icon: <Calendar className="w-4 h-4" />, count: 10 },
    { id: 'travel', name: 'Travel', icon: <Globe className="w-4 h-4" />, count: 6 },
    { id: 'family', name: 'Family', icon: <Users className="w-4 h-4" />, count: 8 },
    { id: 'business', name: 'Business', icon: <TrendingUp className="w-4 h-4" />, count: 4 },
  ];

  const sortOptions = [
    { id: 'popular', name: 'Most Popular', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'newest', name: 'Newest', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'downloaded', name: 'Most Downloaded', icon: <Download className="w-4 h-4" /> },
    { id: 'rating', name: 'Highest Rated', icon: <Star className="w-4 h-4" /> },
    { id: 'featured', name: 'Featured', icon: <Award className="w-4 h-4" /> },
  ];

  const templates = [
    {
      id: 1,
      name: 'Elegant Wedding',
      category: 'wedding',
      pages: '20+2',
      images: 62,
      rating: 4.9,
      reviews: 124,
      downloads: 1240,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-500/10 to-pink-500/10',
      featured: true,
      new: false,
      premium: true,
      price: '₹199',
      description: 'Timeless design for wedding memories'
    },
    {
      id: 2,
      name: 'Modern Portfolio',
      category: 'portfolio',
      pages: '16+2',
      images: 48,
      rating: 4.7,
      reviews: 89,
      downloads: 890,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-500/10 to-cyan-500/10',
      featured: false,
      new: true,
      premium: false,
      price: '₹149',
      description: 'Clean design for professionals'
    },
    {
      id: 3,
      name: 'Travel Diary',
      category: 'travel',
      pages: '30+2',
      images: 92,
      rating: 4.8,
      reviews: 156,
      downloads: 1560,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-500/10 to-teal-500/10',
      featured: true,
      new: false,
      premium: true,
      price: '₹249',
      description: 'Perfect for travel photography'
    },
    {
      id: 4,
      name: 'Corporate Event',
      category: 'event',
      pages: '16+2',
      images: 50,
      rating: 4.6,
      reviews: 72,
      downloads: 720,
      color: 'from-gray-700 to-gray-900',
      bgColor: 'from-gray-700/10 to-gray-900/10',
      featured: false,
      new: false,
      premium: false,
      price: '₹129',
      description: 'Professional corporate reports'
    },
    {
      id: 5,
      name: 'Family Memories',
      category: 'family',
      pages: '24+2',
      images: 72,
      rating: 4.9,
      reviews: 210,
      downloads: 2100,
      color: 'from-[#FF4D00] to-orange-600',
      bgColor: 'from-[#FF4D00]/10 to-orange-600/10',
      featured: true,
      new: false,
      premium: true,
      price: '₹179',
      description: 'Warm design for family moments'
    },
    {
      id: 6,
      name: 'Minimalist',
      category: 'portfolio',
      pages: '12+2',
      images: 36,
      rating: 4.5,
      reviews: 54,
      downloads: 540,
      color: 'from-white to-gray-100 border-2',
      bgColor: 'from-gray-100 to-gray-200',
      featured: false,
      new: true,
      premium: false,
      price: '₹99',
      description: 'Simple and elegant design'
    },
    {
      id: 7,
      name: 'Baby Album',
      category: 'family',
      pages: '20+2',
      images: 60,
      rating: 4.8,
      reviews: 180,
      downloads: 1800,
      color: 'from-pink-400 to-rose-400',
      bgColor: 'from-pink-400/10 to-rose-400/10',
      featured: false,
      new: false,
      premium: true,
      price: '₹159',
      description: 'Sweet design for baby photos'
    },
    {
      id: 8,
      name: 'Anniversary',
      category: 'wedding',
      pages: '16+2',
      images: 50,
      rating: 4.7,
      reviews: 95,
      downloads: 950,
      color: 'from-red-500 to-pink-500',
      bgColor: 'from-red-500/10 to-pink-500/10',
      featured: false,
      new: true,
      premium: false,
      price: '₹139',
      description: 'Celebrate special moments'
    },
  ];

  const stats = [
    { label: 'Total Templates', value: '48', icon: <BookOpen className="w-6 h-6" />, color: 'text-[#FF4D00]', bg: 'from-[#FF4D00]/10 to-orange-500/10' },
    { label: 'Total Downloads', value: '15K+', icon: <Download className="w-6 h-6" />, color: 'text-green-600', bg: 'from-green-500/10 to-emerald-500/10' },
    { label: 'Active Users', value: '2.4K', icon: <Users className="w-6 h-6" />, color: 'text-blue-600', bg: 'from-blue-500/10 to-cyan-500/10' },
    { label: 'Avg Rating', value: '4.8/5', icon: <Star className="w-6 h-6" />, color: 'text-amber-600', bg: 'from-amber-500/10 to-yellow-500/10' },
  ];

  const filteredTemplates = templates
    .filter(t =>
      (category === 'all' || t.category === category) &&
      (searchQuery === '' || t.name.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'popular': return b.downloads - a.downloads;
        case 'newest': return (b.new ? 1 : 0) - (a.new ? 1 : 0);
        case 'downloaded': return b.downloads - a.downloads;
        case 'rating': return b.rating - a.rating;
        case 'featured': return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        default: return 0;
      }
    });

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
    toast.success(
      favorites.includes(id)
        ? 'Removed from favorites'
        : 'Added to favorites'
    );
  };

  const useTemplate = (id) => {
    navigate('/planSelector');
    toast.success('Template selected! Now add your images.');
  };

  return (
    <div className="overflow-hidden bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#FF4D00]/10 to-orange-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" />

      <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >

          <h1 className="text-4xl md:text-5xl lg:text-6xl text-gray-800 font-bold mb-4">
            Template <span className="bg-gradient-to-r from-[#FF4D00] to-orange-600 bg-clip-text text-transparent">Gallery</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Browse professionally designed templates. Start with a template and customize it to create your perfect photo album.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft border border-white/20"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bg}`}>
                  <div className={stat.color}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 p-8 mb-8">
          {/* Search and Filter Section */}
          <div className="mb-8">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates by name, category, or description..."
                className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-2xl text-gray-800 focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white shadow-sm"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <span className="text-sm text-gray-400">
                  {filteredTemplates.length} templates found
                </span>
              </div>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900 flex items-center">
                  <Filter className="w-5 h-5 mr-2 text-[#FF4D00]" />
                  Categories
                </h3>
                <button
                  onClick={() => setCategory('all')}
                  className="text-sm text-[#FF4D00] hover:underline"
                >
                  Reset
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {categories.map(cat => (
                  <motion.button
                    key={cat.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCategory(cat.id)}
                    className={`
                      px-4 py-2.5 rounded-xl flex items-center space-x-2 transition-all duration-300
                      ${category === cat.id
                        ? 'bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white shadow-lg shadow-[#FF4D00]/20'
                        : 'bg-white border border-gray-200 text-gray-700 hover:border-[#FF4D00]/50 hover:bg-[#FF4D00]/5'
                      }
                    `}
                  >
                    <div className={category === cat.id ? 'text-white' : 'text-gray-500'}>
                      {cat.icon}
                    </div>
                    <span className="font-medium">{cat.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${category === cat.id ? 'bg-white/20' : 'bg-gray-100'}`}>
                      {cat.count}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Sort and View Options */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Sort Options */}
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 font-medium">Sort by:</span>
                <div className="flex flex-wrap gap-2">
                  {sortOptions.map(option => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSortBy(option.id)}
                      className={`
                        px-3 py-2 rounded-lg flex items-center space-x-2 text-sm transition-all duration-300
                        ${sortBy === option.id
                          ? 'bg-gradient-to-r from-[#FF4D00]/10 to-orange-500/10 text-[#FF4D00] border border-[#FF4D00]/20'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-[#FF4D00]/30'
                        }
                      `}
                    >
                      <div className={sortBy === option.id ? 'text-[#FF4D00]' : 'text-gray-500'}>
                        {option.icon}
                      </div>
                      <span>{option.name}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* View Mode */}
              <div className="flex items-center space-x-2 bg-gray-100 p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-[#FF4D00] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-[#FF4D00] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Templates Grid/List */}
          {filteredTemplates.length > 0 ? (
            <div className={viewMode === 'grid'
              ? 'grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-6'
            }>
              {filteredTemplates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  layout
                  onClick={() => useTemplate(template.id)}
                  className={`
                    bg-white rounded-2xl overflow-hidden cursor-pointer group
                    ${viewMode === 'grid' ? 'h-full' : 'flex'}
                    border border-gray-200 hover:border-[#FF4D00] hover:shadow-hard transition-all duration-300
                  `}
                >
                  {/* Template Preview */}
                  <div className={`
                    relative overflow-hidden
                    ${viewMode === 'grid' ? 'h-56' : 'w-56 flex-shrink-0'}
                    ${template.color.includes('border')
                      ? `${template.color} border-gray-300`
                      : `bg-gradient-to-br ${template.color}`
                    }
                  `}>
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col space-y-2 z-10">
                      {template.premium && (
                        <motion.div
                          initial={{ x: -20 }}
                          animate={{ x: 0 }}
                          className="px-2 py-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-xs font-bold rounded-lg flex items-center space-x-1"
                        >
                          <Crown className="w-3 h-3" />
                          <span>PREMIUM</span>
                        </motion.div>
                      )}
                      {template.featured && (
                        <span className="px-2 py-1 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white text-xs font-bold rounded-lg">
                          FEATURED
                        </span>
                      )}
                      {template.new && (
                        <span className="px-2 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-lg">
                          NEW
                        </span>
                      )}
                    </div>

                    {/* Favorite Button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => toggleFavorite(template.id, e)}
                      className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white shadow-lg z-10"
                    >
                      <Heart
                        className={`w-5 h-5 transition-all ${favorites.includes(template.id)
                            ? 'fill-red-500 text-red-500 animate-pulse'
                            : 'text-gray-400 hover:text-red-500'
                          }`}
                      />
                    </motion.button>

                    {/* Preview Content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-40 bg-white/10 backdrop-blur-sm rounded-lg shadow-2xl flex items-center justify-center border border-white/20">
                        <BookOpen className="w-16 h-16 text-white/80" />
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center text-white p-4">
                        <Eye className="w-8 h-8 mx-auto mb-2" />
                        <span className="font-semibold">Preview Template</span>
                      </div>
                    </div>
                  </div>

                  {/* Template Info */}
                  <div className={`p-6 ${viewMode === 'list' ? 'flex-1 flex flex-col' : ''}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#FF4D00] transition-colors">
                            {template.name}
                          </h3>
                          {template.premium && (
                            <Crown className="w-4 h-4 text-amber-500" />
                          )}
                        </div>
                        <div className="flex items-center text-sm text-gray-500 mb-2">
                          <span className="capitalize">{template.category}</span>


                        </div>

                        <p className="text-gray-600 text-sm mb-2">
                          <span className=''> pages [{template.pages}] </span>
                          <br />
                          <span> images [{template.images}]</span>
                        </p>
                        <p className="text-gray-600 text-sm mb-4">
                          {template.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{template.price}</div>
                        <div className="text-xs text-gray-500">starting from</div>
                      </div>
                    </div>

                    {/* Rating and Stats */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center">
                          <Star className="w-5 h-5 text-amber-500 fill-current" />
                          <span className="ml-1 font-semibold text-gray-800">{template.rating}</span>
                          <span className="text-sm text-gray-500 ml-1">({template.reviews})</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Download className="w-4 h-4 mr-1" />
                          <span>{template.downloads.toLocaleString()}</span>
                        </div>
                      </div>
                      
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 mt-auto">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          useTemplate(template.id);
                        }}
                        className="flex-1 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all"
                      >
                        <Zap className="w-5 h-5" />
                        <span>Use Template</span>
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => e.stopPropagation()}
                        className="p-3 border border-gray-300 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-colors"
                        title="Share"
                      >
                        <Share2 className="w-5 h-5 text-gray-600" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No templates found
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {searchQuery
                  ? `No templates found for "${searchQuery}". Try a different search term.`
                  : 'No templates match your current filters. Try changing your selection.'
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => {
                    setCategory('all');
                    setSearchQuery('');
                    setSortBy('popular');
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all"
                >
                  Reset All Filters
                </button>
                <button
                  onClick={() => navigate('/create-album')}
                  className="px-6 py-3 border-2 border-[#FF4D00] text-[#FF4D00] rounded-xl font-semibold hover:bg-[#FF4D00]/5 transition-all"
                >
                  Create Custom Template
                </button>
              </div>
            </motion.div>
          )}

          {/* Pagination/Load More */}
          {filteredTemplates.length > 0 && (
            <div className="text-center mt-12">
              <button className="px-8 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:border-[#FF4D00] hover:text-[#FF4D00] transition-all flex items-center mx-auto space-x-2">
                <span>Load More Templates</span>
                <ArrowDown className="w-5 h-5" />
              </button>
              <p className="text-gray-500 text-sm mt-4">
                Showing {filteredTemplates.length} of {templates.length} templates
              </p>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-br from-white mb-10 to-gray-50 rounded-3xl p-8 md:p-12 shadow-soft border border-white/20">
            <div className="text-center">
              
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Can't find the perfect template?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
                Our professional designers can create custom templates tailored to your specific needs.
                Get a unique design that perfectly matches your brand and vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/create-album')}
                  className="px-8 py-4 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all flex items-center justify-center space-x-2"
                >
                  <Plus className="w-5 h-5" />
                  <span>Request Custom Design</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/manual-design')}
                  className="px-8 py-4 border-2 border-[#FF4D00] text-[#FF4D00] rounded-xl font-semibold text-lg hover:bg-[#FF4D00]/5 transition-all flex items-center justify-center space-x-2"
                >
                  <Target className="w-5 h-5" />
                  <span>Start from Scratch</span>
                </motion.button>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-gray-500">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>7-day delivery</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>Unlimited revisions</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span>Professional designers</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Templates;

// Add missing ArrowDown icon component
const ArrowDown = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
  </svg>
);