import React from 'react';

const CategorySection = ({ categories, onSelectCategory, selectedCategory }) => {
  const defaultCategories = [
    'Motivation',
    'Wisdom',
    'Success',
    'Love',
    'Happiness',
    'Philosophy',
    'Inspiration',
    'Life',
    'Passion'
  ];

  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  return (
    <div className="max-w-6xl mx-auto my-12 px-4">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          📚 Browse by Category
        </h2>
        <p className="text-gray-800 font-medium">Filter quotes by your favorite topics</p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => onSelectCategory(null)}
          className={`group px-6 py-3 rounded-2xl font-bold transition-all duration-300 transform hover:scale-110 active:scale-95 ${
            !selectedCategory
              ? 'bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-700 text-black shadow-xl shadow-primary-500/50'
              : 'bg-gray-100 text-gray-800 hover:bg-gradient-to-r hover:from-primary-100 hover:to-secondary-100 border-2 border-gray-300 hover:border-primary-300 shadow-md'
          }`}
        >
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
            All
          </span>
        </button>
        {displayCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-6 py-3 rounded-2xl font-bold transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary-600 via-secondary-600 to-primary-700 text-black shadow-xl shadow-primary-500/50'
                : 'bg-gray-100 text-gray-800 hover:bg-gradient-to-r hover:from-primary-100 hover:to-secondary-100 border-2 border-gray-300 hover:border-primary-300 shadow-md'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
