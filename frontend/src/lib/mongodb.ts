import mongoose from "mongoose";
import fs from "fs";
import path from "path";

const cached = globalThis as typeof globalThis & {
  mongoose?: typeof mongoose;
};

function resolveMongoUri(): string | undefined {
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }

  // Fallback for local monorepo dev: read from backend/.env on the server
  const backendEnvPath = path.resolve(process.cwd(), "../backend/.env");
  if (fs.existsSync(backendEnvPath)) {
    const raw = fs.readFileSync(backendEnvPath, "utf8");
    const match = raw.match(/^MONGODB_URI=(?:"([^"]+)"|'([^']+)'|([^\r\n]+))/m);
    if (match) {
      return (match[1] || match[2] || match[3] || "").trim();
    }
  }

  return undefined;
}

async function connectToDatabase() {
  const MONGODB_URI = resolveMongoUri();

  if (!MONGODB_URI) {
    throw new Error("Please add MONGODB_URI to backend/.env or server environment");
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
