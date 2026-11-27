const fs = require('fs');

const testHtmlWithControls = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap');

body {
  margin: 0;
  padding: 80px 40px 100px;
  background: #F8F9FA;
  font-family: 'Inter', sans-serif;
  overflow-x: hidden;
}

.gallery-section {
  max-width: 1360px;
  margin: 0 auto;
}

.gallery-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 30px;
}

.gallery-title {
  font-family: 'Playfair Display', serif;
  font-size: 42px;
  font-weight: 500;
  margin: 0 0 12px 0;
  color: #111;
  letter-spacing: -0.02em;
}

.gallery-desc {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  max-width: 460px;
  margin: 0 0 14px 0;
}

.gallery-year {
  font-size: 13px;
  font-weight: 600;
  color: #111;
}

.gallery-right-label {
  font-family: 'Playfair Display', serif;
  font-size: 32px;
  color: #111;
  margin: 0;
}

/* 5 Arched Cards Container */
.gallery-arch-stage {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: clamp(14px, 2.5vw, 36px);
  padding: 40px 0 60px;
  position: relative;
  min-height: 380px;
}

.gallery-card {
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
  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Card Slot Specifics matching exact reference */
.card-slot-1 {
  width: 175px;
  height: 175px;
  transform: rotate(-12deg) translateY(52px);
  z-index: 1;
}

.card-slot-2 {
  width: 240px;
  height: 240px;
  transform: rotate(-6deg) translateY(20px);
  z-index: 2;
}

.card-slot-3 {
  width: 350px;
  height: 350px;
  transform: rotate(0deg) translateY(-12px);
  z-index: 5;
  box-shadow: 0 24px 55px rgba(0, 0, 0, 0.18), 0 4px 14px rgba(0, 0, 0, 0.08);
}

.card-slot-4 {
  width: 240px;
  height: 240px;
  transform: rotate(6deg) translateY(20px);
  z-index: 2;
}

.card-slot-5 {
  width: 175px;
  height: 175px;
  transform: rotate(12deg) translateY(52px);
  z-index: 1;
}

.gallery-card:hover {
  box-shadow: 0 22px 50px rgba(0, 0, 0, 0.2);
}

.card-inner-photo {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F1F5F9 55%, #E2E8F0 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.card-brain-img {
  width: 78%;
  height: 78%;
  object-fit: contain;
  filter: drop-shadow(0 12px 20px rgba(0,0,0,0.18));
  transition: transform 0.35s ease, opacity 0.35s ease;
}

.card-shadow {
  width: 55%;
  height: 6px;
  background: radial-gradient(ellipse at center, rgba(0,0,0,0.22) 0%, transparent 70%);
  border-radius: 50%;
  margin-top: 2px;
}

/* Interactive Age Progress Bar Controller */
.gallery-controls-wrap {
  max-width: 760px;
  margin: 30px auto 0;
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
</style>
</head>
<body>
<div class="gallery-section">
  <div class="gallery-header">
    <div>
      <h2 class="gallery-title">Halden Studio</h2>
      <p class="gallery-desc">A quiet, editorial system for an architecture practice. Restrained type, generous margins, and photography that carries the weight.</p>
      <span class="gallery-year">2025</span>
    </div>
    <div>
      <span class="gallery-right-label">Art Direction</span>
    </div>
  </div>

  <!-- 5 Arched Cards (Fixed Slot Positions 1..5) -->
  <div class="gallery-arch-stage" id="gallery-arch-stage">
    <div class="gallery-card card-slot-1" id="slot-0" onclick="onSlotClick(0)">
      <div class="card-inner-photo">
        <img class="card-brain-img" id="img-slot-0" src="" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-2" id="slot-1" onclick="onSlotClick(1)">
      <div class="card-inner-photo">
        <img class="card-brain-img" id="img-slot-1" src="" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-3" id="slot-2" onclick="onSlotClick(2)">
      <div class="card-inner-photo">
        <img class="card-brain-img" id="img-slot-2" src="" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-4" id="slot-3" onclick="onSlotClick(3)">
      <div class="card-inner-photo">
        <img class="card-brain-img" id="img-slot-3" src="" />
        <div class="card-shadow"></div>
      </div>
    </div>
    <div class="gallery-card card-slot-5" id="slot-4" onclick="onSlotClick(4)">
      <div class="card-inner-photo">
        <img class="card-brain-img" id="img-slot-4" src="" />
        <div class="card-shadow"></div>
      </div>
    </div>
  </div>

  <!-- Age Progress Bar Controller -->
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

<script>
const GALLERY_STAGES = [
  { id: 'infant', label: 'Infant', age: 1, desc: 'Early Synaptogenesis & Plasticity', img: '/images/riaura/brain_age_infant.png' },
  { id: 'child', label: 'Child', age: 6, desc: 'Language & Sensorimotor Expansion', img: '/images/riaura/brain_age_child.png' },
  { id: 'youth', label: 'Youth', age: 18, desc: 'Frontal Myelination & Pruning', img: '/images/riaura/brain_age_youth.png' },
  { id: 'adult', label: 'Adult', age: 25, desc: 'Peak Structural Adulthood', img: '/images/riaura/brain_age_adult.png' },
  { id: 'senior', label: 'Senior', age: 65, desc: 'Adaptive Plasticity & Resilience', img: '/images/riaura/brain_age_senior.png' }
];

let activeStageIdx = 3; // Adult default
let currentSlotMapping = [];

function updateArchCards(centerStageIdx) {
  activeStageIdx = centerStageIdx;
  const n = GALLERY_STAGES.length;
  // 5 slots: slot 0 is -2, slot 1 is -1, slot 2 is 0 (Center), slot 3 is +1, slot 4 is +2
  const offsets = [-2, -1, 0, 1, 2];
  currentSlotMapping = offsets.map(off => (centerStageIdx + off + n * 10) % n);

  offsets.forEach((off, slotIdx) => {
    const stageIdx = currentSlotMapping[slotIdx];
    const stageData = GALLERY_STAGES[stageIdx];
    const imgEl = document.getElementById('img-slot-' + slotIdx);
    const slotEl = document.getElementById('slot-' + slotIdx);
    if (imgEl && stageData) {
      imgEl.src = stageData.img;
      imgEl.alt = stageData.label + ' Brain';
    }
    if (slotEl && stageData) {
      slotEl.title = stageData.label + ' (' + stageData.age + ' Yrs)';
    }
  });
}

function onSlotClick(slotIdx) {
  if (currentSlotMapping[slotIdx] !== undefined) {
    const targetStageIdx = currentSlotMapping[slotIdx];
    const targetStage = GALLERY_STAGES[targetStageIdx];
    setGalleryStage(targetStage.id, targetStage.age);
  }
}

function setGalleryStage(stageId, manualAge) {
  const stageIdx = GALLERY_STAGES.findIndex(s => s.id === stageId);
  if (stageIdx === -1) return;
  const stageData = GALLERY_STAGES[stageIdx];
  const exactAge = (typeof manualAge === 'number') ? manualAge : stageData.age;

  // 1. Update the 5 arched cards so selected stage is in the Center Hero Slot (Slot 2)
  updateArchCards(stageIdx);

  // 2. Update Stage Pills
  document.querySelectorAll('.gallery-stage-pill').forEach(pill => {
    pill.classList.toggle('active', pill.dataset.stage === stageId);
  });

  // 3. Update Slider and Badges
  const gSlider = document.getElementById('gallery-range-input');
  if (gSlider) gSlider.value = exactAge;
  const gAgeNum = document.getElementById('gallery-age-number');
  if (gAgeNum) gAgeNum.innerText = exactAge;
  const gDesc = document.getElementById('gallery-stage-desc');
  if (gDesc) gDesc.innerText = stageData.desc;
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

// Initial render
updateArchCards(3);
</script>
</body>
</html>`;

fs.writeFileSync('dist/test_arch.html', testHtmlWithControls, 'utf8');
console.log('Saved dist/test_arch.html with interactive coverflow arch!');
