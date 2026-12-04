# Ezitech Inventory Dashboard

A starter inventory dashboard for the Ezitech Cloud POS team. It uses Node.js, Express, MySQL, EJS, and Bootstrap 5 to display a searchable product list.

## Features

- Product list loaded from MySQL
- Product name, SKU, category, price, and quantity
- Search by product name, SKU, or category
- Summary cards for product count, total units, and low-stock products
- Seed script that generates 30 realistic sample products
- Responsive Bootstrap layout

## Requirements

- Node.js 18 or newer
- MySQL 8 or compatible MySQL server
- npm
- Git (optional, for GitHub upload)

## 1. Clone or open the project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ezitech-inventory
```

If you have not created a GitHub repository yet, create an empty repository named `ezitech-inventory`, then use the Git commands in the GitHub section below.

## 2. Install dependencies

```bash
npm install
```

## 3. Create the MySQL database and table

The SQL schema is saved in `database/schema.sql`. It creates the `ezitech_inventory` database and the `products` table if they do not already exist.

From the project root, run this in Bash, Git Bash, or a macOS/Linux terminal:

```bash
mysql -u root -p < database/schema.sql
```

Enter your MySQL password when prompted.

If you are using Windows PowerShell, you can run:

```powershell
Get-Content .\\database\\schema.sql | mysql -u root -p
```

You can verify the table by logging into MySQL and running:

```sql
USE ezitech_inventory;
SHOW TABLES;
DESCRIBE products;
```

The seed script also checks for and creates the `products` table if needed.

## 4. Configure environment variables

Copy `.env.example` to a new file named `.env`:

```bash
cp .env.example .env
```

On Windows PowerShell you can use:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and enter your local MySQL username and password. Do not commit `.env` to GitHub; it is excluded by `.gitignore`.

## 5. Generate the sample products

Run:

```bash
npm run seed
```

The script at `scripts/seed.js` creates the `products` table if needed and inserts 30 sample products. It clears the existing rows in that table before inserting the sample set again, so running it again refreshes the demo data. **Use this script only with the project's development/demo database.**

## 6. Start the application

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For development with automatic server restarts:

```bash
npm run dev
```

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

## Notes

- The displayed prices are sample USD values and can be changed in `scripts/seed.js`.
- The products are fictional demo inventory items; no customer or personal data is used.
- This is the first product-list milestone, not a complete stock-management system. Authentication, product editing, and stock updates are outside the current scope.
