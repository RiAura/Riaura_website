const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update .porsche-header CSS for .riaura-nav-logo
const oldCenterRule = `.porsche-header-center .riaura-emblem-img {
            height: 38px;
            width: auto;
            object-fit: contain;
        }

        .porsche-header-center .riaura-wordmark-img {
            height: 24px;
            width: auto;
            object-fit: contain;
        }`;

const newCenterRule = `.porsche-header-center .riaura-emblem-img {
            height: 38px;
            width: auto;
            object-fit: contain;
        }

        .porsche-header-center .riaura-wordmark-img {
            height: 24px;
            width: auto;
            object-fit: contain;
        }

        .riaura-nav-logo {
            height: 52px;
            width: auto;
            max-width: 140px;
            object-fit: contain;
            mix-blend-mode: multiply;
            display: block;
            transition: transform 0.25s ease, opacity 0.2s ease;
        }

        .porsche-header-center:hover .riaura-nav-logo {
            transform: scale(1.04);
            opacity: 0.92;
        }`;

if (html.includes(oldCenterRule)) {
  html = html.replace(oldCenterRule, newCenterRule);
  console.log('Updated header CSS with .riaura-nav-logo');
} else {
  console.log('Appending .riaura-nav-logo CSS');
  const styleEndIdx = html.indexOf('</style>');
  if (styleEndIdx !== -1) {
    html = html.substring(0, styleEndIdx) + `\n        .riaura-nav-logo { height: 52px; width: auto; max-width: 140px; object-fit: contain; mix-blend-mode: multiply; display: block; transition: transform 0.25s ease; } .porsche-header-center:hover .riaura-nav-logo { transform: scale(1.04); }\n    ` + html.substring(styleEndIdx);
  }
}

// 2. Update .porsche-header-center HTML
const oldHeaderCenterHtml = `<div class="porsche-header-center">
                <img class="riaura-emblem-img" src="/images/riaura/riaura_emblem.png" alt="RiAura Emblem" />
                <img class="riaura-wordmark-img" src="/images/riaura/riaura_wordmark.png" alt="RiAura Wordmark" />
            </div>`;

const newHeaderCenterHtml = `<div class="porsche-header-center" onclick="window.scrollTo({top: 0, behavior: 'smooth'});" style="cursor:pointer;" title="RiAura - Beyond Awakening">
                <img class="riaura-nav-logo" src="/images/riaura/riaura_logo_official.png" alt="RiAura - Beyond Awakening" />
            </div>`;

if (html.includes(oldHeaderCenterHtml)) {
  html = html.replace(oldHeaderCenterHtml, newHeaderCenterHtml);
  console.log('Replaced header center HTML with official logo.');
} else {
  console.warn('Could not find oldHeaderCenterHtml, searching pattern...');
  const centerIdx = html.indexOf('class="porsche-header-center"');
  if (centerIdx !== -1) {
    const endDivIdx = html.indexOf('</div>', centerIdx);
    html = html.substring(0, centerIdx - 17) + newHeaderCenterHtml + html.substring(endDivIdx + 6);
    console.log('Replaced using fallback index search.');
  }
}

// 3. Also update footer logo to official logo
html = html.replace(
  '<img src="/images/riaura-logo.png" alt="RiAura" class="riaura-footer-logo-img" onerror="this.src=\'/images/riaura-emblem.png\'" />',
  '<img src="/images/riaura/riaura_logo_official.png" alt="RiAura" class="riaura-footer-logo-img" style="height:48px;mix-blend-mode:multiply;" />'
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully saved index.html with RiAura official nav logo!');
