require("dotenv").config();

const pool = require("../config/db");

const products = [
  ["Wireless Mouse", "EZ-001", "Electronics", 24.99, 45],
  ["USB Keyboard", "EZ-002", "Electronics", 29.50, 32],
  ["USB-C Hub", "EZ-003", "Electronics", 39.99, 18],
  ["HDMI Cable 2m", "EZ-004", "Accessories", 8.99, 64],
  ["Laptop Stand", "EZ-005", "Accessories", 27.00, 21],
  ["27-inch Monitor", "EZ-006", "Electronics", 189.00, 9],
  ["Webcam 1080p", "EZ-007", "Electronics", 49.99, 16],
  ["Noise-Cancelling Headset", "EZ-008", "Electronics", 79.00, 7],
  ["Bluetooth Speaker", "EZ-009", "Electronics", 34.95, 25],
  ["Ethernet Cable 5m", "EZ-010", "Accessories", 6.50, 80],
  ["Office Chair", "EZ-011", "Furniture", 149.00, 12],
  ["Standing Desk", "EZ-012", "Furniture", 299.00, 5],
  ["Desk Lamp", "EZ-013", "Furniture", 22.00, 28],
  ["Filing Cabinet", "EZ-014", "Furniture", 110.00, 8],
  ["A4 Notebook", "EZ-015", "Stationery", 3.25, 100],
  ["Ballpoint Pen Pack", "EZ-016", "Stationery", 5.99, 75],
  ["Sticky Notes Pack", "EZ-017", "Stationery", 2.49, 90],
  ["Whiteboard Marker Set", "EZ-018", "Stationery", 7.50, 34],
  ["Printer Paper (500 sheets)", "EZ-019", "Stationery", 6.99, 42],
  ["Laser Printer", "EZ-020", "Electronics", 219.00, 6],
  ["External SSD 1TB", "EZ-021", "Storage", 99.00, 14],
  ["USB Flash Drive 64GB", "EZ-022", "Storage", 11.99, 55],
  ["External HDD 2TB", "EZ-023", "Storage", 74.50, 11],
  ["MicroSD Card 128GB", "EZ-024", "Storage", 18.00, 39],
  ["Power Bank 20000mAh", "EZ-025", "Accessories", 32.00, 19],
  ["Surge Protector", "EZ-026", "Accessories", 16.75, 23],
  ["Laptop Backpack", "EZ-027", "Accessories", 42.00, 17],
  ["Thermal Receipt Printer", "EZ-028", "POS Equipment", 129.00, 4],
  ["Barcode Scanner", "EZ-029", "POS Equipment", 59.00, 13],
  ["Cash Drawer", "EZ-030", "POS Equipment", 89.00, 10]
];

async function seed() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        sku VARCHAR(50) NOT NULL UNIQUE,
        category VARCHAR(100) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        quantity INT UNSIGNED NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Re-running this script refreshes the sample dataset without duplicating SKUs.
    await pool.query("DELETE FROM products");
    await pool.query(
      `INSERT INTO products (name, sku, category, price, quantity)
       VALUES ?`,
      [products]
    );

    console.log(`Successfully generated ${products.length} sample products.`);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seed();