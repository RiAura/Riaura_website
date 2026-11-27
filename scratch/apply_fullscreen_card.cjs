const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace Gallery CSS in index.html
const oldCssStart = '/* ============================================================= */\n        /* EDITORIAL BRAIN AGE GALLERY (EXACT ARCHED 5-CARD CAROUSEL)    */';
const oldCssEnd = '/* ============================================================= */\n        /* RIAURA REELS MICRO-LEARNING SECTION';

const cssStartIdx = html.indexOf(oldCssStart);
const cssEndIdx = html.indexOf(oldCssEnd);

if (cssStartIdx === -1 || cssEndIdx === -1) {
  console.error('Could not find CSS markers:', { cssStartIdx, cssEndIdx });
  process.exit(1);
}

const newGalleryCss = `/* ============================================================= */
        /* EDITORIAL BRAIN AGE GALLERY (FULL SCREEN ARCHED CAROUSEL)     */
        /* ============================================================= */
        .riaura-gallery-section {
            background: #F8F9FA;
            min-height: 100vh;
            width: 100%;
            padding: 35px clamp(20px, 3.5vw, 60px) 40px;
            border-top: 1px solid #EBECEF;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        /* Support Native Browser Fullscreen mode */
        .riaura-gallery-section:fullscreen,
        .riaura-gallery-section:-webkit-full-screen {
            background: #F8F9FA;
            padding: 40px clamp(24px, 4vw, 80px) 50px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .gallery-container {
            width: 100%;
            max-width: 100%;
            margin: 0 auto;
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        /* Editorial Header matching reference */
        .gallery-editorial-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 10px;
            flex-wrap: wrap;
            gap: 20px;
            padding: 0 10px;
        }

        .gallery-header-left {
            max-width: 540px;
        }

        .gallery-editorial-title {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(34px, 3.8vw, 48px);
            font-weight: 500;
            color: #111827;
            margin: 0 0 8px 0;
            line-height: 1.15;
            letter-spacing: -0.02em;
        }

        .gallery-editorial-desc {
            font-size: 14px;
            line-height: 1.6;
            color: #4B5563;
            margin: 0 0 10px 0;
            max-width: 480px;
            font-weight: 400;
        }

        .gallery-year-tag {
            font-size: 13px;
            font-weight: 600;
            letter-spacing: 0.05em;
            color: #111827;
            display: block;
        }

        .gallery-header-right {
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 12px;
        }

        .gallery-art-direction {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(24px, 2.6vw, 32px);
            font-weight: 400;
            color: #111827;
            letter-spacing: -0.01em;
            margin: 0;
        }

        /* Sleek Fullscreen Toggle Button */
        .gallery-fullscreen-btn {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            background: #FFFFFF;
            border: 1px solid #E5E7EB;
            color: #374151;
            padding: 7px 15px;
            border-radius: 9999px;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: 0.03em;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
            transition: all 0.2s ease;
        }

        .gallery-fullscreen-btn:hover {
            background: #111827;
            color: #FFFFFF;
            border-color: #111827;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
        }

        /* Expansive Full Screen 5-Card Parabolic Arch Stage */
        .gallery-arch-stage {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: clamp(16px, 3.2vw, 60px);
            padding: 20px 10px 35px;
            position: relative;
            flex: 1;
            width: 100%;
            box-sizing: border-box;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }

        .gallery-arch-stage::-webkit-scrollbar {
            display: none;
        }

        /* Clean White Photographic Card (Pure Square, No Text Clutter) */
        .gallery-photo-card {
            aspect-ratio: 1 / 1;
            border: clamp(4px, 0.4vw, 6px) solid #FFFFFF;
            border-radius: 2px;
            background: #FFFFFF;
            box-shadow: 0 18px 45px rgba(0, 0, 0, 0.12), 0 3px 10px rgba(0, 0, 0, 0.05);
            overflow: hidden;
            position: relative;
            cursor: pointer;
            flex-shrink: 0;
            transform-origin: center bottom;
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .gallery-photo-card:hover {
            box-shadow: 0 28px 65px rgba(0, 0, 0, 0.22);
        }

        /* 5 Exact Fixed Arch Geometry Slots (Expanded for Fullscreen) */
        .card-slot-1 {
            width: clamp(170px, 15vw, 250px);
            height: clamp(170px, 15vw, 250px);
            transform: rotate(-12deg) translateY(62px);
            z-index: 1;
        }

        .card-slot-2 {
            width: clamp(235px, 20vw, 330px);
            height: clamp(235px, 20vw, 330px);
            transform: rotate(-6deg) translateY(24px);
            z-index: 2;
        }

        .card-slot-3 {
            width: clamp(340px, 28vw, 470px);
            height: clamp(340px, 28vw, 470px);
            transform: rotate(0deg) translateY(-22px);
            z-index: 5;
            box-shadow: 0 30px 75px rgba(0, 0, 0, 0.20), 0 6px 18px rgba(0, 0, 0, 0.08);
        }

        .card-slot-4 {
            width: clamp(235px, 20vw, 330px);
            height: clamp(235px, 20vw, 330px);
            transform: rotate(6deg) translateY(24px);
            z-index: 2;
        }

        .card-slot-5 {
            width: clamp(170px, 15vw, 250px);
            height: clamp(170px, 15vw, 250px);
            transform: rotate(12deg) translateY(62px);
            z-index: 1;
        }

        .gallery-card-inner-photo {
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 55%, #E2E8F0 100%);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
        }

        .gallery-card-brain-img {
            width: 80%;
            height: 80%;
            object-fit: contain;
            filter: drop-shadow(0 14px 24px rgba(0, 0, 0, 0.18));
            transition: opacity 0.35s ease, transform 0.35s ease;
            pointer-events: none;
        }

        .gallery-card-shadow {
            width: 55%;
            height: 6px;
            background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.22) 0%, transparent 70%);
            border-radius: 50%;
            margin-top: 2px;
            pointer-events: none;
        }

        /* Expand Icon on Center Hero Card */
        .card-slot-3 .gallery-card-inner-photo::after {
            content: '⛶ Fullscreen Specimen';
            position: absolute;
            bottom: 14px;
            background: rgba(17, 24, 39, 0.85);
            backdrop-filter: blur(8px);
            color: #FFFFFF;
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.04em;
            padding: 5px 12px;
            border-radius: 9999px;
            opacity: 0;
            transform: translateY(6px);
            transition: all 0.25s ease;
            pointer-events: none;
        }

        .card-slot-3:hover .gallery-card-inner-photo::after {
            opacity: 1;
            transform: translateY(0);
        }

        /* Interactive Age Progress Bar / Slider Controller */
        .gallery-controls-wrap {
            max-width: 800px;
            width: 100%;
            margin: 10px auto 0;
            background: #FFFFFF;
            border: 1px solid #E5E7EB;
            border-radius: 20px;
            padding: 18px 32px 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
            box-sizing: border-box;
            z-index: 10;
        }

        .gallery-pills-row {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 16px;
            flex-wrap: wrap;
        }

        .gallery-stage-pill {
            padding: 7px 18px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
            background: #F3F4F6;
            border: 1px solid transparent;
            color: #4B5563;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gallery-stage-pill:hover {
            background: #E5E7EB;
            color: #111827;
        }

        .gallery-stage-pill.active {
            background: #111827;
            color: #FFFFFF;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .gallery-slider-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }

        .gallery-slider-label {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.1em;
            color: #6B7280;
            text-transform: uppercase;
        }

        .gallery-slider-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .gallery-age-badge {
            background: #111827;
            color: #FFFFFF;
            font-size: 12px;
            font-weight: 700;
            padding: 3px 10px;
            border-radius: 6px;
            letter-spacing: 0.04em;
        }

        .gallery-stage-desc-badge {
            font-size: 12.5px;
            font-weight: 600;
            color: #0284C7;
        }

        .gallery-range-slider {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 6px;
            border-radius: 6px;
            background: #E5E7EB;
            outline: none;
            cursor: pointer;
            transition: background 0.2s;
        }

        .gallery-range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #111827;
            border: 3px solid #FFFFFF;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
            cursor: grab;
            transition: transform 0.15s, background 0.15s;
        }

        .gallery-range-slider::-webkit-slider-thumb:active {
            cursor: grabbing;
            transform: scale(1.2);
            background: #0284C7;
        }

        .gallery-ticks-row {
            display: flex;
            justify-content: space-between;
            margin-top: 8px;
            font-size: 11px;
            color: #9CA3AF;
            font-weight: 500;
        }

        /* Fullscreen Specimen Modal / Lightbox */
        .gallery-lightbox-modal {
            position: fixed;
            inset: 0;
            background: rgba(10, 15, 29, 0.88);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            z-index: 99999;
            display: none;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .gallery-lightbox-modal.active {
            display: flex;
            opacity: 1;
        }

        .gallery-lightbox-card {
            width: clamp(380px, 50vw, 720px);
            aspect-ratio: 1 / 1;
            background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F8FAFC 55%, #EDF2F7 100%);
            border: 8px solid #FFFFFF;
            border-radius: 6px;
            box-shadow: 0 35px 90px rgba(0, 0, 0, 0.45);
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 30px;
            box-sizing: border-box;
            animation: galleryLightboxZoom 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes galleryLightboxZoom {
            from { transform: scale(0.85); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }

        .gallery-lightbox-img {
            max-width: 80%;
            max-height: 72%;
            object-fit: contain;
            filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.22));
        }

        .gallery-lightbox-meta {
            position: absolute;
            bottom: 24px;
            text-align: center;
            left: 20px;
            right: 20px;
        }

        .gallery-lightbox-title {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 24px;
            color: #111827;
            margin: 0 0 4px;
            font-weight: 600;
        }

        .gallery-lightbox-desc {
            font-size: 14px;
            color: #4B5563;
            margin: 0;
        }

        .gallery-lightbox-close {
            position: absolute;
            top: 24px;
            right: 28px;
            width: 44px;
            height: 44px;
            background: rgba(255, 255, 255, 0.15);
            border: 1px solid rgba(255, 255, 255, 0.25);
            color: #FFFFFF;
            border-radius: 50%;
            font-size: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .gallery-lightbox-close:hover {
            background: #FFFFFF;
            color: #111827;
        }

        `;

