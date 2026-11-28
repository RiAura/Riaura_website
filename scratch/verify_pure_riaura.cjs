const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9490',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9490/json/list');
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

    // Audit page elements
    const audit = await send('Runtime.evaluate', {
      expression: `(() => {
        return {
          hasPorscheHeader: !!document.querySelector('.porsche-header'),
          hasPorscheHeroStage: !!document.querySelector('.porsche-hero-stage'),
          hasBrainWorkspace: !!document.getElementById('brain-explorer-workspace'),
          structuresCount: document.querySelectorAll('.structure-item-row').length,
          activeStructure: document.querySelector('.structure-item-row.active')?.innerText?.trim() || null,
          hasStageCanvas: !!document.querySelector('#stage canvas, canvas'),
          hasLifespan: !!document.getElementById('brain-lifespan-section'),
          hasReels: !!document.getElementById('brain-reels-section'),
          reelsCount: document.querySelectorAll('.reel-card-item').length,
          hasAsmeHero: !!document.getElementById('asme-hero'),
          hasAsmeExperience: !!document.getElementById('asme-experience'),
          hasAboutSection: !!document.getElementById('about'),
          hasPhilosophySection: !!document.getElementById('philosophy'),
          hasServicesSection: !!document.getElementById('services'),
          headerNavLinks: Array.from(document.querySelectorAll('.porsche-header-links a')).map(a => a.innerText.trim())
        };
      })()`,
      returnByValue: true
    });

    console.log('PURE RIAURA AUDIT RESULT:', JSON.stringify(audit.result.value, null, 2));

    // 1. Screenshot Top Header & Hero Stage
    const shot1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_pure_riaura_hero_stage.png', Buffer.from(shot1.data, 'base64'));
    console.log('Saved verified_pure_riaura_hero_stage.png');

    // 2. Screenshot 3D Brain Explorer
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-explorer-workspace').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1500));
    const shot2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_pure_riaura_3d_atlas.png', Buffer.from(shot2.data, 'base64'));
    console.log('Saved verified_pure_riaura_3d_atlas.png');

    // 3. Screenshot Clinical Reels
    await send('Runtime.evaluate', {
      expression: `document.getElementById('brain-reels-section').scrollIntoView({ behavior: 'instant', block: 'start' });`
    });
    await new Promise(r => setTimeout(r, 1200));
    const shot3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_pure_riaura_reels.png', Buffer.from(shot3.data, 'base64'));
    console.log('Saved verified_pure_riaura_reels.png');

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
