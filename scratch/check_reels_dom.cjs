const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.goto('http://localhost:8080/', { waitUntil: 'networkidle0' });

  const cardDetails = await page.evaluate(() => {
    const section = document.getElementById('brain-reels-section');
    if (!section) return { error: 'No section' };
    const cards = Array.from(section.querySelectorAll('.reel-card-item'));
    return cards.map(c => ({
      outerHTML: c.outerHTML.substring(0, 400),
      imgSrc: c.querySelector('img')?.src,
      imgDisplay: window.getComputedStyle(c.querySelector('img') || c).display,
      title: c.querySelector('.reel-title')?.textContent,
      meta: c.querySelector('.reel-meta-row')?.textContent?.trim()
    }));
  });

  console.log('Card details:', JSON.stringify(cardDetails, null, 2));

  // Take a close-up screenshot of just #brain-reels-section
  const sectionEl = await page.$('#brain-reels-section');
  if (sectionEl) {
    await sectionEl.screenshot({ path: 'scratch/current_reels_closeup.png' });
    console.log('Saved scratch/current_reels_closeup.png');
  }

  await browser.close();
})();
