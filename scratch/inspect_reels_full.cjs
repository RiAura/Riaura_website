const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('id="brain-reels-section"');
const end = html.indexOf('</section>', start);
console.log('REELS HTML:\n', html.substring(start, end + 10));

// Find reels CSS
const cssMatch = html.match(/\/\* =+ \*\/\s*\/\* CLINICAL REELS[\s\S]*?(?=\/\* =+ \*\/|<\/style>)/i) || html.match(/\.riaura-reels-section[\s\S]*?(?=\n\s*\.[a-z0-9_-]+\s*\{|\n\s*@media|<\/style>)/i);
if (cssMatch) {
  console.log('REELS CSS:\n', cssMatch[0].substring(0, 3000));
} else {
  // Search for .reel-card-item
  const cardCss = html.indexOf('.reel-card-item');
  if (cardCss !== -1) {
    console.log('Found .reel-card-item at', cardCss);
    console.log(html.substring(cardCss - 200, cardCss + 2000));
  }
}
