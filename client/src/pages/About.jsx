import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Users, Shield, Zap, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Camera className="w-8 h-8 text-orange-600" />,
      title: "Professional Albums",
      description: "Create stunning photo albums with our advanced design tools"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: "Team Collaboration",
      description: "Work seamlessly with clients and team members"
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: "Secure Storage",
      description: "Your memories are safe with enterprise-grade security"
    },
    {
      icon: <Zap className="w-8 h-8 text-purple-600" />,
      title: "Fast Processing",
      description: "AI-powered tools that speed up your workflow"
    },
    {
      icon: <Heart className="w-8 h-8 text-red-600" />,
      title: "Made with Love",
      description: "Designed by photographers for photographers"
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-[#FF4D00]/5 to-orange-500/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold bg-linear-to-b from-[#FF4D00] to-orange-600 bg-clip-text text-transparent mb-6">
              About PicEra
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Revolutionizing the way photographers create, share, and manage professional photo albums.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              At PicEra, we believe every memory deserves to be beautifully preserved. 
              Our mission is to provide photographers and creatives with the tools they 
              need to transform their photos into stunning, professional albums.
            </p>
            <p className="text-gray-600">
              Founded by photographers tired of cumbersome design processes, 
              we've built a platform that combines powerful technology with 
              intuitive design - making album creation as enjoyable as taking 
              the photos themselves.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-linear-to-b from-[#FF4D00] to-orange-500 rounded-3xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl font-bold mb-4">By the Numbers</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-bold mb-2">10,000+</p>
                  <p className="text-sm opacity-90">Albums Created</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">500+</p>
                  <p className="text-sm opacity-90">Happy Clients</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">50+</p>
                  <p className="text-sm opacity-90">Countries</p>
                </div>
                <div>
                  <p className="text-4xl font-bold mb-2">99.9%</p>
                  <p className="text-sm opacity-90">Uptime</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose PicEra?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We've built our platform with features that photographers actually need
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-16 h-16 bg-linear-to-b from-gray-50 to-white rounded-xl flex items-center justify-center mb-6 shadow-md">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-linear-to-b from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A passionate group of photographers, designers, and engineers
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Chen", role: "Founder & CEO", bio: "20+ years in photography" },
              { name: "Maria Rodriguez", role: "Lead Designer", bio: "Album design specialist" },
              { name: "David Kim", role: "CTO", bio: "AI & cloud computing expert" },
            ].map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-32 h-32 bg-linear-to-b from-[#FF4D00] to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-orange-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;