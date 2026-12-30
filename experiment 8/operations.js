const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db('studentDB');
    const students = db.collection('students');

    // 1. Insert 5 student records
    const insertResult = await students.insertMany([
      { name: 'Aarav Sharma', age: 22, course: 'B.Tech CSE' },
      { name: 'Priya Verma', age: 19, course: 'BCA' },
      { name: 'Rohan Mehta', age: 21, course: 'B.Tech IT' },
      { name: 'Sneha Iyer', age: 23, course: 'MCA' },
      { name: 'Kabir Singh', age: 20, course: 'B.Sc CS' },
    ]);
    console.log(`Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log('Students older than 20:', olderThan20);

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { name: 'Priya Verma' },
      { $set: { age: 20 } }
    );
    console.log('Updated count:', updateResult.modifiedCount);

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: 'Kabir Singh' });
    console.log('Deleted count:', deleteResult.deletedCount);
  } finally {
    await client.close();
  }
}

run().catch(console.error);
