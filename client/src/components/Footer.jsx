// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin,
  Youtube,
  ArrowUp,
  Camera,
  Palette,
  Users,
  Globe,
  Shield,
  Award,
  Clock,
  Send,
  Cloud,
  Smartphone,
  Printer
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Create Album', path: '/create-album' },
    { name: 'Templates', path: '/templates' },
    { name: 'Manual Design', path: '/manual-design' },
    { name: 'Pricing', path: '/pricing' },
  ];

  const resources = [
    { name: 'Documentation', path: '/docs' },
    { name: 'Tutorials', path: '/tutorials' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Support', path: '/support' },
    { name: 'API', path: '/api' },
  ];

  const features = [
    { name: 'Automated Design', icon: <Sparkles /> },
    { name: 'Manual Editor', icon: <Palette /> },
    { name: 'Team Collaboration', icon: <Users /> },
    { name: 'Cloud Storage', icon: <Cloud /> },
    { name: 'Mobile App', icon: <Smartphone /> },
    { name: 'Print Services', icon: <Printer /> },
  ];

  const testimonials = [
    { text: 'Best album design platform!', author: 'Priya S.', rating: 5 },
    { text: 'Revolutionized our workflow', author: 'Raj M.', rating: 5 },
    { text: 'Clients love the interface', author: 'Anjali K.', rating: 5 },
  ];

  const socialLinks = [
    { icon: <Instagram />, name: 'Instagram', url: 'https://instagram.com/picera' },
    { icon: <Facebook />, name: 'Facebook', url: 'https://facebook.com/picera' },
    { icon: <Twitter />, name: 'Twitter', url: 'https://twitter.com/picera' },
    { icon: <Linkedin />, name: 'LinkedIn', url: 'https://linkedin.com/company/picera' },
    { icon: <Youtube />, name: 'YouTube', url: 'https://youtube.com/picera' },
  ];

  const awards = [
    { name: 'Best Design Tool 2024', icon: <Award /> },
    { name: 'Editor\'s Choice', icon: <Award /> },
    { name: 'Top 10 Photography Apps', icon: <Award /> },
  ];

  return (
    <footer className="relative bg-linear-to-b from-gray-900 to-black text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-800 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
      
      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-4 pt-16 pb-12">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Camera className="w-10 h-10 text-orange-400" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-2 border-2 border-blue-500/30 rounded-full"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-orange-500 bg-clip-text ">
                  PicEra
                </h2>
                <p className="text-gray-400 text-sm">Album Design Studio</p>
              </div>
            </div>
            
            <p className="text-gray-400">
              Creating beautiful memories through innovative album design technology. 
              Professional tools for photographers and creatives.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-4">
              <h3 className="font-semibold flex items-center">
                <Mail className="w-5 h-5 mr-2" />
                Subscribe to our newsletter
              </h3>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-orange-500"
                />
                <button className="px-4 py-3 bg-orange-500 hover:opacity-90 rounded-r-lg">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-orange-500 hover:pl-2 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-orange-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold flex items-center">
              <Globe className="w-5 h-5 mr-2" />
              Resources
            </h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <Link
                    to={resource.path}
                    className="text-gray-400 hover:text-orange-500 hover:pl-2 transition-all duration-300 flex items-center group"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-orange-500 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            {/* Awards */}
            <div className="pt-6 border-t border-gray-800">
              <h4 className="font-semibold mb-3">Awards & Recognition</h4>
              <div className="space-y-2">
                {awards.map((award, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-400">
                    <Award className="w-4 h-4 text-yellow-500 mr-2" />
                    {award.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-bold flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Contact Us
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-orange-500 mt-1" />
                <div>
                  <p className="font-medium">Office Address</p>
                  <p className="text-gray-400">PV Design </p>
                  <p className="text-gray-400">Delhi</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium">Phone Number</p>
                  <p className="text-gray-400">+91 91297 787343</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium">Email Address</p>
                  <p className="text-gray-400">pankaj@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-gray-400">Mon-Fri: 9AM-6PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Highlights */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-gray-800/50 backdrop-blur-sm p-4 rounded-xl text-center hover:bg-gray-800 transition-all group"
            >
              <div className="inline-block p-3 bg-orange-500 rounded-lg mb-3 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <p className="text-sm font-medium">{feature.name}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            What Our Users Say
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Heart key={i} className="w-5 h-5 fill-current text-red-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-orange-500 font-semibold">— {testimonial.author}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          {/* Copyright & Links */}
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} PicEra Pvt. Ltd. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-6">
              <Link to="/privacy" className="text-gray-400 hover:text-orange-500 text-sm">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-orange-500 text-sm">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-orange-500 text-sm">
                Cookie Policy
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            <p className="text-gray-400 text-sm mr-4">Follow us:</p>
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-all group"
                aria-label={social.name}
              >
                <span className="text-gray-400 group-hover:text-white">
                  {social.icon}
                </span>
              </motion.a>
            ))}
          </div>

          {/* Back to Top */}
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-6 py-3 bg-orange-500 rounded-full font-semibold hover:shadow-lg hover:shadow-blue-500/30"
          >
            <ArrowUp className="w-5 h-5" />
            <span>Back to Top</span>
          </motion.button>
        </div>

        {/* Security Badges */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-8 pt-8 border-t border-gray-800">
          <div className="flex items-center space-x-2 text-gray-400">
            <Shield className="w-5 h-5 text-green-500" />
            <span className="text-sm">256-bit SSL Encryption</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Award className="w-5 h-5 text-yellow-500" />
            <span className="text-sm">GDPR Compliant</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-400">
            <Sparkles className="w-5 h-5 text-orange-400" />
            <span className="text-sm">ISO 27001 Certified</span>
          </div>
        </div>

        {/* Made with Love */}
        <div className="text-center mt-8 pt-8 border-t border-gray-800">
          <p className="text-gray-500 text-sm flex items-center justify-center">
            Made with 
            <Heart className="w-4 h-4 mx-2 fill-current text-red-500 animate-pulse" /> 
            in India for creatives worldwide
          </p>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20" />
    </footer>
  );
};

export default Footer;