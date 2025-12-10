import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Header from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const location = useLocation();
  
  // Pages where we don't want footer
  const hideFooterPaths = [
    '/manual-design',
    '/admin/dashboard',
    '/admin/users'
  ];
  
  // Pages where we don't want any layout (full screen)
  const fullScreenPaths = [
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password'
  ];
  
  const shouldHideFooter = hideFooterPaths.some(path => 
    location.pathname.startsWith(path)
  );
  
  const isFullScreen = fullScreenPaths.some(path => 
    location.pathname.startsWith(path)
  );

  if (isFullScreen) {
    return <Outlet />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-grow"
      >
        <Outlet />
      </motion.main>
      
      {!shouldHideFooter && <Footer />}
    </div>
  );
};

export default Layout;