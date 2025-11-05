-- MySQL Schema for InspireQuote

CREATE DATABASE IF NOT EXISTS inspirequote;
USE inspirequote;

-- Quotes table
CREATE TABLE IF NOT EXISTS quotes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  author VARCHAR(255) NOT NULL,
  text TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  date_added DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Index for faster category filtering
CREATE INDEX idx_category ON quotes(category);
CREATE INDEX idx_date_added ON quotes(date_added);
