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

async function run() {
  const dbName = process.env.DB_NAME || 'studentDB';
  const collectionName = process.env.COLLECTION_NAME || 'students';
  const { uri, memoryServer } = await getConnectionUri();
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${uri}`);

    const db = client.db(dbName);
    console.log(`Using database: ${db.databaseName}`);

    const existing = await db.listCollections({ name: collectionName }).toArray();
    if (existing.length === 0) {
      await db.createCollection(collectionName);
      console.log(`Created collection: ${collectionName}`);
    } else {
      console.log(`Collection "${collectionName}" already exists.`);
    }

    const students = db.collection(collectionName);
    await students.deleteMany({});

    const sampleStudents = [
      { rollNo: 'CSE2401', name: 'Aarav Sharma', age: 19, department: 'CSE', semester: 3 },
      { rollNo: 'CSE2402', name: 'Priya Patel', age: 20, department: 'CSE', semester: 3 },
      { rollNo: 'IT2403', name: 'Rohan Verma', age: 21, department: 'IT', semester: 3 },
    ];

    const insertResult = await students.insertMany(sampleStudents);
    console.log(`Inserted ${insertResult.insertedCount} student records.`);

    const adminDb = db.admin();
    const dbList = await adminDb.listDatabases();
    console.log(
      'Databases on server:',
      dbList.databases.map((d) => d.name)
    );

    const collections = await db.listCollections().toArray();
    console.log(
      `Collections in ${dbName}:`,
      collections.map((c) => c.name)
    );

    const count = await students.countDocuments();
    console.log(`Total documents in "${collectionName}": ${count}`);

    const allDocs = await students.find({}).toArray();
    console.log('Student Records:', allDocs);
  } finally {
    await client.close();
    if (memoryServer) await memoryServer.stop();
    console.log('MongoDB connection closed.');
  }
}

run().catch((err) => {
  console.error('Experiment 7 Error:', err.message);
  process.exit(1);
});
