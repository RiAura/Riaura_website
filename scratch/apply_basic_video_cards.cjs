const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace the old reels styles with clean basic video card CSS
const oldCssStart = '/* ============================================================= */\n        /* RIAURA REELS MICRO-LEARNING SECTION                            */';
const oldCssEnd = '/* Fullscreen / Interactive Reel Player Modal */';

const newReelsCss = `/* ============================================================= */
        /* RIAURA REELS MICRO-LEARNING SECTION                            */
        /* ============================================================= */
        .riaura-reels-section {
            background: #FAFAFC;
            padding: 95px 5% 115px;
            border-top: 1px solid #E5E7EB;
            position: relative;
            box-sizing: border-box;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        }

        .reels-container {
            max-width: 1360px;
            margin: 0 auto;
        }

        .reels-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            margin-bottom: 26px;
            flex-wrap: wrap;
            gap: 20px;
        }

        .reels-header-left {
            max-width: 600px;
        }

        .reels-eyebrow {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.12em;
            color: #6B7280;
            text-transform: uppercase;
            display: block;
            margin-bottom: 8px;
        }

        .reels-main-title {
            font-size: clamp(32px, 3.8vw, 46px);
            font-weight: 600;
            color: #111827;
            letter-spacing: -0.025em;
            margin: 0;
            line-height: 1.15;
        }

        .reels-header-right {
            font-size: 15px;
            color: #4B5563;
            line-height: 1.5;
            max-width: 440px;
            text-align: right;
        }

        .reels-view-all-link {
            color: #0284C7;
            font-weight: 600;
            text-decoration: underline;
            text-underline-offset: 4px;
            cursor: pointer;
            white-space: nowrap;
            transition: color 0.15s ease;
        }

        .reels-view-all-link:hover {
            color: #0369A1;
        }

        /* Category Filter Pills */
        .reels-filter-row {
            display: flex;
            gap: 8px;
            margin-bottom: 34px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
            padding-bottom: 4px;
        }

        .reels-filter-row::-webkit-scrollbar {
            display: none;
        }

        .reel-filter-chip {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 7px 16px;
            border-radius: 20px;
            font-size: 12.5px;
            font-weight: 600;
            background: #FFFFFF;
            border: 1px solid #E5E7EB;
            color: #4B5563;
            cursor: pointer;
            white-space: nowrap;
            flex-shrink: 0;
            transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reel-filter-chip:hover {
            background: #F3F4F6;
            color: #111827;
        }

        .reel-filter-chip.active {
            background: #111827;
            color: #FFFFFF;
            border-color: #111827;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
        }

        /* Reels Grid */
        .reels-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
        }

        @media (max-width: 1080px) {
            .reels-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
            }

            .reels-header-right {
                text-align: left;
            }
        }

        @media (max-width: 620px) {
            .reels-grid {
                grid-template-columns: 1fr;
            }
        }

        /* Basic Video Card Component */
        .reel-card-item {
            display: flex;
            flex-direction: column;
            cursor: pointer;
            user-select: none;
            transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
        }

        .reel-card-item:hover {
            transform: translateY(-6px);
        }

        .reel-media-wrapper {
            position: relative;
            width: 100%;
            aspect-ratio: 9 / 16;
            border-radius: 20px;
            overflow: hidden;
            background: #090E18;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
            border: 1px solid rgba(0, 0, 0, 0.08);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reel-card-item:hover .reel-media-wrapper {
            box-shadow: 0 20px 42px rgba(0, 0, 0, 0.22);
            border-color: rgba(2, 132, 199, 0.35);
        }

        .reel-cover-img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
            transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reel-card-item:hover .reel-cover-img {
            transform: scale(1.04);
        }

        /* Subtle Gradient Vignette */
        .reel-gradient-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(180deg, rgba(9, 14, 24, 0.4) 0%, transparent 28%, transparent 68%, rgba(9, 14, 24, 0.6) 100%);
            pointer-events: none;
            z-index: 2;
        }

        /* Top Category Pill Badge */
        .reel-category-badge {
            position: absolute;
            top: 14px;
            left: 14px;
            background: rgba(15, 23, 42, 0.72);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 20px;
            padding: 4px 11px;
            font-size: 10.5px;
            font-weight: 700;
            letter-spacing: 0.06em;
            color: #FFFFFF;
            text-transform: uppercase;
            z-index: 4;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
        }

        /* Bottom Duration Badge */
        .reel-duration-badge {
            position: absolute;
            bottom: 14px;
            right: 14px;
            background: rgba(0, 0, 0, 0.75);
            backdrop-filter: blur(6px);
            -webkit-backdrop-filter: blur(6px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 6px;
            padding: 3px 8px;
            font-size: 11.5px;
            font-weight: 600;
            color: #FFFFFF;
            letter-spacing: 0.03em;
            z-index: 4;
            display: flex;
            align-items: center;
            gap: 4px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        /* Center Play Button Overlay */
        .reel-center-play {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 54px;
            height: 54px;
            border-radius: 50%;
            background: rgba(15, 23, 42, 0.65);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1.5px solid rgba(255, 255, 255, 0.35);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 4;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
            pointer-events: none;
        }

        .reel-card-item:hover .reel-center-play {
            transform: translate(-50%, -50%) scale(1.12);
            background: rgba(2, 132, 199, 0.9);
            border-color: rgba(255, 255, 255, 0.85);
            box-shadow: 0 10px 30px rgba(2, 132, 199, 0.5);
        }

        .reel-center-play svg {
            width: 20px;
            height: 20px;
            margin-left: 3px;
        }

        /* Card Info Below */
        .reel-card-info {
            padding-top: 14px;
        }

        .reel-title {
            font-size: 15.5px;
            font-weight: 600;
            color: #111827;
            margin: 0 0 6px 0;
            line-height: 1.35;
            transition: color 0.15s ease;
        }

        .reel-card-item:hover .reel-title {
            color: #0284C7;
        }

        .reel-meta-row {
            display: flex;
            align-items: center;
            gap: 7px;
            font-size: 13px;
            color: #4B5563;
            flex-wrap: wrap;
        }

        .reel-dot {
            width: 6.5px;
            height: 6.5px;
            border-radius: 50%;
            display: inline-block;
            flex-shrink: 0;
        }

        .reel-category {
            font-weight: 500;
            color: #374151;
        }

        .reel-duration {
            color: #6B7280;
            font-size: 12.5px;
            margin-left: 2px;
        }

        .reel-quiz-tag {
            color: #6B7280;
            font-size: 12px;
            margin-left: auto;
            font-weight: 500;
        }

        .reel-extra-line {
            font-size: 12px;
            color: #6B7280;
            margin-top: 2px;
        }

        `;

