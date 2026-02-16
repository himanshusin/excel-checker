const fs = require('fs');
const css = fs.readFileSync('app/globals.css', 'utf8');
if (!css.includes('--bg: #0f1117')) {
    console.error('FAIL: Custom theme variables missing in app/globals.css');
    process.exit(1);
}
console.log('PASS: Theme variables present');
