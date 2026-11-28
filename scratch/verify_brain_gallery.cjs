const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9494',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9494/json/list');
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

    await send('Page.enable');
    await send('Runtime.enable');

    console.log('Navigating to http://localhost:8080/ ...');
    await send('Page.navigate', { url: 'http://localhost:8080/' });
    await new Promise(r => setTimeout(r, 2000));

    // Audit Gallery Section
    const auditRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const section = document.getElementById('brain-gallery-section');
        if (!section) return { error: 'No gallery section' };
        
        section.scrollIntoView({ behavior: 'instant' });
        
        const cards = Array.from(section.querySelectorAll('.gallery-photo-card'));
        const pills = Array.from(section.querySelectorAll('.gallery-stage-pill'));
        const slider = document.getElementById('gallery-range-input');
        
        return {
          hasSection: true,
          cardsCount: cards.length,
          cards: cards.map(c => ({
            stage: c.dataset.stage,
            isActive: c.classList.contains('active'),
            title: c.querySelector('.gallery-card-title')?.innerText,
            range: c.querySelector('.gallery-card-range')?.innerText,
            imgSrc: c.querySelector('.gallery-brain-img')?.src
          })),
          pillsCount: pills.length,
          sliderValue: slider?.value
        };
      })()`,
      returnByValue: true
    });

    console.log('GALLERY AUDIT RESULT:', JSON.stringify(auditRes.value, null, 2));

    await new Promise(r => setTimeout(r, 800));

    // 1. Capture screenshot of default Adult view
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_brain_gallery_section.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_brain_gallery_section.png');

    // 2. Test switching to Youth (stage: 'youth')
    await send('Runtime.evaluate', {
      expression: `setGalleryStage('youth', 18)`
    });
    await new Promise(r => setTimeout(r, 600));

    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_brain_gallery_youth_active.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_brain_gallery_youth_active.png');

    // 3. Test dragging slider to 70 (Senior stage)
    await send('Runtime.evaluate', {
      expression: `(() => {
        const slider = document.getElementById('gallery-range-input');
        slider.value = 70;
        onGallerySliderChange(70);
      })()`
    });
    await new Promise(r => setTimeout(r, 600));

    const snap3 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_brain_gallery_senior_active.png', Buffer.from(snap3.data, 'base64'));
    console.log('Saved verified_brain_gallery_senior_active.png');

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chromeProc.kill();
  }
}

verify();
