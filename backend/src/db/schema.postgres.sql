-- PostgreSQL Schema for InspireQuote

CREATE DATABASE inspirequote;
\c inspirequote;

-- Quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id SERIAL PRIMARY KEY,
  author VARCHAR(255) NOT NULL,
  text TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  date_added TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster category filtering
CREATE INDEX IF NOT EXISTS idx_category ON quotes(category);
CREATE INDEX IF NOT EXISTS idx_date_added ON quotes(date_added);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to automatically update updated_at
CREATE TRIGGER update_quotes_updated_at BEFORE UPDATE ON quotes
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
