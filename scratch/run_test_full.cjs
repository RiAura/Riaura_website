const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testFull() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,1150',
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
    await send('Page.navigate', { url: 'http://localhost:8080/test_arch.html' });
    await new Promise(r => setTimeout(r, 1500));

    // Capture screenshot showing both cards & slider
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_test_arch_full.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_test_arch_full.png');

    // Test clicking on slot 1 (Child) to slide Child into Center!
    await send('Runtime.evaluate', { expression: `onSlotClick(1)` });
    await new Promise(r => setTimeout(r, 600));

    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_test_arch_child_center.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_test_arch_child_center.png');

    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chromeProc.kill();
  }
}

testFull();
