import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';

const Home = () => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 py-12 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 z-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#smallGrid)" />
        </svg>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl md:text-6xl font-bold text-indigo-900 mb-6 leading-tight"
            >
              Your Mental Wellbeing Matters
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-indigo-700 mb-8 max-w-xl leading-relaxed"
            >
              A supportive platform designed to nurture the mental health and wellbeing of students 
              in higher education. You're never alone on your journey.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {user ? (
                <Link
                  to="/dashboard"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <Link
                  to="/auth"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out"
                >
                  Get Started
                </Link>
              )}
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <svg className="w-full h-auto" viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <path d="M30,200 Q150,100 250,200 T470,200" stroke="url(#grad1)" strokeWidth="8" fill="none" />
                <circle cx="250" cy="200" r="80" fill="#c7d2fe" />
                <circle cx="250" cy="200" r="40" fill="#818cf8" />
                <path d="M170,200 Q250,120 330,200 T410,200" stroke="#c7d2fe" strokeWidth="12" fill="none" />
                <path d="M90,200 Q250,50 410,200" stroke="#c7d2fe" strokeWidth="6" fill="none" opacity="0.5" />
              </svg>



              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-indigo-800 font-bold text-xl">ManoSaathi</div>
                  <div className="text-indigo-600 text-sm">Your Mind Friend</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Feature Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* AI Chat Support Card */}
          <motion.div 
            whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-8 border border-blue-100 hover:border-blue-200 transition-all duration-300"
          >
            <div className="text-blue-600 mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-blue-800 mb-3 text-center">AI Chat Support</h3>
            <p className="text-blue-700 text-center leading-relaxed">
              Get immediate support through our AI-powered chat system that provides personalized coping strategies and resources.
            </p>
            <div className="mt-6 text-center">
              <Link to="/chat" className="inline-block text-blue-600 hover:text-blue-800 font-medium transition-colors duration-300">
                Start chatting →
              </Link>
            </div>
          </motion.div>
          
          {/* Book Appointments Card */}
          <motion.div 
            whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-8 border border-green-100 hover:border-green-200 transition-all duration-300"
          >
            <div className="text-green-600 mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-green-800 mb-3 text-center">Book Appointments</h3>
            <p className="text-green-700 text-center leading-relaxed">
              Easily schedule appointments with certified counselors for personalized support when you need it most.
            </p>
            <div className="mt-6 text-center">
              <Link to="/appointments" className="inline-block text-green-600 hover:text-green-800 font-medium transition-colors duration-300">
                Book now →
              </Link>
            </div>
          </motion.div>
          
          {/* Peer Support Card */}
          <motion.div 
            whileHover={{ y: -8, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-8 border border-purple-100 hover:border-purple-200 transition-all duration-300"
          >
            <div className="text-purple-600 mb-6 flex justify-center">
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-semibold text-purple-800 mb-3 text-center">Peer Support</h3>
            <p className="text-purple-700 text-center leading-relaxed">
              Connect with other students in a safe, moderated environment to share experiences and support each other.
            </p>
            <div className="mt-6 text-center">
              <Link to="/peer-support" className="inline-block text-purple-600 hover:text-purple-800 font-medium transition-colors duration-300">
                Join community →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;









