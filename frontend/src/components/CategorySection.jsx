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
    <div className="max-w-4xl mx-auto my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Browse by Category
      </h2>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-4 py-2 rounded-full font-medium transition transform hover:scale-105 ${
            !selectedCategory
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        {displayCategories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-4 py-2 rounded-full font-medium transition transform hover:scale-105 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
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
