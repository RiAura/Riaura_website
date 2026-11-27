const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find all CSS rules for reel-
const styleStart = html.indexOf('<style');
const styleEnd = html.indexOf('</style>', styleStart);
const styleContent = html.substring(styleStart, styleEnd);

const reelRules = styleContent.split('}').filter(r => r.includes('reel-') || r.includes('reels-')).map(r => r.trim() + '}');
console.log('Reels CSS rules count:', reelRules.length);
console.log(reelRules.join('\n\n'));
