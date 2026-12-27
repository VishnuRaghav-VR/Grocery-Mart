# Subh-Mart

- Repository: https://github.com/VishnuRaghav-VR/Grocery-Mart

Responsive grocery shopping demo built with React, FastAPI and MySQL.

## Features

- Product listing, search and category pages
- Product details
- Persistent cart using localStorage
- Server-calculated cart subtotal, delivery, handling and total
- Cart drawer and checkout UI
- Demo wishlist, account, order and authentication screens
- Loading and error states

## Tech Stack

- Frontend: React, Vite, React Router
- Backend: Python, FastAPI
- Database: MySQL
- ORM: SQLAlchemy
- HTTP validation: Pydantic

## Prerequisites

- Node.js 18 or newer
- Python 3.11 or newer
- MySQL

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Set `.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Frontend URL: `http://localhost:5173`

## Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create a MySQL database:

```sql
CREATE DATABASE grocery_mart;
```

Create `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=grocery_mart
```

Start the backend:

```bash
cd backend
uvicorn main:app --reload
```

Backend URLs:

- API: `http://127.0.0.1:8000`
- Swagger: `http://127.0.0.1:8000/docs`
- Database health: `http://127.0.0.1:8000/api/health/db`

## Validation

```bash
cd frontend
npm run lint
npm run build
```

Check these flows:

- Products load on Home page
- Search and category filtering work
- Cart add, remove and quantity controls work
- Refresh keeps cart items
- Cart drawer and checkout show the same total
- Backend stock/price checks work
- Mobile and desktop layouts work

## Deployment

- Deploy frontend on Vercel or Netlify
- Deploy FastAPI backend on Render or Railway
- Use a managed MySQL database
- Set `VITE_API_BASE_URL` to the deployed backend URL
- Set database credentials in backend hosting environment variables
- Add the deployed frontend URL to FastAPI CORS settings
- Add demo product data to the deployed database

## Demo Limitations

This project is a portfolio/demo application. Authentication, payments and order placement are UI previews unless real backend workflows are implemented.
