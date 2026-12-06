import { createClient } from '@libsql/client';
import { config } from 'dotenv';
config({ path: '.env.local' });

async function checkSchema() {
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!
  });

  const result = await client.execute('PRAGMA table_info(products)');
  console.log('Columns:', result.rows.map((r: any) => r.name).join(', '));

  const result2 = await client.execute('SELECT sql FROM sqlite_master WHERE type="table" AND name="products"');
  console.log('Create SQL:', result2.rows);
}

checkSchema().catch(console.error);