const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  if (line.includes('"index.html"') || line.includes('index.html')) {
    const data = JSON.parse(line);
    if (data.step_index >= 5780 && data.step_index <= 5930) {
      console.log(`Step ${data.step_index}: ${data.tool_calls ? data.tool_calls.map(tc => tc.name).join(',') : data.type}`);
    }
  }
});
