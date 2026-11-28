const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  if (line.includes('"step_index":5789')) {
    const data = JSON.parse(line);
    fs.writeFileSync('scratch/step_5789_full.json', JSON.stringify(data, null, 2));
    console.log('Saved step 5789 full');
  }
});
