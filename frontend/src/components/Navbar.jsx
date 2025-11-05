import React from 'react';

const Navbar = ({ onNavigate, currentView }) => {
  return (
    <nav className="bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-700 text-black shadow-2xl backdrop-blur-sm">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <div className="bg-black/20 backdrop-blur-md p-2 rounded-xl">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <h1
              className="text-3xl font-extrabold cursor-pointer tracking-tight hover:scale-105 transition-transform"
              onClick={() => onNavigate('home')}
            >
              InspireQuote
            </h1>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => onNavigate('home')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                currentView === 'home'
                  ? 'bg-black text-white shadow-lg'
                  : 'hover:bg-black/20 backdrop-blur-md'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('add')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                currentView === 'add'
                  ? 'bg-black text-white shadow-lg'
                  : 'hover:bg-black/20 backdrop-blur-md'
              }`}
            >
              Add Quote
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 ${
                currentView === 'about'
                  ? 'bg-black text-white shadow-lg'
                  : 'hover:bg-black/20 backdrop-blur-md'
              }`}
            >
              About
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
