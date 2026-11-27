const fs = require('fs');

console.log('--- src/App.tsx ---');
console.log(fs.readFileSync('src/App.tsx', 'utf8'));

console.log('--- src/main.tsx ---');
console.log(fs.readFileSync('src/main.tsx', 'utf8'));
