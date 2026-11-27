const fs = require('fs');

fs.copyFileSync('public/test_arch.html', 'dist/test_arch.html');
console.log('Copied to dist/test_arch.html');
