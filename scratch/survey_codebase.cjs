const fs = require('fs');
const path = require('path');

function getFiles(dir, maxDepth = 4, depth = 0) {
  if (depth > maxDepth) return [];
  let files = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const fullPath = path.join(dir, file);
      try {
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
          if (!['node_modules', '.git', 'dist'].includes(file)) {
            files = files.concat(getFiles(fullPath, maxDepth, depth + 1));
          }
        } else {
          files.push({ path: fullPath.replace(/\\/g, '/'), size: stat.size });
        }
      } catch (e) {}
    });
  } catch (e) {}
  return files;
}

console.log('Project files summary:');
const all = getFiles('.');
console.log('Total files:', all.length);
console.log('src files:', all.filter(f => f.path.startsWith('src/')));
console.log('Root configs/files:', all.filter(f => !f.path.includes('/') || f.path.split('/').length === 1));
