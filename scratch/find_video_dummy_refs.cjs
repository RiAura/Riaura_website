const fs = require('fs');

const files = ['index.html', 'src/App.tsx', 'src/components/sections/Reels.tsx'];

files.forEach(f => {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    const matches = c.match(/video_dummy/g);
    console.log(f, 'has video_dummy count:', matches ? matches.length : 0);
  } else {
    console.log(f, 'does not exist');
  }
});
