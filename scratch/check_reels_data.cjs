const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const dataStart = html.indexOf('const REELS_DATA = [');
if (dataStart !== -1) {
  console.log(html.substring(dataStart, dataStart + 2500));
} else {
  console.log('REELS_DATA not found');
}
