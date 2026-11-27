const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9470',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9470/json/list');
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

    // Audit initial top viewport state
    const topAudit = await send('Runtime.evaluate', {
      expression: `(() => {
        const heroEl = document.getElementById('asme-hero');
        const heroRect = heroEl?.getBoundingClientRect();
        return {
          scrollY: window.scrollY,
          heroTop: heroRect?.top,
          heroVisible: !!heroEl && heroRect?.top >= 0 && heroRect?.top < window.innerHeight,
          h1Title: document.querySelector('#asme-hero h1')?.innerText?.trim(),
          hasVideo: !!document.querySelector('#asme-hero video'),
          hasEmailForm: !!document.querySelector('#asme-hero form'),
          hasHeroNavbar: !!document.querySelector('#asme-hero nav')
        };
      })()`,
      returnByValue: true
    });

    console.log('TOP VIEWPORT AUDIT:', JSON.stringify(topAudit.result.value, null, 2));

    // Capture screenshot 1: Top of the page (Initial Hero on load)
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_top_hero_section.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved verified_top_hero_section.png');

    // Scroll to 3D Brain Explorer
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-explorer-workspace').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1500));

    // Audit 3D Brain section
    const atlasAudit = await send('Runtime.evaluate', {
      expression: `(() => {
        return {
          hasBrainWorkspace: !!document.getElementById('brain-explorer-workspace'),
          structuresCount: document.querySelectorAll('.structure-item-row').length,
          activeStructure: document.querySelector('.structure-item-row.active')?.innerText?.trim() || null,
          hasStageCanvas: !!document.querySelector('#stage canvas, canvas'),
          rightHeader: document.getElementById('details-header-title')?.innerText?.trim()
        };
      })()`,
      returnByValue: true
    });
    console.log('3D ATLAS AUDIT:', JSON.stringify(atlasAudit.result.value, null, 2));

    // Capture screenshot 2: 3D Brain Explorer below Hero
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_scrolled_3d_atlas.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved verified_scrolled_3d_atlas.png');

    // Scroll to Services
    await send('Runtime.evaluate', {
      expression: `document.getElementById('services').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1200));

    // Capture screenshot 3: Services Showcase
    const shot3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_scrolled_services.png', Buffer.from(shot3.data, 'base64'));
    console.log('Saved verified_scrolled_services.png');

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
