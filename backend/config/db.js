import mongoose from 'mongoose';

// Cache connection across serverless warm invocations (Vercel/Lambda)
let cached = globalThis.__fsfMongoose;
if (!cached) {
  cached = globalThis.__fsfMongoose = { conn: null, promise: null };
}

export async function connectDB() {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not defined');
  }

  if (!cached.promise) {
    const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
    const options = {
      bufferCommands: false,
      // Serverless functions keep small per-instance pools to avoid exhausting Atlas limits
      maxPoolSize: isServerless ? 5 : 15,
      // Avoid idle connections on cold serverless instances
      minPoolSize: 0,
      // Prune idle sockets quickly in serverless environments
      maxIdleTimeMS: isServerless ? 15000 : 60000,
      // Allow modest headroom for cold M0 Atlas TLS handshakes while still failing fast
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
      socketTimeoutMS: 30000,
    };

    cached.promise = mongoose
      .connect(uri, options)
      .then((mongooseInstance) => mongooseInstance)
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB;
