const fs = require('fs');
const path = require('path');

function findVideos(dir) {
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      const fullPath = path.join(dir, file);
      try {
        const stat = fs.statSync(fullPath);
        if (stat && stat.isDirectory()) {
          if (!fullPath.includes('node_modules') && !fullPath.includes('.git') && !fullPath.includes('dist')) {
            results = results.concat(findVideos(fullPath));
          }
        } else if (file.endsWith('.mp4') || file.endsWith('.webm')) {
          results.push(fullPath);
        }
      } catch (e) {}
    });
  } catch (e) {}
  return results;
}

console.log('Videos found:', findVideos('.'));
