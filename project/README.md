# SpendWise — MERN Expense Tracker

A simple, deployment-ready MERN expense tracker built to deploy as **one Render web service** (Express serves the built React app).

## Stack

- **Frontend (`client/`):** React + Vite, React Router, Axios, Recharts, plain CSS
- **Backend (`server/`):** Node.js, Express 4, Mongoose, JWT, bcryptjs, dotenv
- **Database:** MongoDB Atlas

## Folder Structure

```text
project/
├── client/
│   ├── src/
│   │   ├── components/ProtectedRoute.jsx
│   │   ├── context/AuthContext.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── pages/Login.jsx
│   │   ├── pages/Register.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/Expense.js
│   ├── models/User.js
│   ├── routes/auth.js
│   ├── routes/expenses.js
│   ├── package.json
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## API Endpoints

| Method | Route | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | No | Health check |
| `POST` | `/api/auth/register` | No | Register a new user (`name`, `email`, `password`) |
| `POST` | `/api/auth/login` | No | Login and receive JWT (`email`, `password`) |
| `GET` | `/api/expenses` | Bearer JWT | List user's expenses (optional `?category=...&month=YYYY-MM`) |
| `POST` | `/api/expenses` | Bearer JWT | Add an expense (`title`, `amount`, `category`, `date`) |
| `PUT` | `/api/expenses/:id` | Bearer JWT | Update an expense owned by the user |
| `DELETE` | `/api/expenses/:id` | Bearer JWT | Delete an expense owned by the user |

## Local Development

1. Copy `.env.example` to `.env` in `project/` and fill in:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_long_random_jwt_secret
   ```
2. Install dependencies:
   ```bash
   npm --prefix server install
   npm --prefix client install
   ```
3. Run the backend (Terminal 1):
   ```bash
   npm --prefix server run dev
   ```
4. Run the frontend (Terminal 2):
   ```bash
   npm --prefix client run dev
   ```
   Open `http://localhost:5173`. Vite proxies `/api` to `http://localhost:5000`.

## Production Build Locally

```bash
npm run build
npm start
```
Then open `http://localhost:5000`.

## Deploy on Render (Single Web Service)

1. Push the `project/` folder (or repo) to GitHub.
2. On [Render](https://render.com), click **New +** → **Web Service** and connect your GitHub repo.
3. Configure:
   - **Root Directory:** `project` (leave blank if `project/` is the repo root)
   - **Environment:** `Node`
   - **Build Command:** `npm run build`
   - **Start Command:** `npm start`
4. Add Environment Variables:
   - `MONGO_URI` = your MongoDB Atlas connection string
   - `JWT_SECRET` = a long random secret string
5. Click **Create Web Service**.
