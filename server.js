require("dotenv").config();

const express = require("express");
const path = require("path");
const pool = require("./config/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

app.get("/", async (req, res) => {
  try {
    const [products] = await pool.query(
      "SELECT id, name, sku, category, price, quantity FROM products ORDER BY name ASC"
    );
    const totalUnits = products.reduce((sum, product) => sum + product.quantity, 0);
    const lowStock = products.filter((product) => product.quantity < 10).length;

    res.render("products", {
      products,
      totalUnits,
      lowStock,
      error: null
    });
  } catch (error) {
    console.error("Could not load products:", error.message);
    res.status(500).render("products", {
      products: [],
      totalUnits: 0,
      lowStock: 0,
      error: "Could not load products. Check your database settings and run the seed script."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Ezitech Inventory Dashboard running at http://localhost:${PORT}`);
});