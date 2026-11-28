const fs = require('fs');

// Read source files
let riauraHtml = fs.readFileSync('public/riaura_full.html', 'utf8');
const opStyles = fs.readFileSync('scratch/op_styles.css', 'utf8');
const opSectionRaw = fs.readFileSync('scratch/step_5789_replacement_0.txt', 'utf8');
const opScripts = fs.readFileSync('scratch/op_script_1.js', 'utf8');

console.log('Original riaura length:', riauraHtml.length);

// 1. Inject Google Fonts for Pixelify Sans, Silkscreen, Instrument Serif into <head>
const fontImports = `
@import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@600;700&family=Silkscreen:wght@400;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap');
`;

if (!riauraHtml.includes('Instrument+Serif')) {
  riauraHtml = riauraHtml.replace(
    "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');",
    `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');\n${fontImports}`
  );
}

// 2. Inject Operational Intelligence Styles into <style>
if (!riauraHtml.includes('.op-intel-section')) {
  riauraHtml = riauraHtml.replace(
    '</style>',
    `\n/* OPERATIONAL INTELLIGENCE STYLES */\n${opStyles}\n</style>`
  );
}

// 3. Update Porsche Header with smooth navigation links
const oldHeaderNav = `<div class="porsche-header-right">
                <div class="porsche-flag-icon" title="India">
                    <span>🇮🇳</span>
                </div>
                <a href="#brain-explorer-workspace" class="porsche-app-badge"
                    onclick="event.preventDefault(); document.getElementById('brain-explorer-workspace').scrollIntoView({behavior: 'smooth'});">
                    <span>EXPLORE 3D ATLAS</span>
                </a>
            </div>`;

const newHeaderNav = `<div class="porsche-header-links" style="display:flex;align-items:center;gap:20px;">
                <a href="#brain-explorer-workspace" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">3D Atlas</a>
                <a href="#brain-lifespan-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Lifespan</a>
                <a href="#brain-reels-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Reels</a>
                <a href="#operational-intelligence-section" style="color:#666;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.05em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#666'">Intelligence</a>
                <a href="#asme-experience" style="color:#8057FF;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;display:flex;align-items:center;gap:4px;">
                  <span>Vision & Craft</span>
                  <span style="font-size:10px;background:#8057FF;color:#fff;padding:1px 5px;border-radius:4px;">NEW</span>
                </a>
            </div>
            <div class="porsche-header-right">
                <div class="porsche-flag-icon" title="India">
                    <span>🇮🇳</span>
                </div>
                <a href="#brain-explorer-workspace" class="porsche-app-badge"
                    onclick="event.preventDefault(); document.getElementById('brain-explorer-workspace').scrollIntoView({behavior: 'smooth'});">
                    <span>EXPLORE 3D ATLAS</span>
                </a>
            </div>`;

if (riauraHtml.includes(oldHeaderNav)) {
  riauraHtml = riauraHtml.replace(oldHeaderNav, newHeaderNav);
}

// 4. Inject Operational Intelligence Section right after #brain-reels-section (line ~3060)
// opSectionRaw begins with </section> so we extract just the op-intel part
let opSectionClean = opSectionRaw;
if (opSectionClean.startsWith('</section>')) {
  opSectionClean = opSectionClean.replace('</section>', '').trim();
}

const reelsClosingTarget = `                    </section>
                    <script src="/scripts/brainfacts2/3DBrain/libs/ua-parser.js"></script>`;

const reelsWithOpIntel = `                    </section>

                    <!-- ============================================================= -->
                    <!-- OPERATIONAL INTELLIGENCE / NEURAL ORCHESTRATION SECTION       -->
                    <!-- ============================================================= -->
                    ${opSectionClean}

                    <!-- ============================================================= -->
                    <!-- REACT CREATIVE SHOWCASE & ASME LANDING EXPERIENCE            -->
                    <!-- ============================================================= -->
                    <section id="asme-experience" class="asme-experience-wrapper" style="background:#000000;position:relative;z-index:20;">
                        <div id="root"></div>
                        <script type="module" src="/src/main.tsx"></script>
                    </section>

                    <script src="/scripts/brainfacts2/3DBrain/libs/ua-parser.js"></script>`;

if (riauraHtml.includes(reelsClosingTarget)) {
  riauraHtml = riauraHtml.replace(reelsClosingTarget, reelsWithOpIntel);
  console.log('Successfully injected Op Intel and React root after reels section!');
} else {
  console.log('Warning: reelsClosingTarget not found as exact match, searching alternative...');
  const altTarget = '<script src="/scripts/brainfacts2/3DBrain/libs/ua-parser.js"></script>';
  if (riauraHtml.includes(altTarget)) {
    riauraHtml = riauraHtml.replace(
      altTarget,
      `\n${opSectionClean}\n\n<section id="asme-experience" class="asme-experience-wrapper" style="background:#000000;position:relative;z-index:20;"><div id="root"></div><script type="module" src="/src/main.tsx"></script></section>\n\n${altTarget}`
    );
    console.log('Successfully injected via altTarget!');
  }
}

// 5. Inject Op Intel Script logic
const opScriptBlock = `
<script>
${opScripts}
</script>
`;

riauraHtml = riauraHtml.replace(
  '</body>',
  `${opScriptBlock}\n</body>`
);

fs.writeFileSync('index.html', riauraHtml, 'utf8');
console.log('Unified index.html created! Length:', riauraHtml.length);
