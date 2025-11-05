const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }));
    throw new Error(error.message || 'An error occurred');
  }
  return response.json();
};

// Get daily random quote (cached)
export const getDailyQuote = async () => {
  const response = await fetch(`${API_BASE_URL}/quote/daily`);
  return handleResponse(response);
};

// Get random quote (no cache)
export const getRandomQuote = async () => {
  const response = await fetch(`${API_BASE_URL}/quote/random`);
  return handleResponse(response);
};

// Get all quotes with optional filters
export const getAllQuotes = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.category) params.append('category', filters.category);
  if (filters.search) params.append('search', filters.search);
  
  const url = `${API_BASE_URL}/quotes${params.toString() ? `?${params.toString()}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
};

// Get quote by ID
export const getQuoteById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/quotes/${id}`);
  return handleResponse(response);
};

// Create new quote
export const createQuote = async (quoteData) => {
  const response = await fetch(`${API_BASE_URL}/quotes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(quoteData),
  });
  return handleResponse(response);
};

// Update quote
export const updateQuote = async (id, quoteData) => {
  const response = await fetch(`${API_BASE_URL}/quotes/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(quoteData),
  });
  return handleResponse(response);
};

// Delete quote
export const deleteQuote = async (id) => {
  const response = await fetch(`${API_BASE_URL}/quotes/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};

// Get all categories
export const getCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  return handleResponse(response);
};
