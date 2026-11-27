const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');

lines.forEach((l, i) => {
  if (l.includes('RIAURA REELS MICRO-LEARNING SECTION')) {
    console.log('Reels CSS start at line:', i + 1);
  }
  if (l.includes('RESPONSIVE PORSCHE TWEAKS')) {
    console.log('Responsive tweaks at line:', i + 1);
  }
  if (l.includes('id="brain-reels-section"')) {
    console.log('Reels HTML start at line:', i + 1);
  }
  if (l.includes('const REELS_DATA = [')) {
    console.log('REELS_DATA start at line:', i + 1);
  }
});
