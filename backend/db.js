import pg from 'pg';
const { Pool } = pg;
import 'dotenv/config';

export const pool = new Pool({
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || 'jobtracker',
  user: process.env.PGUSER || 'jobtracker',
  password: process.env.POSTGRES_PASSWORD,
});

pool.on('error', (err) => {
  console.error('Unexpected Postgres pool error:', err);
});
