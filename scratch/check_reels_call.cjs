const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const matches = content.match(/renderReels[^\n]*/g) || [];
console.log('Matches for renderReels:');
matches.forEach(m => console.log(m));
