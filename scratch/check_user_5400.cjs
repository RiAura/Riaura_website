const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl', 'utf8').trim().split('\n');

for (let i = 0; i < lines.length; i++) {
  const j = JSON.parse(lines[i]);
  if (j.step_index >= 5390 && j.step_index <= 5407) {
    if (j.source === 'USER_EXPLICIT' || j.source === 'USER') {
      console.log(`Step ${j.step_index} [USER]:`, j.content);
    }
  }
}
