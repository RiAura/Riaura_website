const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verifyNavLogo() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,900',
    '--remote-debugging-port=9495',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9495/json/list');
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

    // Scroll to top to capture navbar cleanly
    await send('Runtime.evaluate', {
      expression: `window.scrollTo(0, 0)`
    });
    await new Promise(r => setTimeout(r, 600));

    // 1. Capture full hero + navbar
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_nav_logo_full.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_nav_logo_full.png');

    // 2. Capture tight crop of navbar
    const navBoxRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.querySelector('.porsche-header');
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      })()`,
      returnByValue: true
    });
    const box = navBoxRes.result.value;
    console.log('Navbar box:', box);

    const snap2 = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: box.x, y: box.y, width: box.width, height: box.height, scale: 1 }
    });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_nav_logo_crop.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_nav_logo_crop.png');

    ws.close();
  } catch (err) {
    console.error(err);
  } finally {
    chromeProc.kill();
  }
}
verifyNavLogo();