const cssIdxStart = html.indexOf(oldCssStart);
const cssIdxEnd = html.indexOf(oldCssEnd);

if (cssIdxStart === -1 || cssIdxEnd === -1) {
  console.error('Could not locate old CSS section!');
  process.exit(1);
}

html = html.substring(0, cssIdxStart) + newReelsCss + html.substring(cssIdxEnd);
console.log('Replaced reels CSS.');

// 2. Replace the HTML grid
const oldGridStart = '<div class="reels-grid" id="reels-grid-container">';
const oldGridEnd = '</div>\n\n                        </div>\n\n                        <!-- Interactive Reel Player Modal -->';

const gridIdxStart = html.indexOf(oldGridStart);
const gridIdxEnd = html.indexOf(oldGridEnd);

if (gridIdxStart === -1 || gridIdxEnd === -1) {
  console.error('Could not locate old reels grid!');
  process.exit(1);
}

const newGridHtml = `<div class="reels-grid" id="reels-grid-container">

                                <!-- Reel 1: The Papez circuit in 3D -->
                                <div class="reel-card-item" data-category="pathways" onclick="openReelModal(0)">
                                    <div class="reel-media-wrapper">
                                        <img src="/images/riaura/reels/reel_1_papez.png"
                                            alt="The Papez circuit in 3D" class="reel-cover-img" />
                                        <div class="reel-gradient-overlay"></div>
                                        <div class="reel-category-badge">Pathways</div>
                                        <div class="reel-center-play">
                                            <svg viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        </div>
                                        <div class="reel-duration-badge">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                            <span>0:33</span>
                                        </div>
                                    </div>

                                    <div class="reel-card-info">
                                        <h4 class="reel-title">The Papez circuit in 3D</h4>
                                        <div class="reel-meta-row">
                                            <span class="reel-dot" style="background: #F97316;"></span>
                                            <span class="reel-category">Pathways</span>
                                            <span class="reel-duration">0:33</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Reel 2: What's hiding in a brain MRI -->
                                <div class="reel-card-item" data-category="mri" onclick="openReelModal(1)">
                                    <div class="reel-media-wrapper">
                                        <img src="/images/riaura/reels/reel_2_mri.png"
                                            alt="What's hiding in a brain MRI" class="reel-cover-img" />
                                        <div class="reel-gradient-overlay"></div>
                                        <div class="reel-category-badge">Reading the MRI</div>
                                        <div class="reel-center-play">
                                            <svg viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        </div>
                                        <div class="reel-duration-badge">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                            <span>0:33</span>
                                        </div>
                                    </div>

                                    <div class="reel-card-info">
                                        <h4 class="reel-title">What's hiding in a brain MRI</h4>
                                        <div class="reel-meta-row">
                                            <span class="reel-dot" style="background: #94A3B8;"></span>
                                            <span class="reel-category">Reading the MRI</span>
                                            <span class="reel-duration">0:33</span>
                                        </div>
                                        <div class="reel-extra-line">7 T MRI, part 1</div>
                                    </div>
                                </div>

                                <!-- Reel 3: Name 5 deep brain structures -->
                                <div class="reel-card-item" data-category="nuclei" onclick="openReelModal(2)">
                                    <div class="reel-media-wrapper">
                                        <img src="/images/riaura/reels/reel_3_deep_nuclei.png"
                                            alt="Name 5 deep brain structures" class="reel-cover-img" />
                                        <div class="reel-gradient-overlay"></div>
                                        <div class="reel-category-badge">Deep Nuclei</div>
                                        <div class="reel-center-play">
                                            <svg viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        </div>
                                        <div class="reel-duration-badge">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                            <span>0:39</span>
                                        </div>
                                    </div>

                                    <div class="reel-card-info">
                                        <h4 class="reel-title">Name 5 deep brain structures</h4>
                                        <div class="reel-meta-row">
                                            <span class="reel-dot" style="background: #10B981;"></span>
                                            <span class="reel-category">Deep nuclei</span>
                                            <span class="reel-duration">0:39</span>
                                            <span class="reel-quiz-tag">Name it, quiz 1</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Reel 4: Name the 5 fluid spaces -->
                                <div class="reel-card-item" data-category="ventricles" onclick="openReelModal(3)">
                                    <div class="reel-media-wrapper">
                                        <img src="/images/riaura/reels/reel_4_fluid_spaces.png"
                                            alt="Name the 5 fluid spaces" class="reel-cover-img" />
                                        <div class="reel-gradient-overlay"></div>
                                        <div class="reel-category-badge">Ventricles</div>
                                        <div class="reel-center-play">
                                            <svg viewBox="0 0 24 24" fill="white">
                                                <polygon points="5 3 19 12 5 21 5 3" />
                                            </svg>
                                        </div>
                                        <div class="reel-duration-badge">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <polyline points="12 6 12 12 16 14"></polyline>
                                            </svg>
                                            <span>0:39</span>
                                        </div>
                                    </div>

                                    <div class="reel-card-info">
                                        <h4 class="reel-title">Name the 5 fluid spaces</h4>
                                        <div class="reel-meta-row">
                                            <span class="reel-dot" style="background: #06B6D4;"></span>
                                            <span class="reel-category">Ventricles</span>
                                            <span class="reel-duration">0:39</span>
                                            <span class="reel-quiz-tag">Name it, quiz 3</span>
                                        </div>
                                    </div>
                                </div>

                            </div>`;

