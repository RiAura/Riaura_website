const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove duplicate font import inside .riaura-gallery-section if present
html = html.replace("@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&display=swap');\n\n", "");

// 2. Remove the extra dangling </div> before </body>
const footerDanglingDiv = `                        </div>
                    </div>
                </div><!-- END .footer-content-bottom -->
            </div><!-- END .footer-content -->
        </div>

    </div>

    <script src="/scripts/brainfacts2/glossary.js"></script>`;

const footerCleanedDiv = `                        </div>
                    </div>
                </div><!-- END .footer-content-bottom -->
            </div><!-- END .footer-content -->
        </div>

    <script src="/scripts/brainfacts2/glossary.js"></script>`;

if (html.includes(footerDanglingDiv)) {
  html = html.replace(footerDanglingDiv, footerCleanedDiv);
  console.log('Removed dangling </div> to achieve exact DOM balance.');
}

// 3. Align Porsche Header Navigation with smooth scroll handlers
const oldHeaderLinks = `<div class="porsche-header-links" style="display:flex;align-items:center;gap:22px;">
                <a href="#brain-explorer-workspace" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">3D Atlas</a>
                <a href="#brain-lifespan-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Lifespan</a>
                <a href="#brain-gallery-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Gallery</a>
                <a href="#brain-reels-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Reels</a>
            </div>`;

const newHeaderLinks = `<div class="porsche-header-links" style="display:flex;align-items:center;gap:24px;">
                <a href="#brain-explorer-workspace" onclick="event.preventDefault(); document.getElementById('brain-explorer-workspace').scrollIntoView({behavior: 'smooth'});" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">3D Atlas</a>
                <a href="#brain-lifespan-section" onclick="event.preventDefault(); document.getElementById('brain-lifespan-section').scrollIntoView({behavior: 'smooth'});" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Lifespan</a>
                <a href="#brain-gallery-section" onclick="event.preventDefault(); document.getElementById('brain-gallery-section').scrollIntoView({behavior: 'smooth'});" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Gallery</a>
                <a href="#brain-reels-section" onclick="event.preventDefault(); document.getElementById('brain-reels-section').scrollIntoView({behavior: 'smooth'});" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Reels</a>
            </div>`;

html = html.replace(oldHeaderLinks, newHeaderLinks);
console.log('Optimized header navigation links.');

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully optimized index.html.');
