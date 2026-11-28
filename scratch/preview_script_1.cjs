const fs = require('fs');
console.log(fs.readFileSync('scratch/op_script_1.js', 'utf8').substring(0, 500));
