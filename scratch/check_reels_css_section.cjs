const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find the section of styles for reels
const start = html.indexOf('/* RIAURA REELS MICRO-LEARNING SECTION');
const end = html.indexOf('/* ============================================================= */\n        /* RESPONSIVE PORSCHE TWEAKS');
console.log(html.substring(start, end));
