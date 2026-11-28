const fs = require('fs');

function searchInFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  if (content.includes('Streamlined') || content.includes('operational_tree') || content.includes('Insurance Operations')) {
    console.log('Found in', filePath);
  }
}

['public/riaura_full.html', 'index.html', 'public/brainfacts.html'].forEach(searchInFile);
