const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');

// Find script tags and initialization logic
const scriptTags = content.match(/<script[\s\S]*?<\/script>/gi) || [];
console.log('Script tags count:', scriptTags.length);
scriptTags.forEach((s, idx) => {
  const srcMatch = s.match(/src="([^"]+)"/);
  if (srcMatch) {
    console.log(`Script ${idx} src:`, srcMatch[1]);
  } else {
    console.log(`Script ${idx} inline length:`, s.length, 'preview:', s.substring(0, 100).replace(/\n/g, ' '));
  }
});
