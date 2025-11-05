import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-200 text-black mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">InspireQuote</h3>
            <p className="text-gray-700">
              Your daily source of inspiration and motivation through meaningful quotes.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-700 hover:text-black transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#add" className="text-gray-700 hover:text-black transition">
                  Add Quote
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-700 hover:text-black transition">
                  About
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {['Motivation', 'Wisdom', 'Success', 'Love'].map((cat) => (
                <span
                  key={cat}
                  className="bg-gray-300 text-gray-800 px-3 py-1 rounded-full text-sm"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-400 mt-8 pt-6 text-center">
          <p className="text-gray-700">
            © {currentYear} InspireQuote. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
