import mongoose from "mongoose";

const cached = globalThis as typeof globalThis & {
  mongoose?: typeof mongoose;
};

async function connectToDatabase() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error("Please add MONGODB_URI to .env.local");
  }

  if (cached.mongoose) {
    return cached.mongoose;
  }

  const connection = await mongoose.connect(MONGODB_URI, {
    dbName: "mantuch",
  });

  cached.mongoose = connection;

  console.log("MongoDB Connected Successfully!");

  return connection;
}

export default connectToDatabase;
