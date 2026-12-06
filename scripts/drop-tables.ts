import { createClient } from '@libsql/client';
import { config } from 'dotenv';
config({ path: '.env.local' });

async function dropTables() {
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!
  });

  console.log('Dropping tables...');

  const result = await client.execute('DROP TABLE IF EXISTS products');
  console.log('Dropped products:', JSON.stringify(result, null, 2));

  const result2 = await client.execute('DROP TABLE IF EXISTS reviews');
  console.log('Dropped reviews:', JSON.stringify(result2, null, 2));

  console.log('Done');
}

dropTables().catch(console.error);