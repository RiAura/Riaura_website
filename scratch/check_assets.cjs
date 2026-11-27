const fs = require('fs');

const files = [
  'public/scripts/brainfacts2/3DBrain/libs/jquery-1.12.4.js',
  'public/scripts/brainfacts2/3DBrain/components/3dBrain.js',
  'public/scripts/brainfacts2/3DBrain/components/bapp-loader.js',
  'public/scripts/brainfacts2/3DBrain/libs/ua-parser.js',
  'public/images/riaura/operational_tree_clean_bg.png'
];

files.forEach(f => {
  console.log(f, fs.existsSync(f) ? 'EXISTS' : 'MISSING');
});
