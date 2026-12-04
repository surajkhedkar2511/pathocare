import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth';
import { testDbConnection } from './db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);

// Health check endpoint
app.get('/api/health', async (req, res) => {
  const dbOk = await testDbConnection();
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    database: dbOk ? 'connected' : 'disconnected'
  });
});

// Start Express Server
async function startServer() {
  const dbOk = await testDbConnection();
  if (dbOk) {
    console.log('✅ Connected to MySQL database (morya_lims_db)');
  } else {
    console.warn('⚠️ Warning: Could not connect to MySQL. Verify credentials in .env');
  }

  app.listen(PORT, () => {
    console.log(`🚀 PathoCare Backend Auth Server running on http://localhost:${PORT}`);
  });
}

startServer();
