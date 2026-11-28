const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add Footer CSS before </style>
const styleEndTag = '</style>';
const styleEndIdx = html.indexOf(styleEndTag);

if (styleEndIdx === -1) {
  console.error('Could not find </style> in index.html');
  process.exit(1);
}

const footerCss = `
        /* ============================================================= */
        /* RIAURA EDITORIAL FOOTER                                       */
        /* ============================================================= */
        .riaura-footer {
            background: #FFFFFF;
            color: #111827;
            border-top: 1px solid #E5E7EB;
            padding: 75px clamp(20px, 4vw, 60px) 40px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            position: relative;
            z-index: 10;
            box-sizing: border-box;
        }

        .riaura-footer-container {
            max-width: 1360px;
            margin: 0 auto;
        }

        .riaura-footer-grid {
            display: grid;
            grid-template-columns: 2.2fr 1.2fr 1.2fr 1.2fr;
            gap: clamp(24px, 4vw, 60px);
            padding-bottom: 55px;
            border-bottom: 1px solid #E5E7EB;
        }

        @media (max-width: 990px) {
            .riaura-footer-grid {
                grid-template-columns: 1fr 1fr;
            }
        }

        @media (max-width: 600px) {
            .riaura-footer-grid {
                grid-template-columns: 1fr;
            }
        }

        .riaura-footer-brand {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .riaura-footer-logo-row {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .riaura-footer-logo-img {
            height: 38px;
            width: auto;
            object-fit: contain;
        }

        .riaura-footer-brand-title {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 22px;
            font-weight: 600;
            color: #111827;
            letter-spacing: -0.01em;
            line-height: 1.1;
        }

        .riaura-footer-brand-tag {
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.14em;
            color: #6B7280;
            display: block;
            margin-top: 2px;
        }

        .riaura-footer-desc {
            font-size: 13.5px;
            line-height: 1.65;
            color: #4B5563;
            max-width: 390px;
            margin: 0;
            font-weight: 400;
        }

        .riaura-footer-col-title {
            font-size: 11.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #111827;
            margin: 0 0 18px 0;
        }

        .riaura-footer-nav-list {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 11px;
        }

        .riaura-footer-nav-link {
            font-size: 13px;
            color: #6B7280;
            text-decoration: none;
            transition: color 0.2s ease;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: none;
            border: none;
            padding: 0;
            text-align: left;
        }

        .riaura-footer-nav-link:hover {
            color: #111827;
        }

        .riaura-footer-bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
            padding-top: 32px;
            font-size: 12.5px;
            color: #9CA3AF;
        }

        .riaura-footer-legal-links {
            display: flex;
            gap: 22px;
            flex-wrap: wrap;
        }

        .riaura-footer-legal-link {
            color: #6B7280;
            text-decoration: none;
            transition: color 0.2s ease;
            cursor: pointer;
            font-size: 12.5px;
        }

        .riaura-footer-legal-link:hover {
            color: #111827;
        }

        .riaura-back-to-top-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 1px solid #E5E7EB;
            background: #FFFFFF;
            color: #374151;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
        }

        .riaura-back-to-top-btn:hover {
            background: #111827;
            color: #FFFFFF;
            border-color: #111827;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }
`;

html = html.substring(0, styleEndIdx) + footerCss + '\n    ' + html.substring(styleEndIdx);
console.log('Appended Footer CSS.');

// 2. Replace the old main-footer with new riaura-footer
const oldFooterStart = '<div class="main-footer">';
const oldFooterEnd = '</div><!-- END .footer-content -->\n        </div>';

const oldFooterStartIdx = html.indexOf(oldFooterStart);
const oldFooterEndIdx = html.indexOf(oldFooterEnd);

if (oldFooterStartIdx === -1 || oldFooterEndIdx === -1) {
  console.error('Could not find old footer markers');
  process.exit(1);
}

