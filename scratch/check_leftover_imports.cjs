const fs = require('fs');

const files = [
  'src/App.tsx',
  'src/main.tsx',
  'src/components/sections/Hero.tsx',
  'src/components/sections/BrainExplorer.tsx'
];

const checkList = ['AboutSection', 'FeaturedVideoSection', 'PhilosophySection', 'ServicesSection', 'Index'];

files.forEach(f => {
  if (fs.existsSync(f)) {
    const c = fs.readFileSync(f, 'utf8');
    checkList.forEach(item => {
      if (c.includes(item)) {
        console.log(`${f} references ${item}`);
      }
    });
  }
});

console.log('Done checking imports.');
