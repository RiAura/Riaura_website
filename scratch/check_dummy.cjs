const fs = require('fs');
const path = require('path');

// Check the file size and metadata of video_dummy_1.png
const stats = fs.statSync('public/images/riaura/reels/video_dummy_1.png');
console.log('video_dummy_1.png size:', stats.size, 'mtime:', stats.mtime);

// Check if there are other images or if media_1795698976185_232dae38.jpg was uploaded
console.log('Uploaded image exists:', fs.existsSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/.user_uploaded/media_1795698976185_232dae38.jpg'));
