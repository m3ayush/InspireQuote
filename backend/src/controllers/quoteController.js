import { db, isPostgres } from '../config/database.js';

// Cache for daily quote
let dailyQuoteCache = {
  quote: null,
  date: null
};

// Get random quote for the day (cached for 24 hours)
export const getDailyQuote = async (req, res) => {
  try {
    const today = new Date().toDateString();
    
    // Return cached quote if it's still today
    if (dailyQuoteCache.quote && dailyQuoteCache.date === today) {
      return res.json(dailyQuoteCache.quote);
    }
    
    // Fetch new random quote
    const query = isPostgres 
      ? 'SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1'
      : 'SELECT * FROM quotes ORDER BY RAND() LIMIT 1';
    
    const result = isPostgres 
      ? await db.query(query)
      : await db.query(query);
    
    const quote = isPostgres ? result.rows[0] : result[0][0];
    
    if (!quote) {
      return res.status(404).json({ message: 'No quotes found' });
    }
    
    // Cache the quote
    dailyQuoteCache = {
      quote,
      date: today
    };
    
    res.json(quote);
  } catch (error) {
    console.error('Error fetching daily quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get random quote (no caching)
export const getRandomQuote = async (req, res) => {
  try {
    const query = isPostgres 
      ? 'SELECT * FROM quotes ORDER BY RANDOM() LIMIT 1'
      : 'SELECT * FROM quotes ORDER BY RAND() LIMIT 1';
    
    const result = isPostgres 
      ? await db.query(query)
      : await db.query(query);
    
    const quote = isPostgres ? result.rows[0] : result[0][0];
    
    if (!quote) {
      return res.status(404).json({ message: 'No quotes found' });
    }
    
    res.json(quote);
  } catch (error) {
    console.error('Error fetching random quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all quotes with optional category filter
export const getAllQuotes = async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT * FROM quotes';
    const params = [];
    
    if (category) {
      query += ' WHERE category = ?';
      params.push(category);
    }
    
    if (search) {
      query += category ? ' AND' : ' WHERE';
      query += isPostgres 
        ? ' (text ILIKE $' + (params.length + 1) + ' OR author ILIKE $' + (params.length + 2) + ')'
        : ' (text LIKE ? OR author LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }
    
    query += ' ORDER BY date_added DESC';
    
    const result = isPostgres 
      ? await db.query(query, params)
      : await db.query(query, params);
    
    const quotes = isPostgres ? result.rows : result[0];
    
    res.json(quotes);
  } catch (error) {
    console.error('Error fetching quotes:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get quote by ID
export const getQuoteById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT * FROM quotes WHERE id = ?';
    
    const result = isPostgres 
      ? await db.query(query.replace('?', '$1'), [id])
      : await db.query(query, [id]);
    
    const quote = isPostgres ? result.rows[0] : result[0][0];
    
    if (!quote) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    
    res.json(quote);
  } catch (error) {
    console.error('Error fetching quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create new quote
export const createQuote = async (req, res) => {
  try {
    const { author, text, category } = req.body;
    
    if (!author || !text || !category) {
      return res.status(400).json({ message: 'Author, text, and category are required' });
    }
    
    const query = isPostgres
      ? 'INSERT INTO quotes (author, text, category) VALUES ($1, $2, $3) RETURNING *'
      : 'INSERT INTO quotes (author, text, category) VALUES (?, ?, ?)';
    
    const result = isPostgres 
      ? await db.query(query, [author, text, category])
      : await db.query(query, [author, text, category]);
    
    const newQuote = isPostgres 
      ? result.rows[0]
      : { id: result[0].insertId, author, text, category };
    
    res.status(201).json({ message: 'Quote created successfully', quote: newQuote });
  } catch (error) {
    console.error('Error creating quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update quote
export const updateQuote = async (req, res) => {
  try {
    const { id } = req.params;
    const { author, text, category } = req.body;
    
    if (!author || !text || !category) {
      return res.status(400).json({ message: 'Author, text, and category are required' });
    }
    
    const query = isPostgres
      ? 'UPDATE quotes SET author = $1, text = $2, category = $3 WHERE id = $4 RETURNING *'
      : 'UPDATE quotes SET author = ?, text = ?, category = ? WHERE id = ?';
    
    const result = isPostgres 
      ? await db.query(query, [author, text, category, id])
      : await db.query(query, [author, text, category, id]);
    
    if (isPostgres && result.rows.length === 0) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    
    if (!isPostgres && result[0].affectedRows === 0) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    
    const updatedQuote = isPostgres 
      ? result.rows[0]
      : { id, author, text, category };
    
    res.json({ message: 'Quote updated successfully', quote: updatedQuote });
  } catch (error) {
    console.error('Error updating quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete quote
export const deleteQuote = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'DELETE FROM quotes WHERE id = ?';
    
    const result = isPostgres 
      ? await db.query(query.replace('?', '$1'), [id])
      : await db.query(query, [id]);
    
    if (isPostgres && result.rowCount === 0) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    
    if (!isPostgres && result[0].affectedRows === 0) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    
    res.json({ message: 'Quote deleted successfully' });
  } catch (error) {
    console.error('Error deleting quote:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get categories
export const getCategories = async (req, res) => {
  try {
    const query = 'SELECT DISTINCT category FROM quotes ORDER BY category';
    
    const result = isPostgres 
      ? await db.query(query)
      : await db.query(query);
    
    const categories = isPostgres 
      ? result.rows.map(row => row.category)
      : result[0].map(row => row.category);
    
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