html = html.substring(0, cssStartIdx) + newGalleryCss + html.substring(cssEndIdx);
console.log('Replaced Gallery CSS successfully.');

// 2. Replace Gallery Section HTML
const secStartTag = '<section id="brain-gallery-section" class="riaura-gallery-section">';
const reelsStartTag = '<section id="brain-reels-section"';

const secStartIdx = html.indexOf(secStartTag);
const reelsIdx = html.indexOf(reelsStartTag, secStartIdx);
const secEndIdx = html.lastIndexOf('</section>', reelsIdx);

if (secStartIdx === -1 || secEndIdx === -1) {
  console.error('Could not find section indices in index.html');
  process.exit(1);
}

const newGalleryHtml = `<section id="brain-gallery-section" class="riaura-gallery-section">
                        <div class="gallery-container">

                            <!-- Top Editorial Header matching reference -->
                            <div class="gallery-editorial-header">
                                <div class="gallery-header-left">
                                    <h2 class="gallery-editorial-title">Halden Studio</h2>
                                    <p class="gallery-editorial-desc">A quiet, editorial system for an architecture practice. Restrained type, generous margins, and photography that carries the weight.</p>
                                    <span class="gallery-year-tag">2025</span>
                                </div>
                                <div class="gallery-header-right">
                                    <span class="gallery-art-direction">Art Direction</span>
                                    <button class="gallery-fullscreen-btn" onclick="toggleGalleryFullscreen()" title="Toggle Full Screen Exhibition">
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                                        </svg>
                                        <span id="gallery-fs-text">Full Screen</span>
                                    </button>
                                </div>
                            </div>

                            <!-- 5 Arched Cards (Full Screen Dynamic Slot Arch) -->
                            <div class="gallery-arch-stage" id="gallery-arch-stage">
                                <div class="gallery-photo-card card-slot-1" id="gallery-slot-0" onclick="onGallerySlotClick(0)" title="Child Brain">
                                    <div class="gallery-card-inner-photo">
                                        <img class="gallery-card-brain-img" id="gallery-img-slot-0" src="/images/riaura/brain_age_child.png" alt="Child Brain" />
                                        <div class="gallery-card-shadow"></div>
                                    </div>
                                </div>
                                <div class="gallery-photo-card card-slot-2" id="gallery-slot-1" onclick="onGallerySlotClick(1)" title="Youth Brain">
                                    <div class="gallery-card-inner-photo">
                                        <img class="gallery-card-brain-img" id="gallery-img-slot-1" src="/images/riaura/brain_age_youth.png" alt="Youth Brain" />
                                        <div class="gallery-card-shadow"></div>
                                    </div>
                                </div>
                                <div class="gallery-photo-card card-slot-3" id="gallery-slot-2" onclick="onGallerySlotClick(2)" title="Adult Brain · Click to Inspect Fullscreen">
                                    <div class="gallery-card-inner-photo">
                                        <img class="gallery-card-brain-img" id="gallery-img-slot-2" src="/images/riaura/brain_age_adult.png" alt="Adult Brain" />
                                        <div class="gallery-card-shadow"></div>
                                    </div>
                                </div>
                                <div class="gallery-photo-card card-slot-4" id="gallery-slot-3" onclick="onGallerySlotClick(3)" title="Senior Brain">
                                    <div class="gallery-card-inner-photo">
                                        <img class="gallery-card-brain-img" id="gallery-img-slot-3" src="/images/riaura/brain_age_senior.png" alt="Senior Brain" />
                                        <div class="gallery-card-shadow"></div>
                                    </div>
                                </div>
                                <div class="gallery-photo-card card-slot-5" id="gallery-slot-4" onclick="onGallerySlotClick(4)" title="Infant Brain">
                                    <div class="gallery-card-inner-photo">
                                        <img class="gallery-card-brain-img" id="gallery-img-slot-4" src="/images/riaura/brain_age_infant.png" alt="Infant Brain" />
                                        <div class="gallery-card-shadow"></div>
                                    </div>
                                </div>
                            </div>

                            <!-- Integrated Age Progress Bar & Stage Switcher -->
                            <div class="gallery-controls-wrap">
                                <!-- Stage Category Pills -->
                                <div class="gallery-pills-row" id="gallery-pills-group">
                                    <button class="gallery-stage-pill" data-stage="infant" onclick="setGalleryStage('infant', 1)">Infant (0–2)</button>
                                    <button class="gallery-stage-pill" data-stage="child" onclick="setGalleryStage('child', 6)">Child (3–9)</button>
                                    <button class="gallery-stage-pill" data-stage="youth" onclick="setGalleryStage('youth', 18)">Youth (10–24)</button>
                                    <button class="gallery-stage-pill active" data-stage="adult" onclick="setGalleryStage('adult', 25)">Adult (25–59)</button>
                                    <button class="gallery-stage-pill" data-stage="senior" onclick="setGalleryStage('senior', 65)">Senior (60+)</button>
                                </div>

                                <!-- Age Slider Scrubber -->
                                <div class="gallery-slider-widget">
                                    <div class="gallery-slider-header">
                                        <span class="gallery-slider-label">AGE PROGRESS BAR</span>
                                        <div class="gallery-slider-badge">
                                            <span class="gallery-age-badge"><strong id="gallery-age-number">25</strong> YRS</span>
                                            <span id="gallery-stage-desc" class="gallery-stage-desc-badge">Peak Structural Adulthood</span>
                                        </div>
                                    </div>
                                    <input type="range" id="gallery-range-input" class="gallery-range-slider" min="0" max="80" value="25" step="1"
                                        oninput="onGallerySliderChange(this.value)" />
                                    <div class="gallery-ticks-row">
                                        <span>0 (Birth)</span>
                                        <span>10 (Child)</span>
                                        <span>25 (Peak Adulthood)</span>
                                        <span>50</span>
                                        <span>80+ (Senior)</span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </section>

                    <!-- Fullscreen Specimen Lightbox Modal -->
                    <div id="gallery-lightbox-modal" class="gallery-lightbox-modal" onclick="closeCardLightbox()">
                        <button class="gallery-lightbox-close" onclick="closeCardLightbox()" title="Close (Esc)">✕</button>
                        <div class="gallery-lightbox-card" onclick="event.stopPropagation()">
                            <img id="gallery-lightbox-img" src="/images/riaura/brain_age_adult.png" alt="Brain Specimen Fullscreen" class="gallery-lightbox-img" />
                            <div class="gallery-lightbox-meta">
                                <h3 id="gallery-lightbox-title" class="gallery-lightbox-title">Adult Brain Specimen (25 YRS)</h3>
                                <p id="gallery-lightbox-desc" class="gallery-lightbox-desc">Peak Structural Adulthood</p>
                            </div>
                        </div>
                    </div>`;

