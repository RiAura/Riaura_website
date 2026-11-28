const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,1100',
    '--remote-debugging-port=9498',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9498/json/list');
    const json = await res.json();
    const ws = new WebSocket(json[0].webSocketDebuggerUrl);

    let id = 1;
    const send = (m, p = {}) => new Promise(r => {
      const cur = id++;
      const handler = (e) => {
        const d = JSON.parse(e.data);
        if (d.id === cur) { ws.removeEventListener('message', handler); r(d.result); }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id: cur, method: m, params: p }));
    });

    await new Promise(r => ws.onopen = r);

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:8080/ ...');
    await send('Page.navigate', { url: 'http://localhost:8080/' });
    await new Promise(r => setTimeout(r, 2200));

    // Scroll directly to gallery section
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-gallery-section').scrollIntoView({ behavior: 'instant' })`
    });
    await new Promise(r => setTimeout(r, 800));

    // 1. Capture default view (Adult in Center)
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_exact_arch_adult_center.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_exact_arch_adult_center.png');

    // 2. Select Infant (stage: 'infant')
    await send('Runtime.evaluate', {
      expression: `setGalleryStage('infant', 1)`
    });
    await new Promise(r => setTimeout(r, 800));

    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_exact_arch_infant_center.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_exact_arch_infant_center.png');

    // 3. Select Youth (stage: 'youth')
    await send('Runtime.evaluate', {
      expression: `setGalleryStage('youth', 18)`
    });
    await new Promise(r => setTimeout(r, 800));

    const snap3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_exact_arch_youth_center.png', Buffer.from(snap3.data, 'base64'));
    console.log('Saved verified_exact_arch_youth_center.png');

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chromeProc.kill();
  }
}

verify();
