const fs = require('fs');
const styles = JSON.parse(fs.readFileSync('scratch/op_styles_extracted.json', 'utf8'));
const scripts = JSON.parse(fs.readFileSync('scratch/op_scripts_extracted.json', 'utf8'));

console.log('Style length:', styles[0]?.repl?.length);
fs.writeFileSync('scratch/op_styles.css', styles[0]?.repl || '');

scripts.forEach((s, i) => {
  console.log(`Script ${i} step ${s.step} length:`, s.repl.length);
  fs.writeFileSync(`scratch/op_script_${i}.js`, s.repl);
});
