const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Find all <div> and </div> tags with line numbers
const lines = html.split('\n');
let depth = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const opens = (line.match(/<div\b/gi) || []).length;
  const closes = (line.match(/<\/div>/gi) || []).length;
  depth += opens - closes;
  if (depth < 0) {
    console.log(`Unmatched </div> at line ${i + 1}: ${line}`);
    depth = 0;
  }
}
console.log('Final depth at EOF:', depth);
