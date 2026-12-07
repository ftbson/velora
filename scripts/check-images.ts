import { productsData } from "../src/data/products.ts";
import fs from "fs";

const mainImages = new Set();
const additionalImages = new Set();

for (const product of productsData) {
  if (product.image) mainImages.add(product.image);
  if (product.additionalImages) {
    for (const img of product.additionalImages) {
      additionalImages.add(img);
    }
  }
}

console.log("Main images referenced:", mainImages.size);
console.log("Additional images referenced:", additionalImages.size);

const allRefImages = new Set([...mainImages, ...additionalImages]);
console.log("Total unique images referenced:", allRefImages.size);

const existingFiles = fs.readdirSync("./public/img/prod/");
console.log("Files in public/img/prod:", existingFiles.length);

console.log("");
console.log("=== MISSING IMAGES ===");
for (const img of allRefImages) {
  const filename = img.split("/").pop();
  if (!existingFiles.includes(filename)) {
    console.log("MISSING:", img, "->", filename);
  }
}

console.log("");
console.log("=== UNUSED FILES ===");
for (const file of existingFiles) {
  let found = false;
  for (const img of allRefImages) {
    if (img.endsWith(file)) {
      found = true;
      break;
    }
  }
  if (!found) {
    console.log("UNUSED:", file);
  }
}