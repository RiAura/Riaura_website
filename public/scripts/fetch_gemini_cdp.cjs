const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');

async function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

async function run() {
  const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
  const userDir = "C:\\Users\\sugum\\AppData\\Local\\Temp\\chrome_gemini_cdp";
  const port = 9333;

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDir}`,
    '--disable-gpu',
    'https://gemini.google.com/share/4c3d10c15f95'
  ]);

  console.log('Spawned Chrome PID:', chromeProc.pid);

  // Wait for port to open
  let targets = null;
  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 500));
    try {
      targets = await getJson(`http://127.0.0.1:${port}/json`);
      if (targets && targets.length > 0) break;
    } catch(e) {}
  }

  if (!targets || targets.length === 0) {
    console.error('Failed to connect to Chrome CDP');
    chromeProc.kill();
    return;
  }

  console.log('Connected to targets:', targets.map(t => ({ title: t.title, url: t.url })));
  const pageTarget = targets.find(t => t.type === 'page');
  const wsUrl = pageTarget.webSocketDebuggerUrl;

  const WebSocket = require('ws'); // check if ws exists or use raw socket
}

run().catch(console.error);
