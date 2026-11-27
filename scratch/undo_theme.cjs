const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

console.log('Original length:', html.length);

// 1. Remove the Dark Theme CSS block
const startIdx = html.indexOf('/* ============================================================= */\n/* GLOBAL DARK THEME OVERHAUL');
if (startIdx !== -1) {
  const endIdx = html.indexOf('</style>', startIdx);
  if (endIdx !== -1) {
    html = html.substring(0, startIdx) + html.substring(endIdx);
    console.log('Removed GLOBAL DARK THEME OVERHAUL CSS block!');
  }
}

// 2. Revert the two <h2> headlines
html = html.replace(
  '<h2 class="spec-main-title">Human Brain across <em style="font-style:italic;">ages</em>.</h2>',
  '<h2 class="spec-main-title">Human Brain Across Ages</h2>'
);

html = html.replace(
  '<h2 class="reels-main-title">Learn with the <em style="font-style:italic;">reels</em>.</h2>',
  '<h2 class="reels-main-title">Learn with the reels</h2>'
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Updated index.html length:', html.length);
console.log('Has dark theme block:', html.includes('GLOBAL DARK THEME OVERHAUL'));
