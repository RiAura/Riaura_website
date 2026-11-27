const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Add Google Font for Playfair Display & Instrument Serif if not already present
if (!html.includes('Playfair+Display')) {
  html = html.replace(
    "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');",
    "@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Instrument+Serif:ital@0;1&display=swap');"
  );
  console.log('Added Google Fonts for Playfair Display & Instrument Serif.');
}

// 2. Add Gallery CSS right before reels CSS
const reelsCssMarker = '/* ============================================================= */\n        /* RIAURA REELS MICRO-LEARNING SECTION                            */';

const galleryCss = `/* ============================================================= */
        /* EDITORIAL BRAIN AGE GALLERY (ARCHED CARDS & PROGRESS BAR)      */
        /* ============================================================= */
        .riaura-gallery-section {
            background: #F9F9FB;
            padding: 105px 5% 120px;
            border-top: 1px solid #EBECEF;
            position: relative;
            box-sizing: border-box;
            overflow: hidden;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }

        .gallery-container {
            max-width: 1400px;
            margin: 0 auto;
        }

        /* Editorial Header matching uploaded image */
        .gallery-editorial-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 50px;
            flex-wrap: wrap;
            gap: 24px;
        }

        .gallery-header-left {
            max-width: 560px;
        }

        .gallery-editorial-title {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(34px, 3.8vw, 48px);
            font-weight: 500;
            color: #111827;
            margin: 0 0 14px 0;
            line-height: 1.15;
            letter-spacing: -0.02em;
        }

        .gallery-editorial-desc {
            font-size: 14.5px;
            line-height: 1.6;
            color: #4B5563;
            margin: 0 0 16px 0;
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
            text-align: right;
        }

        .gallery-art-direction {
            font-family: 'Playfair Display', 'Instrument Serif', Georgia, serif;
            font-size: clamp(24px, 2.6vw, 34px);
            font-weight: 400;
            color: #111827;
            letter-spacing: -0.01em;
            margin: 0;
        }

        /* Arched / Curved 5-Card Fan Stage */
        .gallery-fan-stage {
            display: flex;
            justify-content: center;
            align-items: flex-end;
            gap: clamp(10px, 2.2vw, 32px);
            padding: 40px 10px 55px;
            position: relative;
            min-height: 380px;
            perspective: 1200px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
        }

        .gallery-fan-stage::-webkit-scrollbar {
            display: none;
        }

        /* Individual Polaroid / Photo Frame Card */
        .gallery-photo-card {
            background: #FFFFFF;
            padding: 12px 12px 18px 12px;
            border-radius: 4px;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.10), 0 3px 10px rgba(0, 0, 0, 0.04);
            width: clamp(200px, 16vw, 270px);
            aspect-ratio: 1 / 1.05;
            flex-shrink: 0;
            cursor: pointer;
            user-select: none;
            transform-origin: center bottom;
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
            border: 1px solid rgba(0, 0, 0, 0.06);
            display: flex;
            flex-direction: column;
        }

        /* Arched Default Transforms */
        .gallery-photo-card[data-stage="infant"] {
            transform: rotate(-9deg) translateY(38px) scale(0.88);
            z-index: 1;
        }

        .gallery-photo-card[data-stage="child"] {
            transform: rotate(-4.5deg) translateY(14px) scale(0.95);
            z-index: 2;
        }

        .gallery-photo-card[data-stage="youth"] {
            transform: rotate(-1deg) translateY(-4px) scale(1.02);
            z-index: 3;
        }

        .gallery-photo-card[data-stage="adult"] {
            transform: rotate(3.5deg) translateY(14px) scale(0.95);
            z-index: 2;
        }

        .gallery-photo-card[data-stage="senior"] {
            transform: rotate(8.5deg) translateY(38px) scale(0.88);
            z-index: 1;
        }

        /* Active Highlight / Focus on Selected Stage */
        .gallery-photo-card.active {
            transform: rotate(0deg) translateY(-22px) scale(1.15) !important;
            z-index: 10 !important;
            box-shadow: 0 28px 65px rgba(0, 0, 0, 0.22), 0 6px 18px rgba(0, 0, 0, 0.08);
            border-color: rgba(2, 132, 199, 0.4);
        }

        .gallery-photo-card:hover:not(.active) {
            transform: translateY(-8px) scale(1.04) !important;
            z-index: 8 !important;
            box-shadow: 0 22px 50px rgba(0, 0, 0, 0.16);
        }

        /* Inner Specimen Photo Stage */
        .gallery-card-inner {
            width: 100%;
            flex: 1;
            background: radial-gradient(circle at 50% 45%, #F8FAFC 0%, #E2E8F0 100%);
            border-radius: 2px;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 10px;
            box-sizing: border-box;
        }

        .gallery-brain-img {
            height: 72%;
            width: auto;
            max-width: 88%;
            object-fit: contain;
            filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.16));
            transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            pointer-events: none;
        }

        .gallery-brain-shadow {
            width: 60%;
            height: 7px;
            background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.25) 0%, transparent 70%);
            border-radius: 50%;
            margin-top: 2px;
        }

        /* Card Caption matching minimal editorial feel */
        .gallery-card-caption {
            padding-top: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .gallery-card-title {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.08em;
            color: #1E293B;
            text-transform: uppercase;
        }

        .gallery-card-range {
            font-size: 10.5px;
            font-weight: 500;
            color: #64748B;
        }

        /* Interactive Age Progress Bar / Slider Controller */
        .gallery-controls-wrap {
            max-width: 780px;
            margin: 35px auto 0;
            background: #FFFFFF;
            border: 1px solid #E5E7EB;
            border-radius: 20px;
            padding: 24px 32px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
        }

        .gallery-pills-row {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-bottom: 22px;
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

if (!html.includes('.riaura-gallery-section')) {
  html = html.replace(reelsCssMarker, galleryCss + '\n\n        ' + reelsCssMarker);
  console.log('Added Gallery CSS.');
}

// 3. Insert Gallery Section HTML right below #brain-lifespan-section
const lifespanMarker = 'id="brain-lifespan-section"';
const lifespanEndIdx = html.indexOf('</section>', html.indexOf(lifespanMarker)) + '</section>'.length;

const galleryHtml = `

                    <!-- ============================================================= -->
                    <!-- EDITORIAL BRAIN AGE GALLERY (ARCHED CARDS & AGE CONTROLS)     -->
                    <!-- ============================================================= -->
                    <section id="brain-gallery-section" class="riaura-gallery-section">
                        <div class="gallery-container">

                            <!-- Top Editorial Header matching user image -->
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

                            <!-- 5 Arched Photo Cards (Infant, Child, Youth, Adult, Senior) -->
                            <div class="gallery-fan-stage" id="gallery-fan-stage">

                                <!-- Card 1: Infant (0–2 Yrs) -->
                                <div class="gallery-photo-card" data-stage="infant" onclick="setGalleryStage('infant', 1)" title="Infant (0–2 Years)">
                                    <div class="gallery-card-inner">
                                        <img src="/images/riaura/brain_age_infant.png" alt="Infant Brain" class="gallery-brain-img" />
                                        <div class="gallery-brain-shadow"></div>
                                    </div>
                                    <div class="gallery-card-caption">
                                        <span class="gallery-card-title">Infant</span>
                                        <span class="gallery-card-range">0–2 YRS</span>
                                    </div>
                                </div>

                                <!-- Card 2: Child (3–9 Yrs) -->
                                <div class="gallery-photo-card" data-stage="child" onclick="setGalleryStage('child', 6)" title="Child (3–9 Years)">
                                    <div class="gallery-card-inner">
                                        <img src="/images/riaura/brain_age_child.png" alt="Child Brain" class="gallery-brain-img" />
                                        <div class="gallery-brain-shadow"></div>
                                    </div>
                                    <div class="gallery-card-caption">
                                        <span class="gallery-card-title">Child</span>
                                        <span class="gallery-card-range">3–9 YRS</span>
                                    </div>
                                </div>

                                <!-- Card 3: Youth (10–24 Yrs) -->
                                <div class="gallery-photo-card" data-stage="youth" onclick="setGalleryStage('youth', 18)" title="Youth (10–24 Years)">
                                    <div class="gallery-card-inner">
                                        <img src="/images/riaura/brain_age_youth.png" alt="Youth Brain" class="gallery-brain-img" />
                                        <div class="gallery-brain-shadow"></div>
                                    </div>
                                    <div class="gallery-card-caption">
                                        <span class="gallery-card-title">Youth</span>
                                        <span class="gallery-card-range">10–24 YRS</span>
                                    </div>
                                </div>

                                <!-- Card 4: Adult (25–59 Yrs) - Default Active -->
                                <div class="gallery-photo-card active" data-stage="adult" onclick="setGalleryStage('adult', 25)" title="Adult (25–59 Years)">
                                    <div class="gallery-card-inner">
                                        <img src="/images/riaura/brain_age_adult.png" alt="Adult Brain" class="gallery-brain-img" />
                                        <div class="gallery-brain-shadow"></div>
                                    </div>
                                    <div class="gallery-card-caption">
                                        <span class="gallery-card-title">Adult</span>
                                        <span class="gallery-card-range">25–59 YRS</span>
                                    </div>
                                </div>

                                <!-- Card 5: Senior (60+ Yrs) -->
                                <div class="gallery-photo-card" data-stage="senior" onclick="setGalleryStage('senior', 65)" title="Senior (60+ Years)">
                                    <div class="gallery-card-inner">
                                        <img src="/images/riaura/brain_age_senior.png" alt="Senior Brain" class="gallery-brain-img" />
                                        <div class="gallery-brain-shadow"></div>
                                    </div>
                                    <div class="gallery-card-caption">
                                        <span class="gallery-card-title">Senior</span>
                                        <span class="gallery-card-range">60+ YRS</span>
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
`;

if (!html.includes('id="brain-gallery-section"')) {
  html = html.substring(0, lifespanEndIdx) + galleryHtml + html.substring(lifespanEndIdx);
  console.log('Inserted Gallery Section HTML.');
}

// 4. Add JavaScript Controller for Gallery Section
const scriptMarker = 'function setAgeStage(stageId, manualAge) {';

const galleryScript = `
                        // Synchronized Gallery Stage Controller
                        function setGalleryStage(stageId, manualAge, skipLifespanSync) {
                            const stageMap = {
                                'infant': { age: 1, desc: 'Early Synaptogenesis & Plasticity' },
                                'child': { age: 6, desc: 'Language & Sensorimotor Expansion' },
                                'youth': { age: 18, desc: 'Frontal Myelination & Pruning' },
                                'adult': { age: 25, desc: 'Peak Structural Adulthood' },
                                'senior': { age: 65, desc: 'Adaptive Plasticity & Resilience' }
                            };
                            
                            const info = stageMap[stageId] || stageMap['adult'];
                            const exactAge = (typeof manualAge === 'number') ? manualAge : info.age;

                            // 1. Update Gallery Cards Active State
                            document.querySelectorAll('.gallery-photo-card').forEach(card => {
                                card.classList.toggle('active', card.dataset.stage === stageId);
                            });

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
                            if (gDesc) gDesc.innerText = info.desc;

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
`;

if (!html.includes('function setGalleryStage')) {
  // Update setAgeStage to take skipGallerySync parameter as well
  html = html.replace('function setAgeStage(stageId, manualAge) {', galleryScript + '\n                        function setAgeStage(stageId, manualAge, skipGallerySync) {');
  
  // Hook setAgeStage to sync with gallery
  const hookMarker = "document.querySelectorAll('#age-pills-group .age-pill').forEach(btn => {";
  html = html.replace(hookMarker, `if (!skipGallerySync && typeof setGalleryStage === 'function') { setGalleryStage(stage.id, currentAgeNumber, true); }\n                            ` + hookMarker);
  
  console.log('Added Gallery JavaScript controller & synchronization.');
}

// 5. Add Header Link for Gallery in Porsche Header
const headerLinksMarker = '<a href="#brain-reels-section"';
if (!html.includes('href="#brain-gallery-section"')) {
  html = html.replace(headerLinksMarker, `<a href="#brain-gallery-section" style="color:#555;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;transition:color 0.2s;" onmouseover="this.style.color='#000'" onmouseout="this.style.color='#555'">Gallery</a>\n                ` + headerLinksMarker);
  console.log('Added Gallery link to Porsche header.');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully applied Editorial Brain Age Gallery to index.html!');
