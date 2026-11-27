const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const m = html.indexOf('function toggleReelPlay');
if (m !== -1) {
  console.log(html.substring(m, m + 1500));
} else {
  console.log('toggleReelPlay not found');
}
