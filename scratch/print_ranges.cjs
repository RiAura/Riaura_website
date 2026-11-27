const fs = require('fs');
const lines = fs.readFileSync('index.html', 'utf8').split('\n');

console.log('--- STYLES RANGE (2220-2440) ---');
for (let i = 2220; i < 2445; i++) {
  if (lines[i].includes('</style>') || lines[i].includes('/* RESET & CORE TYPOGRAPHY') || lines[i].includes('porsche-header')) {
    console.log(`${i+1}: ${lines[i]}`);
  }
}

console.log('--- HEADER NAV (3028-3045) ---');
for (let i = 3028; i < 3045; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}

console.log('--- SECTION MARKUP (3640-3765) ---');
for (let i = 3640; i < 3765; i++) {
  if (lines[i].includes('section') || lines[i].includes('REACT CREATIVE SHOWCASE') || lines[i].includes('asme-experience')) {
    console.log(`${i+1}: ${lines[i]}`);
  }
}

console.log('--- SCRIPT RANGE (4800-4840) ---');
for (let i = 4800; i < lines.length; i++) {
  if (lines[i].includes('OPERATIONAL INTELLIGENCE') || lines[i].includes('</script>') || lines[i].includes('</body>')) {
    console.log(`${i+1}: ${lines[i]}`);
  }
}
