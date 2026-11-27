const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (line.includes('riaura_full.html')) {
    const data = JSON.parse(line);
    console.log(`Step ${data.step_index}: ${line.substring(0, 200)}`);
  }
}
