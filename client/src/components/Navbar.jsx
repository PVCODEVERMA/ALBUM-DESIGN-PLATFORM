import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Menu, X, Home, User, LogIn, LogOut, 
  Camera, Shield, Users, LayoutDashboard,
  ImagePlus, Contact, Info, CreditCard,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsOpen(false);
    setUserMenu(false);
  }, [location.pathname]);

  // Navigation items for NOT logged in users
  const publicNavItems = [
    { 
      name: 'Home', 
      icon: <Home size={18} />, 
      path: '/',
      description: 'Go to homepage'
    },
    { 
      name: 'About', 
      icon: <Info size={18} />, 
      path: '/about',
      description: 'Learn about PicEra'
    },
    { 
      name: 'Contact', 
      icon: <Contact size={18} />, 
      path: '/contact',
      description: 'Contact us'
    },
    { 
      name: 'Pricing', 
      icon: <CreditCard size={18} />, 
      path: '/planSelector',
      description: 'View pricing plans'
    },
  ];

  // Navigation items for logged in USERS
  const userNavItems = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard size={18} />, 
      path: '/dashboard',
      description: 'View your dashboard'
    },
    { 
      name: 'Create Album', 
      icon: <ImagePlus size={18} />, 
      path: '/create-album',
      description: 'Create new album'
    },
    { 
      name: 'Templates', 
      icon: <Camera size={18} />, 
      path: '/templates',
      description: 'Browse templates'
    },
    { 
      name: 'Profile', 
      icon: <User size={18} />, 
      path: '/profile',
      description: 'Your profile'
    },
  ];

  // Navigation items for ADMIN users
  const adminNavItems = [
    { 
      name: 'Dashboard', 
      icon: <LayoutDashboard size={18} />, 
      path: '/admin/dashboard',
      description: 'Admin dashboard'
    },
    { 
      name: 'Users', 
      icon: <Users size={18} />, 
      path: '/admin/users',
      description: 'Manage users'
    },
    { 
      name: 'Profile', 
      icon: <User size={18} />, 
      path: '/profile',
      description: 'Your profile'
    },
  ];

  // Get navigation items based on user role
  const getNavItems = () => {
    if (!user) return publicNavItems;
    if (user.role === 'admin') return adminNavItems;
    return userNavItems;
  };

  const navItems = getNavItems();

  const getUserInitials = () => {
    if (!user?.name) return 'U';
    return user.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleLogout = () => {
    logout();
    setUserMenu(false);
    navigate('/');
  };

  return (
    <>
      {/* Header Container */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ 
          type: 'spring', 
          stiffness: 100,
          damping: 20
        }}
        className={`fixed w-full z-50 transition-all duration-500 ease-out ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-soft py-5' 
            : 'bg-white/80 backdrop-blur-lg py-4 '
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer"
              onClick={() => navigate('/')}
            >
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-[#FF4D00] to-orange-600 rounded-lg flex items-center justify-center shadow-md">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#FF4D00] to-orange-600 bg-clip-text text-transparent">
                  PicEra
                </h1>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {/* Navigation Links */}
              <div className="flex items-center space-x-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative"
                  >
                    <Link
                      to={item.path}
                      title={item.description}
                      className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl transition-all duration-300 cursor-pointer ${
                        location.pathname === item.path
                          ? 'bg-gradient-to-r from-[#FF4D00]/10 to-orange-500/10 text-[#FF4D00]'
                          : 'text-gray-700 hover:text-[#FF4D00] hover:bg-gray-50'
                      }`}
                    >
                      <motion.div
                        animate={location.pathname === item.path ? { rotate: 360 } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {item.icon}
                      </motion.div>
                      <span className="font-medium">{item.name}</span>
                    </Link>
                    
                    {/* Active indicator */}
                    {location.pathname === item.path && (
                      <motion.div 
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-[#FF4D00] to-orange-500 rounded-full"
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Auth Buttons */}
              <div className="flex items-center space-x-4">
                {user ? (
                  // Logged in user dropdown
                  <motion.div className="relative">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setUserMenu(!userMenu)}
                      className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm p-2 rounded-full   hover:border-[#FF4D00] shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-9 h-9 bg-gradient-to-r from-[#FF4D00] to-orange-500 rounded-full flex items-center justify-center text-white font-semibold shadow-lg">
                        {getUserInitials()}
                      </div>
                      <div className="text-left mr-2">
                        <span className="text-sm font-medium text-gray-700 block">
                          {user.name || 'User'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {user.role === 'admin' ? 'Admin' : user.subscription?.plan || 'Free'}
                        </span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${userMenu ? 'rotate-180' : ''}`} />
                    </motion.button>

                    {/* User Dropdown */}
                    <AnimatePresence>
                      {userMenu && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-hard border border-gray-100 overflow-hidden z-50"
                        >
                          <div className="p-4 bg-gradient-to-r from-[#FF4D00]/5 to-orange-500/5 border-b border-gray-100">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-to-r from-[#FF4D00] to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
                                {getUserInitials()}
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">{user.name}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                                {user.role === 'admin' && (
                                  <div className="flex items-center mt-1">
                                    <Shield className="w-3 h-3 text-blue-600 mr-1" />
                                    <span className="text-xs text-blue-600 font-medium">Admin</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="p-2">
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center space-x-3 px-4 py-3 text-left text-red-600 hover:bg-red-50 transition-all rounded-xl"
                            >
                              <LogOut className="w-4 h-4" />
                              <span className="font-medium">Logout</span>
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  // Not logged in - show auth buttons
                  <div className="flex items-center space-x-3">
                    <Link
                      to="/login"
                      className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-xl font-medium hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors flex items-center space-x-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>Login</span>
                    </Link>
                    <Link
                      to="/register"
                      className="px-5 py-2.5 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-medium shadow-md hover:shadow-lg transition-all duration-300 flex items-center space-x-2"
                    >
                      <User className="w-4 h-4" />
                      <span>Get Started</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-xl bg-white/90 backdrop-blur-sm border border-gray-200 shadow-soft"
            >
              <motion.div
                animate={isOpen ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                {isOpen ? <X className="text-[#FF4D00]" /> : <Menu className="text-gray-700" />}
              </motion.div>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
            />
            
            {/* Mobile Menu Panel */}
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl z-50 md:hidden overflow-y-auto"
            >
              {/* Mobile Header */}
              <div className="p-6 bg-gradient-to-r from-white to-gray-50 border-b border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#FF4D00] to-orange-500 rounded-lg flex items-center justify-center">
                      <Camera className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold bg-gradient-to-r from-[#FF4D00] to-orange-600 bg-clip-text text-transparent">
                        PicEra
                      </h2>
                      <p className="text-xs text-gray-500">Photo Album Designer</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <X className="w-5 h-5 text-gray-600" />
                  </button>
                </div>

                {/* User Info (if logged in) */}
                {user && (
                  <div className="flex items-center space-x-3 p-3 bg-gradient-to-r from-[#FF4D00]/5 to-orange-500/5 rounded-xl">
                    <div className="w-12 h-12 bg-gradient-to-r from-[#FF4D00] to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {getUserInitials()}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Navigation Links */}
              <div className="p-4">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-2">
                  Navigation
                </p>
                <div className="space-y-2">
                  {navItems.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                        location.pathname === item.path
                          ? 'bg-gradient-to-r from-[#FF4D00]/10 to-orange-500/10 text-[#FF4D00]'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className={`${location.pathname === item.path ? 'text-[#FF4D00]' : 'text-gray-500'}`}>
                        {item.icon}
                      </div>
                      <span className="font-medium">{item.name}</span>
                      {location.pathname === item.path && (
                        <div className="ml-auto w-2 h-2 bg-[#FF4D00] rounded-full" />
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Mobile Auth Buttons */}
              <div className="p-4 border-t border-gray-100">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <div className="space-y-3">
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="block w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-xl font-medium text-center hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsOpen(false)}
                      className="block w-full px-4 py-3 bg-gradient-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-medium text-center shadow-md hover:shadow-lg transition-all duration-300"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Space for fixed header */}
      <div className="h-16 md:h-20" />
    </>
  );
};

export default Header;