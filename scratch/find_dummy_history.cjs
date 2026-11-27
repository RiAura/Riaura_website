const fs = require('fs');

const lines = fs.readFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl', 'utf8').trim().split('\n');

for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes('video_dummy_1')) {
    const j = JSON.parse(lines[i]);
    console.log(`Step ${j.step_index}: source=${j.source}, type=${j.type}`);
    if (j.content) console.log(j.content.substring(0, 300));
  }
}
