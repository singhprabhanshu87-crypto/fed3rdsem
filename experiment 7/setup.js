const { MongoClient } = require('mongodb');

// Use local MongoDB by default, or set MONGO_URI to your MongoDB Atlas connection string
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const db = client.db('studentDB');
    const collections = await db.listCollections({ name: 'students' }).toArray();

    if (collections.length === 0) {
      await db.createCollection('students');
      console.log('Created collection "students" in database "studentDB".');
    } else {
      console.log('Collection "students" already exists in database "studentDB".');
    }
  } finally {
    await client.close();
  }
}

run().catch(console.error);
