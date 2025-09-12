import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { user, session, account, verification } from '../../auth-schema';

const connectionString = process.env.DATABASE_URL!;

// Create a connection pool specifically for auth
export const authPool = new Pool({
  connectionString,
});

// Include only the auth-related schema
export const authDb = drizzle(authPool, {
  schema: {
    user,
    session,
    account,
    verification
  }
});
