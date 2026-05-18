-- ShopZone E-commerce Database Schema
-- MySQL Database

-- Create database
CREATE DATABASE IF NOT EXISTS shopzone_db;
USE shopzone_db;

-- Drop tables if exist (for clean setup)
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

-- Categories Table
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    image_url VARCHAR(500),
    INDEX idx_category_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Users Table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products Table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(500),
    quantity INT NOT NULL DEFAULT 0,
    rating DECIMAL(2, 1) DEFAULT 0.0,
    category_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE,
    INDEX idx_product_name (name),
    INDEX idx_product_category (category_id),
    INDEX idx_product_rating (rating),
    INDEX idx_product_price (price)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Carts Table
CREATE TABLE carts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cart Items Table
CREATE TABLE cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE KEY unique_cart_product (cart_id, product_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders Table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'DELIVERED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    shipping_address VARCHAR(255) NOT NULL,
    shipping_city VARCHAR(100),
    shipping_state VARCHAR(100),
    shipping_zip_code VARCHAR(20),
    phone VARCHAR(20) NOT NULL,
    notes TEXT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_order_user (user_id),
    INDEX idx_order_status (status),
    INDEX idx_order_date (order_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Order Items Table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- SAMPLE DATA
-- =====================================================

-- Insert Categories
INSERT INTO categories (name, description, image_url) VALUES
('Electronics', 'Electronic devices and gadgets', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'),
('Fashion', 'Clothing and accessories', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400'),
('Books', 'Books and literature', 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'),
('Home & Kitchen', 'Home and kitchen essentials', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'),
('Sports & Fitness', 'Sports equipment and fitness gear', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400');

-- Insert Admin User (password: admin123)
INSERT INTO users (first_name, last_name, email, password, role) VALUES
('Admin', 'User', 'admin@shopzone.com', '$2a$10$N7WY2UX5Px5WHRqRcJTNFOyEgJPxF5.nN3uNHJR8CKLhNNpn8F5TS', 'ADMIN');

-- Insert Regular User (password: password123)
INSERT INTO users (first_name, last_name, email, password, phone, address, city, state, zip_code, role) VALUES
('John', 'Doe', 'john@example.com', '$2a$10$J9wXZ/TQ8dKJG5zGJHFjxe8MjNXQQr3W5L6c0HxFVqGkCBUcHfIkS', '123-456-7890', '123 Main St', 'New York', 'NY', '10001', 'USER');

-- Insert Products (5 per category, quantity 5 each)

-- Electronics
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('iPhone 15 Pro', 'Latest Apple smartphone with A17 Pro chip, 48MP camera system', 999.99, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', 5, 4.8, 1),
('Samsung Galaxy S24', 'Flagship Android phone with AI features', 899.99, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400', 5, 4.7, 1),
('MacBook Pro 14"', 'Apple M3 Pro chip, 18GB RAM, 512GB SSD', 1999.99, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', 5, 4.9, 1),
('Sony WH-1000XM5', 'Premium wireless noise-canceling headphones', 349.99, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', 5, 4.6, 1),
('iPad Air', '10.9-inch Liquid Retina display, M1 chip', 599.99, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', 5, 4.7, 1);

-- Fashion
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('Classic Denim Jacket', 'Vintage-style denim jacket, 100% cotton', 89.99, 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400', 5, 4.5, 2),
('Running Sneakers', 'Lightweight running shoes with cushioned sole', 129.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 5, 4.6, 2),
('Leather Handbag', 'Premium leather handbag with multiple compartments', 199.99, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', 5, 4.4, 2),
('Summer Dress', 'Floral print summer dress, breathable fabric', 59.99, 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', 5, 4.3, 2),
('Classic Watch', 'Elegant analog watch with leather strap', 249.99, 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', 5, 4.7, 2);

-- Books
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('The Great Gatsby', 'Classic American novel by F. Scott Fitzgerald', 14.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 5, 4.6, 3),
('Clean Code', 'A Handbook of Agile Software Craftsmanship', 39.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 5, 4.8, 3),
('Atomic Habits', 'Tiny Changes, Remarkable Results by James Clear', 24.99, 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400', 5, 4.9, 3),
('The Alchemist', 'Paulo Coelho masterpiece about following dreams', 16.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 5, 4.7, 3),
('1984', 'George Orwell dystopian classic', 12.99, 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400', 5, 4.5, 3);

-- Home & Kitchen
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('Coffee Maker', '12-cup programmable coffee maker with thermal carafe', 79.99, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400', 5, 4.4, 4),
('Air Fryer', '5.8 QT digital air fryer with 8 presets', 99.99, 'https://images.unsplash.com/photo-1648145378836-7c73e4b3182b?w=400', 5, 4.6, 4),
('Knife Set', '15-piece professional kitchen knife set with block', 149.99, 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400', 5, 4.5, 4),
('Bed Sheet Set', '1800 thread count microfiber sheet set, queen size', 49.99, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400', 5, 4.3, 4),
('Robot Vacuum', 'Smart robot vacuum with app control and mapping', 299.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 5, 4.7, 4);

-- Sports & Fitness
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('Yoga Mat', 'Extra thick non-slip yoga mat with carrying strap', 29.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', 5, 4.5, 5),
('Dumbbell Set', 'Adjustable dumbbell set 5-25 lbs', 199.99, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', 5, 4.6, 5),
('Fitness Tracker', 'Waterproof fitness band with heart rate monitor', 79.99, 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', 5, 4.4, 5),
('Tennis Racket', 'Professional graphite tennis racket', 149.99, 'https://images.unsplash.com/photo-1617083934555-ac7d4c0d0e94?w=400', 5, 4.5, 5),
('Resistance Bands Set', '5-level resistance bands for home workout', 24.99, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400', 5, 4.3, 5);

-- Verify data
SELECT 'Categories:' as '';
SELECT * FROM categories;

SELECT 'Products count by category:' as '';
SELECT c.name as category, COUNT(p.id) as product_count 
FROM categories c 
LEFT JOIN products p ON c.id = p.category_id 
GROUP BY c.id, c.name;

SELECT 'Users:' as '';
SELECT id, first_name, last_name, email, role FROM users;
