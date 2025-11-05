import React from 'react';

const QuoteCard = ({ quote, onRefresh, showRefreshButton = true }) => {
  if (!quote) {
    return (
      <div className="bg-gray-100 rounded-lg shadow-xl p-8 max-w-2xl mx-auto text-center">
        <p className="text-gray-700">Loading quote...</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 rounded-3xl shadow-2xl p-10 max-w-3xl mx-auto transform transition-all duration-500 hover:scale-105 hover:shadow-xl border border-gray-300">
      <div className="text-center">
        <div className="inline-block bg-gray-300 p-4 rounded-2xl shadow-lg mb-6">
          <svg
            className="w-12 h-12 text-gray-900"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        <p className="text-2xl md:text-3xl text-gray-900 font-bold mb-8 leading-relaxed italic">
          "{quote.text}"
        </p>
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px w-12 bg-gray-400"></div>
          <p className="text-xl text-gray-900 font-bold">
            — {quote.author}
          </p>
          <div className="h-px w-12 bg-gray-400"></div>
        </div>
        <span className="inline-block bg-gray-300 text-gray-900 px-6 py-2 rounded-full text-sm font-bold shadow-md">
          {quote.category}
        </span>
      </div>
      {showRefreshButton && onRefresh && (
        <div className="mt-8 text-center">
          <button
            onClick={onRefresh}
            className="group bg-gray-300 hover:bg-gray-400 text-gray-900 px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center gap-2 mx-auto"
          >
            <svg className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Get New Quote
          </button>
        </div>
      )}
    </div>
  );
};

export default QuoteCard;
