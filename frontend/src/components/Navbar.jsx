import React from 'react';

const Navbar = ({ onNavigate, currentView }) => {
  return (
    <nav className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold cursor-pointer" onClick={() => onNavigate('home')}>
              InspireQuote
            </h1>
          </div>
          <div className="flex space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-gray-200 transition ${currentView === 'home' ? 'border-b-2 border-white' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('add')}
              className={`hover:text-gray-200 transition ${currentView === 'add' ? 'border-b-2 border-white' : ''}`}
            >
              Add Quote
            </button>
            <button
              onClick={() => onNavigate('about')}
              className={`hover:text-gray-200 transition ${currentView === 'about' ? 'border-b-2 border-white' : ''}`}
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
