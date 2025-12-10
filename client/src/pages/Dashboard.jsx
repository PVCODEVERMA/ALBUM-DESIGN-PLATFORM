import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Folder, Clock, CheckCircle, Edit, 
  Trash2, Eye, Download, Share2,
  BarChart, Calendar, Filter, Plus,
  TrendingUp, Users, Image as ImageIcon,
  ArrowUpRight, MoreVertical, ChevronRight,
  Upload, Settings, Globe, Bell,
  Zap, Star, Target, Award,
  MessageSquare, Heart, CreditCard,
  PieChart, Users as TeamIcon, Database
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');

  // Sample albums data
  const albums = [
    { 
      id: 1, 
      name: 'Wedding Album', 
      client: 'Raj & Priya',
      date: '2024-03-15', 
      images: 62, 
      status: 'approved', 
      color: 'from-purple-500 to-pink-500',
      progress: 100,
      lastUpdated: '2 hours ago'
    },
    { 
      id: 2, 
      name: 'Portfolio 2024', 
      client: 'Fashion Brand',
      date: '2024-03-10', 
      images: 45, 
      status: 'in-review', 
      color: 'from-blue-500 to-cyan-500',
      progress: 80,
      lastUpdated: '5 hours ago'
    },
    { 
      id: 3, 
      name: 'Birthday Party', 
      client: 'Family Event',
      date: '2024-03-05', 
      images: 38, 
      status: 'draft', 
      color: 'from-green-500 to-emerald-500',
      progress: 40,
      lastUpdated: '1 day ago'
    },
    { 
      id: 4, 
      name: 'Corporate Event', 
      client: 'Tech Corp',
      date: '2024-02-28', 
      images: 72, 
      status: 'completed', 
      color: 'from-orange-500 to-red-500',
      progress: 100,
      lastUpdated: '2 days ago'
    },
    { 
      id: 5, 
      name: 'Family Vacation', 
      client: 'Personal',
      date: '2024-02-20', 
      images: 25, 
      status: 'approved', 
      color: 'from-indigo-500 to-violet-500',
      progress: 100,
      lastUpdated: '3 days ago'
    },
    { 
      id: 6, 
      name: 'Product Shoot', 
      client: 'E-Commerce',
      date: '2024-02-15', 
      images: 50, 
      status: 'in-review', 
      color: 'from-pink-500 to-rose-500',
      progress: 75,
      lastUpdated: '1 week ago'
    },
  ];

  const stats = [
    { 
      label: 'Total Albums', 
      value: '24', 
      icon: <Folder className="w-6 h-6" />, 
      change: '+12%', 
      color: 'text-[#FF4D00]', 
      bg: 'from-[#FF4D00]/10 to-orange-500/10',
      trend: 'up'
    },
    { 
      label: 'In Review', 
      value: '8', 
      icon: <Clock className="w-6 h-6" />, 
      change: '+3', 
      color: 'text-yellow-600', 
      bg: 'from-yellow-500/10 to-amber-500/10',
      trend: 'up'
    },
    { 
      label: 'Approved', 
      value: '14', 
      icon: <CheckCircle className="w-6 h-6" />, 
      change: '+6', 
      color: 'text-green-600', 
      bg: 'from-green-500/10 to-emerald-500/10',
      trend: 'up'
    },
    { 
      label: 'Total Images', 
      value: '1,240', 
      icon: <ImageIcon className="w-6 h-6" />, 
      change: '+320', 
      color: 'text-blue-600', 
      bg: 'from-blue-500/10 to-cyan-500/10',
      trend: 'up'
    },
  ];

  const tabs = [
    { id: 'all', label: 'All Albums', count: albums.length, icon: <Folder className="w-4 h-4" /> },
    { id: 'draft', label: 'Drafts', count: albums.filter(a => a.status === 'draft').length, icon: <Edit className="w-4 h-4" /> },
    { id: 'in-review', label: 'In Review', count: albums.filter(a => a.status === 'in-review').length, icon: <Clock className="w-4 h-4" /> },
    { id: 'approved', label: 'Approved', count: albums.filter(a => a.status === 'approved').length, icon: <CheckCircle className="w-4 h-4" /> },
    { id: 'completed', label: 'Completed', count: albums.filter(a => a.status === 'completed').length, icon: <Award className="w-4 h-4" /> },
  ];

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'recent', label: 'Recent' },
    { id: 'popular', label: 'Popular' },
    { id: 'archived', label: 'Archived' },
  ];

  const getStatusBadge = (status) => {
    const styles = {
      draft: 'bg-gray-100 text-gray-800 border border-gray-200',
      'in-review': 'bg-yellow-100 text-yellow-800 border border-yellow-200',
      approved: 'bg-green-100 text-green-800 border border-green-200',
      completed: 'bg-blue-100 text-blue-800 border border-blue-200',
    };
    return styles[status] || styles.draft;
  };

  const getStatusIcon = (status) => {
    const icons = {
      draft: <Edit className="w-3 h-3" />,
      'in-review': <Clock className="w-3 h-3" />,
      approved: <CheckCircle className="w-3 h-3" />,
      completed: <Award className="w-3 h-3" />,
    };
    return icons[status] || icons.draft;
  };

  return (
    <div className="pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header with Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2 flex items-center">
              <span>Welcome back, Ankit!</span>
              <span className="mx-2">•</span>
              <span className="flex items-center text-[#FF4D00]">
                <Zap className="w-4 h-4 mr-1" />
                Pro Member
              </span>
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-3 bg-white border border-gray-200 rounded-xl hover:border-[#FF4D00] transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-3 bg-white border border-gray-200 rounded-xl hover:border-[#FF4D00] transition-colors">
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
            <button 
              onClick={() => navigate('/create-album')}
              className="px-6 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span>New Album</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-hard transition-all duration-300 border border-white/20"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-2">{stat.label}</p>
                <div className="flex items-baseline">
                  <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                  <span className={`ml-3 text-sm font-medium px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bg}`}>
                <div className={stat.color}>
                  {stat.icon}
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center text-sm text-gray-500">
                <TrendingUp className="w-4 h-4 mr-2" />
                <span>From last month</span>
                <ArrowUpRight className="w-4 h-4 ml-auto" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Albums List */}
        <div className="lg:col-span-2">
          {/* Albums Header */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft mb-6 border border-white/20">
            <div className="flex flex-col md:flex-row md:items-center justify-between p-6 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">My Albums</h2>
                <p className="text-gray-500 text-sm mt-1">Manage and track all your photo albums</p>
              </div>
              <div className="flex items-center space-x-3 mt-4 md:mt-0">
                {/* Filter Buttons */}
                <div className="flex items-center bg-gray-100 rounded-xl p-1">
                  {filters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                        activeFilter === filter.id
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
                <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:border-[#FF4D00] transition-colors">
                  <Filter className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto border-b border-gray-100 px-6 no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-3 relative font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'text-[#FF4D00]'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span className="mr-2 opacity-70">{tab.icon}</span>
                  {tab.label}
                  <span className="ml-2 text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded-full">
                    {tab.count}
                  </span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="dashboard-tab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF4D00] to-orange-500"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Albums Grid */}
            <div className="p-6">
              {albums
                .filter(album => activeTab === 'all' || album.status === activeTab)
                .length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Folder className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No albums found</h3>
                  <p className="text-gray-500 mb-6">Create your first album to get started</p>
                  <button 
                    onClick={() => navigate('/create-album')}
                    className="px-6 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-medium inline-flex items-center space-x-2"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Create New Album</span>
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {albums
                    .filter(album => activeTab === 'all' || album.status === activeTab)
                    .map((album) => (
                      <motion.div
                        key={album.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ y: -8 }}
                        className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#FF4D00] hover:shadow-hard transition-all duration-300 group cursor-pointer"
                        onClick={() => navigate(`/album/${album.id}`)}
                      >
                        {/* Album Cover */}
                        <div className={`h-40 relative overflow-hidden bg-gradient-to-br ${album.color}`}>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Folder className="w-20 h-20 text-white/30" />
                          </div>
                          {/* Progress Bar */}
                          <div className="absolute bottom-0 left-0 right-0 h-2 bg-black/20">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${album.progress}%` }}
                              transition={{ duration: 1 }}
                              className="h-full bg-white"
                            />
                          </div>
                          {/* Status Badge */}
                          <div className="absolute top-4 right-4">
                            <span className={`px-3 py-1.5 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusBadge(album.status)}`}>
                              {getStatusIcon(album.status)}
                              <span>{album.status.replace('-', ' ')}</span>
                            </span>
                          </div>
                        </div>

                        {/* Album Info */}
                        <div className="p-5">
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                              <h3 className="font-bold text-gray-900 text-lg group-hover:text-[#FF4D00] transition-colors">
                                {album.name}
                              </h3>
                              <p className="text-gray-500 text-sm mt-1 flex items-center">
                                <Users className="w-4 h-4 mr-2" />
                                {album.client}
                              </p>
                            </div>
                            <button className="p-2 text-gray-400 hover:text-gray-700 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                              <MoreVertical className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {new Date(album.date).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </div>
                            <div className="flex items-center">
                              <ImageIcon className="w-4 h-4 mr-2" />
                              {album.images} photos
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center space-x-1">
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/album/${album.id}`);
                                }}
                                className="p-2 text-gray-500 hover:text-[#FF4D00] hover:bg-[#FF4D00]/10 rounded-lg transition-colors"
                                title="View"
                              >
                                <Eye className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors" 
                                title="Edit"
                              >
                                <Edit className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                                title="Share"
                              >
                                <Share2 className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="flex items-center space-x-1">
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors" 
                                title="Download"
                              >
                                <Download className="w-5 h-5" />
                              </button>
                              <button 
                                onClick={(e) => e.stopPropagation()}
                                className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                                title="Delete"
                              >
                                <Trash2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>

                          {/* Last Updated */}
                          <div className="text-xs text-gray-400 mt-4">
                            Updated {album.lastUpdated}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft p-6 border border-white/20"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg flex items-center">
                <BarChart className="w-5 h-5 mr-2 text-[#FF4D00]" />
                Recent Activity
              </h3>
              <button className="text-sm text-[#FF4D00] font-medium flex items-center">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <div className="space-y-4">
              {[
                { action: 'Album approved', album: 'Wedding Album', time: '2 hours ago', icon: <CheckCircle className="w-4 h-4" />, color: 'bg-green-100 text-green-600' },
                { action: 'New comment added', album: 'Portfolio 2024', time: '5 hours ago', icon: <MessageSquare className="w-4 h-4" />, color: 'bg-blue-100 text-blue-600' },
                { action: 'Album shared with client', album: 'Birthday Party', time: '1 day ago', icon: <Share2 className="w-4 h-4" />, color: 'bg-purple-100 text-purple-600' },
                { action: 'Design completed', album: 'Corporate Event', time: '2 days ago', icon: <Award className="w-4 h-4" />, color: 'bg-orange-100 text-orange-600' },
                { action: 'Client liked design', album: 'Family Vacation', time: '3 days ago', icon: <Heart className="w-4 h-4" />, color: 'bg-pink-100 text-pink-600' },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0 group hover:bg-gray-50/50 p-2 -mx-2 rounded-lg transition-colors"
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${activity.color}`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.album}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-lg transition-all">
                    <MoreVertical className="w-4 h-4 text-gray-400" />
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Storage Status */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-[#FF4D00] to-orange-600 text-white rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-lg mb-1">Storage</h3>
                <p className="text-orange-100 text-sm">4.2 GB of 10 GB used</p>
              </div>
              <Database className="w-8 h-8 text-white/80" />
            </div>
            
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="w-full bg-white/20 rounded-full h-3 mb-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '42%' }}
                  transition={{ duration: 1.5, delay: 0.5 }}
                  className="bg-white h-3 rounded-full relative"
                >
                  <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg" />
                </motion.div>
              </div>
              <div className="flex justify-between text-sm">
                <span>0 GB</span>
                <span>10 GB</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Photos</span>
                <span className="font-semibold">3.1 GB</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Templates</span>
                <span className="font-semibold">0.8 GB</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Projects</span>
                <span className="font-semibold">0.3 GB</span>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-white text-[#FF4D00] py-3 rounded-xl font-semibold hover:bg-opacity-95 transition-all flex items-center justify-center space-x-2">
              <Upload className="w-5 h-5" />
              <span>Upgrade Storage</span>
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft p-6 border border-white/20"
          >
            <h3 className="font-semibold text-lg mb-6">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl">
                <div className="flex items-center">
                  <TeamIcon className="w-5 h-5 text-gray-500 mr-3" />
                  <span>Team Members</span>
                </div>
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-br from-[#FF4D00] to-orange-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {i === 3 ? '+3' : String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl">
                <div className="flex items-center">
                  <PieChart className="w-5 h-5 text-gray-500 mr-3" />
                  <span>Active Projects</span>
                </div>
                <span className="font-bold text-lg">8</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl">
                <div className="flex items-center">
                  <Target className="w-5 h-5 text-gray-500 mr-3" />
                  <span>This Month</span>
                </div>
                <span className="font-bold text-lg text-[#FF4D00]">+5</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-gray-500 mr-3" />
                  <span>Client Rating</span>
                </div>
                <div className="flex items-center">
                  <span className="font-bold text-lg mr-2">4.8</span>
                  <Star className="w-4 h-4 fill-current text-yellow-400" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-soft p-6 border border-white/20"
          >
            <h3 className="font-semibold text-lg mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: <Plus className="w-5 h-5" />, label: 'New Template', color: 'bg-blue-100 text-blue-600' },
                { icon: <Upload className="w-5 h-5" />, label: 'Upload Photos', color: 'bg-green-100 text-green-600' },
                { icon: <TeamIcon className="w-5 h-5" />, label: 'Invite Team', color: 'bg-purple-100 text-purple-600' },
                { icon: <Download className="w-5 h-5" />, label: 'Export All', color: 'bg-orange-100 text-orange-600' },
                { icon: <Share2 className="w-5 h-5" />, label: 'Share Workspace', color: 'bg-pink-100 text-pink-600' },
                { icon: <CreditCard className="w-5 h-5" />, label: 'Billing', color: 'bg-indigo-100 text-indigo-600' },
              ].map((action, index) => (
                <motion.button
                  key={action.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50/50 hover:bg-gray-100 transition-colors"
                >
                  <div className={`p-3 rounded-lg ${action.color} mb-2`}>
                    {action.icon}
                  </div>
                  <span className="text-sm font-medium text-center">{action.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* CSS for hiding scrollbar */}
      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;