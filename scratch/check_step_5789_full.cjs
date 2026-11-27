const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/step_5789_full.json', 'utf8'));
console.log('Tool calls count:', data.tool_calls.length);
data.tool_calls.forEach((tc, idx) => {
  console.log(`Tool call ${idx}:`, tc.name);
  if (tc.args.Path) console.log('Path:', tc.args.Path);
  if (tc.args.Target) console.log('Target length:', tc.args.Target.length);
  if (tc.args.Replacement) {
    console.log('Replacement length:', tc.args.Replacement.length);
    fs.writeFileSync(`scratch/step_5789_replacement_${idx}.txt`, tc.args.Replacement);
  }
});
