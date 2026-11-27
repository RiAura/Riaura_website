const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (line.includes('"step_index":5892')) {
    console.log(line);
  }
}
