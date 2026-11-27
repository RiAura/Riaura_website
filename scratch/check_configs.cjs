const fs = require('fs');

console.log('--- vite.config.ts ---');
console.log(fs.readFileSync('vite.config.ts', 'utf8'));

console.log('--- package.json ---');
console.log(fs.readFileSync('package.json', 'utf8'));
