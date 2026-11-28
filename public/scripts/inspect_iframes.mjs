import { spawn } from 'child_process';
import fs from 'fs';

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const userDir = "C:\\Users\\sugum\\AppData\\Local\\Temp\\chrome_gemini_iframes_9666";
  const port = 9666;

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDir}`,
    '--disable-gpu',
    'https://gemini.google.com/share/4c3d10c15f95?social_preview=true&skid=fe744de2-f126-4a5b-9588-9b3b4032a2d5&pli=1'
  ]);

  await sleep(2000);
  const res = await fetch(`http://127.0.0.1:${port}/json`);
  const targets = await res.json();
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);

  let id = 1;
  const send = (method, params = {}) => new Promise(res => {
    const curId = id++;
    const handler = (ev) => {
      const data = JSON.parse(ev.data);
      if (data.id === curId) {
        ws.removeEventListener('message', handler);
        res(data);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: curId, method, params }));
  });

  await new Promise(r => ws.onopen = r);
  await sleep(3500);

  // Click continue
  await send('Runtime.evaluate', {
    expression: `Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Continue'))?.click()`
  });

  await sleep(4000);

  // Find all iframes
  const iframeEval = await send('Runtime.evaluate', {
    expression: `Array.from(document.querySelectorAll('iframe')).map(f => ({ name: f.name, src: f.src, id: f.id, class: f.className, hasSrcdoc: !!f.srcdoc }))`,
    returnByValue: true
  });
  console.log('Iframes in page:', iframeEval?.result?.value);

  // Check all CDP targets
  const allTargetsRes = await fetch(`http://127.0.0.1:${port}/json`);
  const allTargets = await allTargetsRes.json();
  console.log('All targets:', allTargets.map(t => ({ id: t.id, type: t.type, title: t.title, url: t.url })));

  // If there's an iframe target, connect to it and get its HTML!
  for (const t of allTargets) {
    if (t.type === 'iframe' || t.url.includes('googleusercontent') || t.url.includes('blob') || t.url.includes('canvas')) {
      console.log('Inspecting target:', t.url);
      const targetWs = new WebSocket(t.webSocketDebuggerUrl);
      await new Promise(r => targetWs.onopen = r);
      let tId = 1;
      const targetSend = (method, params = {}) => new Promise(resolve => {
        const cId = tId++;
        const h = (ev) => {
          const d = JSON.parse(ev.data);
          if (d.id === cId) {
            targetWs.removeEventListener('message', h);
            resolve(d);
          }
        };
        targetWs.addEventListener('message', h);
        targetWs.send(JSON.stringify({ id: cId, method, params }));
      });

      const htmlRes = await targetSend('Runtime.evaluate', {
        expression: `document.documentElement.outerHTML`
      });

      if (htmlRes?.result?.value) {
        fs.writeFileSync('target_canvas_app.html', htmlRes.result.value);
        console.log('Wrote target_canvas_app.html, length:', htmlRes.result.value.length);
      }
      targetWs.close();
    }
  }

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
