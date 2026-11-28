const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Check section IDs
const sectionIds = (html.match(/id="[^"]+"/g) || []).map(m => m.replace(/id="|"/g, ''));
console.log('Section/Element IDs count:', sectionIds.length);

// Check duplicate IDs
const dupes = sectionIds.filter((item, index) => sectionIds.indexOf(item) !== index);
console.log('Duplicate IDs:', Array.from(new Set(dupes)));

// Check style blocks
const styleBlocks = html.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || [];
console.log('Style blocks count:', styleBlocks.length);

// Check script blocks
const scriptBlocks = html.match(/<script[^>]*>[\s\S]*?<\/script>/gi) || [];
console.log('Script blocks count:', scriptBlocks.length);

// Check unclosed tags or syntax issues
const openDivs = (html.match(/<div\b/gi) || []).length;
const closeDivs = (html.match(/<\/div>/gi) || []).length;
console.log('Divs balance: open =', openDivs, ', close =', closeDivs);

const openSections = (html.match(/<section\b/gi) || []).length;
const closeSections = (html.match(/<\/section>/gi) || []).length;
console.log('Sections balance: open =', openSections, ', close =', closeSections);
