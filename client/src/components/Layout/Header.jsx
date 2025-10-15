import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-gradient-to-r from-teal-100 via-blue-100 to-green-50 shadow-sm border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          <div className="flex items-center space-x-4">
            {/* Heart logo for compassion */}
            <div className="flex-shrink-0 bg-white rounded-full p-2 shadow-sm">
              <svg
                className="w-10 h-10"
                viewBox="0 0 50 50"
                fill="none"
                aria-label="Heart logo for care"
              >
                <path
                  d="M25 39.7l-.6-.5C11.5 28.7 8 25 8 19c0-5 4-9 9-9 4.1 0 6.4 2.3 8 4.1 1.6-1.8 3.9-4.1 8-4.1 5 0 9 4 9 9 0 6-3.5 9.7-16.4 20.2l-.6.5z"
                  fill="#38b2ac"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-teal-800 tracking-wide">Manosaathi</h1>
              <p className="text-sm text-teal-800 mt-1 font-medium">Gentle support, every step</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <div className="hidden sm:block">
                  <span className="text-teal-700 font-semibold">Welcome, {user.email}</span>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-teal-200 text-teal-800 capitalize shadow-sm border border-teal-300">
                  {user.role}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-teal-400 to-blue-400 hover:from-teal-500 hover:to-blue-500 text-white font-medium py-2 px-4 rounded-full shadow-inner transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="text-teal-600 text-base font-medium">Please sign in <span aria-label="gentle smile" role="img">😊</span></div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

