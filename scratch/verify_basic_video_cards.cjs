const { spawn } = require('child_process');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function verify() {
  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--window-size=1440,950',
    '--remote-debugging-port=9492',
    'about:blank'
  ]);

  try {
    await new Promise(r => setTimeout(r, 1500));
    const res = await fetch('http://127.0.0.1:9492/json/list');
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

    // Audit cards
    const auditRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const section = document.getElementById('brain-reels-section');
        if (!section) return { error: 'No reels section' };
        
        section.scrollIntoView({ behavior: 'instant' });
        
        const cards = Array.from(section.querySelectorAll('.reel-card-item'));
        return {
          cardCount: cards.length,
          cards: cards.map(c => ({
            imgSrc: c.querySelector('.reel-cover-img')?.src,
            category: c.querySelector('.reel-category-badge')?.innerText,
            duration: c.querySelector('.reel-duration-badge')?.innerText,
            title: c.querySelector('.reel-title')?.innerText,
            hasPlayBtn: !!c.querySelector('.reel-center-play'),
            hasOverlay: !!c.querySelector('.reel-gradient-overlay')
          }))
        };
      })()`,
      returnByValue: true
    });

    console.log('AUDIT RESULT:', JSON.stringify(auditRes.value, null, 2));

    await new Promise(r => setTimeout(r, 800));

    // Capture screenshot of Reels grid
    const snap1 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_basic_video_cards.png', Buffer.from(snap1.data, 'base64'));
    console.log('Saved verified_basic_video_cards.png');

    // Test clicking on Reel 0 to open modal
    await send('Runtime.evaluate', {
      expression: `openReelModal(0)`
    });
    await new Promise(r => setTimeout(r, 600));

    const snap2 = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_basic_video_card_modal.png', Buffer.from(snap2.data, 'base64'));
    console.log('Saved verified_basic_video_card_modal.png');

    // Check modal contents
    const modalRes = await send('Runtime.evaluate', {
      expression: `(() => {
        const modal = document.getElementById('reel-modal-backdrop');
        return {
          isOpen: modal.classList.contains('open') || window.getComputedStyle(modal).display !== 'none',
          title: document.getElementById('reel-modal-title')?.innerText,
          desc: document.getElementById('reel-modal-desc')?.innerText,
          imgSrc: document.getElementById('reel-modal-img')?.src
        };
      })()`,
      returnByValue: true
    });
    console.log('MODAL RESULT:', JSON.stringify(modalRes.value, null, 2));

    ws.close();
  } catch (err) {
    console.error('Error during verification:', err);
  } finally {
    chromeProc.kill();
  }
}

verify();
