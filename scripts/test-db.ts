import { db } from "../src/lib/db";
import { products } from "../src/lib/schema";
import { eq } from "drizzle-orm";

async function test() {
  try {
    const allProducts = await db
      .select()
      .from(products)
      .where(eq(products.isDraft, false))
      .all();
    console.log("Products from DB:", allProducts.length);
    console.log(allProducts.slice(0, 3));
  } catch (e) {
    console.error("Error:", e);
  }
}

test();