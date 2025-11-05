import React from 'react';

const PopularQuotes = ({ quotes }) => {
  if (!quotes || quotes.length === 0) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto my-16 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
          ✨ All Quotes
        </h2>
        <p className="text-gray-800 text-lg font-medium">Discover wisdom from great minds</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotes.map((quote) => (
          <div
            key={quote.id}
            className="bg-gray-100 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-300"
          >
            <div className="inline-block bg-primary-600 p-2.5 rounded-xl shadow-md mb-4">
              <svg
                className="w-6 h-6 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="text-gray-900 font-semibold mb-4 line-clamp-4 text-base leading-relaxed">
              "{quote.text}"
            </p>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-300">
              <p className="text-gray-900 font-bold text-sm">
                — {quote.author}
              </p>
              <span className="inline-block bg-gray-300 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                {quote.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularQuotes;
