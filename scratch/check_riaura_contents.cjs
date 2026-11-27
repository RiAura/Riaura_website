const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
console.log('Includes op-bottom-left:', content.includes('op-bottom-left'));
console.log('Includes op-headline:', content.includes('op-headline'));
console.log('Includes operational-intelligence-section:', content.includes('operational-intelligence-section'));
console.log('Includes riaura-reels-section:', content.includes('riaura-reels-section'));
console.log('Includes porsche-spec-section:', content.includes('porsche-spec-section'));
console.log('Includes porsche-hero-stage:', content.includes('porsche-hero-stage'));
