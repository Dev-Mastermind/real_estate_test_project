-- Create database
CREATE DATABASE IF NOT EXISTS real_estate_db;
USE real_estate_db;

-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  price DECIMAL(15,2) NOT NULL,
  bedrooms INT NOT NULL,
  agentId INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO listings (title, city, price, bedrooms, agentId) VALUES
('Modern Apartment', 'new york', 250000.00, 2, 101),
('Cozy Suburban Home', 'chicago', 320000.00, 3, 102),
('Luxury Condo', 'new york', 450000.00, 4, 103),
('Family House', 'los angeles', 380000.00, 3, 101),
('Downtown Loft', 'chicago', 280000.00, 1, 102);
