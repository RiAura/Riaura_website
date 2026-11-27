const fs = require('fs');

const opSectionHtml = fs.readFileSync('scratch/step_5789_replacement_0.txt', 'utf8');

console.log('opSectionHtml length:', opSectionHtml.length);
console.log('Includes operational-intelligence-section:', opSectionHtml.includes('operational-intelligence-section'));
console.log('Includes op-intel-canvas:', opSectionHtml.includes('op-intel-canvas'));
console.log('Includes op-reticle-hotspot:', opSectionHtml.includes('op-reticle-hotspot'));
console.log('Includes op-specs-modal:', opSectionHtml.includes('op-specs-modal'));
