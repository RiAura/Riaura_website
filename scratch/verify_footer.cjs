const { spawn } = require('child_process');
const fs = require('fs');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verifyFooter() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,900',
    '--remote-debugging-port=9496',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9496/json/list');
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

    // Scroll to the footer
    await send('Runtime.evaluate', {
      expression: `document.getElementById('riaura-footer').scrollIntoView({ behavior: 'instant', block: 'end' })`
    });
    await new Promise(r => setTimeout(r, 800));

    // 1. Capture Footer on 1440x900
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_riaura_footer_1440.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_riaura_footer_1440.png');

    // 2. Capture on 1920x1080
    await send('Emulation.setDeviceMetricsOverride', {
      width: 1920,
      height: 1080,
      deviceScaleFactor: 1,
      mobile: false
    });
    await new Promise(r => setTimeout(r, 400));
    await send('Runtime.evaluate', {
      expression: `document.getElementById('riaura-footer').scrollIntoView({ behavior: 'instant', block: 'end' })`
    });
    await new Promise(r => setTimeout(r, 600));

    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_riaura_footer_1920.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_riaura_footer_1920.png');

    ws.close();
  } catch (err) {
    console.error(err);
  } finally {
    chromeProc.kill();
  }
}
verifyFooter();
