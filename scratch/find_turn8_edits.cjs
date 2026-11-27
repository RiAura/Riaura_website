const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (line.includes('edit_file') || line.includes('write_file')) {
    const data = JSON.parse(line);
    if (data.step_index >= 5637 && data.step_index <= 5856) {
      if (data.tool_calls) {
        data.tool_calls.forEach(tc => {
          if (tc.name === 'edit_file') {
            console.log(`Step ${data.step_index}: Target=${tc.args.Target.substring(0, 50).replace(/\n/g, ' ')} -> Repl=${tc.args.Replacement.substring(0, 50).replace(/\n/g, ' ')}`);
          }
        });
      }
    }
  }
}
