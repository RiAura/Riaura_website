const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = html.match(/\.reel-play-toggle[\s\S]*?(?=\n\s*\.[a-z0-9_-]+\s*\{)/i);
if (matches) {
  console.log(matches[0]);
} else {
  console.log('not found');
}
