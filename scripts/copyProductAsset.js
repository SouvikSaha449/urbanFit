import fs from 'node:fs';
import path from 'node:path';

const [src, destName] = process.argv.slice(2);
if (!src || !destName) {
  console.error('Usage: node scripts/copyProductAsset.js <source_path> <dest_file_name>');
  process.exit(1);
}

const targetDir = path.resolve('public', 'products');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const targetPath = path.join(targetDir, destName);
fs.copyFileSync(src, targetPath);
console.log(`Successfully copied ${src} -> ${targetPath}`);
