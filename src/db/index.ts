import { config } from 'dotenv';
config({ path: '.env.local' });

import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;
console.log('Database connection string:', connectionString);

// Create a connection pool
export const pool = new Pool({
  connectionString,
});

export const db = drizzle(pool, { schema });
