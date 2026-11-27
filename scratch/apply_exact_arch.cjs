const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Replace Gallery CSS
const oldCssStart = '/* ============================================================= */\n        /* EDITORIAL BRAIN AGE GALLERY (ARCHED CARDS & PROGRESS BAR)      */';
const oldCssEnd = '/* ============================================================= */\n        /* RIAURA REELS MICRO-LEARNING SECTION';

const newGalleryCss = `/* ============================================================= */
        /* EDITORIAL BRAIN AGE GALLERY (EXACT ARCHED 5-CARD CAROUSEL)    */
        /* ============================================================= */
        .riaura-gallery-section {
            background: #F8F9FA;
            padding: 95px 5% 115px;
            border-top: 1px solid #EBECEF;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .gallery-container {
            max-width: 1360px;
            margin: 0 auto;
        }

        /* Editorial Header matching reference */
        .gallery-editorial-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 35px;
            flex-wrap: wrap;
            gap: 24px;
        }

        .gallery-header-left {
            max-width: 540px;
        }

        .gallery-editorial-title {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(34px, 3.8vw, 46px);
            font-weight: 500;
            color: #111827;
            margin: 0 0 12px 0;
            line-height: 1.15;
            letter-spacing: -0.02em;
        }

        .gallery-editorial-desc {
            font-size: 14px;
            line-height: 1.6;
            color: #4B5563;
            margin: 0 0 14px 0;
            max-width: 460px;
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
            text-align: right;
        }

        .gallery-art-direction {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(24px, 2.6vw, 32px);
            font-weight: 400;
            color: #111827;
            letter-spacing: -0.01em;
            margin: 0;
        }

        /* Exact 5-Card Parabolic Arch Stage matching reference */
        .gallery-arch-stage {
            display: flex;
            justify-content: center;
            align-items: flex-end;
            gap: clamp(14px, 2.5vw, 36px);
            padding: 35px 10px 55px;
            position: relative;
            min-height: 380px;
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
            border: 5px solid #FFFFFF;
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
            box-shadow: 0 24px 55px rgba(0, 0, 0, 0.20);
        }

        /* 5 Exact Fixed Arch Geometry Slots */
        .card-slot-1 {
            width: clamp(155px, 13vw, 185px);
            height: clamp(155px, 13vw, 185px);
            transform: rotate(-12deg) translateY(52px);
            z-index: 1;
        }

        .card-slot-2 {
            width: clamp(210px, 17vw, 245px);
            height: clamp(210px, 17vw, 245px);
            transform: rotate(-6deg) translateY(20px);
            z-index: 2;
        }

        .card-slot-3 {
            width: clamp(300px, 25vw, 360px);
            height: clamp(300px, 25vw, 360px);
            transform: rotate(0deg) translateY(-12px);
            z-index: 5;
            box-shadow: 0 24px 55px rgba(0, 0, 0, 0.18), 0 4px 14px rgba(0, 0, 0, 0.08);
        }

        .card-slot-4 {
            width: clamp(210px, 17vw, 245px);
            height: clamp(210px, 17vw, 245px);
            transform: rotate(6deg) translateY(20px);
            z-index: 2;
        }

        .card-slot-5 {
            width: clamp(155px, 13vw, 185px);
            height: clamp(155px, 13vw, 185px);
            transform: rotate(12deg) translateY(52px);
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
            width: 78%;
            height: 78%;
            object-fit: contain;
            filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.18));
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

        /* Interactive Age Progress Bar / Slider Controller */
        .gallery-controls-wrap {
            max-width: 760px;
            margin: 25px auto 0;
            background: #FFFFFF;
            border: 1px solid #E5E7EB;
            border-radius: 20px;
            padding: 22px 32px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        }

        .gallery-pills-row {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 20px;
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
            margin-bottom: 12px;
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

        `;

const cssIdxStart = html.indexOf(oldCssStart);
const cssIdxEnd = html.indexOf(oldCssEnd);
if (cssIdxStart !== -1 && cssIdxEnd !== -1) {
  html = html.substring(0, cssIdxStart) + newGalleryCss + html.substring(cssIdxEnd);
  console.log('Replaced gallery CSS.');
}

// 2. Replace Gallery Section HTML
const sectionStart = '<section id="brain-gallery-section" class="riaura-gallery-section">';
const sectionEnd = '</section>\n\n                    <!-- ============================================================= -->\n                    <!-- SECTION 4: LEARN WITH THE REELS';

