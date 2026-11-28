const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const lifespanStart = html.indexOf('id="brain-lifespan-section"');
const lifespanEnd = html.indexOf('</section>', lifespanStart);
console.log('Lifespan section ends at character:', lifespanEnd);
console.log('Next 300 characters:');
console.log(html.substring(lifespanEnd, lifespanEnd + 300));
