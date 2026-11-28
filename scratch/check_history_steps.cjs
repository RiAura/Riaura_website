const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (line.includes('"USER_INPUT"') || line.includes('"edit_file"')) {
    const data = JSON.parse(line);
    if (data.step_index >= 5780 && data.step_index <= 5930) {
      console.log(`Step ${data.step_index} (${data.type}): ${line.substring(0, 200)}`);
    }
  }
}
