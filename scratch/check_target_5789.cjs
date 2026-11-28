const fs = require('fs');
const data = JSON.parse(fs.readFileSync('scratch/step_5789_full.json', 'utf8'));
console.log('Target of step 5789:');
console.log(data.tool_calls[0].args.Target);
