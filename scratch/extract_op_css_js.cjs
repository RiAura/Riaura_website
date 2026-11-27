const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl')
});

let foundStyles = [];
let foundScripts = [];

rl.on('line', (line) => {
  try {
    const data = JSON.parse(line);
    if (data.step_index >= 5770 && data.step_index <= 5850) {
      if (data.tool_calls) {
        data.tool_calls.forEach(tc => {
          if (tc.name === 'edit_file' && tc.args.Replacement) {
            const repl = tc.args.Replacement;
            if (repl.includes('.op-intel-section') || repl.includes('.op-reticle-hotspot') || repl.includes('.op-specs-modal')) {
              foundStyles.push({ step: data.step_index, repl });
            }
            if (repl.includes('toggleOpHotspotTooltip') || repl.includes('initOpCanvas') || repl.includes('openOpSpecsModal')) {
              foundScripts.push({ step: data.step_index, repl });
            }
          }
        });
      }
    }
  } catch(e) {}
});

rl.on('close', () => {
  console.log('Found styles count:', foundStyles.length);
  console.log('Found scripts count:', foundScripts.length);
  fs.writeFileSync('scratch/op_styles_extracted.json', JSON.stringify(foundStyles, null, 2));
  fs.writeFileSync('scratch/op_scripts_extracted.json', JSON.stringify(foundScripts, null, 2));
});
