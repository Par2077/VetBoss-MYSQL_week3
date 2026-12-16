const { MongoClient } = require('mongodb');

let db;

async function connectToMongo() {
    const client = new MongoClient(process.env.MONGO_URI);
    await client.connect();
    db = client.db('ecomerce_db');
    console.log('MongoDB connected');
}

function getMongo() {
    return db;
}

module.exports = { connectMongo, getMongo };