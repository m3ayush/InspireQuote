import express from 'express';
import {
  getDailyQuote,
  getRandomQuote,
  getAllQuotes,
  getQuoteById,
  createQuote,
  updateQuote,
  deleteQuote,
  getCategories
} from '../controllers/quoteController.js';

const router = express.Router();

// GET /api/quote/daily - Get daily random quote (cached)
router.get('/quote/daily', getDailyQuote);

// GET /api/quote/random - Get random quote (no cache)
router.get('/quote/random', getRandomQuote);

// GET /api/quotes - Get all quotes (with optional filters)
router.get('/quotes', getAllQuotes);

// GET /api/quotes/:id - Get quote by ID
router.get('/quotes/:id', getQuoteById);

// POST /api/quotes - Create new quote
router.post('/quotes', createQuote);

// PUT /api/quotes/:id - Update quote
router.put('/quotes/:id', updateQuote);

// DELETE /api/quotes/:id - Delete quote
router.delete('/quotes/:id', deleteQuote);

// GET /api/categories - Get all categories
router.get('/categories', getCategories);

export default router;
