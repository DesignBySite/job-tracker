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
  try {
    const result = await pool.query(
      `SELECT * FROM jobs ORDER BY created_at DESC`
    );
    console.log(result.rows)
    res.status(200).json(result.rows)
  } catch (error) {
    console.log(error)
    res.status(501).json({ message: 'GET /api/jobs not implemented yet' });
  }
});

app.post('/api/create-job', async (req, res, next) => {
  // TODO: validate req.body, insert a job into the database, return the new row
  try {
    const { company, title, pay, status, url, notes } = req.body;

    const result = await pool.query(
      `INSERT INTO jobs (company, title, pay, status, url, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [company, title, pay, status || 'applied', url, notes]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'A job with this company, title, and URL already exists.' });
    }
    next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
