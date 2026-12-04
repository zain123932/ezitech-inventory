require('dotenv').config();
const db = require('../config/db');

const products = [
  ['Wireless Mouse', 'ACC-1001', 'Accessories', 18.99, 35],
  ['Mechanical Keyboard', 'ACC-1002', 'Accessories', 64.50, 12],
  ['USB-C Cable', 'ACC-1003', 'Accessories', 7.99, 48],
  ['Laptop Stand', 'ACC-1004', 'Accessories', 29.00, 8],
  ['27-inch Monitor', 'DIS-2001', 'Displays', 219.99, 6],
  ['24-inch Monitor', 'DIS-2002', 'Displays', 159.00, 14],
  ['HDMI Adapter', 'DIS-2003', 'Displays', 12.50, 22],
  ['Webcam HD', 'VID-3001', 'Video', 42.00, 9],
  ['USB Microphone', 'AUD-4001', 'Audio', 55.00, 11],
  ['Bluetooth Headphones', 'AUD-4002', 'Audio', 79.99, 17],
  ['Desk Speakers', 'AUD-4003', 'Audio', 34.95, 7],
  ['External SSD 1TB', 'STO-5001', 'Storage', 99.00, 15],
  ['USB Flash Drive 64GB', 'STO-5002', 'Storage', 11.99, 40],
  ['External HDD 2TB', 'STO-5003', 'Storage', 69.00, 5],
  ['Laptop Backpack', 'BAG-6001', 'Bags', 39.99, 19],
  ['Wireless Presenter', 'ACC-1005', 'Accessories', 24.00, 10],
  ['Ergonomic Mouse Pad', 'ACC-1006', 'Accessories', 9.50, 26],
  ['Power Bank 20000mAh', 'PWR-7001', 'Power', 44.00, 13],
  ['USB-C Charger 65W', 'PWR-7002', 'Power', 32.99, 8],
  ['Surge Protector', 'PWR-7003', 'Power', 21.00, 21],
  ['Ethernet Cable 5m', 'NET-8001', 'Networking', 6.50, 32],
  ['Wi-Fi Adapter', 'NET-8002', 'Networking', 19.99, 4],
  ['Gigabit Switch 8-Port', 'NET-8003', 'Networking', 49.00, 7],
  ['Notebook A5', 'OFF-9001', 'Office', 3.50, 60],
  ['Desk Organizer', 'OFF-9002', 'Office', 14.00, 16],
  ['LED Desk Lamp', 'OFF-9003', 'Office', 26.99, 9],
  ['Cleaning Kit', 'OFF-9004', 'Office', 8.75, 24],
  ['Laptop Sleeve 15-inch', 'BAG-6002', 'Bags', 22.00, 18],
  ['USB-C Hub 7-in-1', 'ACC-1007', 'Accessories', 37.50, 6],
  ['Privacy Screen 14-inch', 'DIS-2004', 'Displays', 31.00, 12]
];

async function seed() {
  try {
    await db.execute(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        sku VARCHAR(60) NOT NULL UNIQUE,
        category VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        quantity INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    // This clears existing rows: use only with the development/demo database.
    await db.execute('DELETE FROM products');
    await db.query(
      'INSERT INTO products (name, sku, category, price, quantity) VALUES ?',
      [products]
    );
    console.log(`Successfully generated ${products.length} sample products.`);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

seed();
