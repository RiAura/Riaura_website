const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');

for (const line of lines) {
  const data = JSON.parse(line);
  if (data.step_index >= 5845 && data.step_index <= 5858) {
    console.log(`Step ${data.step_index}: ${data.source} ${data.type}`);
    if (data.tool_calls) {
      console.log('Tool calls:', data.tool_calls.map(tc => tc.name).join(', '));
    }
    if (data.content) {
      console.log('Content preview:', data.content.substring(0, 100).replace(/\n/g, ' '));
    }
  }
}
