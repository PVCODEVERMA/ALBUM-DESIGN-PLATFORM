import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, Image, Users, Zap, 
  ArrowRight, CheckCircle, Star,
  Camera, Palette, Shield, Globe,
  Clock, Award, Heart, ChevronRight,
  Play, Download, Upload, Layers,
  MessageSquare, ShieldCheck, Infinity,
  TrendingUp, Target, Rocket, Coffee
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    { 
      icon: <Zap className="w-6 h-6" />, 
      title: 'AI-Powered Design', 
      desc: 'Generate stunning albums in seconds with our AI',
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'bg-gradient-to-br from-yellow-50 to-orange-50'
    },
    { 
      icon: <Palette className="w-6 h-6" />, 
      title: 'Custom Designs', 
      desc: 'Complete creative control with advanced tools',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50'
    },
    { 
      icon: <Users className="w-6 h-6" />, 
      title: 'Team Collaboration', 
      desc: 'Work seamlessly with clients and team members',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50'
    },
    { 
      icon: <ShieldCheck className="w-6 h-6" />, 
      title: 'Secure Platform', 
      desc: 'Enterprise-grade security for your memories',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50'
    },
    { 
      icon: <Layers className="w-6 h-6" />, 
      title: '500+ Templates', 
      desc: 'Professionally designed templates for every occasion',
      color: 'from-indigo-500 to-violet-500',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-violet-50'
    },
    { 
      icon: <Clock className="w-6 h-6" />, 
      title: 'Save 70% Time', 
      desc: 'Dramatically reduce your design workflow time',
      color: 'from-red-500 to-rose-500',
      bgColor: 'bg-gradient-to-br from-red-50 to-rose-50'
    },
  ];

  const testimonials = [
    { 
      name: 'Priya Sharma', 
      role: 'Wedding Photographer', 
      text: 'PicEra transformed my album design process. What used to take days now takes hours!', 
      rating: 5,
      avatarColor: 'from-pink-400 to-rose-500'
    },
    { 
      name: 'Raj Mehta', 
      role: 'Event Planner', 
      text: 'The collaboration features are incredible. My clients love reviewing designs in real-time.', 
      rating: 5,
      avatarColor: 'from-blue-400 to-cyan-500'
    },
    { 
      name: 'Anjali Singh', 
      role: 'Portrait Photographer', 
      text: 'Best investment for my photography business. The AI suggestions are surprisingly creative!', 
      rating: 5,
      avatarColor: 'from-purple-400 to-violet-500'
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Upload & Organize',
      description: 'Drag & drop your photos. Our AI automatically organizes them by date and event.',
      icon: <Upload className="w-8 h-8" />,
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'Choose Design Style',
      description: 'Select from AI suggestions or customize with our powerful design tools.',
      icon: <Palette className="w-8 h-8" />,
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      number: '03',
      title: 'Review & Collaborate',
      description: 'Share with clients and team members for real-time feedback and approval.',
      icon: <MessageSquare className="w-8 h-8" />,
      gradient: 'from-orange-500 to-red-500'
    },
    {
      number: '04',
      title: 'Export & Share',
      description: 'Download in multiple formats or share directly with clients via secure link.',
      icon: <Download className="w-8 h-8" />,
      gradient: 'from-green-500 to-emerald-500'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Albums Created', icon: <Camera className="w-5 h-5" /> },
    { value: '500+', label: 'Templates', icon: <Layers className="w-5 h-5" /> },
    { value: '98%', label: 'Satisfaction Rate', icon: <Heart className="w-5 h-5" /> },
    { value: '24/7', label: 'Support', icon: <Globe className="w-5 h-5" /> },
  ];

  return (
    <div className="overflow-hidden from-gray-50 to-white  ">
      {/* Hero Section */}
      <section className="relative  pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72  bg-linear-to-b from-[#FF4D00]/20 to-orange-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96  bg-linear-to-b from-purple-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px]  bg-linear-to-b from-blue-400/10 to-cyan-400/10 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-glow" />
        
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#FF4D00]/30 rounded-full"
            initial={{
              x: Math.random() * 100 + 'vw',
              y: Math.random() * 100 + 'vh',
              scale: 0
            }}
            animate={{
              x: Math.random() * 100 + 'vw',
              y: Math.random() * 100 + 'vh',
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              repeatType: "reverse",
              delay: Math.random() * 2
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            {/* Premium Badge */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center space-x-2  bg-linear-to-b from-[#FF4D00]/10 to-orange-500/10 border border-[#FF4D00]/20 px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-[#FF4D00]" />
              <span className="text-sm font-medium text-[#FF4D00]">Next-Generation Album Design Platform</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
            >
              <span className="block text-gray-900">Design Albums</span>
              <span className=" bg-linear-to-b from-[#FF4D00] via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x">
                Like Magic
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-10"
            >
              Automate your workflow or create custom designs. Collaborate with clients in real-time.
              Everything you need for perfect photo albums. Powered by AI.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/create-album')}
                className="group px-8 py-4  bg-linear-to-b from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:shadow-[#FF4D00]/30 transition-all duration-300 flex items-center justify-center space-x-3 relative overflow-hidden cursor-pointer"
              >
                <span className="relative z-10">Start Creating Free</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-2 transition-transform" />
                <div className="absolute inset-0 bg-linear-to-b from-orange-600 to-[#FF4D00] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/templates')}
                className="group px-8 py-4 bg-white text-gray-800 border-2 border-gray-200 rounded-xl font-semibold text-lg hover:border-[#FF4D00] transition-all duration-300 relative overflow-hidden cursor-pointer"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <Link to='/create-album' >View Demo</Link>
                </span>
                <div className="absolute inset-0  bg-linear-to-b from-[#FF4D00]/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: 0.1 * index,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300"
                >
                  <div className="flex items-center justify-center w-12 h-12  bg-linear-to-b from-[#FF4D00]/10 to-orange-500/10 rounded-xl mb-4 mx-auto">
                    <div className="text-[#FF4D00]">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900 text-center">{stat.value}</div>
                  <div className="text-gray-600 text-center mt-2">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0  bg-linear-to-b from-white via-gray-50/50 to-white" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 text-[#FF4D00] mb-4"
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-sm font-semibold">Everything You Need</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-6xl font-bold mb-6"
            >
              <span className="block text-gray-900">in One Platform</span>
              <span className=" bg-linear-to-b from-[#FF4D00] via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x">
                Like Magic
              </span>
            </motion.h1>

            
            <p className="text-gray-600 text-lg">Powerful features designed to transform your workflow</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                className={`${feature.bgColor} p-8 rounded-3xl shadow-soft hover:shadow-hard transition-all duration-500 group`}
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`p-4 rounded-2xl  bg-linear-to-b ${feature.color} w-fit mb-6`}
                >
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </motion.div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 transition-colors">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.desc}</p>
                <div className="flex items-center text-[#FF4D00] font-medium">
                  <span>Learn more</span>
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20  bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >

             <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-6xl font-bold mb-6"
            >
              <span className="block text-gray-900">How It Works</span>
             
            </motion.h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Simple steps to create stunning photo albums</p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: index % 2 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connection Line (for desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 right-0 w-full h-0.5  bg-linear-to-b from-gray-300/50 to-transparent transform translate-x-1/2" />
                )}

                <div className="bg-white p-8 rounded-3xl shadow-soft hover:shadow-hard transition-all duration-500 h-full">
                  {/* Step Number */}
                  <div className="relative mb-6">
                    <div className="text-6xl font-bold ">{step.number}</div>
                    <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl  bg-linear-to-br ${step.gradient}`}>
                      <div className="text-white">
                        {step.icon}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-3 text-[#FF4D00] ">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                  
                  {/* Decorative Element */}
                  <div className={`mt-6 w-12 h-1  bg-linear-to-r ${step.gradient} rounded-full`} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Get Started Button */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mt-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/create-album')}
              className="px-10 py-4  bg-linear-to-br from-[#FF4D00] to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:shadow-[#FF4D00]/30 transition-all duration-300 cursor-pointer"
            >
              Get Started Now - It's Free
            </motion.button>
            <p className="text-gray-500 text-sm mt-4">No credit card required 14-day free trial</p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20  bg-linear-to-br from-gray-50 to-white text-gray-900 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 text-orange-400 mb-4"
            >
              <Star className="w-5 h-5" />
              <span className="text-sm font-semibold">TRUSTED BY THOUSANDS</span>
            </motion.div>
             {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold mb-3"
            >
              <span className="block text-gray-900 text-4xl md:text-5xl font-bold mb-4">What Our Users Say</span>
              <span className=" bg-linear-to-b from-[#FF4D00]  text-4xl via-orange-500 to-yellow-500 bg-clip-text text-transparent animate-gradient-x">
               Join 1000+ happy photographers worldwide
              </span>
            </motion.h1>
            <h2 className=""></h2>
            <p className="text-gray-300 text-lg"></p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className=" bg-linear-to-br from-gray-50 to-white  shadow-2xl backdrop-blur-sm p-8 rounded-3xl border-gray-700/50 hover:border-orange-500/30 transition-all duration-500"
              >
                {/* Rating */}
                <div className="flex items-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current text-yellow-400 mr-1" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-gray-300 mb-8 text-lg italic">"{testimonial.text}"</p>
                
                {/* User Info */}
                <div className="flex items-center">
                  <div className={`w-14 h-14  bg-linear-to-br ${testimonial.avatarColor} rounded-full mr-4 flex items-center justify-center text-white font-bold text-xl`}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg ">{testimonial.name}</h4>
                    <p className="text-orange-400 text-sm ">{testimonial.role}</p>
                    <div className="flex items-center mt-1">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-1" />
                      <span className="text-xs text-gray-400 ">Verified User</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 "
          >
            {[
              { icon: <Shield className="w-8 h-8" />, label: 'Secure & Encrypted' },
              { icon: <Award className="w-8 h-8" />, label: 'Award Winning' },
              { icon: <Infinity className="w-8 h-8" />, label: 'Unlimited Projects' },
              { icon: <TrendingUp className="w-8 h-8" />, label: 'Fast Growing' },
            ].map((badge, index) => (
              <div key={badge.label} className="flex flex-col items-center text-center p-6 bg-gray-800/30 rounded-2xl">
                <div className="text-orange-400 mb-3">
                  {badge.icon}
                </div>
                <span className="text-white font-medium">{badge.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0  bg-linear-to-br from-gray-50 to-white " />
        <div className="absolute top-0 left-0 w-full h-1  bg-linear-to-r from-transparent via-[#FF4D00] to-transparent opacity-50" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className=" bg-linear-to-br from-white to-gray-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100"
          >
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24  bg-linear-to-br from-[#FF4D00] to-orange-500 rounded-full opacity-10 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32  bg-linear-to-br from-purple-500 to-pink-500 rounded-full opacity-10 blur-2xl" />
            
            {/* Icon */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
              className="inline-flex items-center justify-center w-20 h-20  bg-linear-to-br from-[#FF4D00] to-orange-500 rounded-2xl mb-8"
            >
              <Rocket className="w-10 h-10 text-white" />
            </motion.div>

            {/* Content */}
            <h2 className="text-4xl md:text-5xl text-gray-900 font-bold mb-6">
              Ready to Transform Your <br />
              <span className=" bg-linear-to-r from-[#FF4D00] to-orange-600 bg-clip-text text-transparent">
                Album Design Process?
              </span>
            </h2>
            
            <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
              Join thousands of photographers who have revolutionized their workflow with PicEra.
              Start your free trial today - no credit card required.
            </p>

            {/* Benefits */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
              {[
                'No credit card required',
                '14-day free trial',
                'Cancel anytime',
                'All features included',
                'Priority support',
                'Free onboarding'
              ].map((benefit, index) => (
                <div key={benefit} className="flex items-center justify-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Final CTA Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <button
                onClick={() => navigate('/create-album')}
                className="group px-12 py-5  bg-linear-to-r from-[#FF4D00] to-orange-600 text-white rounded-xl font-bold text-xl  cursor-pointer shadow-2xl hover:shadow-3xl hover:shadow-[#FF4D00]/40 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center space-x-3">
                  <span>Start Your Free Trial</span>
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-linear-to-r from-orange-600 to-[#FF4D00] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </motion.div>

            {/* Additional Info */}
            <div className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Coffee className="w-4 h-4" />
                <span>No setup required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4" />
                <span>30-day money back</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4" />
                <span>Team plans available</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;