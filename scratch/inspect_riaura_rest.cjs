const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const lines = content.split('\n');

for (let i = 2850; i < lines.length; i++) {
  const line = lines[i];
  const trimmed = line.trim();
  if (
    trimmed.startsWith('<header') ||
    trimmed.startsWith('<section') ||
    trimmed.startsWith('<footer') ||
    trimmed.includes('class="op-intel') ||
    trimmed.includes('class="porsche-footer') ||
    trimmed.includes('<!-- SECTION')
  ) {
    console.log(`${i + 1}: ${trimmed.substring(0, 100)}`);
  }
}
