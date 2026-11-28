const fs = require('fs');
const s = fs.readFileSync('script_2.js', 'utf8');

// Parse JSON if AF_initDataCallback is used
const afMatch = s.match(/AF_initDataCallback\s*\(\s*\{[\s\S]*?data\s*:\s*([\s\S]*?)\}\s*\)\s*;/);
if (afMatch) {
  console.log('Found AF_initDataCallback data!');
  try {
    const data = JSON.parse(afMatch[1]);
    fs.writeFileSync('parsed_gemini_data.json', JSON.stringify(data, null, 2));
    console.log('Wrote parsed_gemini_data.json');
  } catch(e) {
    console.log('JSON parse error, attempting eval-free extraction:', e.message);
    // Find strings in afMatch[1]
    const raw = afMatch[1];
    fs.writeFileSync('raw_af_data.txt', raw);
  }
} else {
  console.log('AF_initDataCallback not directly matched, searching for data array...');
}

// Extract any long text strings
const strMatches = [];
const regex = /"([^"\\]*(?:\\.[^"\\]*)*)"/g;
let m;
while ((m = regex.exec(s)) !== null) {
  const unescaped = m[1].replace(/\\n/g, '\n').replace(/\\"/g, '"');
  if (unescaped.length > 50) {
    strMatches.push(unescaped);
  }
}

console.log('Found long strings:', strMatches.length);
strMatches.forEach((str, i) => {
  if (
    str.toLowerCase().includes('brain') ||
    str.toLowerCase().includes('neural') ||
    str.toLowerCase().includes('website') ||
    str.toLowerCase().includes('prompt') ||
    str.toLowerCase().includes('carrera') ||
    str.toLowerCase().includes('porsche') ||
    str.toLowerCase().includes('project')
  ) {
    console.log(`\n================ STRING ${i} (Length: ${str.length}) ================`);
    console.log(str.substring(0, 1500));
  }
});
