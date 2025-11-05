-- Migration to add category column if it doesn't exist
-- Run this if your database was created without the category column

USE inspirequote;

-- Add category column if it doesn't exist
ALTER TABLE quotes 
ADD COLUMN category VARCHAR(100) NOT NULL DEFAULT 'Inspiration' AFTER text;

-- Create index for faster category filtering
CREATE INDEX idx_category ON quotes(category);

-- Optionally, update existing quotes with proper categories based on content
UPDATE quotes SET category = 'Motivation' WHERE author IN ('Mahatma Gandhi', 'Theodore Roosevelt', 'Mark Twain', 'Franklin D. Roosevelt', 'Tony Robbins', 'Zig Ziglar');
UPDATE quotes SET category = 'Wisdom' WHERE author IN ('Albert Einstein', 'Confucius', 'Martin Luther King Jr.', 'Bruce Lee', 'Lao Tzu');
UPDATE quotes SET category = 'Success' WHERE author IN ('Walt Disney', 'Eleanor Roosevelt', 'Winston Churchill', 'Jim Rohn');
UPDATE quotes SET category = 'Love' WHERE author = 'Mother Teresa';
UPDATE quotes SET category = 'Inspiration' WHERE author IN ('Nelson Mandela', 'Oprah Winfrey', 'Les Brown', 'Robin Williams');
UPDATE quotes SET category = 'Life' WHERE author IN ('Maya Angelou', 'Helen Keller', 'Oscar Wilde');
UPDATE quotes SET category = 'Philosophy' WHERE author IN ('Ralph Waldo Emerson', 'Buddha', 'Aristotle', 'Socrates', 'Marcus Aurelius', 'Viktor Frankl');
UPDATE quotes SET category = 'Passion' WHERE author = 'Steve Jobs';
UPDATE quotes SET category = 'Happiness' WHERE author = 'Marcus Aurelius';
