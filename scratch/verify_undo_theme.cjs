const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9485',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9485/json/list');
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

    const logs = [];
    ws.addEventListener('message', e => {
      const d = JSON.parse(e.data);
      if (d.method === 'Runtime.consoleAPICalled') {
        logs.push({ type: d.params.type, args: d.params.args.map(a => a.value || a.description) });
      } else if (d.method === 'Runtime.exceptionThrown') {
        logs.push({ type: 'EXCEPTION', text: d.params.exceptionDetails.text, exception: d.params.exceptionDetails.exception });
      }
    });

    await send('Runtime.enable');
    await send('Page.enable');

    console.log('Navigating to http://localhost:8080/ ...');
    await send('Page.navigate', { url: 'http://localhost:8080/' });
    await new Promise(r => setTimeout(r, 4000));

    // Audit computed styles
    const audit = await send('Runtime.evaluate', {
      expression: `(() => {
        const heroEl = document.getElementById('asme-hero');
        const heroTop = heroEl?.getBoundingClientRect().top;
        const workspaceBg = window.getComputedStyle(document.getElementById('brain-explorer-workspace')).backgroundColor;
        const leftPanelBg = window.getComputedStyle(document.querySelector('.explorer-left-panel')).backgroundColor;
        const rightPanelBg = window.getComputedStyle(document.querySelector('.explorer-right-panel')).backgroundColor;
        const lifespanBg = window.getComputedStyle(document.getElementById('brain-lifespan-section')).backgroundColor;

        return {
          heroTop,
          workspaceBg,
          leftPanelBg,
          rightPanelBg,
          lifespanBg
        };
      })()`,
      returnByValue: true
    });

    console.log('AUDIT RESULT:', JSON.stringify(audit.result.value, null, 2));

    // 1. Screenshot Top Hero
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_undo_top_hero.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved verified_undo_top_hero.png');

    // 2. Screenshot 3D Brain Explorer (original light theme restored)
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-explorer-workspace').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1500));
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_undo_3d_atlas.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved verified_undo_3d_atlas.png');

    // 3. Screenshot Lifespan section
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-lifespan-section').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1200));
    const shot3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_undo_lifespan.png', Buffer.from(shot3.data, 'base64'));
    console.log('Saved verified_undo_lifespan.png');

    const exceptions = logs.filter(l => l.type === 'EXCEPTION');
    console.log('Total Exceptions:', exceptions.length);
    if (exceptions.length > 0) {
      console.log('Exceptions:', JSON.stringify(exceptions, null, 2));
    }

  } catch(err) {
    console.error('Verification error:', err);
  } finally {
    chromeProc.kill();
  }
}

verify();
