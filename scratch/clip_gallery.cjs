const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function clipGallery() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,1200',
    '--remote-debugging-port=9499',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9499/json/list');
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

    await send('Page.navigate', { url: 'http://localhost:8080/' });
    await new Promise(r => setTimeout(r, 2200));

    const evalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const el = document.getElementById('brain-gallery-section');
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height };
      })()`,
      returnByValue: true
    });
    const box = evalRes.result.value;
    console.log('Gallery bounding box:', box);

    const snap = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: Math.max(0, box.x), y: Math.max(0, box.y), width: box.width, height: box.height, scale: 1 }
    });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_exact_halden_studio_gallery.png', Buffer.from(snap.data, 'base64'));
    console.log('Saved verified_exact_halden_studio_gallery.png successfully!');

    ws.close();
  } catch (err) {
    console.error(err);
  } finally {
    chromeProc.kill();
  }
}
clipGallery();
