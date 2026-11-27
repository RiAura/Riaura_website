const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const lines = content.split('\n');

for (let i = 2850; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('Operational') || line.includes('Streamlined') || line.includes('op-intel') || line.includes('footer') || line.includes('Footer') || line.includes('</section>') || line.includes('<div id=')) {
    console.log(`${i + 1}: ${line.trim().substring(0, 100)}`);
  }
}
