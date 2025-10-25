import React from 'react';

const PopularQuotes = ({ quotes }) => {
  if (!quotes || quotes.length === 0) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto my-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Popular Quotes
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quotes.slice(0, 6).map((quote) => (
          <div
            key={quote.id}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition transform hover:scale-105"
          >
            <svg
              className="w-8 h-8 mb-3 text-primary opacity-50"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-gray-800 font-medium mb-3 line-clamp-3">
              "{quote.text}"
            </p>
            <p className="text-primary font-semibold text-sm mb-2">
              — {quote.author}
            </p>
            <span className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-xs">
              {quote.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularQuotes;
