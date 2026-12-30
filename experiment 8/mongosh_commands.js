// Run this in mongosh

use studentDB;

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Aarav Sharma", age: 22, course: "B.Tech CSE" },
  { name: "Priya Verma", age: 19, course: "BCA" },
  { name: "Rohan Mehta", age: 21, course: "B.Tech IT" },
  { name: "Sneha Iyer", age: 23, course: "MCA" },
  { name: "Kabir Singh", age: 20, course: "B.Sc CS" }
]);

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } });

// 3. Update a student's age using $set
db.students.updateOne(
  { name: "Priya Verma" },
  { $set: { age: 20 } }
);

// 4. Delete one student
db.students.deleteOne({ name: "Kabir Singh" });

// View remaining students
db.students.find();
