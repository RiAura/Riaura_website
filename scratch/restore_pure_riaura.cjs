const fs = require('fs');

// 1. Read the clean original RiAura website backup
let html = fs.readFileSync('public/riaura_full.html', 'utf8');

// 2. Add smooth navigation links to the Porsche header
const oldHeaderNav = `<div class="porsche-header-right">
                <div class="porsche-flag-icon" title="India">
                    <span>🇮🇳</span>
                </div>
                <a href="#brain-explorer-workspace" class="porsche-app-badge"
                    onclick="event.preventDefault(); document.getElementById('brain-explorer-workspace').scrollIntoView({behavior: 'smooth'});">
                    <span>EXPLORE 3D ATLAS</span>
                </a>
            </div>`;

const newHeaderNav = `<div class="porsche-header-links" style="display:flex;align-items:center;gap:22px;">
                <a href="#brain-explorer-workspace" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">3D Atlas</a>
                <a href="#brain-lifespan-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Lifespan</a>
                <a href="#brain-reels-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Reels</a>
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

if (html.includes(oldHeaderNav)) {
  html = html.replace(oldHeaderNav, newHeaderNav);
  console.log('Added clean navigation links to header');
}

// 3. Write back to index.html
fs.writeFileSync('index.html', html, 'utf8');
console.log('Restored index.html! Length:', html.length);

// 4. Restore src/App.tsx from src/App.riaura.tsx
if (fs.existsSync('src/App.riaura.tsx')) {
  fs.copyFileSync('src/App.riaura.tsx', 'src/App.tsx');
  console.log('Restored src/App.tsx from src/App.riaura.tsx');
}

// Verify that all recreation prompt traces are completely removed
console.log('Verification:');
console.log('- Has "Know it then all":', html.includes('Know it then all'));
console.log('- Has "asme":', html.includes('asme'));
console.log('- Has "AboutSection":', html.includes('AboutSection'));
console.log('- Has "FeaturedVideo":', html.includes('FeaturedVideo'));
console.log('- Has "Philosophy":', html.includes('PhilosophySection'));
console.log('- Has "ServicesSection":', html.includes('ServicesSection'));
console.log('- Has 3D Brain workspace:', html.includes('brain-explorer-workspace'));
console.log('- Has Lifespan section:', html.includes('brain-lifespan-section'));
console.log('- Has Reels section:', html.includes('brain-reels-section'));
