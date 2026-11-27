const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const lines = content.split('\n');
console.log('Total lines:', lines.length);
console.log('Lines 3370 - 3400:');
for (let i = 3369; i < Math.min(3410, lines.length); i++) {
  console.log(`${i+1}: ${lines[i].substring(0, 80)}`);
}
