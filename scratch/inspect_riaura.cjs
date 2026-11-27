const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const lines = content.split('\n');
console.log('Total lines:', lines.length);

lines.forEach((line, i) => {
  const trimmed = line.trim();
  if (
    trimmed.startsWith('<header') ||
    trimmed.startsWith('<section') ||
    trimmed.startsWith('<footer') ||
    trimmed.includes('id="app"') ||
    trimmed.includes('id="root"') ||
    trimmed.includes('class="porsche-header"') ||
    trimmed.includes('class="reels-section"') ||
    trimmed.includes('class="op-intel-section"') ||
    trimmed.includes('<!-- SECTION') ||
    trimmed.includes('class="hero-') ||
    trimmed.includes('class="lifespan-')
  ) {
    console.log(`${i + 1}: ${trimmed.substring(0, 100)}`);
  }
});
