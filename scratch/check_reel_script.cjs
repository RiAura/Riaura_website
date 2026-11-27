const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const modalStart = html.indexOf('function openReelModal');
if (modalStart !== -1) {
  console.log(html.substring(modalStart, modalStart + 2500));
} else {
  // search for openReelModal
  const m = html.indexOf('openReelModal');
  console.log('openReelModal found at:', m);
  if (m !== -1) console.log(html.substring(m - 100, m + 1500));
}
