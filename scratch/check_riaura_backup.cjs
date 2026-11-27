const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');

console.log('riaura_full.html length:', content.length);
console.log('Has porsche-hero-stage:', content.includes('porsche-hero-stage'));
console.log('Has brain-explorer-workspace:', content.includes('brain-explorer-workspace'));
console.log('Has brain-lifespan-section:', content.includes('brain-lifespan-section'));
console.log('Has brain-reels-section:', content.includes('brain-reels-section'));
console.log('Has asme:', content.includes('asme'));
console.log('Has Know it then all:', content.includes('Know it then all'));
