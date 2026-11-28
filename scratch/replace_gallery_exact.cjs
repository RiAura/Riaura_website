const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Replace the section between lines 3090 and 3210
const startTag = '<section id="brain-gallery-section" class="riaura-gallery-section">';
const endTag = '</section>';

const startIdx = html.indexOf(startTag);
if (startIdx === -1) {
  console.error('Could not find startTag in index.html');
  process.exit(1);
}

// Find the end tag of this section
const reelsTag = '<section id="brain-reels-section"';
const reelsIdx = html.indexOf(reelsTag, startIdx);
if (reelsIdx === -1) {
  console.error('Could not find reelsTag');
  process.exit(1);
}

const endIdx = html.lastIndexOf('</section>', reelsIdx);
if (endIdx === -1 || endIdx <= startIdx) {
  console.error('Could not find endIdx');
  process.exit(1);
}

const newSectionHtml = `<section id="brain-gallery-section" class="riaura-gallery-section">
                        <div class="gallery-container">

                            <!-- Top Editorial Header matching user reference -->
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

                            <!-- 5 Arched Photo Cards (Exact Geometry Slots 1..5) -->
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
                    </section>`;

html = html.substring(0, startIdx) + newSectionHtml + html.substring(endIdx + 10);
fs.writeFileSync('index.html', html, 'utf8');
console.log('Successfully replaced gallery section in index.html!');