html = html.substring(0, gridIdxStart) + newGridHtml + html.substring(gridIdxEnd);
console.log('Replaced reels grid HTML.');

// 3. Update REELS_DATA images to clean reel_X images and clean description in modal
html = html.replace(/img:\s*"\/images\/riaura\/reels\/video_dummy_1\.png"/g, 'img: "/images/riaura/reels/reel_1_papez.png"');
html = html.replace(/img:\s*"\/images\/riaura\/reels\/video_dummy_2\.png"/g, 'img: "/images/riaura/reels/reel_2_mri.png"');
html = html.replace(/img:\s*"\/images\/riaura\/reels\/video_dummy_3\.png"/g, 'img: "/images/riaura/reels/reel_3_deep_nuclei.png"');
html = html.replace(/img:\s*"\/images\/riaura\/reels\/video_dummy_4\.png"/g, 'img: "/images/riaura/reels/reel_4_fluid_spaces.png"');

// Clean modal desc
html = html.replace(
  "desc.innerHTML = '<span style=\"display:inline-block; margin-bottom:8px; padding:3px 10px; background:rgba(2, 132, 199, 0.2); border:1px solid rgba(2, 132, 199, 0.4); border-radius:6px; color:#38BDF8; font-size:11px; font-weight:700; letter-spacing:0.06em;\">' + reel.slotLabel + '</span><br>' + reel.desc;",
  "desc.innerHTML = '<span style=\"display:inline-block; margin-bottom:8px; padding:3px 10px; background:rgba(2, 132, 199, 0.2); border:1px solid rgba(2, 132, 199, 0.4); border-radius:6px; color:#38BDF8; font-size:11px; font-weight:700; letter-spacing:0.06em;\">' + reel.categoryLabel.toUpperCase() + ' · ' + reel.duration + '</span><br>' + reel.desc;"
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully updated index.html with clean Basic Video Cards!');
