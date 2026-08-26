const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const standalone = path.join(root, ".next", "standalone");

if (!fs.existsSync(standalone)) {
  console.error("No .next/standalone folder found — did the build run with output: \"standalone\"?");
  process.exit(1);
}

const targets = [
  { src: path.join(root, "public"), dest: path.join(standalone, "public") },
  { src: path.join(root, ".next", "static"), dest: path.join(standalone, ".next", "static") },
];

for (const { src, dest } of targets) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log(`Copied ${path.relative(root, src)} -> ${path.relative(root, dest)}`);
}
