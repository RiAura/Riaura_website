const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('<div class="reels-grid"');
const end = html.indexOf('</div>\n\n                        </div>\n\n                        <!-- Interactive Reel Player Modal -->');
console.log(html.substring(start, end + 30));
