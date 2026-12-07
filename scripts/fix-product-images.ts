import fs from "fs";

// Read the products.ts file
const filePath = "./src/data/products.ts";
const content = fs.readFileSync(filePath, "utf8");

// The actual files that exist in public/img/prod/
const existingFiles = fs.readdirSync("./public/img/prod/");

// Create a set for quick lookup
const existingFilesSet = new Set(existingFiles);

console.log("Existing files:", existingFiles.length);

// Function to check if an image path exists
function imageExists(imagePath: string): boolean {
  const filename = imagePath.split("/").pop() || "";
  return existingFilesSet.has(filename);
}

// Fix the content: remove additionalImages that don't exist
// Also fix the UTO product main image

let newContent = content;

// Fix UTO product main image
newContent = newContent.replace(
  'image: "/img/prod/city-uto-evening.jpg"',
  'image: "/img/prod/velo-electrique-compact-uto-ex-eovolt-evening-origins.jpg"'
);

// Now remove all additionalImages arrays that contain non-existent files
// We need to parse and fix each product's additionalImages

// Pattern to match additionalImages arrays
const additionalImagesRegex = /additionalImages:\s*\[([^\]]+)\]/g;

let match;
const replacements: Array<{old: string, new: string}> = [];

while ((match = additionalImagesRegex.exec(content)) !== null) {
  const fullMatch = match[0];
  const imagesContent = match[1];

  // Parse individual images
  const images = imagesContent.split(",").map(s => s.trim().replace(/['"]/g, ""));

  // Filter to only existing images
  const validImages = images.filter(img => imageExists(img));

  if (validImages.length !== images.length) {
    // Some images were removed
    const newArray = validImages.length > 0
      ? `additionalImages: [${validImages.map(img => `  "${img}"`).join(",\n")}\n      ]`
      : `additionalImages: []`;

    replacements.push({old: fullMatch, new: newArray});
    console.log(`Fixed additionalImages: removed ${images.length - validImages.length} missing images`);
    console.log(`  Old: ${fullMatch.substring(0, 100)}...`);
    console.log(`  New: ${newArray.substring(0, 100)}...`);
  }
}

// Apply all replacements
for (const {old, new: newStr} of replacements) {
  newContent = newContent.replace(old, newStr);
}

// Write the fixed content back
fs.writeFileSync(filePath, newContent);
console.log("Fixed products.ts");
