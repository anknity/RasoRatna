import { MongoClient } from 'mongodb'

let indexesReady = false

function getClientPromise() {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is missing.')
  }

  const g = globalThis
  if (!g.__srrMongoClientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    })
    g.__srrMongoClientPromise = client.connect().catch((err) => {
      g.__srrMongoClientPromise = null
      throw err
    })
  }
  return g.__srrMongoClientPromise
}

export async function getDb() {
  const client = await getClientPromise()
  const dbName = process.env.MONGODB_DB?.trim() || 'primary_db'
  const db = client.db(dbName)

  if (!indexesReady) {
    indexesReady = true
    await Promise.all([
      db.collection('candidates').createIndex({ registrationDate: -1 }),
      db.collection('candidates').createIndex({ status: 1 }),
      db.collection('candidates').createIndex({ mobile: 1 }),
      db.collection('inquiries').createIndex({ createdAt: -1 }),
      db.collection('inquiries').createIndex({ status: 1 }),
    ]).catch(() => {
      indexesReady = false
    })
  }

  return db
}
