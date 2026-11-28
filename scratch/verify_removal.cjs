const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9460',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9460/json/list');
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

    // Audit page structure
    const audit = await send('Runtime.evaluate', {
      expression: `(() => {
        return {
          hasBrainWorkspace: !!document.getElementById('brain-explorer-workspace'),
          structuresCount: document.querySelectorAll('.structure-item-row').length,
          hasStageCanvas: !!document.querySelector('#stage canvas, canvas'),
          hasLifespan: !!document.getElementById('brain-lifespan-section'),
          hasReels: !!document.getElementById('brain-reels-section'),
          reelsCount: document.querySelectorAll('.reel-card-item').length,
          hasOpIntel: !!document.getElementById('operational-intelligence-section'),
          hasOpTree: !!document.querySelector('.op-intel-bg-layer'),
          hasAsmeExperience: !!document.getElementById('asme-experience'),
          hasAsmeHero: !!document.getElementById('asme-hero'),
          navLinksText: Array.from(document.querySelectorAll('.porsche-header-links a')).map(a => a.innerText.trim())
        };
      })()`,
      returnByValue: true
    });

    console.log('AUDIT RESULT:', JSON.stringify(audit.result.value, null, 2));

    // Screenshot Reels transition directly to Asme
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-reels-section').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1200));
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_after_removal_reels.png', Buffer.from(shot1.data, 'base64'));

    // Screenshot Asme Experience
    await send('Runtime.evaluate', {
      expression: `document.getElementById('asme-hero').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1200));
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_after_removal_asme.png', Buffer.from(shot2.data, 'base64'));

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
