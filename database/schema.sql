-- ========================================
-- MOVIE TICKET BOOKING SYSTEM - DATABASE SCHEMA
-- ========================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS shows;
DROP TABLE IF EXISTS screens;
DROP TABLE IF EXISTS movies;
DROP TABLE IF EXISTS users;

-- ========================================
-- 1. USERS TABLE
-- ========================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL COMMENT 'Store hashed password in production',
    role ENUM('customer', 'admin') DEFAULT 'customer',
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- 2. MOVIES TABLE
-- ========================================
CREATE TABLE movies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    genre VARCHAR(100),
    duration INT NOT NULL COMMENT 'Duration in minutes',
    poster_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- 3. SCREENS TABLE
-- ========================================
CREATE TABLE screens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    screen_name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL COMMENT 'Total number of seats',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ========================================
-- 4. SHOWS TABLE
-- ========================================
CREATE TABLE shows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    movie_id INT NOT NULL,
    screen_id INT NOT NULL,
    show_time DATETIME NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (screen_id) REFERENCES screens(id) ON DELETE CASCADE
);

-- ========================================
-- 5. BOOKINGS TABLE
-- ========================================
CREATE TABLE bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    show_id INT NOT NULL,
    user_id INT,
    user_name VARCHAR(255) NOT NULL,
    seat_count INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (show_id) REFERENCES shows(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ========================================
-- SEED DATA
-- ========================================

-- Insert Users (Note: In production, passwords should be properly hashed)
INSERT INTO users (name, email, password, role, phone) VALUES
('Admin User', 'admin@moviebox.com', 'admin123', 'admin', '1234567890'),
('John Doe', 'john@example.com', 'password123', 'customer', '9876543210'),
('Jane Smith', 'jane@example.com', 'password123', 'customer', '9876543211'),
('Michael Johnson', 'michael@example.com', 'password123', 'customer', '9876543212'),
('Emily Davis', 'emily@example.com', 'password123', 'customer', '9876543213'),
('David Wilson', 'david@example.com', 'password123', 'customer', '9876543214');

-- Insert Movies
INSERT INTO movies (title, description, genre, duration, poster_url) VALUES
('Avengers: Endgame', 'The epic conclusion to the Infinity Saga. The Avengers assemble once more to reverse the damage caused by Thanos.', 'Action, Adventure', 181, 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500'),
('Inception', 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea.', 'Sci-Fi, Thriller', 148, 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500'),
('The Dark Knight', 'Batman must accept one of the greatest psychological and physical tests to fight injustice.', 'Action, Crime', 152, 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500'),
('Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity survival.', 'Sci-Fi, Drama', 169, 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500'),
('Parasite', 'A poor family schemes to become employed by a wealthy family and infiltrate their household.', 'Thriller, Drama', 132, 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500'),
('Joker', 'A mentally troubled comedian is disregarded and mistreated by society, leading him to a life of crime.', 'Crime, Drama', 122, 'https://images.unsplash.com/photo-1512070679279-8988d32161be?w=500');

-- Insert Screens
INSERT INTO screens (screen_name, capacity) VALUES
('Screen 1 - IMAX', 300),
('Screen 2 - Premium', 200),
('Screen 3 - Regular', 150),
('Screen 4 - VIP', 100);

-- Insert Shows (for the next 3 days)
INSERT INTO shows (movie_id, screen_id, show_time, price) VALUES
-- Avengers: Endgame
(1, 1, '2025-12-12 10:00:00', 350.00),
(1, 1, '2025-12-12 14:00:00', 350.00),
(1, 1, '2025-12-12 18:00:00', 400.00),
(1, 2, '2025-12-12 21:00:00', 300.00),

-- Inception
(2, 2, '2025-12-12 11:00:00', 300.00),
(2, 2, '2025-12-12 15:00:00', 300.00),
(2, 3, '2025-12-12 19:00:00', 250.00),

-- The Dark Knight
(3, 3, '2025-12-12 12:00:00', 250.00),
(3, 3, '2025-12-12 16:00:00', 250.00),
(3, 4, '2025-12-12 20:00:00', 500.00),

-- Interstellar
(4, 1, '2025-12-13 10:30:00', 350.00),
(4, 2, '2025-12-13 14:30:00', 300.00),
(4, 3, '2025-12-13 18:30:00', 250.00),

-- Parasite
(5, 4, '2025-12-13 11:00:00', 500.00),
(5, 3, '2025-12-13 15:00:00', 250.00),
(5, 2, '2025-12-13 19:00:00', 300.00),

-- Joker
(6, 1, '2025-12-14 12:00:00', 350.00),
(6, 2, '2025-12-14 16:00:00', 300.00),
(6, 3, '2025-12-14 20:00:00', 250.00);

-- Insert Sample Bookings
INSERT INTO bookings (show_id, user_id, user_name, seat_count, total_amount) VALUES
(1, 2, 'John Doe', 2, 700.00),
(1, 3, 'Jane Smith', 4, 1400.00),
(3, 4, 'Michael Johnson', 3, 1200.00),
(5, 5, 'Emily Davis', 2, 600.00),
(10, 6, 'David Wilson', 5, 1250.00);

-- ========================================
-- VERIFICATION QUERIES
-- ========================================
-- SELECT * FROM users;
-- SELECT * FROM movies;
-- SELECT * FROM screens;
-- SELECT * FROM shows;
-- SELECT * FROM bookings;

-- Query to see shows with movie and screen details:
-- SELECT s.id, m.title, sc.screen_name, s.show_time, s.price
-- FROM shows s
-- JOIN movies m ON s.movie_id = m.id
-- JOIN screens sc ON s.screen_id = sc.id
-- ORDER BY s.show_time;

-- Query to see bookings with show details:
-- SELECT b.id, b.user_name, u.email, m.title, sc.screen_name, s.show_time, b.seat_count, b.total_amount
-- FROM bookings b
-- LEFT JOIN users u ON b.user_id = u.id
-- JOIN shows s ON b.show_id = s.id
-- JOIN movies m ON s.movie_id = m.id
-- JOIN screens sc ON s.screen_id = sc.id
-- ORDER BY b.created_at DESC;
