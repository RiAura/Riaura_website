const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');

const edits = [5776, 5781, 5789, 5799, 5837, 5840, 5842, 5845];
for (const line of lines) {
  try {
    const data = JSON.parse(line);
    if (edits.includes(data.step_index)) {
      console.log(`=== STEP ${data.step_index} ===`);
      data.tool_calls.forEach(tc => {
        console.log('TARGET:', tc.args.Target ? tc.args.Target.substring(0, 80) : 'none');
        console.log('REPLACEMENT:', tc.args.Replacement ? tc.args.Replacement.substring(0, 120) : 'none');
        fs.writeFileSync(`scratch/step_${data.step_index}_replacement.txt`, tc.args.Replacement || '');
      });
    }
  } catch (e) {}
}
