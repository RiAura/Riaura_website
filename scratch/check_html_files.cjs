const fs = require('fs');

['public/replica.html', 'public/brainfacts.html', 'public/riaura_full.html'].forEach(f => {
  if (fs.existsSync(f)) {
    const content = fs.readFileSync(f, 'utf8');
    console.log(f, 'has op-intel:', content.includes('op-intel') || content.includes('operational-intelligence'));
  }
});
