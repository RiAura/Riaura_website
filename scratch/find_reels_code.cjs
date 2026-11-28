const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('brain-reels-section') || line.includes('REELS_DATA') || line.includes('filterReels')) {
    console.log(`${i+1}: ${line.trim().substring(0, 80)}`);
  }
});
