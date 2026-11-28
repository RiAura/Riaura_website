const fs = require('fs');
const content = fs.readFileSync('public/riaura_full.html', 'utf8');
const rep = fs.readFileSync('scratch/step_5789_replacement_0.txt', 'utf8');

console.log('riaura_full has op-intel in <style>:', content.includes('.op-intel-section'));
console.log('step_5789 has <style>:', rep.includes('<style'));
console.log('step_5789 has <script>:', rep.includes('<script'));
console.log('step_5789 has </section>:', rep.includes('</section>'));
