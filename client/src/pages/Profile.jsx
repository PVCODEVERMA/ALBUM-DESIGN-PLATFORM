import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, Camera, Edit2, 
  Save, X, Lock, Globe, Bell, CreditCard,
  Download, Calendar, Star, Settings,
  HelpCircle, LogOut, Shield, Palette, Plus,
  ArrowRight, CheckCircle, AlertCircle, CreditCard as CardIcon,
  Database, Zap, Eye, EyeOff, Key, Smartphone,
  Globe as LanguageIcon, FileText, Clock, TrendingUp,
  Award, Users as TeamIcon, PieChart, Target,
  MessageSquare, Headphones, ShieldCheck, BadgeCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Ankit Verma',
    email: 'ankit@email.com',
    phone: '+91 98765 43210',
    role: 'Professional Photographer',
    company: 'PicEra Studios',
    bio: 'Professional wedding photographer with 8+ years of experience. Specialized in candid photography, portrait sessions, and event coverage. Passionate about capturing life\'s most precious moments.',
    location: 'Mumbai, India',
    website: 'https://ankitverma.photography',
    instagram: '@ankit.verma',
    experience: '8+ years'
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" />, color: 'from-[#FF4D00] to-orange-600' },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" />, color: 'from-purple-500 to-pink-500' },
    { id: 'billing', label: 'Billing', icon: <CreditCard className="w-5 h-5" />, color: 'from-blue-500 to-cyan-500' },
    { id: 'security', label: 'Security', icon: <ShieldCheck className="w-5 h-5" />, color: 'from-green-500 to-emerald-500' },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" />, color: 'from-yellow-500 to-amber-500' },
  ];

  const stats = [
    { label: 'Albums Created', value: '24', change: '+12%', icon: <FileText className="w-5 h-5" />, color: 'text-[#FF4D00]', bg: 'from-[#FF4D00]/10 to-orange-500/10' },
    { label: 'Storage Used', value: '4.2/10 GB', change: '42%', icon: <Database className="w-5 h-5" />, color: 'text-blue-600', bg: 'from-blue-500/10 to-cyan-500/10' },
    { label: 'Active Projects', value: '8', change: '+3', icon: <Target className="w-5 h-5" />, color: 'text-purple-600', bg: 'from-purple-500/10 to-pink-500/10' },
    { label: 'Client Rating', value: '4.9/5', change: '98%', icon: <Star className="w-5 h-5" />, color: 'text-amber-600', bg: 'from-amber-500/10 to-yellow-500/10' },
  ];

  const recentActivity = [
    { action: 'Album approved', project: 'Wedding Album', time: '2 hours ago', icon: <CheckCircle className="w-4 h-4" />, color: 'bg-green-100 text-green-600' },
    { action: 'Uploaded images', project: 'Portfolio 2024', time: '5 hours ago', icon: <Upload className="w-4 h-4" />, color: 'bg-blue-100 text-blue-600' },
    { action: 'Template downloaded', project: 'Minimalist Template', time: '1 day ago', icon: <Download className="w-4 h-4" />, color: 'bg-purple-100 text-purple-600' },
    { action: 'Profile updated', project: '', time: '2 days ago', icon: <Edit2 className="w-4 h-4" />, color: 'bg-orange-100 text-orange-600' },
    { action: 'New client added', project: 'Corporate Event', time: '3 days ago', icon: <User className="w-4 h-4" />, color: 'bg-indigo-100 text-indigo-600' },
  ];

  const plans = [
    { name: 'Free', price: '₹0', storage: '2 GB', projects: '3', color: 'from-gray-400 to-gray-600' },
    { name: 'Pro', price: '₹29', storage: '10 GB', projects: 'Unlimited', color: 'from-[#FF4D00] to-orange-600', popular: true },
    { name: 'Business', price: '₹99', storage: '50 GB', projects: 'Unlimited', color: 'from-purple-500 to-pink-500' },
  ];

  const handleSave = () => {
    setIsEditing(false);
    toast.success('🎉 Profile updated successfully!');
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleLogout = () => {
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <div className="overflow-hidden bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-[#FF4D00]/10 to-orange-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow" />
      
      <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">My Profile</h1>
              <p className="text-gray-600 mt-2 flex items-center">
                <span>Manage your account settings and preferences</span>
                <span className="mx-2">•</span>
                <span className="flex items-center text-[#FF4D00]">
                  <BadgeCheck className="w-4 h-4 mr-1" />
                  Verified Account
                </span>
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:border-gray-400 transition-colors flex items-center">
                <HelpCircle className="w-5 h-5 mr-2" />
                Help Center
              </button>
              <button 
                onClick={() => navigate('/create-album')}
                className="px-6 py-2.5 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all flex items-center"
              >
                <Plus className="w-5 h-5 mr-2" />
                New Album
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 overflow-hidden sticky top-24">
              {/* User Card */}
              <div className="p-6 text-center border-b border-gray-100">
                <div className="relative inline-block mb-6">
                  <div className="w-40 h-40 bg-gradient-to-br from-[#FF4D00] to-orange-600 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-xl">
                    AV
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsEditing(true)}
                    className="absolute bottom-4 right-4 p-3 bg-white rounded-full shadow-xl hover:shadow-2xl border border-gray-200"
                  >
                    <Camera className="w-5 h-5 text-[#FF4D00]" />
                  </motion.button>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{formData.name}</h3>
                <p className="text-gray-600 mt-1">{formData.role}</p>
                <div className="flex items-center justify-center mt-3">
                  <div className="flex items-center text-sm text-gray-500">
                    <Globe className="w-4 h-4 mr-2" />
                    {formData.location}
                  </div>
                </div>
                <div className="mt-4">
                  <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#FF4D00]/10 to-orange-500/10 text-[#FF4D00] rounded-full text-sm font-medium">
                    Pro Member
                  </span>
                </div>
              </div>

              {/* Tabs */}
              <div className="p-4">
                {tabs.map(tab => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ x: 5 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl mb-2 transition-all cursor-pointer
                      ${activeTab === tab.id 
                        ? `bg-gradient-to-r ${tab.color} text-white shadow-lg` 
                        : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className={activeTab === tab.id ? 'text-white' : 'text-gray-500'}>
                      {tab.icon}
                    </div>
                    <span className="font-medium">{tab.label}</span>
                    {activeTab === tab.id && (
                      <ArrowRight className="w-4 h-4 ml-auto" />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Stats */}
              <div className="p-6 border-t border-gray-100">
                <h4 className="font-semibold text-lg mb-4 flex items-center text-gray-800 ">
                  <TrendingUp className="w-5 h-5 mr-2 text-[#FF4D00]" />
                  Quick Stats
                </h4>
                <div className="space-y-4">
                  {stats.map(stat => (
                    <div key={stat.label} className="flex items-center justify-between p-3 bg-gray-50/50 rounded-xl">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.bg}`}>
                          <div className={stat.color}>
                            {stat.icon}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">{stat.label}</div>
                          <div className="font-bold text-gray-900">{stat.value}</div>
                        </div>
                      </div>
                      <div className={`text-sm px-2 py-1 rounded-full ${stat.label.includes('Rating') ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                        {stat.change}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-soft border border-white/20 p-8 mb-8">
              {activeTab === 'profile' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Profile Header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                      <p className="text-gray-600">Update your personal details and bio</p>
                    </div>
                    {!isEditing ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsEditing(true)}
                        className="px-6 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all"
                      >
                        <Edit2 className="w-5 h-5" />
                        <span>Edit Profile</span>
                      </motion.button>
                    ) : (
                      <div className="flex space-x-3">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleCancel}
                          className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-medium hover:border-gray-400 transition-colors flex items-center space-x-2"
                        >
                          <X className="w-5 h-5" />
                          <span>Cancel</span>
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleSave}
                          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-green-500/30 transition-all"
                        >
                          <Save className="w-5 h-5" />
                          <span>Save Changes</span>
                        </motion.button>
                      </div>
                    )}
                  </div>

                  {/* Profile Form */}
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-800 focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20"
                          placeholder="Enter your full name"
                        />
                      ) : (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                          <User className="w-5 h-5 text-gray-800" />
                          <span className="text-lg font-medium text-gray-900">{formData.name}</span>
                        </div>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 text-gray-800  rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                          placeholder="Enter your email"
                        />
                      ) : (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                          <Mail className="w-5 h-5 text-gray-500" />
                          <span className="text-lg font-medium">{formData.email}</span>
                        </div>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 text-gray-800  rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                          placeholder="Enter your phone number"
                        />
                      ) : (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                          <Phone className="w-5 h-5 text-gray-500" />
                          <span className="text-lg font-medium">{formData.phone}</span>
                        </div>
                      )}
                    </div>

                    {/* Role */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Professional Role
                      </label>
                      {isEditing ? (
                        <select
                          value={formData.role}
                          onChange={(e) => setFormData({...formData, role: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 text-gray-800  rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                        >
                          <option>Professional Photographer</option>
                          <option>Event Photographer</option>
                          <option>Portrait Photographer</option>
                          <option>Wedding Photographer</option>
                          <option>Photo Editor</option>
                          <option>Agency Owner</option>
                        </select>
                      ) : (
                        <div className="p-3 bg-gray-50/50 rounded-xl">
                          <div className="font-medium">{formData.role}</div>
                          <div className="text-sm text-gray-500 mt-1">{formData.experience} experience</div>
                        </div>
                      )}
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 text-gray-800  rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                          placeholder="Enter your location"
                        />
                      ) : (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                          <Globe className="w-5 h-5 text-gray-500" />
                          <span className="text-lg font-medium">{formData.location}</span>
                        </div>
                      )}
                    </div>

                    {/* Website */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Website/Portfolio
                      </label>
                      {isEditing ? (
                        <input
                          type="url"
                          value={formData.website}
                          onChange={(e) => setFormData({...formData, website: e.target.value})}
                          className="w-full px-4 py-3 border border-gray-300 text-gray-800  rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                          placeholder="https://yourwebsite.com"
                        />
                      ) : (
                        <div className="flex items-center space-x-3 p-3 bg-gray-50/50 rounded-xl">
                          <Globe className="w-5 h-5 text-gray-500" />
                          <a 
                            href={formData.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-lg font-medium text-[#FF4D00] hover:underline"
                          >
                            {formData.website.replace('https://', '')}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="mt-8">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Professional Bio
                    </label>
                    {isEditing ? (
                      <textarea
                        value={formData.bio}
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        rows="4"
                        className="w-full px-4 py-3 border text-gray-800  border-gray-300 rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white"
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <div className="p-4 bg-gray-50/50 rounded-xl">
                        <p className="text-gray-700 whitespace-pre-line">{formData.bio}</p>
                      </div>
                    )}
                  </div>

                  {/* Recent Activity */}
                  <div className="mt-12">
                    <h3 className="text-xl font-bold mb-6 flex items-center text-gray-800 ">
                      <Clock className="w-6 h-6 mr-3 text-[#FF4D00]" />
                      Recent Activity
                    </h3>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50/50 transition-colors group"
                        >
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                            {activity.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between">
                              <h4 className="font-medium text-gray-900">{activity.action}</h4>
                              <span className="text-sm text-gray-500">{activity.time}</span>
                            </div>
                            {activity.project && (
                              <p className="text-gray-600 text-sm mt-1">{activity.project}</p>
                            )}
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-gray-100 rounded-lg transition-all">
                            <ArrowRight className="w-4 h-4 text-gray-400" />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Theme Settings */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Theme & Display</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { name: 'Light', icon: <SunIcon />, active: true },
                        { name: 'Dark', icon: <MoonIcon />, active: false },
                        { name: 'Auto', icon: <AutoIcon />, active: false },
                      ].map((theme, index) => (
                        <motion.div
                          key={theme.name}
                          whileHover={{ y: -5 }}
                          className={`
                            border-2 rounded-2xl p-6 cursor-pointer transition-all
                            ${theme.active 
                              ? 'border-[#FF4D00] bg-gradient-to-br from-[#FF4D00]/5 to-orange-500/5' 
                              : 'border-gray-200 hover:border-[#FF4D00]/50'
                            }
                          `}
                        >
                          <div className="text-center mb-4">
                            <div className="inline-block p-4 bg-gray-100 rounded-xl">
                              {theme.icon}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{theme.name}</span>
                            <div className={`
                              w-6 h-6 rounded-full border-2 transition-all
                              ${theme.active 
                                ? 'border-[#FF4D00] bg-[#FF4D00]' 
                                : 'border-gray-300'
                              }
                            `}>
                              {theme.active && (
                                <CheckCircle className="w-5 h-5 text-white" />
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Account Settings */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 cursor-pointer text-gray-800">Account Settings</h2>
                    <div className="space-y-4">
                      {[
                        { icon: <LanguageIcon />, label: 'Interface Language', value: 'English (US)', action: 'Change' },
                        { icon: <Download />, label: 'Download Format', value: 'PDF + JPEG + PNG', action: 'Change' },
                        { icon: <Calendar />, label: 'Default Date Format', value: 'DD/MM/YYYY', action: 'Change' },
                        { icon: <FileText />, label: 'Default Template', value: 'Premium Wedding', action: 'Change' },
                        { icon: <Zap />, label: 'Quick Actions', value: 'Enabled', action: 'Configure' },
                      ].map((setting, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="p-3 bg-white rounded-xl border border-gray-200">
                              <div className="text-gray-600">
                                {setting.icon}
                              </div>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{setting.label}</div>
                              <div className="text-sm text-gray-600">{setting.value}</div>
                            </div>
                          </div>
                          <button className="px-4 py-2 text-[#FF4D00] font-medium hover:text-[#FF4D00]/80 transition-colors">
                            {setting.action}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'billing' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Plans */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Choose Your Plan</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                      {plans.map((plan, index) => (
                        <motion.div
                          key={plan.name}
                          whileHover={{ y: -10 }}
                          className={`
                            rounded-2xl p-6 border-2 relative
                            ${plan.popular 
                              ? 'border-[#FF4D00] bg-gradient-to-br from-white to-gray-50 shadow-lg' 
                              : 'border-gray-200 hover:border-[#FF4D00]/50'
                            }
                          `}
                        >
                          {plan.popular && (
                            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                              MOST POPULAR
                            </div>
                          )}
                          <div className={`h-2 rounded-full bg-gradient-to-r ${plan.color} mb-6`} />
                          <h3 className="text-2xl font-bold mb-2 text-gray-700">{plan.name}</h3>
                          <div className="text-4xl font-bold mb-4 text-gray-500">{plan.price}<span className="text-lg text-gray-500">/month</span></div>
                          
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center text-gray-700">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                              <span>{plan.storage} Storage</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                              <span>{plan.projects} Projects</span>
                            </div>
                            <div className="flex items-center text-gray-700">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                              <span>Basic Support</span>
                            </div>
                            {plan.popular && (
                              <div className="flex items-center text-gray-700">
                                <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                                <span>Priority Support</span>
                              </div>
                            )}
                          </div>
                          
                          <button className={`
                            w-full py-3 rounded-xl font-semibold transition-all
                            ${plan.popular 
                              ? 'bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white hover:shadow-lg hover:shadow-[#FF4D00]/30' 
                              : 'border-2 border-gray-300 text-gray-700 hover:border-[#FF4D00] hover:text-[#FF4D00]'
                            }
                          `}>
                            {plan.popular ? 'Current Plan' : 'Upgrade'}
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Billing History */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Billing History</h2>
                    <div className="space-y-4">
                      {[
                        { date: 'Mar 15, 2024', plan: 'Pro Plan', amount: '₹29.00', status: 'Paid' },
                        { date: 'Feb 15, 2024', plan: 'Pro Plan', amount: '₹29.00', status: 'Paid' },
                        { date: 'Jan 15, 2024', plan: 'Pro Plan', amount: '₹29.00', status: 'Paid' },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <div className="p-3 bg-white rounded-xl border border-gray-200">
                              <CardIcon className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                              <div className="font-medium text-gray-500">{item.plan}</div>
                              <div className="text-sm text-gray-600">{item.date}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg text-gray-800">{item.amount}</div>
                            <div className="text-sm text-green-600 flex items-center">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              {item.status}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'security' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Password */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Change Password</h2>
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
                      <div className="space-y-4">
                        {[
                          { label: 'Current Password', icon: <Key /> },
                          { label: 'New Password', icon: <Lock /> },
                          { label: 'Confirm New Password', icon: <Lock /> },
                        ].map((field, index) => (
                          <div key={index}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {field.label}
                            </label>
                            <div className="relative">
                              <input
                                type={showPassword ? "text" : "password"}
                                className="w-full px-4 py-3 border border-gray-300 text-gray-600 rounded-xl focus:border-[#FF4D00] focus:ring-2 focus:ring-[#FF4D00]/20 bg-white pr-12"
                                placeholder={`Enter ${field.label.toLowerCase()}`}
                              />
                              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                                {field.label.includes('Current') && (
                                  <div className="text-gray-400">
                                    {field.icon}
                                  </div>
                                )}
                                <button
                                  onClick={() => setShowPassword(!showPassword)}
                                  className="text-gray-400 hover:text-gray-600"
                                >
                                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all"
                        >
                          Update Password
                        </motion.button>
                      </div>
                    </div>
                  </div>

                  {/* Two Factor Auth */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Two-Factor Authentication</h2>
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <div className="font-medium text-gray-900 text-lg mb-1">2FA Status</div>
                          <div className="text-gray-600">Add an extra layer of security to your account</div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <div className="font-medium text-gray-900">Disabled</div>
                            <div className="text-sm text-gray-500">Click to enable</div>
                          </div>
                          <button className="px-6 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#FF4D00]/30 transition-all flex items-center space-x-2">
                            <Smartphone className="w-5 h-5" />
                            <span>Enable 2FA</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'notifications' && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  {/* Notification Settings */}
                  <div>
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Notification Preferences</h2>
                    <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
                      {[
                        { label: 'Email Notifications', desc: 'Receive updates and announcements via email', enabled: true },
                        { label: 'Push Notifications', desc: 'Get notified in your browser', enabled: true },
                        { label: 'SMS Alerts', desc: 'Text messages for urgent updates', enabled: false },
                        { label: 'Desktop Notifications', desc: 'Show notifications on your desktop', enabled: true },
                        { label: 'Marketing Emails', desc: 'Receive newsletters and promotional content', enabled: false },
                        { label: 'Project Updates', desc: 'Notifications for project activity', enabled: true },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-6 border-b border-gray-100 last:border-0 hover:bg-gray-50/50 transition-colors">
                          <div>
                            <div className="font-medium text-gray-900">{item.label}</div>
                            <div className="text-sm text-gray-600 mt-1">{item.desc}</div>
                          </div>
                          <button className={`
                            w-14 h-7 rounded-full transition-colors relative
                            ${item.enabled ? 'bg-gradient-to-r from-[#FF4D00] to-orange-600' : 'bg-gray-300'}
                          `}>
                            <div className={`
                              w-6 h-6 bg-white rounded-full absolute top-0.5 transition-transform shadow-md
                              ${item.enabled ? 'transform translate-x-8' : 'transform translate-x-0.5'}
                            `} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Logout Button */}
              <div className="mt-12 pt-8 border-t border-gray-100">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  className="w-full py-4 border-2 border-red-200 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-all flex items-center justify-center space-x-3"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout Account</span>
                </motion.button>
                <p className="text-center text-gray-500 text-sm mt-4">
                  You'll need to sign in again to access your account
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Icon components
const SunIcon = () => (
  <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const AutoIcon = () => (
  <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Upload = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

export default Profile;