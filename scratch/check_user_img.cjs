const fs = require('fs');
const { execSync } = require('child_process');

// Run a quick check on media_1795698976185_232dae38.jpg dimensions
const f = 'C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795698976185_232dae38.jpg';
console.log('Size:', fs.statSync(f).size);