html = html.substring(0, secStartIdx) + newGalleryHtml + html.substring(secEndIdx + 10);
console.log('Replaced Gallery HTML successfully.');

// 3. Update Gallery JavaScript for Fullscreen & Lightbox
const jsStartTag = 'function onGallerySlotClick(slotIdx) {';
const jsIdx = html.indexOf(jsStartTag);

if (jsIdx !== -1) {
  const newJsSnippet = `function toggleGalleryFullscreen() {
                            const sec = document.getElementById('brain-gallery-section');
                            const fsText = document.getElementById('gallery-fs-text');
                            if (!document.fullscreenElement && !document.webkitFullscreenElement) {
                                if (sec.requestFullscreen) {
                                    sec.requestFullscreen();
                                } else if (sec.webkitRequestFullscreen) {
                                    sec.webkitRequestFullscreen();
                                }
                                if (fsText) fsText.innerText = 'Exit Full Screen';
                            } else {
                                if (document.exitFullscreen) {
                                    document.exitFullscreen();
                                } else if (document.webkitExitFullscreen) {
                                    document.webkitExitFullscreen();
                                }
                                if (fsText) fsText.innerText = 'Full Screen';
                            }
                        }

                        document.addEventListener('fullscreenchange', () => {
                            const fsText = document.getElementById('gallery-fs-text');
                            if (!document.fullscreenElement && fsText) {
                                fsText.innerText = 'Full Screen';
                            }
                        });

                        function openCardLightbox(stage) {
                            const modal = document.getElementById('gallery-lightbox-modal');
                            const img = document.getElementById('gallery-lightbox-img');
                            const title = document.getElementById('gallery-lightbox-title');
                            const desc = document.getElementById('gallery-lightbox-desc');
                            const stData = stage || GALLERY_STAGES[activeGalleryStageIdx] || GALLERY_STAGES[3];
                            if (modal && img && title && desc && stData) {
                                img.src = stData.img;
                                title.innerText = stData.label + ' Brain Specimen (' + stData.age + ' YRS)';
                                desc.innerText = stData.desc;
                                modal.classList.add('active');
                            }
                        }

                        function closeCardLightbox() {
                            const modal = document.getElementById('gallery-lightbox-modal');
                            if (modal) modal.classList.remove('active');
                        }

                        document.addEventListener('keydown', (e) => {
                            if (e.key === 'Escape') closeCardLightbox();
                        });

                        function onGallerySlotClick(slotIdx) {
                            if (gallerySlotMapping[slotIdx] !== undefined) {
                                const targetStageIdx = gallerySlotMapping[slotIdx];
                                const targetStage = GALLERY_STAGES[targetStageIdx];
                                // If already the center hero card, clicking opens the full-screen lightbox specimen view!
                                if (slotIdx === 2) {
                                    openCardLightbox(targetStage);
                                } else {
                                    setGalleryStage(targetStage.id, targetStage.age);
                                }
                            }
                        }`;

  // Find end of onGallerySlotClick
  const endSlotClickIdx = html.indexOf('function setGalleryStage(', jsIdx);
  if (endSlotClickIdx !== -1) {
    html = html.substring(0, jsIdx) + newJsSnippet + '\n\n                        ' + html.substring(endSlotClickIdx);
    console.log('Replaced onGallerySlotClick with fullscreen & lightbox handlers.');
  }
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully written index.html with Full Screen support!');
