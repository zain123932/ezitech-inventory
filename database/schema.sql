-- Ezitech Inventory Dashboard database schema
-- Run this file with MySQL before starting the application.

CREATE DATABASE IF NOT EXISTS ezitech_inventory
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ezitech_inventory;

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  sku VARCHAR(50) NOT NULL UNIQUE,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  quantity INT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
