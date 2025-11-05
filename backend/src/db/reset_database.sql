-- Complete database reset script for InspireQuote
-- This will drop the existing database and recreate it with the correct schema

-- Drop existing database
DROP DATABASE IF EXISTS inspirequote;

-- Create fresh database
CREATE DATABASE inspirequote;
USE inspirequote;

-- Create quotes table with correct schema
CREATE TABLE quotes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  author VARCHAR(255) NOT NULL,
  text TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  date_added DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_category ON quotes(category);
CREATE INDEX idx_date_added ON quotes(date_added);

-- Insert seed data
INSERT INTO quotes (author, text, category) VALUES
('Steve Jobs', 'The only way to do great work is to love what you do.', 'Passion'),
('Mahatma Gandhi', 'Be the change that you wish to see in the world.', 'Motivation'),
('Albert Einstein', 'Imagination is more important than knowledge.', 'Wisdom'),
('Walt Disney', 'All our dreams can come true, if we have the courage to pursue them.', 'Success'),
('Mother Teresa', 'Spread love everywhere you go. Let no one ever come to you without leaving happier.', 'Love'),
('Theodore Roosevelt', 'Believe you can and you''re halfway there.', 'Motivation'),
('Nelson Mandela', 'It always seems impossible until it''s done.', 'Inspiration'),
('Maya Angelou', 'You will face many defeats in life, but never let yourself be defeated.', 'Life'),
('Ralph Waldo Emerson', 'The only person you are destined to become is the person you decide to be.', 'Philosophy'),
('Eleanor Roosevelt', 'The future belongs to those who believe in the beauty of their dreams.', 'Success'),
('Winston Churchill', 'Success is not final, failure is not fatal: it is the courage to continue that counts.', 'Success'),
('Confucius', 'It does not matter how slowly you go as long as you do not stop.', 'Wisdom'),
('Oprah Winfrey', 'The biggest adventure you can take is to live the life of your dreams.', 'Inspiration'),
('Martin Luther King Jr.', 'Darkness cannot drive out darkness: only light can do that.', 'Wisdom'),
('Buddha', 'The mind is everything. What you think you become.', 'Philosophy'),
('Mark Twain', 'The secret of getting ahead is getting started.', 'Motivation'),
('Helen Keller', 'Life is either a daring adventure or nothing at all.', 'Life'),
('Oscar Wilde', 'Be yourself; everyone else is already taken.', 'Life'),
('Aristotle', 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'Philosophy'),
('Franklin D. Roosevelt', 'The only limit to our realization of tomorrow will be our doubts of today.', 'Motivation'),
('Bruce Lee', 'Mistakes are always forgivable, if one has the courage to admit them.', 'Wisdom'),
('Les Brown', 'Shoot for the moon. Even if you miss, you''ll land among the stars.', 'Inspiration'),
('Tony Robbins', 'The only impossible journey is the one you never begin.', 'Motivation'),
('Socrates', 'An unexamined life is not worth living.', 'Philosophy'),
('Jim Rohn', 'Either you run the day or the day runs you.', 'Success'),
('Lao Tzu', 'The journey of a thousand miles begins with one step.', 'Wisdom'),
('Marcus Aurelius', 'The happiness of your life depends upon the quality of your thoughts.', 'Happiness'),
('Viktor Frankl', 'When we are no longer able to change a situation, we are challenged to change ourselves.', 'Philosophy'),
('Zig Ziglar', 'You don''t have to be great to start, but you have to start to be great.', 'Motivation'),
('Robin Williams', 'No matter what people tell you, words and ideas can change the world.', 'Inspiration');
