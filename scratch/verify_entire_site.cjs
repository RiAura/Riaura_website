const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9495',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9495/json/list');
    const json = await res.json();
    const wsUrl = json[0].webSocketDebuggerUrl;

    const ws = new WebSocket(wsUrl);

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

    const exceptions = [];
    ws.addEventListener('message', e => {
      const d = JSON.parse(e.data);
      if (d.method === 'Runtime.exceptionThrown') {
        exceptions.push(d.params.exceptionDetails);
      }
    });

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:8080/ ...');
    await send('Page.navigate', { url: 'http://localhost:8080/' });
    await new Promise(r => setTimeout(r, 2200));

    // Complete Site Audit
    const auditRes = await send('Runtime.evaluate', {
      expression: `(() => {
        return {
          hasPorscheHeader: !!document.querySelector('.porsche-header'),
          headerLinks: Array.from(document.querySelectorAll('.porsche-header-links a')).map(a => a.innerText.trim()),
          hasPorscheHeroStage: !!document.querySelector('.porsche-hero-stage'),
          hasBrainWorkspace: !!document.getElementById('brain-explorer-workspace'),
          structuresCount: document.querySelectorAll('#structures-list-group .structure-tree-item').length,
          activeStructure: document.querySelector('.panel-title')?.innerText?.trim(),
          hasStageCanvas: !!document.getElementById('brainstage'),
          hasLifespan: !!document.getElementById('brain-lifespan-section'),
          hasGallery: !!document.getElementById('brain-gallery-section'),
          galleryCardsCount: document.querySelectorAll('.gallery-photo-card').length,
          hasReels: !!document.getElementById('brain-reels-section'),
          reelsCount: document.querySelectorAll('.reel-card-item').length,
          hasAsmeHero: !!document.getElementById('hero-root'),
          hasAboutSection: !!document.getElementById('about-root'),
          hasServicesSection: !!document.getElementById('services-root')
        };
      })()`,
      returnByValue: true
    });

    console.log('COMPLETE SITE AUDIT RESULT:', JSON.stringify(auditRes.value, null, 2));

    // Capture screenshots of each major section
    // 1. Header & Hero Stage
    const snapHero = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_full_hero.png', Buffer.from(snapHero.data, 'base64'));
    console.log('Saved verified_full_hero.png');

    // 2. 3D Brain Atlas
    await send('Runtime.evaluate', { expression: `document.getElementById('brain-explorer-workspace').scrollIntoView({ behavior: 'instant' })` });
    await new Promise(r => setTimeout(r, 600));
    const snapAtlas = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_full_atlas.png', Buffer.from(snapAtlas.data, 'base64'));
    console.log('Saved verified_full_atlas.png');

    // 3. Brain Age Gallery
    await send('Runtime.evaluate', { expression: `document.getElementById('brain-gallery-section').scrollIntoView({ behavior: 'instant' })` });
    await new Promise(r => setTimeout(r, 600));
    const snapGallery = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_full_gallery.png', Buffer.from(snapGallery.data, 'base64'));
    console.log('Saved verified_full_gallery.png');

    // 4. Clinical Reels
    await send('Runtime.evaluate', { expression: `document.getElementById('brain-reels-section').scrollIntoView({ behavior: 'instant' })` });
    await new Promise(r => setTimeout(r, 600));
    const snapReels = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_full_reels.png', Buffer.from(snapReels.data, 'base64'));
    console.log('Saved verified_full_reels.png');

    console.log('Total Exceptions:', exceptions.length);
    if (exceptions.length > 0) {
      console.log('Exceptions:', JSON.stringify(exceptions, null, 2));
    }

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chromeProc.kill();
  }
}

verify();
