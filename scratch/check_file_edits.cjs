const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for (const line of lines) {
  const data = JSON.parse(line);
  if (data.step_index >= 5850 && data.step_index <= 5940) {
    if (data.tool_calls) {
      data.tool_calls.forEach(tc => {
        console.log(`Step ${data.step_index}: ${tc.name} -> ${tc.args.Path || tc.args.CommandLine || ''}`);
      });
    }
  }
}
