const { execSync } = require('child_process');

try {
  const out = execSync('npx tsc --noEmit', { encoding: 'utf8' });
  console.log('TypeScript check: PASS', out);
} catch (e) {
  console.log('TypeScript check: FAIL', e.stdout || e.message);
}
