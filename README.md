# Ezitech Inventory Dashboard

A small inventory dashboard built with Node.js, Express, MySQL, EJS and Bootstrap. It displays products and supports adding and editing products with server-side validation.

## Features

- Product list with search and low-stock filter
- Add a new product
- Edit an existing product
- Shared server-side validation for required fields, positive price and positive whole-number quantity
- Unique SKU validation (including database-level unique constraint)
- Clear validation messages; invalid submissions re-render the form without losing entered values
- Seed script creates the products table if needed and inserts 30 fictional sample products

## Requirements

- Node.js 18+
- MySQL 8+ (or a compatible MySQL server)

## Install

```bash
npm install
```

Copy `.env.example` to `.env` and update the database credentials:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=ezitech_inventory
```

Do not commit `.env` to GitHub.

## Set up the database

Run the schema from the project root:

```bash
mysql -u root -p < database/schema.sql
```

Alternatively, open MySQL Workbench and run the contents of `database/schema.sql`.

## Generate sample products

```bash
npm run seed
```

The script creates the `products` table if it does not exist, clears existing product rows, and inserts 30 fictional POS products. **Use this seed script only with your development/demo database**, because it deletes existing product rows before inserting the sample data.

## Run locally

```bash
npm start
```

Open http://localhost:3000.

## Product form routes

- `GET /products/new` — show the add form
- `POST /products` — validate and save a new product
- `GET /products/:id/edit` — show the edit form
- `POST /products/:id` — validate and update a product

The shared validation function is in `utils/validateProduct.js`. Both create and update routes call this function so validation rules stay consistent. SKU uniqueness is checked against MySQL, and the database also enforces a unique constraint on `sku`.

## Validation rules

- Name, SKU and category are required.
- Price must be a number greater than zero.
- Quantity must be a whole number greater than zero.
- SKU must be unique.

If validation fails, the app displays clear messages and keeps the submitted values in the form.

## Project structure

```text
ezitech-inventory/
├── config/
│   └── db.js
├── public/
│   ├── css/style.css
│   └── js/app.js
├── scripts/
│   └── seed.js
├── views/
│   └── products.ejs
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## GitHub upload

Create a new empty repository on GitHub named `ezitech-inventory`. Then, from the project folder, run:

```bash
git init
git add .
git commit -m "Build Ezitech inventory product list"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/ezitech-inventory.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your GitHub username. Do not upload your `.env` file or database password.

## Author 
Zain Tahir 
config/db.js
database/schema.sql
public/css/style.css
public/js/app.js
scripts/seed.js
utils/validateProduct.js
views/partials/header.ejs
views/partials/footer.ejs
views/products.ejs
views/product-form.ejs
server.js
```
