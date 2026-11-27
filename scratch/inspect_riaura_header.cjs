const fs = require('fs');
const lines = fs.readFileSync('public/riaura_full.html', 'utf8').split('\n');
const hIdx = lines.findIndex(l => l.includes('class="porsche-header"'));
console.log(lines.slice(hIdx, hIdx + 35).join('\n'));
