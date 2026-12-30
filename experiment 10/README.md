# Students REST API (MongoDB + Express)

A clean, production-structured REST API built with **Express.js** and **MongoDB (Mongoose)** for managing student records.

## Folder Structure

```text
experiment 10/
├── src/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── students.js
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and configure `MONGO_URI`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Add MongoDB + Express Students REST API"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```
