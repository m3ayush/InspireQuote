import React, { useState } from 'react';

const AddQuoteModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    author: '',
    text: '',
    category: 'Motivation'
  });

  const categories = [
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(formData);
    setFormData({ author: '', text: '', category: 'Motivation' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-gray-100 rounded-3xl shadow-2xl max-w-lg w-full p-8 transform transition-all animate-slideUp border border-gray-300">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-gray-300 p-3 rounded-xl shadow-lg">
              <svg className="w-6 h-6 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900">Add New Quote</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full p-2 transition-all duration-200 hover:rotate-90"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-gray-900 font-bold mb-2 text-sm uppercase tracking-wide">
              Author Name
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all bg-gray-50 shadow-sm"
              placeholder="e.g., Albert Einstein"
            />
          </div>
          <div className="mb-5">
            <label className="block text-gray-900 font-bold mb-2 text-sm uppercase tracking-wide">
              Quote Text
            </label>
            <textarea
              name="text"
              value={formData.text}
              onChange={handleChange}
              required
              rows="5"
              className="w-full px-5 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all bg-gray-50 shadow-sm resize-none"
              placeholder="Enter the inspirational quote..."
            />
          </div>
          <div className="mb-8">
            <label className="block text-gray-900 font-bold mb-2 text-sm uppercase tracking-wide">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-5 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition-all bg-gray-50 shadow-sm cursor-pointer text-gray-900"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3.5 bg-gray-200 text-gray-900 rounded-xl font-bold hover:bg-gray-300 transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3.5 bg-gray-300 hover:bg-gray-400 text-gray-900 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              💾 Save Quote
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddQuoteModal;
