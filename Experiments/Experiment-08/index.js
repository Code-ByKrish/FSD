require('dotenv').config();
const { MongoClient } = require('mongodb');

async function getConnectionUri() {
  const forceMemory = process.argv.includes('--memory');
  const configuredUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';

  if (!forceMemory) {
    const testClient = new MongoClient(configuredUri, { serverSelectionTimeoutMS: 2000 });
    try {
      await testClient.connect();
      await testClient.close();
      return { uri: configuredUri, memoryServer: null };
    } catch {
      if (process.env.FALLBACK_MEMORY_DB !== 'true') {
        throw new Error(`Could not connect to MongoDB at ${configuredUri}`);
      }
      console.log('[Info] Local MongoDB not detected on 27017. Starting in-memory MongoDB server...');
    }
  }

  const { MongoMemoryServer } = require('mongodb-memory-server');
  const memoryServer = await MongoMemoryServer.create();
  return { uri: memoryServer.getUri(), memoryServer };
}

async function runCRUD() {
  const dbName = process.env.DB_NAME || 'studentDB';
  const collectionName = process.env.COLLECTION_NAME || 'students';
  const { uri, memoryServer } = await getConnectionUri();
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    const students = db.collection(collectionName);

    await students.deleteMany({});

    console.log('\n--- STEP 1: INSERT 5 STUDENT RECORDS ---');
    const records = [
      { rollNo: 'S101', name: 'Aarav Sharma', age: 19, branch: 'CSE' },
      { rollNo: 'S102', name: 'Priya Patel', age: 21, branch: 'CSE' },
      { rollNo: 'S103', name: 'Rohan Verma', age: 22, branch: 'IT' },
      { rollNo: 'S104', name: 'Neha Singh', age: 20, branch: 'CSE' },
      { rollNo: 'S105', name: 'Kabir Mehta', age: 23, branch: 'ECE' },
    ];
    const insertRes = await students.insertMany(records);
    console.log(`Inserted ${insertRes.insertedCount} records.`);
    console.log('All Students:', await students.find({}, { projection: { _id: 0 } }).toArray());

    console.log('\n--- STEP 2: FIND STUDENTS OLDER THAN 20 ---');
    const olderThan20 = await students
      .find({ age: { $gt: 20 } }, { projection: { _id: 0 } })
      .toArray();
    console.log(`Found ${olderThan20.length} students with age > 20:`, olderThan20);

    console.log('\n--- STEP 3: UPDATE STUDENT AGE (Aarav Sharma -> 21) ---');
    const updateRes = await students.updateOne(
      { rollNo: 'S101' },
      { $set: { age: 21 } }
    );
    console.log(`Matched: ${updateRes.matchedCount}, Modified: ${updateRes.modifiedCount}`);
    const updatedStudent = await students.findOne(
      { rollNo: 'S101' },
      { projection: { _id: 0 } }
    );
    console.log('Updated Student:', updatedStudent);

    console.log('\n--- STEP 4: DELETE ONE STUDENT (S105 - Kabir Mehta) ---');
    const deleteRes = await students.deleteOne({ rollNo: 'S105' });
    console.log(`Deleted count: ${deleteRes.deletedCount}`);
    console.log(
      'Remaining Students:',
      await students.find({}, { projection: { _id: 0 } }).toArray()
    );
  } finally {
    await client.close();
    if (memoryServer) await memoryServer.stop();
    console.log('\nMongoDB CRUD demonstration completed.');
  }
}

runCRUD().catch((err) => {
  console.error('Experiment 8 Error:', err.message);
  process.exit(1);
});
