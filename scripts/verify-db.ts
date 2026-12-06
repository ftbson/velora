import { createClient } from '@libsql/client';
import { config } from 'dotenv';
config({ path: '.env.local' });

async function verifyDb() {
  const client = createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!
  });

  const result = await client.execute('SELECT id, title, gtin, mpn, google_product_category, product_type, availability, condition, stock_quantity, color, size, gender, age_group FROM products');
  console.log('Products in DB:', result.rows.length);
  result.rows.forEach(r => console.log(r.id, '|', r.gtin ? 'GTIN✓' : 'GTIN✗', '|', r.mpn ? 'MPN✓' : 'MPN✗', '|', r.google_product_category ? 'GPC✓' : 'GPC✗', '|', r.availability, '|', r.condition, '|', r.stock_quantity, '|', r.color || '', '|', r.size || '', '|', r.gender || '', '|', r.age_group || ''));
}

verifyDb().catch(console.error);