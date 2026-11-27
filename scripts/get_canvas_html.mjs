import { spawn } from 'child_process';
import fs from 'fs';

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const userDir = "C:\\Users\\sugum\\AppData\\Local\\Temp\\chrome_gemini_ctx_9777";
  const port = 9777;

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
  const contexts = [];

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.method === 'Runtime.executionContextCreated') {
      contexts.push(data.params.context);
      console.log('Context created:', data.params.context.id, data.params.context.origin, data.params.context.name);
    }
    if (data.id && pending.has(data.id)) {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  };

  const send = (method, params = {}) => new Promise(resolve => {
    const curId = id++;
    pending.set(curId, resolve);
    ws.send(JSON.stringify({ id: curId, method, params }));
  });

  await new Promise(r => ws.onopen = r);

  // Enable Runtime
  await send('Runtime.enable');
  await sleep(3500);

  // Click continue button
  await send('Runtime.evaluate', {
    expression: `Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Continue'))?.click()`
  });

  await sleep(5000);

  console.log('Total execution contexts captured:', contexts.length);

  for (const ctx of contexts) {
    console.log(`Evaluating in context ${ctx.id} (${ctx.origin} / ${ctx.name})...`);
    try {
      const evalRes = await send('Runtime.evaluate', {
        expression: `document.documentElement.outerHTML`,
        contextId: ctx.id,
        returnByValue: true
      });

      const html = evalRes?.result?.value;
      if (html && html.length > 500) {
        console.log(`Context ${ctx.id} HTML length:`, html.length);
        fs.writeFileSync(`canvas_context_${ctx.id}.html`, html);
        if (html.includes('Intelligence') || html.includes('Aaruchudar') || html.includes('AARUCHUDAR') || html.includes('Prefrontal')) {
          console.log(`>>> FOUND TARGET APP IN CONTEXT ${ctx.id}! <<<`);
          fs.writeFileSync('TARGET_CANVAS_APP_FULL.html', html);
        }
      }
    } catch(err) {
      console.log(`Error evaluating in context ${ctx.id}:`, err);
    }
  }

  ws.close();
  chromeProc.kill();
}

run().catch(console.error);
