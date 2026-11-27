const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const m = html.indexOf('const BRAIN_AGE_STAGES = [');
if (m !== -1) {
  console.log(html.substring(m, m + 3000));
} else {
  console.log('BRAIN_AGE_STAGES not found');
}
