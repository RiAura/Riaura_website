const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

console.log('Original length:', html.length);

// 1. Remove nav link
const navLink = `<a href="#operational-intelligence-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Intelligence</a>`;
if (html.includes(navLink)) {
  html = html.replace(navLink + '\n', '');
  console.log('Removed nav link!');
} else {
  console.log('Nav link exact match not found, trying regex...');
  html = html.replace(/<a href="#operational-intelligence-section"[^>]*>Intelligence<\/a>\s*/g, '');
}

// 2. Remove Section HTML Markup
const sectionStartRegex = /<!-- =+ -->\s*<!-- OPERATIONAL INTELLIGENCE \/ NEURAL ORCHESTRATION SECTION\s*-->\s*<!-- =+ -->\s*<section id="operational-intelligence-section"[\s\S]*?<\/section>/;
if (sectionStartRegex.test(html)) {
  html = html.replace(sectionStartRegex, '');
  console.log('Removed section markup via regex!');
} else {
  console.log('Section regex did not match, trying direct slice...');
  const sIdx = html.indexOf('<section id="operational-intelligence-section"');
  if (sIdx !== -1) {
    const eIdx = html.indexOf('</section>', sIdx);
    if (eIdx !== -1) {
      html = html.substring(0, sIdx) + html.substring(eIdx + '</section>'.length);
      console.log('Removed section via direct index slice!');
    }
  }
}

// 3. Remove Operational Intelligence Styles
// Starts at /* ------------------------------------------------------------- */\n/* OPERATIONAL INTELLIGENCE / NEURAL ORCHESTRATION SECTION
// Ends before </style>
const styleStart = html.indexOf('/* OPERATIONAL INTELLIGENCE / NEURAL ORCHESTRATION SECTION');
if (styleStart !== -1) {
  // Back up to the comment line right before it if present
  let cutFrom = styleStart;
  const prevDivider = html.lastIndexOf('/* ------------------------------------------------------------- */', styleStart);
  if (prevDivider !== -1 && styleStart - prevDivider < 120) {
    cutFrom = prevDivider;
  }
  const styleEnd = html.indexOf('</style>', styleStart);
  if (styleEnd !== -1) {
    html = html.substring(0, cutFrom) + html.substring(styleEnd);
    console.log('Removed styles!');
  }
}

// 4. Remove Operational Intelligence Scripts
const scriptStart = html.indexOf('// OPERATIONAL INTELLIGENCE CONTROLS & AMBIENT CANVAS');
if (scriptStart !== -1) {
  const loadListener = html.indexOf("window.addEventListener('load'", scriptStart);
  if (loadListener !== -1) {
    // Cut up to loadListener
    let cutTo = loadListener;
    html = html.substring(0, scriptStart) + html.substring(cutTo);
    console.log('Removed op scripts!');
  }
}

// Remove initOpIntelCanvas() call in window load
html = html.replace(/\s*initOpIntelCanvas\(\);/g, '');

fs.writeFileSync('index.html', html, 'utf8');
console.log('Updated index.html length:', html.length);
console.log('Check if op-intel-section still exists:', html.includes('operational-intelligence-section'));
console.log('Check if op-intel styles still exist:', html.includes('.op-intel-section'));
console.log('Check if initOpIntelCanvas still exists:', html.includes('initOpIntelCanvas'));
