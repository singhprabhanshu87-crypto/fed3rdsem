# Assignment 5: Student Records REST API with MongoDB

A persistent Student Record Management REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)**.

## Project Structure

```text
assignment 5/
├── config/
│   └── db.js
├── controllers/
│   └── studentController.js
├── models/
│   └── Student.js
├── routes/
│   └── studentRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Student Schema

| Field | Type | Constraints |
| :--- | :--- | :--- |
| `name` | `String` | Required |
| `email` | `String` | Required, Unique |
| `age` | `Number` | Required, min: `18` |
| `course` | `String` | Required |
| `enrollmentDate` | `Date` | Default: `Date.now` |

## Setup & Run

1. Navigate to the project folder and install dependencies:
   ```bash
   cd "assignment 5"
   npm install
   ```
2. Configure `.env` (or copy from `.env.example`):
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/studentDB
   ```
   *(Replace `MONGO_URI` with your MongoDB Atlas URI if using Atlas.)*
3. Start the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Route | Operation |
| :--- | :--- | :--- |
| `POST` | `/students` | Add a new student record (`201 Created`) |
| `GET` | `/students` | Get all students (optional query: `?minAge=20`) |
| `GET` | `/students/:id` | Fetch a student by ID (`404` if not found) |
| `PUT` | `/students/:id` | Update a student's age or details using `$set` |
| `DELETE` | `/students/:id` | Delete a student from the database |

## Sample Requests (cURL)

```bash
# Create a student
curl -X POST http://localhost:5000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","age":21,"course":"B.Tech CSE"}'

# Get all students (or filter by minimum age)
curl http://localhost:5000/students
curl "http://localhost:5000/students?minAge=20"

# Get a student by ID
curl http://localhost:5000/students/<id>

# Update a student
curl -X PUT http://localhost:5000/students/<id> \
  -H "Content-Type: application/json" \
  -d '{"age":22}'

# Delete a student
curl -X DELETE http://localhost:5000/students/<id>
```

## Validation & Error Handling

- Uses `express.json()` for parsing JSON request bodies.
- Validates MongoDB `ObjectId` format (`400 Bad Request` on invalid ID).
- Prevents duplicate email insertions (`400 Bad Request`).
- Enforces schema rules (`required`, `min: 18`, `unique` email).
