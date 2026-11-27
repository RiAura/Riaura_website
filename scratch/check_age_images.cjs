const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const m = html.indexOf('function setAgeStage');
if (m !== -1) {
  console.log(html.substring(m - 100, m + 2500));
} else {
  console.log('setAgeStage not found');
}
