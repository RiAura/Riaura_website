import { spawn } from 'child_process';
import fs from 'fs';

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const userDir = "C:\\Users\\sugum\\AppData\\Local\\Temp\\chrome_gemini_oopif_9888";
  const port = 9888;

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
  const pending = new Map();
  const attachedSessions = [];

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.method === 'Target.attachedToTarget') {
      console.log('Attached to target:', data.params.targetInfo.type, data.params.targetInfo.url);
      attachedSessions.push(data.params.sessionId);
    }
    if (data.id && pending.has(data.id)) {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  };

  const send = (method, params = {}, sessionId = undefined) => new Promise(resolve => {
    const curId = id++;
    pending.set(curId, resolve);
    const payload = { id: curId, method, params };
    if (sessionId) payload.sessionId = sessionId;
    ws.send(JSON.stringify(payload));
  });

  await new Promise(r => ws.onopen = r);

  // Auto attach to all iframes
  await send('Target.setAutoAttach', {
    autoAttach: true,
    waitForDebuggerOnStart: false,
    flatten: true
  });

  await sleep(3500);

  // Click continue button
  await send('Runtime.evaluate', {
    expression: `Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Continue'))?.click()`
  });

  await sleep(5000);

  console.log('Total attached sessions:', attachedSessions.length);

  for (let i = 0; i < attachedSessions.length; i++) {
    const sId = attachedSessions[i];
    console.log(`Getting HTML from session ${i} (${sId})...`);
    const evalRes = await send('Runtime.evaluate', {
      expression: 'document.documentElement.outerHTML'
    }, sId);

    const html = evalRes?.result?.value;
    if (html) {
      console.log(`Session ${i} HTML length: ${html.length}`);
      fs.writeFileSync(`oopif_canvas_source_${i}.html`, html);
    }
  }

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
