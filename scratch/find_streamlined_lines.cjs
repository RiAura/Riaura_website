const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('Streamlined') || line.includes('op-intel') || line.includes('Operational Intelligence')) {
    console.log(`${i + 1}: ${line.trim().substring(0, 100)}`);
  }
});
