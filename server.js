require('dotenv').config();

const express = require('express');
const path = require('path');
const db = require('./config/db');
const validateProduct = require('./utils/validateProduct');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function formValues(body = {}) {
  return {
    name: String(body.name || '').trim(),
    sku: String(body.sku || '').trim(),
    category: String(body.category || '').trim(),
    price: String(body.price ?? '').trim(),
    quantity: String(body.quantity ?? '').trim()
  };
}

async function skuExists(sku, excludeId = null) {
  const sql = excludeId
    ? 'SELECT id FROM products WHERE sku = ? AND id <> ? LIMIT 1'
    : 'SELECT id FROM products WHERE sku = ? LIMIT 1';
  const params = excludeId ? [sku, excludeId] : [sku];
  const [rows] = await db.execute(sql, params);
  return rows.length > 0;
}

// Product list
app.get('/', async (req, res) => {
  try {
    const [products] = await db.query(
      'SELECT id, name, sku, category, price, quantity FROM products ORDER BY id DESC'
    );
    res.render('products', { products });
  } catch (error) {
    console.error('Could not load products:', error.message);
    res.status(500).send('Could not load products. Check your database connection and try again.');
  }
});

// Show add form
app.get('/products/new', (req, res) => {
  res.render('product-form', {
    pageTitle: 'Add Product',
    heading: 'Add a new product',
    buttonText: 'Save product',
    formAction: '/products',
    product: { name: '', sku: '', category: '', price: '', quantity: '' },
    errors: []
  });
});

// Create product
app.post('/products', async (req, res) => {
  const product = formValues(req.body);
  const errors = validateProduct(product);

  try {
    if (product.sku && await skuExists(product.sku)) {
      errors.push('This SKU already exists. Please enter a unique SKU.');
    }

    if (errors.length) {
      return res.status(400).render('product-form', {
        pageTitle: 'Add Product',
        heading: 'Add a new product',
        buttonText: 'Save product',
        formAction: '/products',
        product,
        errors
      });
    }

    await db.execute(
      'INSERT INTO products (name, sku, category, price, quantity) VALUES (?, ?, ?, ?, ?)',
      [product.name, product.sku, product.category, Number(product.price), Number(product.quantity)]
    );
    return res.redirect('/');
  } catch (error) {
    console.error('Could not create product:', error.message);
    const message = error.code === 'ER_DUP_ENTRY'
      ? 'This SKU already exists. Please enter a unique SKU.'
      : 'The product could not be saved. Please check your details and try again.';
    return res.status(400).render('product-form', {
      pageTitle: 'Add Product',
      heading: 'Add a new product',
      buttonText: 'Save product',
      formAction: '/products',
      product,
      errors: [message]
    });
  }
});

// Show edit form
app.get('/products/:id/edit', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, name, sku, category, price, quantity FROM products WHERE id = ?',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).send('Product not found.');
    res.render('product-form', {
      pageTitle: 'Edit Product',
      heading: 'Edit product',
      buttonText: 'Update product',
      formAction: `/products/${rows[0].id}`,
      product: rows[0],
      errors: []
    });
  } catch (error) {
    console.error('Could not open edit form:', error.message);
    res.status(500).send('Could not open this product. Please try again.');
  }
});

// Update product
app.post('/products/:id', async (req, res) => {
  const id = req.params.id;
  const product = formValues(req.body);
  const errors = validateProduct(product);

  try {
    const [existing] = await db.execute('SELECT id FROM products WHERE id = ?', [id]);
    if (!existing.length) return res.status(404).send('Product not found.');

    if (product.sku && await skuExists(product.sku, id)) {
      errors.push('This SKU is already used by another product. Please enter a unique SKU.');
    }

    if (errors.length) {
      return res.status(400).render('product-form', {
        pageTitle: 'Edit Product',
        heading: 'Edit product',
        buttonText: 'Update product',
        formAction: `/products/${id}`,
        product: { ...product, id },
        errors
      });
    }

    await db.execute(
      'UPDATE products SET name = ?, sku = ?, category = ?, price = ?, quantity = ? WHERE id = ?',
      [product.name, product.sku, product.category, Number(product.price), Number(product.quantity), id]
    );
    return res.redirect('/');
  } catch (error) {
    console.error('Could not update product:', error.message);
    const message = error.code === 'ER_DUP_ENTRY'
      ? 'This SKU is already used by another product.'
      : 'The product could not be updated. Please check your details and try again.';
    return res.status(400).render('product-form', {
      pageTitle: 'Edit Product',
      heading: 'Edit product',
      buttonText: 'Update product',
      formAction: `/products/${id}`,
      product: { ...product, id },
      errors: [message]
    });
  }
});

app.listen(PORT, () => {
  console.log(`Inventory app running at http://localhost:${PORT}`);
});
