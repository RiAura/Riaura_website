const fs = require('fs');

const f1 = 'C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795673164430_b93ada96.jpg';
const f2 = 'C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795698976185_232dae38.jpg';

console.log('f1 exists:', fs.existsSync(f1), fs.existsSync(f1) ? fs.statSync(f1).size : 0);
console.log('f2 exists:', fs.existsSync(f2), fs.existsSync(f2) ? fs.statSync(f2).size : 0);
