const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');
console.log(lines.slice(4410, 4435).map((l, idx) => `${4411 + idx}: ${l}`).join('\n'));