const secIdxStart = html.indexOf(sectionStart);
const secIdxEnd = html.indexOf(sectionEnd);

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
                                </div>
                            </div>

                            <!-- 5 Arched Cards (Fixed Slot Positions 1..5) -->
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
                                <div class="gallery-photo-card card-slot-3" id="gallery-slot-2" onclick="onGallerySlotClick(2)" title="Adult Brain">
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
                                <div class="gallery-pills-row" id="gallery-pills-group">
                                    <button class="gallery-stage-pill" data-stage="infant" onclick="setGalleryStage('infant', 1)">Infant (0–2)</button>
                                    <button class="gallery-stage-pill" data-stage="child" onclick="setGalleryStage('child', 6)">Child (3–9)</button>
                                    <button class="gallery-stage-pill" data-stage="youth" onclick="setGalleryStage('youth', 18)">Youth (10–24)</button>
                                    <button class="gallery-stage-pill active" data-stage="adult" onclick="setGalleryStage('adult', 25)">Adult (25–59)</button>
                                    <button class="gallery-stage-pill" data-stage="senior" onclick="setGalleryStage('senior', 65)">Senior (60+)</button>
                                </div>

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
                    </section>`;

if (secIdxStart !== -1 && secIdxEnd !== -1) {
  html = html.substring(0, secIdxStart) + newGalleryHtml + html.substring(secIdxEnd + '</section>'.length);
  console.log('Replaced gallery HTML.');
}

// 3. Update Gallery JavaScript
const oldScriptStart = '// Synchronized Gallery Stage Controller';
const oldScriptEnd = 'function setAgeStage(stageId, manualAge, skipGallerySync) {';

const newGalleryScript = `// Synchronized Gallery Stage Controller
                        const GALLERY_STAGES = [
                            { id: 'infant', label: 'Infant', age: 1, desc: 'Early Synaptogenesis & Plasticity', img: '/images/riaura/brain_age_infant.png' },
                            { id: 'child', label: 'Child', age: 6, desc: 'Language & Sensorimotor Expansion', img: '/images/riaura/brain_age_child.png' },
                            { id: 'youth', label: 'Youth', age: 18, desc: 'Frontal Myelination & Pruning', img: '/images/riaura/brain_age_youth.png' },
                            { id: 'adult', label: 'Adult', age: 25, desc: 'Peak Structural Adulthood', img: '/images/riaura/brain_age_adult.png' },
                            { id: 'senior', label: 'Senior', age: 65, desc: 'Adaptive Plasticity & Resilience', img: '/images/riaura/brain_age_senior.png' }
                        ];

                        let activeGalleryStageIdx = 3; // Adult default
                        let gallerySlotMapping = [];

                        function updateGalleryArch(centerStageIdx) {
                            activeGalleryStageIdx = centerStageIdx;
                            const n = GALLERY_STAGES.length;
                            const offsets = [-2, -1, 0, 1, 2];
                            gallerySlotMapping = offsets.map(off => (centerStageIdx + off + n * 10) % n);

                            offsets.forEach((off, slotIdx) => {
                                const stageIdx = gallerySlotMapping[slotIdx];
                                const stageData = GALLERY_STAGES[stageIdx];
                                const imgEl = document.getElementById('gallery-img-slot-' + slotIdx);
                                const slotEl = document.getElementById('gallery-slot-' + slotIdx);
                                if (imgEl && stageData) {
                                    imgEl.src = stageData.img;
                                    imgEl.alt = stageData.label + ' Brain';
                                }
                                if (slotEl && stageData) {
                                    slotEl.title = stageData.label + ' (' + stageData.age + ' Yrs)';
                                }
                            });
                        }

                        function onGallerySlotClick(slotIdx) {
                            if (gallerySlotMapping[slotIdx] !== undefined) {
                                const targetStageIdx = gallerySlotMapping[slotIdx];
                                const targetStage = GALLERY_STAGES[targetStageIdx];
                                setGalleryStage(targetStage.id, targetStage.age);
                            }
                        }

                        function setGalleryStage(stageId, manualAge, skipLifespanSync) {
                            const stageIdx = GALLERY_STAGES.findIndex(s => s.id === stageId);
                            if (stageIdx === -1) return;
                            const stageData = GALLERY_STAGES[stageIdx];
                            const exactAge = (typeof manualAge === 'number') ? manualAge : stageData.age;

                            // 1. Update Arch Cards so selected stage is in the Center Hero Slot (Slot 2)
                            updateGalleryArch(stageIdx);

                            // 2. Update Gallery Stage Pills
                            document.querySelectorAll('.gallery-stage-pill').forEach(pill => {
                                pill.classList.toggle('active', pill.dataset.stage === stageId);
                            });

                            // 3. Update Gallery Slider & Display
                            const gSlider = document.getElementById('gallery-range-input');
                            if (gSlider) gSlider.value = exactAge;
                            const gAgeNum = document.getElementById('gallery-age-number');
                            if (gAgeNum) gAgeNum.innerText = exactAge;
                            const gDesc = document.getElementById('gallery-stage-desc');
                            if (gDesc) gDesc.innerText = stageData.desc;

                            // 4. Sync with upper Lifespan section
                            if (!skipLifespanSync && typeof setAgeStage === 'function' && currentAgeStage !== stageId) {
                                setAgeStage(stageId, exactAge, true);
                            }
                        }

                        function onGallerySliderChange(val) {
                            const age = parseInt(val, 10);
                            let stage = 'adult';
                            if (age <= 2) stage = 'infant';
                            else if (age <= 9) stage = 'child';
                            else if (age <= 24) stage = 'youth';
                            else if (age <= 59) stage = 'adult';
                            else stage = 'senior';

                            setGalleryStage(stage, age);
                        }

                        // Initialize arch mapping on page load
                        setTimeout(() => { updateGalleryArch(3); }, 50);
`;

const scIdxStart = html.indexOf(oldScriptStart);
const scIdxEnd = html.indexOf(oldScriptEnd);
if (scIdxStart !== -1 && scIdxEnd !== -1) {
  html = html.substring(0, scIdxStart) + newGalleryScript + '\n                        ' + html.substring(scIdxEnd);
  console.log('Replaced gallery script.');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully updated index.html with exact arch gallery!');
