const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const last1000 = html.substring(html.length - 2000);
console.log(last1000);
