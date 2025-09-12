import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { user, session, account, verification } from '../../auth-schema';

const connectionString = process.env.DATABASE_URL!;


export const authPool = new Pool({
  connectionString,
});

export const authDb = drizzle(authPool, {
  schema: {
    user,
    session,
    account,
    verification
  }
});
