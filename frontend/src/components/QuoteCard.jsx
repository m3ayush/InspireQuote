import React from 'react';

const QuoteCard = ({ quote, onRefresh, showRefreshButton = true }) => {
  if (!quote) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto text-center">
        <p className="text-gray-500">Loading quote...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl mx-auto transform transition hover:scale-105">
      <div className="text-center">
        <svg
          className="w-12 h-12 mx-auto mb-4 text-primary opacity-50"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className="text-xl md:text-2xl text-gray-800 font-medium mb-6 leading-relaxed">
          "{quote.text}"
        </p>
        <p className="text-lg text-primary font-semibold mb-2">
          — {quote.author}
        </p>
        <span className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full text-sm">
          {quote.category}
        </span>
      </div>
      {showRefreshButton && onRefresh && (
        <div className="mt-6 text-center">
          <button
            onClick={onRefresh}
            className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition transform hover:scale-105"
          >
            Get New Quote
          </button>
        </div>
      )}
    </div>
  );
};

export default QuoteCard;
