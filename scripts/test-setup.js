const fs = require('fs');
if (!fs.existsSync('package.json')) {
  console.error('FAIL: package.json not found');
  process.exit(1);
}
if (!fs.existsSync('tailwind.config.ts') && !fs.existsSync('tailwind.config.js')) {
  console.error('FAIL: tailwind.config.js/ts not found');
  process.exit(1);
}
console.log('PASS: Project structure exists');
