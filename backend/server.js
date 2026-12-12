import express from 'express';
import cors from 'cors';
import { pool } from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    const dbResult = await pool.query('SELECT NOW() AS now');
    res.json({
      status: 'healthy',
      db: 'connected',
      timestamp: dbResult.rows[0].now,
    });
  } catch (err) {
    res.status(500).json({
      status: 'healthy',
      db: 'disconnected',
      error: err.message,
    });
  }
});

app.get('/api/jobs', async (req, res, next) => {
  // TODO: fetch jobs from the database and return them as JSON
  res.status(501).json({ message: 'GET /api/jobs not implemented yet' });
});

app.post('/api/create-job', async (req, res, next) => {
  // TODO: validate req.body, insert a job into the database, return the new row
  try {
    console.log(req.body)
    pool.query("INSERT ")
    return res.status(200).send('success')
  } catch {
    res.status(501).json({ message: 'POST /api/jobs not implemented yet' });
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
