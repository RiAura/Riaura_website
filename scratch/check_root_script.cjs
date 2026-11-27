const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
console.log('has root:', html.includes('id="root"'));
console.log('has main.tsx:', html.includes('src/main.tsx'));
