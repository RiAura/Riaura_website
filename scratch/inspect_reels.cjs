const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/id=["']brain-reels-section["']/);
if (match) {
  const start = match.index;
  console.log(html.substring(start, start + 3000));
} else {
  console.log('brain-reels-section not found by regex');
}
