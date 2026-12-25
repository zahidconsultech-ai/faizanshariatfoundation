import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  try {
    await connectDB();
    console.log('✅ Connected to MongoDB');
  } catch (err) {
    console.warn('⚠️  Initial MongoDB connection failed:', err.message);
    console.warn('   Server will still start; API routes will retry connecting on request.');
  }

  app.listen(PORT, () => {
    console.log(`🚀 Faizane Shariat Foundation API running on http://localhost:${PORT}`);
  });
}

start();
