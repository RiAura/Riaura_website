const { spawn } = require('child_process');
const fs = require('fs');

const testHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600&display=swap');

body {
  margin: 0;
  padding: 80px 40px;
  background: #F8F9FA;
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

.gallery-section {
  max-width: 1360px;
  margin: 0 auto;
}

.gallery-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
}

.gallery-title {
  font-family: 'Playfair Display', serif;
  font-size: 42px;
  font-weight: 500;
  margin: 0 0 12px 0;
  color: #111;
  letter-spacing: -0.02em;
}

.gallery-desc {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  max-width: 460px;
  margin: 0 0 14px 0;
}

.gallery-year {
  font-size: 13px;
  font-weight: 600;
  color: #111;
}

.gallery-right-label {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  color: #111;
  margin: 0;
}

/* 5 Arched Cards Container */
.gallery-arch-stage {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: clamp(14px, 2.5vw, 36px);
  padding: 40px 0 70px;
  position: relative;
}

.gallery-card {
  aspect-ratio: 1 / 1;
  border: 5px solid #FFFFFF;
  border-radius: 2px;
  background: #FFFFFF;
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.12), 0 3px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  transform-origin: center bottom;
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Card Slot Specifics matching exact reference */
.card-slot-1 {
  width: 175px;
  height: 175px;
  transform: rotate(-12deg) translateY(52px);
  z-index: 1;
}

.card-slot-2 {
  width: 240px;
  height: 240px;
  transform: rotate(-6deg) translateY(20px);
  z-index: 2;
}

.card-slot-3 {
  width: 350px;
  height: 350px;
  transform: rotate(0deg) translateY(-12px);
  z-index: 5;
  box-shadow: 0 24px 55px rgba(0, 0, 0, 0.18), 0 4px 14px rgba(0, 0, 0, 0.08);
}

.card-slot-4 {
  width: 240px;
  height: 240px;
  transform: rotate(6deg) translateY(20px);
  z-index: 2;
}

.card-slot-5 {
  width: 175px;
  height: 175px;
  transform: rotate(12deg) translateY(52px);
  z-index: 1;
}

.card-inner-photo {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 55%, #E2E8F0 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.card-brain-img {
  width: 78%;
  height: 78%;
  object-fit: contain;
  filter: drop-shadow(0 12px 20px rgba(0,0,0,0.18));
}

.card-shadow {
  width: 55%;
  height: 6px;
  background: radial-gradient(ellipse at center, rgba(0,0,0,0.22) 0%, transparent 70%);
  border-radius: 50%;
  margin-top: 2px;
}
</style>
</head>
<body>
<div class="gallery-section">
  <div class="gallery-header">
    <div>
      <h2 class="gallery-title">Halden Studio</h2>
      <p class="gallery-desc">A quiet, editorial system for an architecture practice. Restrained type, generous margins, and photography that carries the weight.</p>
      <span class="gallery-year">2025</span>
    </div>
    <div>
      <span class="gallery-right-label">Art Direction</span>
    </div>
  </div>

  <div class="gallery-arch-stage">
    <div class="gallery-card card-slot-1">
      <div class="card-inner-photo">
        <img class="card-brain-img" src="/images/riaura/brain_age_infant.png" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-2">
      <div class="card-inner-photo">
        <img class="card-brain-img" src="/images/riaura/brain_age_child.png" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-3">
      <div class="card-inner-photo">
        <img class="card-brain-img" src="/images/riaura/brain_age_adult.png" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-4">
      <div class="card-inner-photo">
        <img class="card-brain-img" src="/images/riaura/brain_age_youth.png" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-5">
      <div class="card-inner-photo">
        <img class="card-brain-img" src="/images/riaura/brain_age_senior.png" />
        <div class="card-shadow"></div>
      </div>
    </div>
  </div>
</div>
</body>
</html>`;

fs.writeFileSync('dist/test_arch.html', testHtml, 'utf8');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testScreenshot() {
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
    await send('Page.navigate', { url: 'http://localhost:8080/test_arch.html' });
    await new Promise(r => setTimeout(r, 1500));

    const snap = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync('C:/Users/sugum/.gemini/antigravity/brain/6690a67b-5391-4acb-a3d8-b26d213418f8/verified_test_arch_prototype.png', Buffer.from(snap.data, 'base64'));
    console.log('Saved verified_test_arch_prototype.png');

    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chromeProc.kill();
  }
}

testScreenshot();
