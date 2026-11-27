const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.system_generated/logs/transcript.jsonl')
});

rl.on('line', (line) => {
  if (line.includes('operational_tree') || line.includes('Streamlined Insurance') || line.includes('media_1795691368754_953062bd')) {
    const data = JSON.parse(line);
    console.log(JSON.stringify(data).substring(0, 300));
  }
});
