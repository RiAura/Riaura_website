const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('id="brain-lifespan-section"');
const end = html.indexOf('<!-- ============================================================= -->\n                    <!-- RIAURA REELS MICRO-LEARNING SECTION');
console.log(html.substring(start, start + 3000));
