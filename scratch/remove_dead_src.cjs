const fs = require('fs');

const filesToRemove = [
  'src/App.riaura.tsx',
  'src/components/AboutSection.tsx',
  'src/components/FeaturedVideoSection.tsx',
  'src/components/PhilosophySection.tsx',
  'src/components/ServicesSection.tsx',
  'src/pages/Index.tsx'
];

filesToRemove.forEach(f => {
  if (fs.existsSync(f)) {
    fs.unlinkSync(f);
    console.log('Removed:', f);
  }
});

// Remove src/pages if empty
try {
  if (fs.existsSync('src/pages') && fs.readdirSync('src/pages').length === 0) {
    fs.rmdirSync('src/pages');
    console.log('Removed empty directory: src/pages');
  }
} catch (e) {}
