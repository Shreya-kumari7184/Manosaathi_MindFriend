import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-teal-50 via-blue-50 to-green-50 text-teal-900 mt-auto shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            {/* Heart icon for compassion */}
            <span className="inline-block bg-white rounded-full p-1 shadow">
              <svg
                className="w-7 h-7"
                viewBox="0 0 50 50"
                fill="none"
                aria-label="Heart logo"
              >
                <path
                  d="M25 39.7l-.6-.5C11.5 28.7 8 25 8 19c0-5 4-9 9-9 4.1 0 6.4 2.3 8 4.1 1.6-1.8 3.9-4.1 8-4.1 5 0 9 4 9 9 0 6-3.5 9.7-16.4 20.2l-.6.5z"
                  fill="#14b8a6"
                />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-bold text-teal-800">Manosaathi</h3>
              <p className="text-sm text-teal-600">Supporting student wellbeing</p>
            </div>
          </div>
          
          <div className="flex space-x-5">
            <a href="#" className="text-teal-700 hover:text-teal-900 transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-teal-700 hover:text-teal-900 transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-teal-700 hover:text-teal-900 transition-colors duration-200">
              Contact
            </a>
          </div>

          <div className="flex space-x-4 mt-6 md:mt-0">
            {/* Social media for trust and reach */}
            <a href="#" className="hover:text-teal-500" aria-label="Instagram">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="6" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="16.5" cy="7.5" r="1.5" />
              </svg>
            </a>
            <a href="#" className="hover:text-teal-500" aria-label="Facebook">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <rect width="20" height="20" x="2" y="2" rx="6" />
                <path d="M15 11h-2V9c0-.6.4-1 1-1h1V7h-2c-1.7 0-3 1.3-3 3v2H8v2h2v6h2v-6h2l1-2z" />
              </svg>
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-teal-200 text-center text-teal-600">
          <p>&copy; {currentYear} Manosaathi. All rights reserved.</p>
          <p className="mt-2 text-xs">
            If you are in crisis, please seek immediate help from a licensed mental health professional or call your local emergency number.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

