import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Upload, Users, Star, ArrowRight, Eye, Search, Shield, GraduationCap, Building2, Settings, UserCheck } from 'lucide-react';
import GoogleAdsPlaceholder from '../components/GoogleAdsPlaceholder';
import AuthModal from '../components/AuthModal';
import AdminUpload from '../components/AdminUpload';
import { onAuthStateChange, AuthUser } from '../services/authService';

const HomePage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((authUser) => {
      setUser(authUser);
    });

    return () => unsubscribe();
  }, []);

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
  };

  const handleSignOut = () => {
    setUser(null);
    setShowAdminPanel(false);
  };

  // If admin is logged in and wants to see admin panel
  if (user && showAdminPanel) {
    return <AdminUpload user={user} onSignOut={handleSignOut} />;
  }

  const features = [
    {
      icon: Building2,
      title: 'University-wise Organization',
      description: 'Question papers organized by top engineering universities (VJIT, JBIT, JBREC, JNTU, MGIT, VNRVJIT, Vardhaman) with branch and year-wise categorization.',
      link: '/developer-pics',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Exam Coverage',
      description: 'Access Mid-1, Mid-2, and Semester papers for all four years of engineering with complete protection.',
      link: '/developer-pics',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Upload,
      title: 'Admin Upload System',
      description: 'Authorized administrators can securely upload and manage question papers with advanced controls.',
      action: () => setShowAuthModal(true),
      color: 'from-orange-500 to-red-600'
    }
  ];

  const stats = [
    { number: '7+', label: 'Top Universities' },
    { number: '8', label: 'Engineering Branches' },
    { number: '4', label: 'Academic Years' },
    { number: '576+', label: 'Protected Papers' }
  ];

  const universities = [
    { code: 'VJIT', name: 'Vignan\'s Institute of Information Technology', color: 'bg-blue-500' },
    { code: 'JBIT', name: 'Jyothishmathi Institute of Technology', color: 'bg-purple-500' },
    { code: 'JBREC', name: 'Jyothishmathi Institute of Technology & Science', color: 'bg-green-500' },
    { code: 'JNTU', name: 'Jawaharlal Nehru Technological University', color: 'bg-teal-500' },
    { code: 'MGIT', name: 'Mahatma Gandhi Institute of Technology', color: 'bg-indigo-500' },
    { code: 'VNRVJIT', name: 'VNR Vignana Jyothi Institute of Engineering', color: 'bg-yellow-500' },
    { code: 'Vardhaman', name: 'Vardhaman College of Engineering', color: 'bg-red-500' }
  ];

  const branches = [
    { code: 'CSE', name: 'Computer Science', color: 'bg-blue-500' },
    { code: 'ECE', name: 'Electronics & Comm.', color: 'bg-purple-500' },
    { code: 'AI', name: 'Artificial Intelligence', color: 'bg-green-500' },
    { code: 'AIML', name: 'AI & Machine Learning', color: 'bg-teal-500' },
    { code: 'AIDS', name: 'AI & Data Science', color: 'bg-indigo-500' },
    { code: 'EEE', name: 'Electrical & Electronics', color: 'bg-yellow-500' },
    { code: 'MECH', name: 'Mechanical', color: 'bg-red-500' },
    { code: 'CIVIL', name: 'Civil Engineering', color: 'bg-gray-500' }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 mb-6">
              <Shield className="h-4 w-4 text-green-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Protected Content • 7+ Top Universities</span>
              {user && (
                <>
                  <span className="mx-2 text-gray-300">•</span>
                  <UserCheck className="h-4 w-4 text-blue-500 mr-1" />
                  <span className="text-sm font-medium text-blue-700">Admin Logged In</span>
                </>
              )}
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Engineering Question Papers
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent block mt-2">
              University-wise Collection
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Access thousands of protected previous year question papers from top engineering universities 
            including VJIT, JBIT, JBREC, JNTU, MGIT, VNRVJIT, and Vardhaman.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link
              to="/developer-pics"
              className="group bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <span className="flex items-center justify-center">
                Browse Protected Papers
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            {user ? (
              <button
                onClick={() => setShowAdminPanel(true)}
                className="group bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="flex items-center justify-center">
                  <Settings className="mr-2 h-5 w-5" />
                  Admin Panel
                </span>
              </button>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="group bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold border-2 border-primary-600 hover:bg-primary-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                <span className="flex items-center justify-center">
                  <Upload className="mr-2 h-5 w-5" />
                  Admin Access
                </span>
              </button>
            )}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-primary-400 to-secondary-400 rounded-full opacity-20 blur-xl"
        />
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-accent-400 to-primary-400 rounded-full opacity-20 blur-xl"
        />
      </section>

      {/* Universities Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top Engineering Universities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Question papers from the most prestigious engineering institutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {universities.map((university, index) => (
              <motion.div
                key={university.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center"
              >
                <div className={`w-12 h-12 ${university.color} rounded-lg mx-auto mb-4 flex items-center justify-center`}>
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{university.code}</h3>
                <p className="text-sm text-gray-600">{university.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Engineering Branches Covered
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive question paper collection for all major engineering disciplines
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {branches.map((branch, index) => (
              <motion.div
                key={branch.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center"
              >
                <div className={`w-12 h-12 ${branch.color} rounded-lg mx-auto mb-4 flex items-center justify-center`}>
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{branch.code}</h3>
                <p className="text-sm text-gray-600">{branch.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Ads */}
      <GoogleAdsPlaceholder />

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Excel
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our powerful features designed to make your exam preparation 
              more effective and secure.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                >
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.color} mb-6`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 mb-6">{feature.description}</p>
                  {feature.link ? (
                    <Link
                      to={feature.link}
                      className="inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors"
                    >
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ) : (
                    <button
                      onClick={feature.action}
                      className="inline-flex items-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors"
                    >
                      Access Admin Panel
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-secondary-600">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Boost Your Academic Performance?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of engineering students from top universities who have improved their grades 
            with our comprehensive and protected question paper collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/developer-pics"
              className="bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center"
            >
              <Eye className="mr-2 h-5 w-5" />
              Start Browsing
            </Link>
            {!user && (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-transparent text-white px-8 py-4 rounded-xl font-semibold border-2 border-white hover:bg-white hover:text-primary-600 transition-colors inline-flex items-center justify-center"
              >
                <Users className="mr-2 h-5 w-5" />
                Admin Access
              </button>
            )}
          </div>
        </motion.div>
      </section>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default HomePage;