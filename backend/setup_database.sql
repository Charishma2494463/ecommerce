-- Use database
USE shopzone_db;

-- Drop existing tables (fresh start)
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS carts;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

-- Create categories table
CREATE TABLE categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    image_url VARCHAR(500)
);

-- Create products table
CREATE TABLE products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    image_url VARCHAR(500),
    quantity INT DEFAULT 0,
    rating DECIMAL(2,1) DEFAULT 0.0,
    category_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Create users table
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
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create carts table
CREATE TABLE carts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create cart_items table
CREATE TABLE cart_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    cart_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT DEFAULT 1,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Create orders table
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    shipping_address VARCHAR(255) NOT NULL,
    shipping_city VARCHAR(100),
    shipping_state VARCHAR(100),
    shipping_zip_code VARCHAR(20),
    phone VARCHAR(20) NOT NULL,
    notes TEXT,
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create order_items table
CREATE TABLE order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Insert Categories
INSERT INTO categories (name, description, image_url) VALUES
('Electronics', 'Electronic gadgets', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'),
('Fashion', 'Clothing and accessories', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400'),
('Books', 'Books and literature', 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'),
('Home & Kitchen', 'Home essentials', 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400'),
('Sports & Fitness', 'Sports gear', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400');

-- Insert Products (5 per category with quantity 5)
INSERT INTO products (name, description, price, image_url, quantity, rating, category_id) VALUES
('iPhone 15 Pro', 'Latest Apple smartphone', 999.99, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400', 5, 4.8, 1),
('Samsung Galaxy S24', 'Flagship Android phone', 899.99, 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400', 5, 4.7, 1),
('MacBook Pro 14', 'Apple M3 Pro laptop', 1999.99, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', 5, 4.9, 1),
('Sony Headphones', 'Noise-canceling headphones', 349.99, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', 5, 4.6, 1),
('iPad Air', 'M1 chip tablet', 599.99, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', 5, 4.7, 1),
('Denim Jacket', 'Classic denim jacket', 89.99, 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400', 5, 4.5, 2),
('Running Sneakers', 'Lightweight shoes', 129.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', 5, 4.6, 2),
('Leather Handbag', 'Premium handbag', 199.99, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', 5, 4.4, 2),
('Summer Dress', 'Floral dress', 59.99, 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', 5, 4.3, 2),
('Classic Watch', 'Elegant watch', 249.99, 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', 5, 4.7, 2),
('The Great Gatsby', 'Classic novel', 14.99, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', 5, 4.6, 3),
('Clean Code', 'Programming book', 39.99, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', 5, 4.8, 3),
('Atomic Habits', 'Self-help book', 24.99, 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400', 5, 4.9, 3),
('The Alchemist', 'Inspirational novel', 16.99, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', 5, 4.7, 3),
('1984', 'Dystopian classic', 12.99, 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400', 5, 4.5, 3),
('Coffee Maker', 'Programmable coffee maker', 79.99, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400', 5, 4.4, 4),
('Air Fryer', 'Digital air fryer', 99.99, 'https://images.unsplash.com/photo-1648145378836-7c73e4b3182b?w=400', 5, 4.6, 4),
('Knife Set', 'Kitchen knife set', 149.99, 'https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400', 5, 4.5, 4),
('Bed Sheet Set', 'Queen size sheets', 49.99, 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400', 5, 4.3, 4),
('Robot Vacuum', 'Smart vacuum', 299.99, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 5, 4.7, 4),
('Yoga Mat', 'Non-slip yoga mat', 29.99, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400', 5, 4.5, 5),
('Dumbbell Set', 'Adjustable dumbbells', 199.99, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400', 5, 4.6, 5),
('Fitness Tracker', 'Heart rate monitor', 79.99, 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400', 5, 4.4, 5),
('Tennis Racket', 'Professional racket', 149.99, 'https://images.unsplash.com/photo-1617083934555-ac7d4c0d0e94?w=400', 5, 4.5, 5),
('Resistance Bands', 'Workout bands set', 24.99, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400', 5, 4.3, 5);

-- Insert Admin User (password: admin123)
INSERT INTO users (first_name, last_name, email, password, role) VALUES
('Admin', 'User', 'admin@shopzone.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/N3bqTZqJ0Z8BQQhXW6K.m', 'ADMIN');

-- Insert Sample User (password: password123)
INSERT INTO users (first_name, last_name, email, password, phone, address, city, state, zip_code, role) VALUES
('John', 'Doe', 'john@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGdjGj/N3bqTZqJ0Z8BQQhXW6K.m', '1234567890', '123 Main St', 'New York', 'NY', '10001', 'USER');

-- Show results
SHOW TABLES;
SELECT * FROM categories;
SELECT COUNT(*) AS total_products FROM products;
SELECT id, first_name, last_name, email, role FROM users;
