const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const m = html.indexOf('<div class="porsche-header-links"');
console.log(html.substring(m, m + 1200));