const newFooterHtml = `<!-- ============================================================= -->
        <!-- RIAURA EDITORIAL FOOTER                                       -->
        <!-- ============================================================= -->
        <footer id="riaura-footer" class="riaura-footer">
            <div class="riaura-footer-container">
                <!-- Top Brand & Links Tier -->
                <div class="riaura-footer-grid">
                    <!-- Brand Column -->
                    <div class="riaura-footer-brand">
                        <div class="riaura-footer-logo-row">
                            <img src="/images/riaura-logo.png" alt="RiAura" class="riaura-footer-logo-img" onerror="this.src='/images/riaura-emblem.png'" />
                            <div>
                                <span class="riaura-footer-brand-title">RiAura</span>
                                <span class="riaura-footer-brand-tag">Beyond Awakening</span>
                            </div>
                        </div>
                        <p class="riaura-footer-desc">
                            A premium, interactive digital neuroscience atlas bridging cellular neurobiology, cognitive architecture, and lifespan neurodevelopment through high-fidelity 3D visualization.
                        </p>
                    </div>

                    <!-- Column 2: 3D Atlas Explorer -->
                    <div>
                        <div class="riaura-footer-col-title">3D Atlas Explorer</div>
                        <ul class="riaura-footer-nav-list">
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-explorer-workspace').scrollIntoView({behavior:'smooth'})">3D Interactive Brain</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-explorer-workspace').scrollIntoView({behavior:'smooth'})">Cortical Lobes & Gyri</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-explorer-workspace').scrollIntoView({behavior:'smooth'})">Cerebellum & Brainstem</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-explorer-workspace').scrollIntoView({behavior:'smooth'})">Deep Limbic System</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-explorer-workspace').scrollIntoView({behavior:'smooth'})">Ventricular Fluid Dynamics</button></li>
                        </ul>
                    </div>

                    <!-- Column 3: Lifespan & Clinical -->
                    <div>
                        <div class="riaura-footer-col-title">Lifespan & Clinical</div>
                        <ul class="riaura-footer-nav-list">
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-lifespan-section').scrollIntoView({behavior:'smooth'})">Brain Across Ages (0–80+)</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-gallery-section').scrollIntoView({behavior:'smooth'})">Specimen Gallery Arch</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-reels-section').scrollIntoView({behavior:'smooth'})">Learn With The Reels</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-lifespan-section').scrollIntoView({behavior:'smooth'})">Synaptogenesis & Pruning</button></li>
                            <li><button class="riaura-footer-nav-link" onclick="document.getElementById('brain-gallery-section').scrollIntoView({behavior:'smooth'})">Full Screen Exhibition</button></li>
                        </ul>
                    </div>

                    <!-- Column 4: Citations & Science -->
                    <div>
                        <div class="riaura-footer-col-title">Scientific Citations</div>
                        <ul class="riaura-footer-nav-list">
                            <li>
                                <a href="https://www.brainfacts.org/3d-brain" target="_blank" rel="noreferrer" class="riaura-footer-nav-link">
                                    <span>BrainFacts.org</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.sfn.org" target="_blank" rel="noreferrer" class="riaura-footer-nav-link">
                                    <span>Society for Neuroscience</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.humanconnectome.org" target="_blank" rel="noreferrer" class="riaura-footer-nav-link">
                                    <span>NIH Human Connectome</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                            </li>
                            <li>
                                <a href="https://www.dana.org" target="_blank" rel="noreferrer" class="riaura-footer-nav-link">
                                    <span>Dana Foundation</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <!-- Bottom Legal Tier -->
                <div class="riaura-footer-bottom">
                    <div>© 2026 RiAura · Beyond Awakening. All rights reserved.</div>
                    <div class="riaura-footer-legal-links">
                        <span class="riaura-footer-legal-link">Privacy Policy</span>
                        <span class="riaura-footer-legal-link">Terms of Scientific Use</span>
                        <span class="riaura-footer-legal-link">Accessibility (WCAG 2.1 AA)</span>
                        <span class="riaura-footer-legal-link">Medical Disclaimer</span>
                    </div>
                    <button class="riaura-back-to-top-btn" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" title="Back to top">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                            <polyline points="18 15 12 9 6 15"></polyline>
                        </svg>
                    </button>
                </div>
            </div>
        </footer>`;

html = html.substring(0, oldFooterStartIdx) + newFooterHtml + html.substring(oldFooterEndIdx + oldFooterEnd.length);
console.log('Replaced old footer with riaura-footer.');

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully saved index.html!');
