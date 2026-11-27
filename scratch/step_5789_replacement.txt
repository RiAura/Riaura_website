</section>

<!-- ============================================================= -->
<!-- OPERATIONAL INTELLIGENCE / NEURAL ORCHESTRATION SECTION       -->
<!-- ============================================================= -->
<section id="operational-intelligence-section" class="op-intel-section">
    <!-- Ambient canvas for floating particle telemetry & micro-stars -->
    <canvas id="op-intel-canvas" class="op-intel-canvas"></canvas>

    <div class="op-intel-stage">
        <!-- Visual Backdrop Layer with Clean Neural Tree & Ambient Concentric Ripples -->
        <img src="/images/riaura/operational_tree_clean_bg.png" alt="Operational Intelligence - Neural Tree" class="op-intel-bg-layer" />

        <!-- Interactive Reticle Hotspot on Neural Tree Trunk -->
        <div class="op-reticle-hotspot" id="op-reticle-hotspot" onclick="toggleOpHotspotTooltip()" title="Neural Telemetry Node · Click to inspect">
            <span class="op-reticle-ping"></span>
            <span class="op-reticle-ring"></span>
            <span class="op-reticle-dot"></span>

            <!-- Floating Reticle Tooltip HUD -->
            <div class="op-reticle-hud" id="op-reticle-hud" onclick="event.stopPropagation()">
                <div class="hud-top">
                    <span class="hud-live-dot"></span>
                    <span class="hud-title">NEURAL CORE ENGINE · ACTIVE</span>
                </div>
                <div class="hud-grid">
                    <div class="hud-cell"><span class="hud-label">Throughput</span><div class="hud-val">50,000 req/s</div></div>
                    <div class="hud-cell"><span class="hud-label">Latency</span><div class="hud-val">&lt; 4.2 ms</div></div>
                    <div class="hud-cell"><span class="hud-label">Accuracy</span><div class="hud-val">99.82%</div></div>
                    <div class="hud-cell"><span class="hud-label">Orchestration</span><div class="hud-val">Enterprise</div></div>
                </div>
            </div>
        </div>

        <!-- Top Right: QR Code & Mobile App Download Badge -->
        <div class="op-top-right-card" onclick="openOpAppModal()" title="Easy to Start with our App · Click to scan or download">
            <div class="op-qr-box">
                <svg class="op-qr-svg" viewBox="0 0 80 80">
                    <rect width="80" height="80" fill="white" rx="4"/>
                    <!-- Top-Left Finder -->
                    <rect x="8" y="8" width="20" height="20" fill="black"/>
                    <rect x="12" y="12" width="12" height="12" fill="white"/>
                    <rect x="15" y="15" width="6" height="6" fill="black"/>
                    <!-- Top-Right Finder -->
                    <rect x="52" y="8" width="20" height="20" fill="black"/>
                    <rect x="56" y="12" width="12" height="12" fill="white"/>
                    <rect x="59" y="15" width="6" height="6" fill="black"/>
                    <!-- Bottom-Left Finder -->
                    <rect x="8" y="52" width="20" height="20" fill="black"/>
                    <rect x="12" y="56" width="12" height="12" fill="white"/>
                    <rect x="15" y="59" width="6" height="6" fill="black"/>
                    <!-- QR Data Bits Pattern -->
                    <rect x="34" y="10" width="5" height="5" fill="black"/>
                    <rect x="42" y="14" width="5" height="5" fill="black"/>
                    <rect x="36" y="24" width="5" height="5" fill="black"/>
                    <rect x="10" y="36" width="5" height="5" fill="black"/>
                    <rect x="20" y="38" width="5" height="5" fill="black"/>
                    <rect x="34" y="34" width="6" height="6" fill="black"/>
                    <rect x="44" y="38" width="6" height="6" fill="black"/>
                    <rect x="56" y="34" width="5" height="5" fill="black"/>
                    <rect x="66" y="38" width="5" height="5" fill="black"/>
                    <rect x="34" y="48" width="5" height="5" fill="black"/>
                    <rect x="44" y="52" width="6" height="6" fill="black"/>
                    <rect x="56" y="48" width="5" height="5" fill="black"/>
                    <rect x="36" y="62" width="6" height="6" fill="black"/>
                    <rect x="48" y="66" width="5" height="5" fill="black"/>
                    <rect x="62" y="58" width="5" height="5" fill="black"/>
                    <rect x="66" y="66" width="6" height="6" fill="black"/>
                </svg>
            </div>
            <div class="op-qr-meta">
                <div class="op-qr-title">Easy to Start<br>with our App</div>
                <div class="op-store-icons">
                    <!-- Apple App Store Icon -->
                    <svg class="op-store-svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.66-.83 1.11-1.98.99-3.14-1 .04-2.16.66-2.84 1.46-.59.69-1.12 1.83-.98 2.95 1.11.09 2.19-.57 2.83-1.27z"/>
                    </svg>
                    <!-- Google Play Store Icon -->
                    <svg class="op-store-svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3.6 1.8c-.4.3-.6.8-.6 1.4v17.6c0 .6.2 1.1.6 1.4l9.7-9.7L3.6 1.8zm11.2 8.3L12.4 12l2.4 1.9 2.7-1.5c.8-.4.8-1.2 0-1.6l-2.7-1.5zm-1.5-.7L5 3.2l7.7 6.2zm0 5.2L5 20.8l7.7-6.2z"/>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Bottom Left: Badge & Futuristic Pixel Typography Headline -->
        <div class="op-bottom-left">
            <div class="op-pill-badge">
                <span class="op-badge-dot"></span>
                <span class="op-badge-text">OPERATIONAL INTELLIGENCE</span>
            </div>
            <h2 class="op-headline">
                <span class="op-pixel-word">Streamlined</span><br>
                <span class="op-pixel-word">Insurance</span><br>
                <span class="op-pixel-word">Operations</span>
            </h2>
        </div>

        <!-- Bottom Right: Technical Description & CTA Buttons -->
        <div class="op-bottom-right">
            <p class="op-desc">
                Optimize underwriting workflows, automate claims routing, and deliver real-time operational transparency with our enterprise-grade orchestration engine.
            </p>
            <div class="op-btn-row">
                <button class="op-btn-primary" onclick="openOpGetStartedModal()">Get Started</button>
                <button class="op-btn-secondary" onclick="openOpSpecsModal()">View Technical Specs</button>
            </div>
        </div>
    </div>

    <!-- Interactive Technical Specs Modal -->
    <div id="op-specs-modal" class="op-modal-backdrop" onclick="closeOpSpecsModal()">
        <div class="op-modal-stage" onclick="event.stopPropagation()">
            <button class="op-modal-close" onclick="closeOpSpecsModal()">&times;</button>
            <div class="op-modal-header">
                <h3 class="op-modal-title">Enterprise Architecture & Specifications</h3>
                <p class="op-modal-subtitle">Operational Intelligence Orchestration Platform · Version 4.2</p>
            </div>
            <div class="op-specs-list">
                <div class="op-spec-box">
                    <div class="op-spec-box-label">Inference Latency</div>
                    <div class="op-spec-box-val">&lt; 3.8 ms (P99: 8.4 ms)</div>
                    <div class="op-spec-box-desc">Zero-copy tensor streaming across distributed edge nodes.</div>
                </div>
                <div class="op-spec-box">
                    <div class="op-spec-box-label">Peak Throughput</div>
                    <div class="op-spec-box-val">52,400 events/sec</div>
                    <div class="op-spec-box-desc">Autonomous multi-tenant concurrent task routing.</div>
                </div>
                <div class="op-spec-box">
                    <div class="op-spec-box-label">High Availability SLA</div>
                    <div class="op-spec-box-val">99.999% Reliability</div>
                    <div class="op-spec-box-desc">Self-healing state machines with automated failover.</div>
                </div>
                <div class="op-spec-box">
                    <div class="op-spec-box-label">Security & Compliance</div>
                    <div class="op-spec-box-val">SOC 2 Type II · HIPAA</div>
                    <div class="op-spec-box-desc">Hardware-enforced confidential computing & ISO 27001.</div>
                </div>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:12px;">
                <button class="op-btn-secondary" onclick="closeOpSpecsModal()">Close</button>
                <button class="op-btn-primary" onclick="closeOpSpecsModal(); openOpGetStartedModal();">Get Started Now</button>
            </div>
        </div>
    </div>

    <!-- Interactive App Download & Get Started Modal -->
    <div id="op-app-modal" class="op-modal-backdrop" onclick="closeOpAppModal()">
        <div class="op-modal-stage" onclick="event.stopPropagation()">
            <button class="op-modal-close" onclick="closeOpAppModal()">&times;</button>
            <div class="op-modal-header">
                <h3 class="op-modal-title">Get Started with RiAura Operations</h3>
                <p class="op-modal-subtitle">Launch on your mobile device or request enterprise sandbox credentials.</p>
            </div>
            <div style="display:flex; align-items:center; gap:20px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:14px; padding:18px; margin-bottom:20px;">
                <div style="width:100px; height:100px; background:#FFFFFF; border-radius:10px; padding:6px; flex-shrink:0;">
                    <svg viewBox="0 0 80 80" style="width:100%; height:100%;">
                        <rect width="80" height="80" fill="white"/>
                        <rect x="8" y="8" width="20" height="20" fill="black"/>
                        <rect x="12" y="12" width="12" height="12" fill="white"/>
                        <rect x="15" y="15" width="6" height="6" fill="black"/>
                        <rect x="52" y="8" width="20" height="20" fill="black"/>
                        <rect x="56" y="12" width="12" height="12" fill="white"/>
                        <rect x="59" y="15" width="6" height="6" fill="black"/>
                        <rect x="8" y="52" width="20" height="20" fill="black"/>
                        <rect x="12" y="56" width="12" height="12" fill="white"/>
                        <rect x="15" y="59" width="6" height="6" fill="black"/>
                        <rect x="34" y="10" width="5" height="5" fill="black"/>
                        <rect x="42" y="14" width="5" height="5" fill="black"/>
                        <rect x="36" y="24" width="5" height="5" fill="black"/>
                        <rect x="10" y="36" width="5" height="5" fill="black"/>
                        <rect x="34" y="34" width="6" height="6" fill="black"/>
                        <rect x="44" y="38" width="6" height="6" fill="black"/>
                        <rect x="56" y="34" width="5" height="5" fill="black"/>
                        <rect x="34" y="48" width="5" height="5" fill="black"/>
                        <rect x="44" y="52" width="6" height="6" fill="black"/>
                        <rect x="56" y="48" width="5" height="5" fill="black"/>
                        <rect x="36" y="62" width="6" height="6" fill="black"/>
                        <rect x="48" y="66" width="5" height="5" fill="black"/>
                        <rect x="62" y="58" width="5" height="5" fill="black"/>
                    </svg>
                </div>
                <div>
                    <h4 style="margin:0 0 6px 0; font-size:16px; color:#FFFFFF;">Scan with Mobile Camera</h4>
                    <p style="margin:0; font-size:13px; color:#94A3B8; line-height:1.45;">Instantly sync real-time telemetry, monitor neural model checkpoints, and approve claims directly from iOS or Android.</p>
                </div>
            </div>
            <div class="op-app-dl-grid">
                <a href="#appstore" class="op-app-dl-btn" onclick="alert('Redirecting to iOS App Store build...'); return false;">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.84c.66-.83 1.11-1.98.99-3.14-1 .04-2.16.66-2.84 1.46-.59.69-1.12 1.83-.98 2.95 1.11.09 2.19-.57 2.83-1.27z"/></svg>
                    <span>Apple App Store</span>
                </a>
                <a href="#playstore" class="op-app-dl-btn" onclick="alert('Redirecting to Google Play Store build...'); return false;">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3.6 1.8c-.4.3-.6.8-.6 1.4v17.6c0 .6.2 1.1.6 1.4l9.7-9.7L3.6 1.8zm11.2 8.3L12.4 12l2.4 1.9 2.7-1.5c.8-.4.8-1.2 0-1.6l-2.7-1.5zm-1.5-.7L5 3.2l7.7 6.2zm0 5.2L5 20.8l7.7-6.2z"/></svg>
                    <span>Google Play Store</span>
                </a>
            </div>
            <div style="display:flex; justify-content:flex-end;">
                <button class="op-btn-primary" onclick="closeOpAppModal()">Done</button>
            </div>
        </div>
    </div>
</section>