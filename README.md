# Sales Record Management System (SRMS)

**Company:** SalesPro Ltd
**Database:** SRMS
**Stack:** Node.js + Express + MySQL (backend) | React + Vite + Tailwind CSS (frontend)

## Folder structure
```
2_SRMS_SalesPro/
├── backend-project/      # Node.js + Express + MySQL API
├── frontend-project/     # React + Vite + Tailwind UI
├── database.sql          # MySQL schema + seed user
└── README.md             # this file
```

## Default login
- **username:** `admin`
- **password:** `admin123`

---

## Prerequisites
1. **Node.js 18+** — https://nodejs.org
2. **MySQL 8+** (or XAMPP / WAMP / MariaDB) running on `localhost:3306`
3. A MySQL client (MySQL Workbench, phpMyAdmin, or `mysql` CLI)

---

## Step 1 — Create the database
Open your MySQL client and run the file `database.sql`:

```bash
mysql -u root -p < database.sql
```
Or in phpMyAdmin: open `database.sql` and click **Go**.

This creates database `SRMS`, all tables (with primary keys + foreign keys),
and a default user `admin / admin123`.

---

## Step 2 — Run the backend
```bash
cd backend-project
npm install
```

Edit `.env` if your MySQL credentials differ:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=SRMS
PORT=5000
```

Start the API server:
```bash
npm start
```
The API runs on **http://localhost:5000**.

Endpoints:
- `POST /api/auth/login`
- CRUD: `/api/customer`, `/api/product`, `/api/sale`
- Reports: `GET /api/reports/daily | weekly | monthly`

---

## Step 3 — Run the frontend
Open a **new terminal**:
```bash
cd frontend-project
npm install
npm run dev
```
The app runs on **http://localhost:5173**. Open it in your browser.

---

## Step 4 — Use the application
1. Log in with `admin / admin123`.
2. Use the sidebar to navigate: **Customer, Product, Sales, Reports, Logout**.
3. Insert is available on all 3 forms.
4. Full CRUD (Create / Read / Update / Delete) is enabled on **Sale**.
5. Open **Reports** to view daily / weekly / monthly reports.

---

## Troubleshooting
- **CORS / network error:** make sure the backend is running on port 5000.
- **`ER_ACCESS_DENIED_ERROR`:** update `DB_USER` / `DB_PASSWORD` in `backend-project/.env`.
- **Empty reports:** insert some records first — reports filter by today / this week / this month.
- **Port already in use:** change `PORT` in `backend-project/.env` and update `baseURL` in `frontend-project/src/api.js`.

---

## ERD (Entity-Relationship Diagram)

Entities and relationships (draw with draw.io / Lucidchart / Edraw):

**Customer** (PK: `customerNumber`)
- customerNumber (PK)
- firstName
- lastName
- telephone
- address

**Product** (PK: `productCode`)
- productCode (PK)
- productName
- quantitySold
- unitPrice

**Sale** (PK: `invoiceNumber`)
- invoiceNumber (PK)
- customerNumber (FK → Customer.customerNumber)
- productCode (FK → Product.productCode)
- salesDate
- paymentMethod
- totalAmountPaid

**Relationships:**
- Customer 1 ── * Sale  (via `Sale.customerNumber` → `Customer.customerNumber`)
- Product 1 ── * Sale  (via `Sale.productCode` → `Product.productCode`)
