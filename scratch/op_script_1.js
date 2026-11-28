function openAllReelsDrawer() {
  filterReels('all');
  const section = document.getElementById('brain-reels-section');
  if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// -------------------------------------------------------------
// OPERATIONAL INTELLIGENCE CONTROLS & AMBIENT CANVAS
// -------------------------------------------------------------
function toggleOpHotspotTooltip() {
  const hotspot = document.getElementById('op-reticle-hotspot');
  if (hotspot) hotspot.classList.toggle('active');
}

function openOpSpecsModal() {
  const modal = document.getElementById('op-specs-modal');
  if (modal) modal.classList.add('open');
}

function closeOpSpecsModal() {
  const modal = document.getElementById('op-specs-modal');
  if (modal) modal.classList.remove('open');
}

function openOpAppModal() {
  const modal = document.getElementById('op-app-modal');
  if (modal) modal.classList.add('open');
}

function closeOpAppModal() {
  const modal = document.getElementById('op-app-modal');
  if (modal) modal.classList.remove('open');
}

function openOpGetStartedModal() {
  openOpAppModal();
}

function initOpIntelCanvas() {
  const canvas = document.getElementById('op-intel-canvas');
  if (!canvas || !canvas.parentElement) return;
  const ctx = canvas.getContext('2d');
  let width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
  let height = canvas.height = canvas.parentElement.offsetHeight || 800;

  window.addEventListener('resize', () => {
    if (!canvas.parentElement) return;
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || 800;
  });

  const particleCount = 65;
  const particles = [];
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.45 + 0.15),
      alpha: Math.random() * 0.7 + 0.2,
      dAlpha: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
      color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(168, 85, 247, '
    });
  }

  let animationFrameId;
  function render() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += p.dAlpha;
      if (p.alpha > 0.95 || p.alpha < 0.15) p.dAlpha = -p.dAlpha;

      if (p.y < 0) {
        p.y = height + 10;
        p.x = Math.random() * width;
      }
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      ctx.beginPath();
      ctx.fillStyle = p.color + p.alpha + ')';
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    animationFrameId = requestAnimationFrame(render);
  }

  if (window.IntersectionObserver) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!animationFrameId) render();
        } else {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      });
    }, { threshold: 0.05 });
    observer.observe(canvas.parentElement);
  } else {
    render();
  }
}

// Run on window ready
window.addEventListener('load', function() {
    initAtlasUI();
    initAgeBrainTilt();
    setAgeStage('adult', 25);
    initOpIntelCanvas();
});