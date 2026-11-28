const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Insert <div id="hero-root"></div> right after <body>
const bodyTag = '<body>';
if (!html.includes('id="hero-root"')) {
  html = html.replace(
    bodyTag,
    `${bodyTag}\n    <!-- ============================================================= -->\n    <!-- TOP HERO EXPERIENCE: KNOW IT THEN ALL (FULL-VIEWPORT VIDEO)  -->\n    <!-- ============================================================= -->\n    <div id="hero-root"></div>\n`
  );
  console.log('Inserted #hero-root at the top of <body>');
}

// 2. Remove .porsche-hero-stage (the static brain cutout section)
const porscheHeroRegex = /<!-- =+ -->\s*<!-- PORSCHE-INSPIRED RIAURA HERO STAGE\s*-->\s*<!-- =+ -->\s*<section class="porsche-hero-stage"[\s\S]*?<\/section>/;
if (porscheHeroRegex.test(html)) {
  html = html.replace(porscheHeroRegex, '');
  console.log('Removed old static porsche-hero-stage!');
} else {
  console.log('porscheHeroRegex not matched, checking direct slice...');
  const sIdx = html.indexOf('<section class="porsche-hero-stage"');
  if (sIdx !== -1) {
    const eIdx = html.indexOf('</section>', sIdx);
    if (eIdx !== -1) {
      html = html.substring(0, sIdx) + html.substring(eIdx + '</section>'.length);
      console.log('Removed porsche-hero-stage via index slice!');
    }
  }
}

// 3. Update porsche-header links so users can navigate to both Hero and 3D sections
const oldHeaderLinksRegex = /<div class="porsche-header-links"[\s\S]*?<\/div>/;
const newHeaderLinks = `<div class="porsche-header-links" style="display:flex;align-items:center;gap:18px;">
                <a href="#asme-hero" style="color:#8057FF;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;display:flex;align-items:center;gap:4px;">
                  <span>Vision Hero</span>
                </a>
                <a href="#brain-explorer-workspace" style="color:#111;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#8057FF'" onmouseout="this.style.color='#111'">3D Atlas</a>
                <a href="#brain-lifespan-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Lifespan</a>
                <a href="#brain-reels-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Reels</a>
                <a href="#about" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Creative Studio</a>
            </div>`;

if (oldHeaderLinksRegex.test(html)) {
  html = html.replace(oldHeaderLinksRegex, newHeaderLinks);
  console.log('Updated porsche-header-links!');
}

// 4. Update the showcase container to use #showcase-root
html = html.replace(
  '<div id="root"></div>',
  '<div id="showcase-root"></div>'
);

// 5. Make sure <script type="module" src="/src/main.tsx"></script> is present
if (!html.includes('src="/src/main.tsx"')) {
  html = html.replace(
    '</body>',
    '<script type="module" src="/src/main.tsx"></script>\n</body>'
  );
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Updated index.html length:', html.length);
