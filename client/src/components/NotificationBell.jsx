
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bell, 
  CheckCircle, 
  XCircle, 
  MessageSquare,
  Upload, 
  Download, 
  Users,
  AlertCircle,
  Sparkles,
  Check,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(3);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Sample notifications data
  const sampleNotifications = [
    {
      id: 1,
      type: 'comment',
      title: 'New Comment on Wedding Album',
      message: 'Client left feedback on page 12',
      time: 'Just now',
      read: false,
      icon: <MessageSquare className="w-4 h-4" />,
      color: 'bg-blue-100 text-blue-600',
      action: () => navigate('/album/1')
    },
    {
      id: 2,
      type: 'upload',
      title: 'Upload Complete',
      message: '48 images uploaded successfully',
      time: '5 minutes ago',
      read: false,
      icon: <Upload className="w-4 h-4" />,
      color: 'bg-green-100 text-green-600',
      action: () => navigate('/dashboard')
    },
    {
      id: 3,
      type: 'approval',
      title: 'Album Approved',
      message: 'Wedding album approved by client',
      time: '1 hour ago',
      read: false,
      icon: <CheckCircle className="w-4 h-4" />,
      color: 'bg-purple-100 text-purple-600',
      action: () => navigate('/album/1')
    },
    {
      id: 4,
      type: 'team',
      title: 'Team Member Added',
      message: 'New editor joined your workspace',
      time: '2 hours ago',
      read: true,
      icon: <Users className="w-4 h-4" />,
      color: 'bg-amber-100 text-amber-600',
      action: () => navigate('/team')
    },
    {
      id: 5,
      type: 'alert',
      title: 'Storage Warning',
      message: 'You\'ve used 85% of your storage',
      time: '1 day ago',
      read: true,
      icon: <AlertCircle className="w-4 h-4" />,
      color: 'bg-red-100 text-red-600',
      action: () => navigate('/settings')
    },
    {
      id: 6,
      type: 'download',
      title: 'Export Ready',
      message: 'Album PDF is ready for download',
      time: '2 days ago',
      read: true,
      icon: <Download className="w-4 h-4" />,
      color: 'bg-indigo-100 text-indigo-600',
      action: () => navigate('/exports')
    }
  ];

  // Initialize notifications
  useEffect(() => {
    setNotifications(sampleNotifications);
    updateUnreadCount();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Simulate new notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // 10% chance of new notification every 30 seconds
      if (Math.random() < 0.1 && notifications.length < 10) {
        const newNotification = {
          id: Date.now(),
          type: 'system',
          title: 'System Update',
          message: 'New templates available in gallery',
          time: 'Just now',
          read: false,
          icon: <Sparkles className="w-4 h-4" />,
          color: 'bg-primary-100 text-primary-600',
          action: () => navigate('/templates')
        };
        
        setNotifications(prev => [newNotification, ...prev]);
        updateUnreadCount();
        
        // Show toast for new notification
        toast.success('New notification: ' + newNotification.title);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [notifications.length]);

  const updateUnreadCount = () => {
    const count = notifications.filter(n => !n.read).length;
    setUnreadCount(count);
  };

  const markAsRead = (id, e) => {
    e.stopPropagation();
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, read: true }
          : notification
      )
    );
    updateUnreadCount();
    toast.success('Marked as read');
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id, e) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(n => n.id !== id));
    updateUnreadCount();
    toast.success('Notification deleted');
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
    toast.success('All notifications cleared');
  };

  const handleNotificationClick = (notification) => {
    if (notification.action) {
      notification.action();
    }
    if (!notification.read) {
      markAsRead(notification.id, { stopPropagation: () => {} });
    }
    setIsOpen(false);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'comment': return <MessageSquare className="w-5 h-5" />;
      case 'upload': return <Upload className="w-5 h-5" />;
      case 'approval': return <CheckCircle className="w-5 h-5" />;
      case 'team': return <Users className="w-5 h-5" />;
      case 'alert': return <AlertCircle className="w-5 h-5" />;
      case 'download': return <Download className="w-5 h-5" />;
      default: return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Notification Bell Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg bg-white border border-gray-200 hover:border-primary-300 shadow-soft hover:shadow-medium transition-all"
      >
        <Bell className="w-5 h-5 text-gray-800 " />
        
        {/* Unread Badge */}
        {unreadCount > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </motion.div>
        )}
      </motion.button>

      {/* Notification Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-hard border border-gray-100 overflow-hidden z-50"
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bell className="w-5 h-5 text-primary-600 text-gray-800"  />
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-1 bg-primary-100 text-gray-800 text-primary-700 text-xs font-medium rounded-full">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={markAllAsRead}
                    className="text-sm text-primary-600 text-gray-800 hover:text-primary-800 font-medium px-3 py-1 rounded-lg hover:bg-primary-50 transition-colors"
                    disabled={unreadCount === 0}
                  >
                    Mark all read
                  </button>
                  <button
                    onClick={clearAllNotifications}
                    className="text-sm text-gray-500 hover:text-red-600 font-medium px-3 py-1 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    Clear all
                  </button>
                </div>
              </div>
            </div>

            {/* Notifications List */}
            <div className="max-h-96 overflow-y-auto">
              {notifications.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {notifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => handleNotificationClick(notification)}
                      className={`p-4 cursor-pointer transition-all hover:bg-gray-50 group ${
                        !notification.read ? 'bg-blue-50/50' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        {/* Icon */}
                        <div className={`p-2 rounded-lg text-gray-800 ${notification.color}`}>
                          {notification.icon}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-gray-900 text-sm">
                                {notification.title}
                              </h4>
                              <p className="text-gray-600 text-sm mt-1">
                                {notification.message}
                              </p>
                            </div>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1" />
                            )}
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-gray-500">
                              {notification.time}
                            </span>
                            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={(e) => markAsRead(notification.id, e)}
                                className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded"
                                title="Mark as read"
                              >
                                <Check className="w-3 h-3" />
                              </button>
                              <button
                                onClick={(e) => deleteNotification(notification.id, e)}
                                className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                                title="Delete"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                // Empty State
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bell className="w-8 h-8 text-gray-400" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    No notifications
                  </h4>
                  <p className="text-gray-500 text-sm">
                    You're all caught up! Check back later for updates.
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="p-4 border-t border-gray-100 bg-gray-50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">
                    {notifications.length} total notifications
                  </span>
                  <button
                    onClick={() => navigate('/notifications')}
                    className="text-primary-600 hover:text-primary-800 font-medium"
                  >
                    View all
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40"
        />
      )}
    </div>
  );
};

export default NotificationBell;