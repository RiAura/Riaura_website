const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');

console.log('1. STYLES:');
lines.forEach((l, idx) => {
  if (l.includes('OPERATIONAL INTELLIGENCE STYLES')) {
    console.log('Start styles:', idx + 1);
  }
  if (idx > 2220 && idx < 2500 && l.includes('</style>')) {
    console.log('End styles (approx):', idx + 1);
  }
});

console.log('2. SECTION MARKUP:');
lines.forEach((l, idx) => {
  if (l.includes('id="operational-intelligence-section"')) {
    console.log('Section start:', idx + 1);
  }
  if (idx > 3640 && idx < 3900 && l.includes('<!-- ============================================================= -->') && l.includes('REACT CREATIVE SHOWCASE')) {
    console.log('Section end before React showcase:', idx + 1);
  }
});

console.log('3. SCRIPT:');
lines.forEach((l, idx) => {
  if (l.includes('OPERATIONAL INTELLIGENCE CONTROLS & AMBIENT CANVAS')) {
    console.log('Script start:', idx + 1);
  }
  if (idx > 4800 && l.includes('</script>') && l.includes('</body>')) {
    console.log('Script end:', idx + 1);
  }
});
