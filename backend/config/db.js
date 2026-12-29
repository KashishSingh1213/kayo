import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kayo_care';
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    global.__USE_LOCAL_STORE__ = false;
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    global.__USE_LOCAL_STORE__ = true;
    console.warn(`MongoDB not reachable (${err.message}). Running with persistent local JSON store (backend/data/store.json).`);
    return null;
  }
}
