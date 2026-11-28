(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BRAIN_PARTS",
    ()=>BRAIN_PARTS,
    "BRAIN_PART_SECTION",
    ()=>BRAIN_PART_SECTION,
    "SECTIONS",
    ()=>SECTIONS
]);
const BRAIN_PARTS = [
    {
        name: "Left Frontal",
        color: "#bd0202",
        desc: "Planning, focus, and executive drive.",
        sectionId: "programs",
        ctaLabel: "Explore Programs"
    },
    {
        name: "Right Frontal",
        color: "#960303",
        desc: "Strategy, integration, and calm control.",
        sectionId: "company",
        ctaLabel: "Meet the Company"
    },
    {
        name: "Left Temporal",
        color: "#d62828",
        desc: "Memory, language, and emotional signal.",
        sectionId: "home",
        ctaLabel: "Open Home"
    },
    {
        name: "Right Temporal",
        color: "#2f0d97",
        desc: "Pattern recognition and sensory interpretation.",
        sectionId: "franchise",
        ctaLabel: "View Franchise"
    },
    {
        name: "Parietal",
        color: "#0f6fb8",
        desc: "Spatial mapping and sensory integration.",
        sectionId: "contact",
        ctaLabel: "Start a Conversation"
    },
    {
        name: "Cerebellum",
        color: "#18085c",
        desc: "Precision, timing, and motor refinement.",
        sectionId: "about",
        ctaLabel: "Read About Us"
    }
];
const SECTIONS = {
    home: {
        id: "home",
        label: "Home",
        accent: "#3FE0D0"
    },
    programs: {
        id: "programs",
        label: "Programs",
        accent: "#3FE0D0"
    },
    company: {
        id: "company",
        label: "Company",
        accent: "#E0A93F"
    },
    franchise: {
        id: "franchise",
        label: "Franchise",
        accent: "#E0479A"
    },
    contact: {
        id: "contact",
        label: "Contact",
        accent: "#5C6CF0"
    },
    about: {
        id: "about",
        label: "About Us",
        accent: "#B14CE0"
    },
    events: {
        id: "events",
        label: "Events",
        accent: "#3FE08A"
    }
};
const BRAIN_PART_SECTION = {
    "Left Frontal": "programs",
    "Right Frontal": "company",
    "Left Temporal": "home",
    "Right Temporal": "franchise",
    "Parietal": "contact",
    "Cerebellum": "about"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Labregistry.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LABS",
    ()=>LABS,
    "getLabIndex",
    ()=>getLabIndex
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const LABS = [
    {
        name: "Clarity Lab",
        navLabel: "Home",
        navDesc: "Start your journey within.",
        color: "#3FE0D0",
        hex: 0x3fe0d0,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-0.7, 0.7, 0.45),
        desc: "Transform mental clarity into your natural operating state — not an exception you chase.",
        sectionId: "home"
    },
    {
        name: "Decision Lab",
        navLabel: "Products",
        navDesc: "Explore our intelligent solutions.",
        color: "#B14CE0",
        hex: 0xb14ce0,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.0, 1.0, 0.5),
        desc: "Make high-stakes decisions without cognitive drag, cortisol, or second-guessing.",
        sectionId: "programs"
    },
    {
        name: "Focus Lab",
        navLabel: "Company",
        navDesc: "Building intelligence for a better future.",
        color: "#E0A93F",
        hex: 0xe0a93f,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-0.75, 0.2, 0.4),
        desc: "Rebuild the sustained attention capacity that distraction-culture has quietly eroded.",
        sectionId: "company"
    },
    {
        name: "Listening Lab",
        navLabel: "Contact",
        navDesc: "Let's connect and create impact.",
        color: "#3FE08A",
        hex: 0x3fe08a,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-0.65, -0.35, 0.45),
        desc: "Develop the rare, premium ability to hear what is never spoken aloud.",
        sectionId: "contact"
    },
    {
        name: "Conflict Lab",
        navLabel: "Franchise",
        navDesc: "Be a part of the RIAURA network.",
        color: "#5C6CF0",
        hex: 0x5c6cf0,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.65, 0.85, 0.45),
        desc: "Convert friction into precision performance fuel through intelligent conflict protocols.",
        sectionId: "franchise"
    },
    {
        name: "Recovery Lab",
        navLabel: "About Us",
        navDesc: "Driven by purpose, powered by science.",
        color: "#E0479A",
        hex: 0xe0479a,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.8, 0.35, 0.4),
        desc: "Engineer systematic renewal so peak states return on demand, not by accident.",
        sectionId: "about"
    },
    {
        name: "Voice Lab",
        navLabel: "Blog",
        navDesc: "Insights, research & latest updates.",
        color: "#48D8C8",
        hex: 0x48d8c8,
        pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.65, -0.35, 0.45),
        desc: "Lead with your true source voice — not a performance learned from comparison.",
        sectionId: "events"
    }
];
function getLabIndex(name) {
    return LABS.findIndex((lab)=>lab.name === name);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/components/NeuralPlexus.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NeuralPlexus
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
function NeuralPlexus({ color = "#94A3B8" }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NeuralPlexus.useEffect": ()=>{
            const canvas = ref.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const DPR = Math.min(window.devicePixelRatio || 1, 2);
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let W = 0, H = 0;
            const resize = {
                "NeuralPlexus.useEffect.resize": ()=>{
                    W = canvas.clientWidth;
                    H = canvas.clientHeight;
                    canvas.width = Math.max(1, Math.round(W * DPR));
                    canvas.height = Math.max(1, Math.round(H * DPR));
                    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
                }
            }["NeuralPlexus.useEffect.resize"];
            resize();
            window.addEventListener("resize", resize);
            // Point count scales with area but is capped — the link pass is O(n²), so
            // this keeps it cheap on large screens. Dense enough to read as a real web.
            const COUNT = Math.max(70, Math.min(170, Math.round(W * H / 8500)));
            const SPEED = reduced ? 0 : 0.22;
            const pts = Array.from({
                length: COUNT
            }, {
                "NeuralPlexus.useEffect.pts": ()=>({
                        x: Math.random() * W,
                        y: Math.random() * H,
                        vx: (Math.random() - 0.5) * SPEED,
                        vy: (Math.random() - 0.5) * SPEED
                    })
            }["NeuralPlexus.useEffect.pts"]);
            const LINK = 165; // px within which two points are wired
            const paused = {
                v: false
            };
            const onVis = {
                "NeuralPlexus.useEffect.onVis": ()=>{
                    paused.v = document.hidden;
                }
            }["NeuralPlexus.useEffect.onVis"];
            document.addEventListener("visibilitychange", onVis);
            let raf = 0;
            const draw = {
                "NeuralPlexus.useEffect.draw": ()=>{
                    ctx.clearRect(0, 0, W, H);
                    for (const p of pts){
                        p.x += p.vx;
                        p.y += p.vy;
                        if (p.x < 0 || p.x > W) p.vx *= -1;
                        if (p.y < 0 || p.y > H) p.vy *= -1;
                    }
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 0.7;
                    for(let i = 0; i < pts.length; i++){
                        for(let j = i + 1; j < pts.length; j++){
                            const dx = pts[i].x - pts[j].x;
                            const dy = pts[i].y - pts[j].y;
                            const d = Math.hypot(dx, dy);
                            if (d < LINK) {
                                ctx.globalAlpha = (1 - d / LINK) * 0.34;
                                ctx.beginPath();
                                ctx.moveTo(pts[i].x, pts[i].y);
                                ctx.lineTo(pts[j].x, pts[j].y);
                                ctx.stroke();
                            }
                        }
                    }
                    ctx.globalAlpha = 0.75;
                    ctx.fillStyle = color;
                    for (const p of pts){
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, 1.1, 0, Math.PI * 2);
                        ctx.fill();
                    }
                    ctx.globalAlpha = 1;
                }
            }["NeuralPlexus.useEffect.draw"];
            const tick = {
                "NeuralPlexus.useEffect.tick": ()=>{
                    raf = requestAnimationFrame(tick);
                    if (paused.v) return;
                    draw();
                }
            }["NeuralPlexus.useEffect.tick"];
            if (reduced) {
                draw(); // one static frame
            } else {
                tick();
            }
            return ({
                "NeuralPlexus.useEffect": ()=>{
                    cancelAnimationFrame(raf);
                    window.removeEventListener("resize", resize);
                    document.removeEventListener("visibilitychange", onVis);
                }
            })["NeuralPlexus.useEffect"];
        }
    }["NeuralPlexus.useEffect"], [
        color
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: ref,
        className: "sec-plexus",
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/experience/components/NeuralPlexus.tsx",
        lineNumber: 113,
        columnNumber: 10
    }, this);
}
_s(NeuralPlexus, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = NeuralPlexus;
var _c;
__turbopack_context__.k.register(_c, "NeuralPlexus");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SectionShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/components/NeuralPlexus.tsx [app-client] (ecmascript)");
;
;
;
;
function SectionShell({ eyebrow, title, accentColor, onClose, children, background }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: "sec",
        style: {
            "--accent": accentColor,
            ...background ? {
                background
            } : {}
        },
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        transition: {
            duration: 0.3,
            ease: "easeOut"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__hairline",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__glow sec__glow--top",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__glow sec__glow--corner",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__grain",
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__bar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sec__wordmark",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                size: 16,
                                strokeWidth: 1.7
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Sectionshell.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            "RIAURA"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Sectionshell.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "sec__close",
                        onClick: onClose,
                        "aria-label": "Close section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                size: 13,
                                strokeWidth: 2.2
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Sectionshell.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this),
                            "Close"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Sectionshell.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "sec__body",
                initial: {
                    y: 18,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    opacity: 1
                },
                exit: {
                    y: 12,
                    opacity: 0
                },
                transition: {
                    duration: 0.42,
                    ease: [
                        0.16,
                        1,
                        0.3,
                        1
                    ],
                    delay: 0.06
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "sec__eyebrow",
                        children: eyebrow
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Sectionshell.tsx",
                        lineNumber: 62,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "sec__title",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Sectionshell.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Sectionshell.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Sectionshell.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c = SectionShell;
var _c;
__turbopack_context__.k.register(_c, "SectionShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LabPicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Labregistry.ts [app-client] (ecmascript)");
;
;
function LabPicker({ onEnterLab, title = "Explore Labs" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "sec__h2",
                style: {
                    marginTop: 0
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/src/experience/LabPicker.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__grid",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].map((lab, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "lab-chip",
                        style: {
                            "--accent": lab.color
                        },
                        onClick: ()=>onEnterLab(index),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "lab-chip__dot"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/LabPicker.tsx",
                                lineNumber: 27,
                                columnNumber: 13
                            }, this),
                            lab.name
                        ]
                    }, lab.name, true, {
                        fileName: "[project]/src/experience/LabPicker.tsx",
                        lineNumber: 20,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/experience/LabPicker.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/LabPicker.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = LabPicker;
var _c;
__turbopack_context__.k.register(_c, "LabPicker");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Home.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)");
;
;
;
;
const STATS = [
    {
        k: "7",
        v: "Neuroscience-based labs"
    },
    {
        k: "1:1",
        v: "Coaching, not cohorts"
    },
    {
        k: "90 days",
        v: "Average time to a measurable shift"
    }
];
function Home({ onClose, onEnterLab }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SECTIONS"].home;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        eyebrow: "Region: Left Temporal — Memory, language, emotional signal",
        title: "Welcome",
        accentColor: meta.accent,
        onClose: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "sec__lead",
                children: "Seven labs, one brain. Each region you clicked maps to a discipline — clarity, decision-making, focus, deep listening, conflict, recovery, and voice — trained the way a neuroscience lab would train it, not the way a seminar would talk about it."
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__grid",
                children: STATS.map((stat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sec__tile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sec__tile-k",
                                children: stat.k
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Home.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sec__tile-v",
                                children: stat.v
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Home.tsx",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this)
                        ]
                    }, stat.v, true, {
                        fileName: "[project]/src/experience/Home.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "sec__h2",
                children: "Where to go from here"
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "sec__p",
                children: "Head back to the brain and click any other region to explore Programs, Company, Franchise, Contact, or About Us — each one lives behind the part of the brain it's modeled on."
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__divider"
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onEnterLab: onEnterLab
            }, void 0, false, {
                fileName: "[project]/src/experience/Home.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Home.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = Home;
var _c;
__turbopack_context__.k.register(_c, "Home");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Programs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProgramsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/components/NeuralPlexus.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
// Positions nudged to clear the title text and screen edges, and to sit
// symmetrically around the brain (which is centered at ~50%, 50%).
const NEURON_DATA = [
    {
        id: "labs",
        label: "HI Labs",
        color: "#3FA8E0",
        position: {
            top: 19,
            left: 39
        },
        seed: 0,
        description: "Hands-on experiments and applied research spaces where ideas get tested against reality."
    },
    {
        id: "courses",
        label: "HI Courses",
        color: "#3FE08A",
        position: {
            top: 22,
            left: 63
        },
        seed: 2.8,
        description: "Structured learning paths that build skills step by step, at your own pace."
    },
    {
        id: "workshops",
        label: "HI Workshops",
        color: "#E0A93F",
        position: {
            top: 62,
            left: 38
        },
        seed: 3,
        description: "Live, guided sessions focused on practical skill-building with direct feedback."
    },
    {
        id: "events",
        label: "HI Events",
        color: "#E0475C",
        position: {
            top: 62,
            left: 61
        },
        seed: 3,
        description: "Community gatherings, talks, and showcases — where the network connects in person."
    }
];
// ─── Organic soma shape (unchanged blob outline) ─────────────────────────────
const BLOB_PATH = "M100,18 C124,16 146,30 158,50 C172,66 182,88 176,110 " + "C182,132 170,154 150,166 C130,180 104,182 82,172 " + "C58,164 38,146 30,122 C20,100 26,74 42,56 " + "C56,38 78,20 100,18 Z";
/**
 * Builds dendrite fibers that fan mostly toward `biasAngle` (the direction
 * of the brain, in radians, SVG/page coordinates where 0 = right, +y = down)
 * so each node visually "reaches into" the neural network rather than
 * spraying evenly in every direction. A handful of short secondary fibers
 * point elsewhere for a more organic, less symmetrical silhouette.
 */ function buildDendrites(seed, biasAngle) {
    const paths = [];
    const dots = [];
    const rand = (n)=>{
        const x = Math.sin(seed * 999 + n * 37.13) * 10000;
        return x - Math.floor(x);
    };
    // ── Primary fibers: reach toward the brain ──────────────────────────────
    const primaryCount = 6;
    for(let i = 0; i < primaryCount; i++){
        const spread = (i / (primaryCount - 1) - 0.5) * (Math.PI * 0.62); // ±56°
        const angle = biasAngle + spread + (rand(i) - 0.5) * 0.12;
        const startR = 84 + rand(i + 10) * 8;
        const len = 70 + rand(i + 20) * 55;
        const bend = (rand(i + 30) - 0.5) * 0.5;
        const x1 = 100 + Math.cos(angle) * startR;
        const y1 = 100 + Math.sin(angle) * startR;
        const endR = startR + len;
        const midR = startR + len * 0.55;
        const midAngle = angle + bend * 0.5;
        const qx = 100 + Math.cos(midAngle) * midR;
        const qy = 100 + Math.sin(midAngle) * midR;
        const endAngle = angle + bend;
        const x2 = 100 + Math.cos(endAngle) * endR;
        const y2 = 100 + Math.sin(endAngle) * endR;
        paths.push({
            d: `M${x1.toFixed(1)},${y1.toFixed(1)} Q${qx.toFixed(1)},${qy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`,
            width: 2.6 - i * 0.05,
            opacity: 0.85 - Math.abs(spread) * 0.35
        });
        dots.push({
            x: x2,
            y: y2,
            r: 2.2,
            opacity: 0.9
        });
        // one fork branching off the main fiber, roughly halfway along
        if (rand(i + 40) > 0.25) {
            const forkAngle = midAngle + (rand(i + 50) - 0.5) * 0.9;
            const forkLen = len * (0.35 + rand(i + 60) * 0.25);
            const fx2 = 100 + Math.cos(forkAngle) * (midR + forkLen);
            const fy2 = 100 + Math.sin(forkAngle) * (midR + forkLen);
            paths.push({
                d: `M${qx.toFixed(1)},${qy.toFixed(1)} L${fx2.toFixed(1)},${fy2.toFixed(1)}`,
                width: 1.2,
                opacity: 0.45
            });
            dots.push({
                x: fx2,
                y: fy2,
                r: 1.4,
                opacity: 0.6
            });
        }
    }
    // ── Secondary fibers: short, scattered, for a fuller organic silhouette ──
    const secondaryCount = 3;
    for(let i = 0; i < secondaryCount; i++){
        const angle = biasAngle + Math.PI + (rand(i + 70) - 0.5) * Math.PI * 0.9;
        const startR = 80 + rand(i + 80) * 6;
        const len = 26 + rand(i + 90) * 20;
        const x1 = 100 + Math.cos(angle) * startR;
        const y1 = 100 + Math.sin(angle) * startR;
        const x2 = 100 + Math.cos(angle) * (startR + len);
        const y2 = 100 + Math.sin(angle) * (startR + len);
        paths.push({
            d: `M${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`,
            width: 1.4,
            opacity: 0.4
        });
    }
    return {
        paths,
        dots
    };
}
// ─── Icon components (unchanged) ─────────────────────────────────────────────
const BrainIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "34",
        height: "34",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.5",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 21.5c-4.97 0-9-4.03-9-9s4.03-9 9-9 9 4.03 9 9-4.03 9-9 9zM12 17.5a1 1 0 100-2 1 1 0 000 2zM12 6.5a1 1 0 100-2 1 1 0 000 2zM6.5 12a1 1 0 10-2 0 1 1 0 000 2zM17.5 12a1 1 0 10-2 0 1 1 0 000 2z"
        }, void 0, false, {
            fileName: "[project]/src/experience/Programs.tsx",
            lineNumber: 136,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/experience/Programs.tsx",
        lineNumber: 135,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = BrainIcon;
const SynapseIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "34",
        height: "34",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M7 6v12M17 6v12M12 4v16"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 142,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M10 9a2 2 0 10-4 0 2 2 0 004 0zM18 9a2 2 0 10-4 0 2 2 0 004 0zM14 15a2 2 0 10-4 0 2 2 0 004 0zM6 15a2 2 0 10-4 0 2 2 0 004 0zM22 15a2 2 0 10-4 0 2 2 0 004 0zM10 3a2 2 0 10-4 0 2 2 0 004 0zM18 3a2 2 0 10-4 0 2 2 0 004 0z"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 143,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Programs.tsx",
        lineNumber: 141,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = SynapseIcon;
const NodeIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "34",
        height: "34",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.5",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 2v20M2 12h20M12 12a3 3 0 100-6 3 3 0 000 6zM6 18a2 2 0 10-4 0 2 2 0 004 0zM18 18a2 2 0 10-4 0 2 2 0 004 0z"
        }, void 0, false, {
            fileName: "[project]/src/experience/Programs.tsx",
            lineNumber: 149,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/experience/Programs.tsx",
        lineNumber: 148,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c2 = NodeIcon;
const ClipboardIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "34",
        height: "34",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 12h6M9 16h6"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 155,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "5",
                y: "4",
                width: "14",
                height: "17",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 156,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M17 4V3a1 1 0 00-1-1H8a1 1 0 00-1 1v1"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 157,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 10.5l1.5 1.5M12 13.5L10.5 12"
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 158,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Programs.tsx",
        lineNumber: 154,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c3 = ClipboardIcon;
function ProgramsSection({ onClose, onSelect }) {
    _s();
    const [activeNode, setActiveNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hoveredNode, setHoveredNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const getIcon = (id, color)=>{
        switch(id){
            case "labs":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BrainIcon, {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/src/experience/Programs.tsx",
                    lineNumber: 184,
                    columnNumber: 27
                }, this);
            case "courses":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SynapseIcon, {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/src/experience/Programs.tsx",
                    lineNumber: 185,
                    columnNumber: 30
                }, this);
            case "workshops":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NodeIcon, {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/src/experience/Programs.tsx",
                    lineNumber: 186,
                    columnNumber: 32
                }, this);
            case "events":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ClipboardIcon, {
                    color: color
                }, void 0, false, {
                    fileName: "[project]/src/experience/Programs.tsx",
                    lineNumber: 187,
                    columnNumber: 29
                }, this);
            default:
                return null;
        }
    };
    const handleNodeClick = (id)=>{
        setActiveNode(id);
        onSelect?.(id);
    };
    const activeData = NEURON_DATA.find((n)=>n.id === activeNode) ?? null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes hiFloat {
          0%   { transform: translateY(0px); }
          50%  { transform: translateY(-14px); }
          100% { transform: translateY(0px); }
        }
        @keyframes hiPulseRing {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50%      { opacity: 0.75; transform: scale(1.06); }
        }
        @keyframes hiSomaGlow {
          0%, 100% { filter: brightness(1) drop-shadow(0 0 10px currentColor); }
          50%      { filter: brightness(1.18) drop-shadow(0 0 20px currentColor); }
        }
      `
            }, void 0, false, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 201,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    // fixed + zIndex 60 so it actually covers the WebGL canvas (z-index 1).
                    // It was position:relative with no z-index, so the brain scene rendered
                    // straight through the gap between this background and the bubbles.
                    position: "fixed",
                    inset: 0,
                    zIndex: 60,
                    background: "radial-gradient(circle, #101828 0%, #030509 72%)",
                    color: "#F5F8FF",
                    fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
                    overflow: "hidden"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                        fileName: "[project]/src/experience/Programs.tsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onClose(),
                        className: "rb-back-btn",
                        children: "← Back"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Programs.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this),
                    NEURON_DATA.map((node, idx)=>{
                        const dx = 50 - node.position.left;
                        const dy = 50 - node.position.top;
                        const biasAngle = Math.atan2(dy, dx);
                        const { paths, dots } = buildDendrites(node.seed, biasAngle);
                        const buttonSize = 150; // px — the visible soma; dendrites extend beyond via overflow
                        const isActive = hoveredNode === node.id || activeNode === node.id;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onClick: ()=>handleNodeClick(node.id),
                            onMouseEnter: ()=>setHoveredNode(node.id),
                            onMouseLeave: ()=>setHoveredNode(null),
                            style: {
                                position: "absolute",
                                top: `${node.position.top}%`,
                                left: `${node.position.left}%`,
                                width: buttonSize,
                                height: buttonSize,
                                marginTop: -buttonSize / 2,
                                marginLeft: -buttonSize / 2,
                                cursor: "pointer",
                                zIndex: 2,
                                pointerEvents: "auto",
                                color: node.color,
                                animation: `hiFloat ${6 + idx * 0.6}s ease-in-out infinite`,
                                animationDelay: `${idx * 0.4}s`,
                                transition: "transform 0.25s ease",
                                transform: isActive ? "scale(1.06)" : "scale(1)"
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    position: "relative",
                                    width: "100%",
                                    height: "100%"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            position: "absolute",
                                            inset: "-14%",
                                            borderRadius: "50%",
                                            border: `1px solid ${node.color}`,
                                            animation: `hiPulseRing ${4 + idx * 0.4}s ease-in-out infinite`,
                                            animationDelay: `${idx * 0.3}s`,
                                            pointerEvents: "none"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Programs.tsx",
                                        lineNumber: 274,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 200 200",
                                        width: "100%",
                                        height: "100%",
                                        style: {
                                            overflow: "visible"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                                        id: `soma-grad-${node.id}`,
                                                        cx: "35%",
                                                        cy: "30%",
                                                        r: "72%",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "0%",
                                                                stopColor: "#FFFFFF",
                                                                stopOpacity: "0.92"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 290,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "32%",
                                                                stopColor: node.color,
                                                                stopOpacity: "1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 291,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "72%",
                                                                stopColor: node.color,
                                                                stopOpacity: "0.88"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 292,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "100%",
                                                                stopColor: node.color,
                                                                stopOpacity: "0.35"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 293,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                                        id: `fiber-glow-${node.id}`,
                                                        x: "-50%",
                                                        y: "-50%",
                                                        width: "200%",
                                                        height: "200%",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                                                stdDeviation: "0.6",
                                                                result: "blur"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 296,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                        in: "blur"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                                        lineNumber: 298,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                                        in: "SourceGraphic"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                                        lineNumber: 299,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/experience/Programs.tsx",
                                                                lineNumber: 297,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                        lineNumber: 295,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 288,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                stroke: node.color,
                                                strokeLinecap: "round",
                                                fill: "none",
                                                filter: `url(#fiber-glow-${node.id})`,
                                                children: paths.map((p, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: p.d,
                                                        strokeWidth: p.width,
                                                        opacity: p.opacity
                                                    }, i, false, {
                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 305,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                                fill: node.color,
                                                children: dots.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: d.x,
                                                        cy: d.y,
                                                        r: d.r,
                                                        opacity: d.opacity
                                                    }, i, false, {
                                                        fileName: "[project]/src/experience/Programs.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 312,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: BLOB_PATH,
                                                fill: `url(#soma-grad-${node.id})`,
                                                stroke: node.color,
                                                strokeWidth: 2,
                                                style: {
                                                    animation: `hiSomaGlow ${4.5 + idx * 0.5}s ease-in-out infinite`,
                                                    animationDelay: `${idx * 0.3}s`
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 319,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/experience/Programs.tsx",
                                        lineNumber: 287,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            position: "absolute",
                                            inset: 0,
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            pointerEvents: "none",
                                            padding: "0 20%",
                                            textAlign: "center"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    marginBottom: 4,
                                                    zIndex: 2
                                                },
                                                children: getIcon(node.id, node.color)
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 342,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    fontFamily: "'Fraunces', Georgia, serif",
                                                    fontWeight: 700,
                                                    fontSize: "clamp(11px, 1.1vw, 15px)",
                                                    letterSpacing: "0.03em",
                                                    textTransform: "uppercase",
                                                    color: "#F5F8FF",
                                                    textShadow: "0 1px 3px rgba(0,0,0,0.5)",
                                                    lineHeight: 1.25,
                                                    zIndex: 2
                                                },
                                                children: node.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Programs.tsx",
                                                lineNumber: 345,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/experience/Programs.tsx",
                                        lineNumber: 329,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Programs.tsx",
                                lineNumber: 272,
                                columnNumber: 15
                            }, this)
                        }, node.id, false, {
                            fileName: "[project]/src/experience/Programs.tsx",
                            lineNumber: 249,
                            columnNumber: 13
                        }, this);
                    }),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        children: activeData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 24
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: 24
                            },
                            transition: {
                                duration: 0.3,
                                ease: "easeOut"
                            },
                            style: {
                                position: "absolute",
                                bottom: "6vh",
                                left: "50%",
                                transform: "translateX(-50%)",
                                zIndex: 20,
                                width: "min(90vw, 480px)",
                                padding: "22px 28px",
                                borderRadius: 24,
                                background: `radial-gradient(130% 90% at 50% 0%, color-mix(in srgb, ${activeData.color} 16%, transparent) 0%, transparent 62%), var(--glass-skin), rgba(8,14,28,0.68)`,
                                border: `1px solid color-mix(in srgb, ${activeData.color} 45%, transparent)`,
                                boxShadow: `0 30px 70px -18px rgba(0,0,0,0.9), 0 0 44px -14px color-mix(in srgb, ${activeData.color} 60%, transparent), var(--clay-mould)`,
                                backdropFilter: "var(--glass-blur, blur(20px) saturate(160%))",
                                WebkitBackdropFilter: "var(--glass-blur, blur(20px) saturate(160%))"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveNode(null),
                                    style: {
                                        position: "absolute",
                                        top: 10,
                                        right: 14,
                                        background: "none",
                                        border: "none",
                                        color: "rgba(255,255,255,0.6)",
                                        fontSize: "1.1rem",
                                        cursor: "pointer",
                                        lineHeight: 1
                                    },
                                    "aria-label": "Close"
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/Programs.tsx",
                                    lineNumber: 392,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        margin: 0,
                                        marginBottom: 6,
                                        color: activeData.color,
                                        fontSize: "1.15rem",
                                        letterSpacing: "0.06em",
                                        textTransform: "uppercase"
                                    },
                                    children: activeData.label
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/Programs.tsx",
                                    lineNumber: 409,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        margin: 0,
                                        fontSize: "0.92rem",
                                        lineHeight: 1.5,
                                        color: "rgba(255,255,255,0.85)"
                                    },
                                    children: activeData.description
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/Programs.tsx",
                                    lineNumber: 421,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, activeData.id, true, {
                            fileName: "[project]/src/experience/Programs.tsx",
                            lineNumber: 369,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Programs.tsx",
                        lineNumber: 367,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Programs.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(ProgramsSection, "NXAoZ1Jk0m+NTEc+2DG9tpnmrvg=");
_c4 = ProgramsSection;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "BrainIcon");
__turbopack_context__.k.register(_c1, "SynapseIcon");
__turbopack_context__.k.register(_c2, "NodeIcon");
__turbopack_context__.k.register(_c3, "ClipboardIcon");
__turbopack_context__.k.register(_c4, "ProgramsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Company.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Company
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)");
;
;
;
;
const BELIEFS = [
    {
        h: "What we believe",
        p: "Clarity, focus, and calm under pressure are trainable skills, not fixed traits."
    },
    {
        h: "How we work",
        p: "One-to-one coaching, grounded in measurable neuroscience protocols, not generic frameworks."
    },
    {
        h: "Who it's for",
        p: "Leaders and teams who need to perform reliably in decisions that matter."
    }
];
function Company({ onClose, onEnterLab }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SECTIONS"].company;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        eyebrow: "Region: Right Frontal — Strategy, integration, calm control",
        title: "Company",
        accentColor: meta.accent,
        onClose: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "sec__lead",
                children: "We build performance training on neuroscience, not motivation slogans. Every lab in the program started as a question about what's actually happening in the brain during high-stakes moments — then became a protocol."
            }, void 0, false, {
                fileName: "[project]/src/experience/Company.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__rows",
                children: BELIEFS.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sec__row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "sec__h3",
                                children: row.h
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Company.tsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "sec__tile-p",
                                children: row.p
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Company.tsx",
                                lineNumber: 31,
                                columnNumber: 13
                            }, this)
                        ]
                    }, row.h, true, {
                        fileName: "[project]/src/experience/Company.tsx",
                        lineNumber: 29,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/experience/Company.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__divider"
            }, void 0, false, {
                fileName: "[project]/src/experience/Company.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onEnterLab: onEnterLab
            }, void 0, false, {
                fileName: "[project]/src/experience/Company.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Company.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c = Company;
var _c;
__turbopack_context__.k.register(_c, "Company");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Franchise.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Franchise
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
// ─── Font & colour constants ─────────────────────────────────────────────────
const MONO = "'JetBrains Mono', monospace";
const TEXT_PRIMARY = "#F5F8FF";
const TEXT_SECONDARY = "#8FA0C0";
const BORDER_COLOR = "rgba(255,255,255,0.1)";
// ─── Data ────────────────────────────────────────────────────────────────────
const SIGNALS = [
    {
        tag: "SIGNAL_01",
        title: "Apply & qualify",
        desc: "Tell us about your market, your background, and why this city needs a node. Reviewed weekly."
    },
    {
        tag: "SIGNAL_02",
        title: "Certify as a lab coach",
        desc: "A 3‑week intensive on curriculum delivery, safety protocol, and the teaching philosophy behind every lab."
    },
    {
        tag: "SIGNAL_03",
        title: "Launch in your market",
        desc: "Brand system, marketing playbook, and ops tooling hand off. Opening day runs on rails."
    }
];
const INCLUDED = [
    {
        title: "Full curriculum",
        desc: "Every lesson, worksheet, and lab sequence, iterated on for years."
    },
    {
        title: "Coach certification",
        desc: "Structured onboarding so every coach delivers the same experience."
    },
    {
        title: "Brand system",
        desc: "Logo, signage, templates, and guidelines, ready to apply locally."
    },
    {
        title: "Marketing playbook",
        desc: "Launch campaigns, partnership scripts, enrollment funnels."
    },
    {
        title: "Ops & tooling",
        desc: "Scheduling, billing, and reporting, already built."
    },
    {
        title: "Ongoing support",
        desc: "A direct line to HQ for updates and new curriculum drops."
    }
];
// ─── Network diagram data ──────────────────────────────────────────────────
const HUB = {
    x: 500,
    y: 30
};
const NODES = [
    {
        x: 120,
        y: 190,
        value: "24",
        label: "ACTIVE NODES"
    },
    {
        x: 380,
        y: 190,
        value: "11",
        label: "REGIONS LIVE"
    },
    {
        x: 620,
        y: 190,
        value: "94%",
        label: "COACH RETENTION"
    },
    {
        x: 880,
        y: 190,
        value: "4.9",
        label: "SIGNAL RATING"
    }
];
// ─── Helpers ──────────────────────────────────────────────────────────────────
function curvePath(x, y) {
    const midX = (HUB.x + x) / 2;
    const midY = HUB.y + (y - HUB.y) * 0.55;
    return `M${HUB.x},${HUB.y} Q${midX},${midY} ${x},${y}`;
}
// Lightens a #RRGGBB hex color by mixing it toward white — used for any
// TEXT drawn in the accent color, so it stays legible on the dark
// background no matter how dark/muted the raw accent hex is.
function lightenForText(hex, amount = 0.55) {
    const clean = hex.replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c)=>c + c).join("") : clean;
    const bigint = parseInt(full, 16);
    const r = bigint >> 16 & 255;
    const g = bigint >> 8 & 255;
    const b = bigint & 255;
    const mix = (channel)=>Math.round(channel + (255 - channel) * amount);
    return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}
// Converts a #RRGGBB hex string into an rgba() string so accent colours
// can safely be used with opacity against the dark background.
function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const bigint = parseInt(clean.length === 3 ? clean.split("").map((c)=>c + c).join("") : clean, 16);
    const r = bigint >> 16 & 255;
    const g = bigint >> 8 & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function Franchise({ onClose, onEnterLab }) {
    _s();
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SECTIONS"].franchise;
    const accent = meta.accent || "#38BDF8";
    const accentText = lightenForText(accent, 0.55); // legible variant for text, vs. raw accent for borders/glows
    const [activeNode, setActiveNode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // ─── The required background from NeuralPathwayInterface ────────────────
    const neuralBackground = "radial-gradient(circle, #101828 0%, #030509 70%)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0,
            scale: 0.94,
            y: 30
        },
        animate: {
            opacity: 1,
            scale: 1,
            y: 0
        },
        exit: {
            opacity: 0,
            scale: 0.94,
            y: -30
        },
        transition: {
            duration: 0.4,
            ease: "easeOut"
        },
        style: {
            position: "fixed",
            inset: 0,
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
            color: "#F5F8FF"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fr-root",
            style: {
                width: "100%",
                maxWidth: 760
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                background: neuralBackground,
                eyebrow: "Region: Right Temporal — Pattern recognition, sensory interpretation",
                title: "Franchise",
                accentColor: accent,
                onClose: onClose,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            inset: 0,
                            pointerEvents: "none",
                            opacity: 0.06,
                            backgroundImage: `linear-gradient(${accent} 1px, transparent 1px), linear-gradient(90deg, ${accent} 1px, transparent 1px)`,
                            backgroundSize: "34px 34px",
                            maskImage: "radial-gradient(ellipse at 30% 0%, black, transparent 70%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 124,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontFamily: MONO,
                            fontSize: 11,
                            letterSpacing: "0.18em",
                            color: accentText,
                            marginBottom: 10,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            fontWeight: 600
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "blink-dot",
                                style: {
                                    width: 6,
                                    height: 6,
                                    borderRadius: "50%",
                                    background: accent,
                                    display: "inline-block",
                                    animation: "fr-blink 1.8s ease-in-out infinite"
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 150,
                                columnNumber: 13
                            }, this),
                            "NETWORK_EXPANSION // OPEN"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 137,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: 17,
                            lineHeight: 1.7,
                            color: "#E2E8F0",
                            maxWidth: 620,
                            marginBottom: 36
                        },
                        children: "Every lab is a node on the same network. License the curriculum, the coach certification, and the brand system, and stand up a node in your own city — wired into everything we've already built."
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 164,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "relative",
                            width: "100%",
                            marginBottom: 44,
                            overflow: "hidden",
                            border: `1px solid rgba(255,255,255,0.1)`,
                            borderRadius: 26,
                            background: "var(--glass-skin), rgba(10,14,24,0.65)",
                            backdropFilter: "var(--glass-blur)",
                            WebkitBackdropFilter: "var(--glass-blur)",
                            boxShadow: "var(--clay-lift), var(--clay-mould)",
                            padding: "24px 20px 0"
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 1000 220",
                                style: {
                                    width: "100%",
                                    height: "auto",
                                    display: "block"
                                },
                                children: [
                                    NODES.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: curvePath(n.x, n.y),
                                            fill: "none",
                                            stroke: accent,
                                            strokeWidth: 1.5,
                                            opacity: 0.35
                                        }, n.label, false, {
                                            fileName: "[project]/src/experience/Franchise.tsx",
                                            lineNumber: 188,
                                            columnNumber: 17
                                        }, this)),
                                    NODES.map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                            r: 4,
                                            fill: "#FFFFFF",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animateMotion", {
                                                    dur: `${2.6 + i * 0.4}s`,
                                                    begin: `${i * 0.35}s`,
                                                    repeatCount: "indefinite",
                                                    path: curvePath(n.x, n.y)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/experience/Franchise.tsx",
                                                    lineNumber: 199,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("animate", {
                                                    attributeName: "opacity",
                                                    values: "0;1;0",
                                                    dur: `${2.6 + i * 0.4}s`,
                                                    begin: `${i * 0.35}s`,
                                                    repeatCount: "indefinite"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/experience/Franchise.tsx",
                                                    lineNumber: 205,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, `particle-${n.label}`, true, {
                                            fileName: "[project]/src/experience/Franchise.tsx",
                                            lineNumber: 198,
                                            columnNumber: 17
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: HUB.x,
                                        cy: HUB.y,
                                        r: 16,
                                        fill: "none",
                                        stroke: "#FFFFFF",
                                        strokeWidth: 1,
                                        opacity: 0.3,
                                        style: {
                                            animation: "fr-pulse 2.4s ease-in-out infinite",
                                            transformOrigin: `${HUB.x}px ${HUB.y}px`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 214,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: HUB.x,
                                        cy: HUB.y,
                                        r: 6,
                                        fill: "#FFFFFF"
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 227,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 186,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: MONO,
                                    fontSize: 10,
                                    letterSpacing: "0.14em",
                                    color: "#F5F8FF",
                                    textAlign: "center",
                                    marginTop: -4,
                                    marginBottom: 16,
                                    opacity: 0.8,
                                    fontWeight: 600
                                },
                                children: "SOURCE NODE — HQ"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "grid",
                                    gridTemplateColumns: "repeat(4, 1fr)",
                                    borderTop: `1px solid ${BORDER_COLOR}`
                                },
                                children: NODES.map((n, i)=>{
                                    const isActive = activeNode === n.label;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        whileHover: {
                                            scale: 1.02
                                        },
                                        whileTap: {
                                            scale: 0.98
                                        },
                                        onClick: ()=>setActiveNode(isActive ? null : n.label),
                                        style: {
                                            padding: "16px 10px 18px",
                                            textAlign: "center",
                                            borderLeft: i > 0 ? `1px solid ${BORDER_COLOR}` : "none",
                                            cursor: "pointer",
                                            position: "relative",
                                            background: isActive ? hexToRgba(accent, 0.08) : "transparent",
                                            transition: "background 0.2s ease"
                                        },
                                        children: [
                                            isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: "absolute",
                                                    inset: 0,
                                                    borderRadius: 0,
                                                    boxShadow: `inset 0 0 30px ${hexToRgba(accent, 0.19)}`,
                                                    pointerEvents: "none"
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 273,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontFamily: MONO,
                                                    fontSize: 24,
                                                    fontWeight: 700,
                                                    color: isActive ? accentText : TEXT_PRIMARY,
                                                    marginBottom: 4,
                                                    transition: "color 0.2s ease"
                                                },
                                                children: n.value
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 283,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontFamily: MONO,
                                                    fontSize: 9.5,
                                                    letterSpacing: "0.1em",
                                                    color: isActive ? accentText : TEXT_SECONDARY,
                                                    fontWeight: 500,
                                                    transition: "color 0.2s ease"
                                                },
                                                children: n.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 295,
                                                columnNumber: 21
                                            }, this),
                                            isActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                initial: {
                                                    opacity: 0,
                                                    y: 6
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    y: 0
                                                },
                                                style: {
                                                    fontSize: 8,
                                                    color: accentText,
                                                    letterSpacing: "0.1em",
                                                    marginTop: 4,
                                                    fontWeight: 600
                                                },
                                                children: "◉ ACTIVE"
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 308,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, n.label, true, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 257,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 247,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 171,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontFamily: MONO,
                            fontSize: 11,
                            letterSpacing: "0.14em",
                            color: TEXT_SECONDARY,
                            marginBottom: 14,
                            fontWeight: 600
                        },
                        children: "CONNECTION SEQUENCE"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 329,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                            gap: 16,
                            marginBottom: 44
                        },
                        children: SIGNALS.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                whileHover: {
                                    y: -5
                                },
                                transition: {
                                    duration: 0.2
                                },
                                style: {
                                    position: "relative",
                                    padding: "22px 24px",
                                    borderRadius: 22,
                                    border: `1px solid rgba(255,255,255,0.1)`,
                                    background: `radial-gradient(120% 90% at 0% 0%, color-mix(in srgb, ${accent} 18%, transparent), transparent 62%), var(--glass-skin), rgba(10,14,24,0.65)`,
                                    backdropFilter: "var(--glass-blur)",
                                    WebkitBackdropFilter: "var(--glass-blur)",
                                    boxShadow: "var(--clay-lift), var(--clay-mould)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontFamily: MONO,
                                            fontSize: 11,
                                            color: accentText,
                                            marginBottom: 12,
                                            letterSpacing: "0.1em",
                                            fontWeight: 600
                                        },
                                        children: s.tag
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 365,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 16,
                                            fontWeight: 600,
                                            color: TEXT_PRIMARY,
                                            marginBottom: 8
                                        },
                                        children: s.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 377,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13.5,
                                            lineHeight: 1.6,
                                            color: TEXT_SECONDARY
                                        },
                                        children: s.desc
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 380,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, s.tag, true, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 350,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 341,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "relative",
                            border: `1px solid rgba(255,255,255,0.1)`,
                            borderRadius: 24,
                            background: "var(--glass-skin), rgba(10,14,24,0.65)",
                            backdropFilter: "var(--glass-blur)",
                            WebkitBackdropFilter: "var(--glass-blur)",
                            boxShadow: "var(--clay-lift), var(--clay-mould)",
                            padding: "22px 22px 4px",
                            marginBottom: 44
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: MONO,
                                    fontSize: 11,
                                    letterSpacing: "0.14em",
                                    color: TEXT_SECONDARY,
                                    marginBottom: 6,
                                    fontWeight: 600
                                },
                                children: "WHAT TRANSFERS"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 401,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    borderTop: `1px solid ${BORDER_COLOR}`,
                                    marginTop: 10
                                },
                                children: INCLUDED.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "fr-row",
                                        style: {
                                            display: "flex",
                                            gap: 18,
                                            alignItems: "baseline",
                                            padding: "16px 4px",
                                            borderBottom: i < INCLUDED.length - 1 ? `1px solid ${BORDER_COLOR}` : "none"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontFamily: MONO,
                                                    fontSize: 11,
                                                    color: accentText,
                                                    fontWeight: 600,
                                                    width: 34,
                                                    flexShrink: 0
                                                },
                                                children: [
                                                    "//",
                                                    String(i + 1).padStart(2, "0")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 426,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 15,
                                                            fontWeight: 600,
                                                            color: TEXT_PRIMARY,
                                                            marginBottom: 4
                                                        },
                                                        children: item.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/experience/Franchise.tsx",
                                                        lineNumber: 439,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 13.5,
                                                            lineHeight: 1.55,
                                                            color: TEXT_SECONDARY
                                                        },
                                                        children: item.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/experience/Franchise.tsx",
                                                        lineNumber: 442,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/experience/Franchise.tsx",
                                                lineNumber: 438,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, item.title, true, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 415,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 413,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 388,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "relative",
                            padding: "22px 26px",
                            borderRadius: 24,
                            border: `1px solid rgba(255,255,255,0.12)`,
                            background: `var(--glass-skin), rgba(12,18,36,0.4)`,
                            backdropFilter: "var(--glass-blur)",
                            WebkitBackdropFilter: "var(--glass-blur)",
                            boxShadow: "var(--clay-lift), var(--clay-mould)",
                            marginBottom: 40
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    fontFamily: MONO,
                                    fontSize: 10,
                                    letterSpacing: "0.12em",
                                    color: accentText,
                                    marginBottom: 14,
                                    fontWeight: 600
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "blink-dot",
                                        style: {
                                            width: 6,
                                            height: 6,
                                            borderRadius: "50%",
                                            background: accent,
                                            display: "inline-block",
                                            animation: "fr-blink 1.6s ease-in-out infinite"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Franchise.tsx",
                                        lineNumber: 478,
                                        columnNumber: 15
                                    }, this),
                                    "TRANSMISSION_RECEIVED — AUSTIN NODE"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 465,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: 15,
                                    lineHeight: 1.7,
                                    color: "#F1F5F9",
                                    marginBottom: 14,
                                    fontStyle: "italic"
                                },
                                children: '"The playbook was complete enough that we went from signed agreement to open doors in under ten weeks. HQ still checks the line monthly."'
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 491,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: MONO,
                                    fontSize: 11,
                                    color: TEXT_SECONDARY,
                                    letterSpacing: "0.04em"
                                },
                                children: "SOURCE: M. RODRIGUEZ // LAB OWNER, AUSTIN // NODE ACTIVE 14 MOS"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 495,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 452,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 14,
                            alignItems: "center",
                            marginBottom: 36
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                                whileHover: {
                                    scale: 1.02,
                                    boxShadow: "0 0 20px rgba(255,255,255,0.4)"
                                },
                                whileTap: {
                                    scale: 0.98
                                },
                                style: {
                                    padding: "15px 30px",
                                    borderRadius: 999,
                                    border: "1px solid rgba(255,255,255,0.85)",
                                    background: "linear-gradient(160deg, #FFFFFF 0%, #D8DEEE 100%)",
                                    boxShadow: "inset 0 2px 2px rgba(255,255,255,0.6), inset 0 -4px 8px rgba(0,0,0,0.08), 0 14px 30px -10px rgba(255,255,255,0.4)",
                                    color: "#020B24",
                                    fontFamily: MONO,
                                    fontSize: 12,
                                    fontWeight: 700,
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    transition: "transform 0.24s ease, box-shadow 0.24s ease"
                                },
                                children: "Initiate franchise inquiry"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 502,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                                whileHover: {
                                    scale: 1.02
                                },
                                whileTap: {
                                    scale: 0.98
                                },
                                style: {
                                    padding: "15px 26px",
                                    borderRadius: 999,
                                    border: `1px solid color-mix(in srgb, ${accent} 70%, transparent)`,
                                    background: `linear-gradient(160deg, color-mix(in srgb, ${accent} 34%, transparent) 0%, color-mix(in srgb, ${accent} 10%, transparent) 100%)`,
                                    boxShadow: `inset 0 2px 2px rgba(255,255,255,0.26), inset 0 -4px 8px rgba(0,0,0,0.3), 0 14px 30px -10px color-mix(in srgb, ${accent} 60%, transparent)`,
                                    color: "#F8FAFC",
                                    fontFamily: MONO,
                                    fontSize: 12,
                                    fontWeight: 600,
                                    letterSpacing: "0.14em",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    transition: "transform 0.24s ease, box-shadow 0.24s ease"
                                },
                                children: "Download network brief"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Franchise.tsx",
                                lineNumber: 523,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 501,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        onEnterLab: onEnterLab,
                        title: "Enter a lab"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Franchise.tsx",
                        lineNumber: 546,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Franchise.tsx",
                lineNumber: 116,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/experience/Franchise.tsx",
            lineNumber: 115,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/experience/Franchise.tsx",
        lineNumber: 98,
        columnNumber: 5
    }, this);
}
_s(Franchise, "wtfk//z/VXXGbTBATeVsY5LMgS4=");
_c = Franchise;
var _c;
__turbopack_context__.k.register(_c, "Franchise");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Contact.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Contact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
function Contact({ onClose, onEnterLab }) {
    _s();
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SECTIONS"].contact;
    const [sent, setSent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        eyebrow: "Region: Parietal — Spatial mapping, sensory integration",
        title: "Contact",
        accentColor: meta.accent,
        onClose: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "sec__lead",
                children: "Questions about a lab, coaching, or franchising? Send a note and we'll get back to you."
            }, void 0, false, {
                fileName: "[project]/src/experience/Contact.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            sent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__notice",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                        size: 18,
                        strokeWidth: 1.8
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Contact.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this),
                    "Thanks — your message has been sent."
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Contact.tsx",
                lineNumber: 24,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "sec__form",
                onSubmit: (e)=>{
                    e.preventDefault();
                    setSent(true);
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "sec__input",
                        placeholder: "Your name",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Contact.tsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        className: "sec__input",
                        type: "email",
                        placeholder: "Email address",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Contact.tsx",
                        lineNumber: 37,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                        className: "sec__input",
                        style: {
                            minHeight: 130,
                            resize: "vertical"
                        },
                        placeholder: "Message",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Contact.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "sec__btn",
                        type: "submit",
                        children: "Send message"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Contact.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Contact.tsx",
                lineNumber: 29,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sec__divider"
            }, void 0, false, {
                fileName: "[project]/src/experience/Contact.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                onEnterLab: onEnterLab,
                title: "Or jump into a lab"
            }, void 0, false, {
                fileName: "[project]/src/experience/Contact.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Contact.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_s(Contact, "w1r8qcELTw7JaSiaZyfNUqRzIeA=");
_c = Contact;
var _c;
__turbopack_context__.k.register(_c, "Contact");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/AboutUs.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AboutUsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionshell.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabPicker.tsx [app-client] (ecmascript)");
;
;
;
;
// --- Inline SVG icons (self-contained) ---
const BrainIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "42",
        height: "42",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 4a4 4 0 0 1 3.5 6.5A4 4 0 0 1 12 18a4 4 0 0 1-3.5-6.5A4 4 0 0 1 12 4z"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 8,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 12v4"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 9,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 8v2"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 10,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 12h6"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 11,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "8"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 12,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/AboutUs.tsx",
        lineNumber: 7,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = BrainIcon;
const TargetIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "42",
        height: "42",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "10"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 18,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "6"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 19,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 20,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "12",
                y1: "2",
                x2: "12",
                y2: "4"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 21,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "12",
                y1: "20",
                x2: "12",
                y2: "22"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 22,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "2",
                y1: "12",
                x2: "4",
                y2: "12"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 23,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "20",
                y1: "12",
                x2: "22",
                y2: "12"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 24,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/AboutUs.tsx",
        lineNumber: 17,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = TargetIcon;
const BookIcon = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "42",
        height: "42",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 30,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 31,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "9",
                y1: "6",
                x2: "16",
                y2: "6"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 32,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "9",
                y1: "10",
                x2: "16",
                y2: "10"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 33,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "9",
                y1: "14",
                x2: "14",
                y2: "14"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 34,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/AboutUs.tsx",
        lineNumber: 29,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c2 = BookIcon;
// --- Dummy data ---
const teamMembers = [
    {
        name: "Dr. Elena Voss",
        role: "Chief Neuroscientist",
        bio: "Former lead researcher at the Max Planck Institute, Elena translates brain plasticity into daily leadership practices.",
        icon: BrainIcon
    },
    {
        name: "Marcus Reed",
        role: "Head of Coaching",
        bio: "Executive coach with 20+ years of practice, Marcus specialises in conflict resolution and high‑stakes decision‑making.",
        icon: TargetIcon
    },
    {
        name: "Priya Sharma",
        role: "Director of Learning Design",
        bio: "Priya architects the lab curriculum, ensuring every exercise is backed by peer‑reviewed neuroscience.",
        icon: BookIcon
    }
];
const values = [
    {
        title: "Precision over platitude",
        desc: "We train specific neural circuits, not generic soft skills."
    },
    {
        title: "Curiosity over certainty",
        desc: "Every lab starts with a question, not a prescription."
    },
    {
        title: "Integration over isolation",
        desc: "Learning happens in connection—with yourself and others."
    }
];
const stats = [
    {
        k: "12+",
        v: "Years of applied neuroscience research"
    },
    {
        k: "800+",
        v: "Leaders trained across 6 continents"
    },
    {
        k: "94%",
        v: "Report lasting change after 90 days"
    }
];
// --- Styles (shared) ---
const bodyText = {
    fontSize: 17,
    lineHeight: 1.7,
    color: "var(--muted-foreground, #C7D2E8)"
};
function AboutUsSection({ onClose, onEnterLab }) {
    const meta = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SECTIONS"].about;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionshell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        eyebrow: "Region: Cerebellum — Precision, timing, motor refinement",
        title: "About Us",
        accentColor: meta.accent,
        onClose: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes fadeUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.6s ease-out forwards;
        }
        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
      `
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-up",
                style: {
                    marginBottom: 44
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            ...bodyText,
                            maxWidth: 680,
                            fontSize: 18,
                            letterSpacing: "-0.01em",
                            background: "linear-gradient(135deg, #E8EDFF 0%, #A8B8D8 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            marginBottom: 16
                        },
                        children: "Riaura was built to help leaders return to their own source voice with more clarity, steadiness, and precision."
                    }, void 0, false, {
                        fileName: "[project]/src/experience/AboutUs.tsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            ...bodyText,
                            maxWidth: 600,
                            fontSize: 16,
                            color: "var(--muted-foreground, #A8B8D8)"
                        },
                        children: "We don't believe in one‑size‑fits‑all programs. Each lab is a neural pathway, designed to rewire the way you think, decide, and connect. Our approach is rooted in cognitive science, behavioural economics, and decades of coaching practice."
                    }, void 0, false, {
                        fileName: "[project]/src/experience/AboutUs.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-up delay-1",
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                    gap: 18,
                    marginBottom: 48
                },
                children: stats.map((stat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sec__tile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: "'Fraunces', Georgia, serif",
                                    fontSize: 30,
                                    fontWeight: 600,
                                    letterSpacing: "-0.02em",
                                    background: `linear-gradient(135deg, #FFFFFF 60%, ${meta.accent}cc)`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    lineHeight: 1.2
                                },
                                children: stat.k
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: 13,
                                    fontWeight: 450,
                                    color: "var(--muted-foreground, #8FA1C4)",
                                    marginTop: 6,
                                    letterSpacing: "-0.01em"
                                },
                                children: stat.v
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, this)
                        ]
                    }, stat.v, true, {
                        fileName: "[project]/src/experience/AboutUs.tsx",
                        lineNumber: 157,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "animate-fade-up delay-2",
                style: {
                    fontFamily: "'Fraunces', Georgia, serif",
                    fontSize: 22,
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                    color: "var(--foreground, #F5F8FF)",
                    marginBottom: 18
                },
                children: "Our core principles"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 189,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-up delay-2",
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 18,
                    marginBottom: 48
                },
                children: values.map((value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sec__tile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: "'Fraunces', Georgia, serif",
                                    fontSize: 18,
                                    fontWeight: 500,
                                    letterSpacing: "-0.01em",
                                    color: "var(--foreground, #F5F8FF)",
                                    marginBottom: 6,
                                    borderLeft: `3px solid ${meta.accent}`,
                                    paddingLeft: 12
                                },
                                children: value.title
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 213,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: 14,
                                    color: "var(--muted-foreground, #A8B8D8)",
                                    lineHeight: 1.6,
                                    paddingLeft: 15
                                },
                                children: value.desc
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 227,
                                columnNumber: 13
                            }, this)
                        ]
                    }, value.title, true, {
                        fileName: "[project]/src/experience/AboutUs.tsx",
                        lineNumber: 212,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "animate-fade-up delay-3",
                style: {
                    fontFamily: "'Fraunces', Georgia, serif",
                    fontSize: 22,
                    fontWeight: 500,
                    letterSpacing: "-0.02em",
                    color: "var(--foreground, #F5F8FF)",
                    marginBottom: 18
                },
                children: "Meet the team"
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 242,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-up delay-3",
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 20,
                    marginBottom: 44
                },
                children: teamMembers.map((member)=>{
                    const Icon = member.icon;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sec__tile",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: 12,
                                    display: "block",
                                    color: meta.accent,
                                    opacity: 0.8
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {}, void 0, false, {
                                    fileName: "[project]/src/experience/AboutUs.tsx",
                                    lineNumber: 276,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 268,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontFamily: "'Fraunces', Georgia, serif",
                                    fontSize: 18,
                                    fontWeight: 500,
                                    letterSpacing: "-0.01em",
                                    color: "var(--foreground, #F5F8FF)"
                                },
                                children: member.name
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 278,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: 13,
                                    fontWeight: 500,
                                    color: meta.accent,
                                    marginTop: 2,
                                    marginBottom: 10,
                                    letterSpacing: "0.02em",
                                    textTransform: "uppercase"
                                },
                                children: member.role
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 289,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    fontSize: 14,
                                    lineHeight: 1.6,
                                    color: "var(--muted-foreground, #A8B8D8)"
                                },
                                children: member.bio
                            }, void 0, false, {
                                fileName: "[project]/src/experience/AboutUs.tsx",
                                lineNumber: 302,
                                columnNumber: 15
                            }, this)
                        ]
                    }, member.name, true, {
                        fileName: "[project]/src/experience/AboutUs.tsx",
                        lineNumber: 267,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "animate-fade-up delay-4",
                style: {
                    paddingTop: 8,
                    borderTop: "1px solid rgba(255,255,255,0.05)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabPicker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    onEnterLab: onEnterLab
                }, void 0, false, {
                    fileName: "[project]/src/experience/AboutUs.tsx",
                    lineNumber: 324,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/AboutUs.tsx",
                lineNumber: 317,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/AboutUs.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_c3 = AboutUsSection;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "BrainIcon");
__turbopack_context__.k.register(_c1, "TargetIcon");
__turbopack_context__.k.register(_c2, "BookIcon");
__turbopack_context__.k.register(_c3, "AboutUsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/LabSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LabSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
;
;
function LabSection({ lab, onClose }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        className: "lab-modal",
        style: {
            "--accent": lab.color
        },
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        transition: {
            duration: 0.32
        },
        onClick: onClose,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lab-modal__scrim"
            }, void 0, false, {
                fileName: "[project]/src/experience/LabSection.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                className: "lab-modal__panel",
                initial: {
                    opacity: 0,
                    y: 22,
                    scale: 0.97
                },
                animate: {
                    opacity: 1,
                    y: 0,
                    scale: 1
                },
                exit: {
                    opacity: 0,
                    y: 16,
                    scale: 0.98
                },
                transition: {
                    duration: 0.4,
                    ease: [
                        0.16,
                        1,
                        0.3,
                        1
                    ]
                },
                // The scrim closes on click; the panel must not.
                onClick: (event)=>event.stopPropagation(),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lab-modal__head",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "lab-modal__tag",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "lab-modal__tag-dot"
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/LabSection.tsx",
                                    lineNumber: 42,
                                    columnNumber: 13
                                }, this),
                                "Lab"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/experience/LabSection.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/experience/LabSection.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "lab-modal__title",
                        children: lab.name
                    }, void 0, false, {
                        fileName: "[project]/src/experience/LabSection.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lab-modal__rule"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/LabSection.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "lab-modal__desc",
                        children: lab.desc
                    }, void 0, false, {
                        fileName: "[project]/src/experience/LabSection.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lab-modal__actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "lab-modal__btn lab-modal__btn--primary",
                                onClick: onClose,
                                children: "Continue"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/LabSection.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "lab-modal__btn lab-modal__btn--ghost",
                                onClick: onClose,
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/LabSection.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/LabSection.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/LabSection.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/LabSection.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = LabSection;
var _c;
__turbopack_context__.k.register(_c, "LabSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/Events.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EventsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/components/NeuralPlexus.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const EVENTS = [
    {
        id: "ev-1",
        title: "Neural Foundations Showcase",
        date: "Aug 14, 2026",
        time: "6:00 PM",
        location: "Main Campus, Hall A",
        format: "In-person",
        description: "A live walkthrough of the latest lab breakthroughs, open to the public with Q&A afterward.",
        featured: true
    },
    {
        id: "ev-2",
        title: "Focus Lab Open House",
        date: "Aug 22, 2026",
        time: "10:00 AM",
        location: "Online",
        format: "Virtual",
        description: "Drop into a live session and see how the Focus Lab's attention-training protocol actually works."
    },
    {
        id: "ev-3",
        title: "Leadership & Vulnerability Panel",
        date: "Sep 3, 2026",
        time: "5:30 PM",
        location: "Innovation Center + Stream",
        format: "Hybrid",
        description: "A panel discussion on calibrated openness as a leadership tool, with audience Q&A both on-site and online."
    },
    {
        id: "ev-4",
        title: "Community Recovery Workshop",
        date: "Sep 18, 2026",
        time: "9:00 AM",
        location: "Wellness Pavilion",
        format: "In-person",
        description: "A hands-on session on systematic renewal practices — come ready to participate, not just watch."
    }
];
const FORMAT_COLORS = {
    "In-person": "#E0475C",
    Virtual: "#3FA8E0",
    Hybrid: "#E0A93F"
};
const FILTERS = [
    "All",
    "In-person",
    "Virtual",
    "Hybrid"
];
// ─── Icons ────────────────────────────────────────────────────────────────────
const CalendarIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "20",
        height: "20",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "5",
                width: "18",
                height: "16",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 68,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16 3v4M8 3v4M3 10h18"
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 69,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Events.tsx",
        lineNumber: 67,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = CalendarIcon;
const PinIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 21s-7-6.1-7-11.5A7 7 0 0119 9.5C19 14.9 12 21 12 21z"
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 75,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "9.5",
                r: "2.3"
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 76,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Events.tsx",
        lineNumber: 74,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c1 = PinIcon;
const SparkIcon = ({ color })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "18",
        height: "18",
        viewBox: "0 0 24 24",
        fill: color,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 2l1.8 5.6L19 9l-5.2 1.4L12 16l-1.8-5.6L5 9l5.2-1.4L12 2z"
        }, void 0, false, {
            fileName: "[project]/src/experience/Events.tsx",
            lineNumber: 82,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/experience/Events.tsx",
        lineNumber: 81,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c2 = SparkIcon;
// ─── Ambient glow blobs (pure CSS, echoes the app's neuron palette) ──────────
function AmbientGlow() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes glowDrift1 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(40px,-30px) scale(1.12); } }
        @keyframes glowDrift2 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-50px,25px) scale(1.08); } }
        @keyframes glowDrift3 { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(25px,40px) scale(1.15); } }
      `
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    inset: 0,
                    overflow: "hidden",
                    pointerEvents: "none",
                    zIndex: 0
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            top: "-10%",
                            left: "8%",
                            width: 420,
                            height: 420,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(224,71,92,0.28) 0%, transparent 70%)",
                            filter: "blur(10px)",
                            animation: "glowDrift1 14s ease-in-out infinite"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            top: "40%",
                            right: "5%",
                            width: 380,
                            height: 380,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(63,168,224,0.22) 0%, transparent 70%)",
                            filter: "blur(10px)",
                            animation: "glowDrift2 18s ease-in-out infinite"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            bottom: "-5%",
                            left: "35%",
                            width: 340,
                            height: 340,
                            borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(224,169,63,0.2) 0%, transparent 70%)",
                            filter: "blur(10px)",
                            animation: "glowDrift3 16s ease-in-out infinite"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c3 = AmbientGlow;
function EventsSection({ onClose }) {
    _s();
    const [expandedId, setExpandedId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const featured = EVENTS.find((e)=>e.featured) ?? EVENTS[0];
    const rest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "EventsSection.useMemo[rest]": ()=>EVENTS.filter({
                "EventsSection.useMemo[rest]": (e)=>e.id !== featured.id && (filter === "All" || e.format === filter)
            }["EventsSection.useMemo[rest]"])
    }["EventsSection.useMemo[rest]"], [
        filter,
        featured.id
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        transition: {
            duration: 0.35
        },
        style: {
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "radial-gradient(circle, #101828 0%, #030509 70%)",
            color: "#F5F8FF",
            fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
            overflowY: "auto"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$components$2f$NeuralPlexus$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 148,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AmbientGlow, {}, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 149,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onClose,
                className: "rb-back-btn",
                children: "← Back"
            }, void 0, false, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "relative",
                    zIndex: 1,
                    padding: "13vh 6vw 6vh",
                    maxWidth: 1000,
                    margin: "0 auto"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: -12
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.5
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                style: {
                                    margin: 0,
                                    fontSize: "clamp(2.2rem, 5vw, 3.4rem)",
                                    fontWeight: 900,
                                    letterSpacing: "0.06em",
                                    textTransform: "uppercase",
                                    background: "linear-gradient(90deg, #ffffff 0%, #E0475C 55%, #ffb3bd 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                    filter: "drop-shadow(0 0 26px rgba(224,71,92,0.35))"
                                },
                                children: "HI Events"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    marginTop: 10,
                                    fontSize: "1.02rem",
                                    opacity: 0.75,
                                    letterSpacing: "0.02em",
                                    maxWidth: 560
                                },
                                children: "Where the network connects in person — talks, showcases, and hands-on sessions across every lab."
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 173,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.55,
                            delay: 0.1
                        },
                        style: {
                            marginTop: 36,
                            borderRadius: 26,
                            padding: "30px 34px",
                            position: "relative",
                            overflow: "hidden",
                            background: `radial-gradient(130% 90% at 0% 0%, ${FORMAT_COLORS[featured.format]}2e 0%, transparent 62%), var(--glass-skin), rgba(12,18,36,0.5)`,
                            border: `1px solid ${FORMAT_COLORS[featured.format]}66`,
                            backdropFilter: "var(--glass-blur)",
                            WebkitBackdropFilter: "var(--glass-blur)",
                            boxShadow: `var(--clay-lift), var(--clay-mould), 0 0 50px -16px ${FORMAT_COLORS[featured.format]}55`
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                    marginBottom: 14
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SparkIcon, {
                                        color: FORMAT_COLORS[featured.format]
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Events.tsx",
                                        lineNumber: 196,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: "0.72rem",
                                            fontWeight: 800,
                                            letterSpacing: "0.16em",
                                            textTransform: "uppercase",
                                            color: FORMAT_COLORS[featured.format]
                                        },
                                        children: "Featured Event"
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/Events.tsx",
                                        lineNumber: 197,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 195,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                style: {
                                    margin: 0,
                                    fontSize: "clamp(1.4rem, 3vw, 2rem)",
                                    fontWeight: 800
                                },
                                children: featured.title
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 20,
                                    marginTop: 14,
                                    fontSize: "0.92rem",
                                    opacity: 0.9
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 7
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CalendarIcon, {
                                                color: FORMAT_COLORS[featured.format]
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 214,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    featured.date,
                                                    " · ",
                                                    featured.time
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 215,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/experience/Events.tsx",
                                        lineNumber: 213,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 7
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PinIcon, {
                                                color: FORMAT_COLORS[featured.format]
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 218,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: featured.location
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 219,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/experience/Events.tsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 212,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    marginTop: 16,
                                    marginBottom: 22,
                                    fontSize: "0.98rem",
                                    lineHeight: 1.6,
                                    opacity: 0.88,
                                    maxWidth: 620
                                },
                                children: featured.description
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                                whileHover: {
                                    scale: 1.04
                                },
                                whileTap: {
                                    scale: 0.97
                                },
                                style: {
                                    padding: "12px 28px",
                                    borderRadius: 999,
                                    border: `1px solid ${FORMAT_COLORS[featured.format]}`,
                                    background: `linear-gradient(160deg, ${FORMAT_COLORS[featured.format]} 0%, ${FORMAT_COLORS[featured.format]}cc 100%)`,
                                    color: "#0A0E18",
                                    fontSize: "0.85rem",
                                    /* kept dark: sits on solid accent-colored button background */ fontWeight: 800,
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    boxShadow: `inset 0 2px 2px rgba(255,255,255,0.4), inset 0 -4px 8px rgba(0,0,0,0.15), 0 14px 30px -10px ${FORMAT_COLORS[featured.format]}77`
                                },
                                children: "Reserve Your Spot"
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            gap: 10,
                            marginTop: 40,
                            marginBottom: 20,
                            flexWrap: "wrap"
                        },
                        children: FILTERS.map((f)=>{
                            const active = filter === f;
                            const chipColor = f === "All" ? "#5aebff" : FORMAT_COLORS[f];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilter(f),
                                style: {
                                    padding: "9px 19px",
                                    borderRadius: 999,
                                    border: `1px solid ${active ? chipColor : "rgba(255,255,255,0.1)"}`,
                                    background: active ? `linear-gradient(160deg, ${chipColor}33 0%, ${chipColor}12 100%)` : "rgba(255,255,255,0.05)",
                                    color: active ? "#F5F8FF" : "#8FA0C0",
                                    fontSize: "0.78rem",
                                    fontWeight: 700,
                                    letterSpacing: "0.06em",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                    boxShadow: active ? `0 8px 20px -8px ${chipColor}55` : "0 4px 12px rgba(0,0,0,0.2)"
                                },
                                children: f
                            }, f, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 254,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 249,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 16
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                mode: "popLayout",
                                children: rest.map((ev, idx)=>{
                                    const color = FORMAT_COLORS[ev.format];
                                    const isOpen = expandedId === ev.id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        layout: true,
                                        initial: {
                                            opacity: 0,
                                            y: 16
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: -10
                                        },
                                        transition: {
                                            duration: 0.35,
                                            delay: idx * 0.06
                                        },
                                        onClick: ()=>setExpandedId(isOpen ? null : ev.id),
                                        whileHover: {
                                            scale: 1.015,
                                            borderColor: color
                                        },
                                        style: {
                                            cursor: "pointer",
                                            borderRadius: 20,
                                            padding: "20px 24px",
                                            background: isOpen ? `radial-gradient(130% 90% at 0% 0%, ${color}18 0%, transparent 62%), var(--glass-skin), rgba(10,14,24,0.65)` : "var(--glass-skin), rgba(255,255,255,0.04)",
                                            border: `1px solid ${isOpen ? color : "rgba(255,255,255,0.1)"}`,
                                            backdropFilter: "blur(16px) saturate(150%)",
                                            WebkitBackdropFilter: "blur(16px) saturate(150%)",
                                            boxShadow: isOpen ? `var(--clay-lift), 0 0 28px -10px ${color}44` : "0 14px 34px rgba(0,0,0,0.25)",
                                            transition: "background 0.25s ease, box-shadow 0.25s ease"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "flex-start",
                                                    gap: 16,
                                                    flexWrap: "wrap"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            flex: "1 1 260px"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    gap: 10,
                                                                    marginBottom: 8
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        style: {
                                                                            width: 8,
                                                                            height: 8,
                                                                            borderRadius: "50%",
                                                                            background: color,
                                                                            boxShadow: `0 0 8px ${color}`
                                                                        }
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 317,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        style: {
                                                                            fontSize: "0.68rem",
                                                                            fontWeight: 700,
                                                                            letterSpacing: "0.1em",
                                                                            textTransform: "uppercase",
                                                                            color
                                                                        },
                                                                        children: ev.format
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 318,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/experience/Events.tsx",
                                                                lineNumber: 316,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                style: {
                                                                    margin: 0,
                                                                    fontSize: "1.18rem",
                                                                    fontWeight: 700
                                                                },
                                                                children: ev.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/experience/Events.tsx",
                                                                lineNumber: 330,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/experience/Events.tsx",
                                                        lineNumber: 315,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: "flex",
                                                            flexDirection: "column",
                                                            gap: 6,
                                                            fontSize: "0.85rem",
                                                            opacity: 0.85,
                                                            flex: "0 0 auto"
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    gap: 6
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CalendarIcon, {
                                                                        color: color
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 335,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: [
                                                                            ev.date,
                                                                            " · ",
                                                                            ev.time
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 336,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/experience/Events.tsx",
                                                                lineNumber: 334,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: "flex",
                                                                    alignItems: "center",
                                                                    gap: 6
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PinIcon, {
                                                                        color: color
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 339,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: ev.location
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/experience/Events.tsx",
                                                                        lineNumber: 340,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/experience/Events.tsx",
                                                                lineNumber: 338,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/experience/Events.tsx",
                                                        lineNumber: 333,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 314,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    initial: {
                                                        opacity: 0,
                                                        height: 0
                                                    },
                                                    animate: {
                                                        opacity: 1,
                                                        height: "auto"
                                                    },
                                                    exit: {
                                                        opacity: 0,
                                                        height: 0
                                                    },
                                                    transition: {
                                                        duration: 0.25
                                                    },
                                                    style: {
                                                        overflow: "hidden"
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            style: {
                                                                marginTop: 14,
                                                                marginBottom: 10,
                                                                fontSize: "0.92rem",
                                                                lineHeight: 1.55,
                                                                opacity: 0.85
                                                            },
                                                            children: ev.description
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/experience/Events.tsx",
                                                            lineNumber: 354,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                                                            whileHover: {
                                                                scale: 1.05
                                                            },
                                                            whileTap: {
                                                                scale: 0.96
                                                            },
                                                            onClick: (e)=>e.stopPropagation(),
                                                            style: {
                                                                padding: "9px 20px",
                                                                borderRadius: 999,
                                                                border: `1px solid color-mix(in srgb, ${color} 70%, transparent)`,
                                                                background: `linear-gradient(160deg, color-mix(in srgb, ${color} 34%, transparent) 0%, color-mix(in srgb, ${color} 10%, transparent) 100%)`,
                                                                boxShadow: `inset 0 2px 2px rgba(255,255,255,0.26), inset 0 -3px 6px rgba(0,0,0,0.28), 0 10px 22px -10px color-mix(in srgb, ${color} 60%, transparent)`,
                                                                color: "#fff",
                                                                fontSize: "0.8rem",
                                                                fontWeight: 700,
                                                                letterSpacing: "0.08em",
                                                                textTransform: "uppercase",
                                                                cursor: "pointer"
                                                            },
                                                            children: "RSVP"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/experience/Events.tsx",
                                                            lineNumber: 357,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/experience/Events.tsx",
                                                    lineNumber: 347,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/Events.tsx",
                                                lineNumber: 345,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, ev.id, true, {
                                        fileName: "[project]/src/experience/Events.tsx",
                                        lineNumber: 289,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 283,
                                columnNumber: 11
                            }, this),
                            rest.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    opacity: 0.5,
                                    fontSize: "0.9rem",
                                    padding: "20px 0"
                                },
                                children: [
                                    "No ",
                                    filter.toLowerCase(),
                                    " events scheduled right now — check back soon."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/Events.tsx",
                                lineNumber: 386,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/Events.tsx",
                        lineNumber: 282,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/Events.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/Events.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
_s(EventsSection, "nzt0B9U4SIkyRAAxykjihM0KMg0=");
_c4 = EventsSection;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "CalendarIcon");
__turbopack_context__.k.register(_c1, "PinIcon");
__turbopack_context__.k.register(_c2, "SparkIcon");
__turbopack_context__.k.register(_c3, "AmbientGlow");
__turbopack_context__.k.register(_c4, "EventsSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/experience/App.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-2.js [app-client] (ecmascript) <export default as Volume2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/volume-x.js [app-client] (ecmascript) <export default as VolumeX>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-client] (ecmascript) <export default as House>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/package.js [app-client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/target.js [app-client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.js [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-client] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/users.js [app-client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/file-text.js [app-client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/brain.js [app-client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mouse$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mouse.js [app-client] (ecmascript) <export default as Mouse>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$GLTFLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/loaders/GLTFLoader.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$DRACOLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/loaders/DRACOLoader.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$EffectComposer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/EffectComposer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$RenderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/RenderPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$UnrealBloomPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/UnrealBloomPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$ShaderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/examples/jsm/postprocessing/ShaderPass.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Sectionregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Labregistry.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Home$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Home.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Programs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Programs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Company$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Company.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Franchise$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Franchise.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Contact$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Contact.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$AboutUs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/AboutUs.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/LabSection.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Events$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/experience/Events.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const brainModelUrl = "/models/brain.glb";
// ─── Tuning constants ─────────────────────────────────────────────────────────
// The model faces away from the camera by default — this is the ONLY knob
// that controls which side of the model faces the camera. If it ever looks
// off again, nudge this in small increments (it's a full turn, not a slight
// offset, that was needed here).
const BRAIN_YAW = Math.PI;
// ─── Camera keyframes ─────────────────────────────────────────────────────────
const CAM_FRAMES = [
    {
        t: 0.00,
        pos: [
            0,
            0.05,
            5.6
        ],
        look: [
            0,
            0.05,
            0
        ]
    },
    {
        t: 0.20,
        pos: [
            0,
            0.00,
            3.5
        ],
        look: [
            0,
            0.05,
            0
        ]
    },
    {
        t: 0.38,
        pos: [
            0,
            -0.05,
            1.8
        ],
        look: [
            0,
            0.05,
            0
        ]
    },
    {
        t: 0.52,
        pos: [
            0,
            -0.05,
            0.3
        ],
        look: [
            0,
            0.05,
            0
        ]
    },
    {
        t: 0.65,
        pos: [
            0,
            -0.05,
            -0.8
        ],
        look: [
            0,
            0.05,
            0
        ]
    },
    // The lab page lives at this last frame. It sat at -2.6, which framed the
    // brain so tight it cropped off the top of the viewport. -4.4 fixed the crop
    // but shrank the brain until the callout leaders ended in empty space; -3.5
    // holds the whole model and its orbs while keeping it the clear subject.
    {
        t: 1.00,
        pos: [
            0,
            0.05,
            -3.5
        ],
        look: [
            0,
            0.05,
            0
        ]
    }
];
// Catmull-Rom tangents (non-uniform), precomputed once per channel. Easing each
// segment individually would park the camera at every keyframe; a spline with
// continuous velocity glides through them instead.
function tangents(values, comp) {
    return CAM_FRAMES.map((_, i)=>{
        const prev = Math.max(i - 1, 0);
        const next = Math.min(i + 1, CAM_FRAMES.length - 1);
        const dt = CAM_FRAMES[next].t - CAM_FRAMES[prev].t;
        return dt > 1e-9 ? (values[next][comp] - values[prev][comp]) / dt : 0;
    });
}
const CAM_POS = CAM_FRAMES.map(_c = (f)=>f.pos);
_c1 = CAM_POS;
const CAM_LOOK = CAM_FRAMES.map(_c2 = (f)=>f.look);
_c3 = CAM_LOOK;
const POS_TANGENTS = [
    0,
    1,
    2
].map(_c4 = (c)=>tangents(CAM_POS, c));
_c5 = POS_TANGENTS;
const LOOK_TANGENTS = [
    0,
    1,
    2
].map(_c6 = (c)=>tangents(CAM_LOOK, c));
_c7 = LOOK_TANGENTS;
function hermite(values, tans, comp, i, s, h) {
    const s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * values[i][comp] + (s3 - 2 * s2 + s) * h * tans[comp][i] + (-2 * s3 + 3 * s2) * values[i + 1][comp] + (s3 - s2) * h * tans[comp][i + 1];
}
function lerpCam(t) {
    let i = 0;
    for(let k = 0; k < CAM_FRAMES.length - 1; k++){
        if (t >= CAM_FRAMES[k].t && t <= CAM_FRAMES[k + 1].t) {
            i = k;
            break;
        }
        if (t > CAM_FRAMES[k + 1].t) i = k + 1;
    }
    i = Math.min(i, CAM_FRAMES.length - 2);
    const h = CAM_FRAMES[i + 1].t - CAM_FRAMES[i].t;
    const s = Math.max(0, Math.min(1, (t - CAM_FRAMES[i].t) / (h + 1e-9)));
    return {
        pos: [
            0,
            1,
            2
        ].map((c)=>hermite(CAM_POS, POS_TANGENTS, c, i, s, h)),
        look: [
            0,
            1,
            2
        ].map((c)=>hermite(CAM_LOOK, LOOK_TANGENTS, c, i, s, h))
    };
}
// Frame-rate independent equivalent of `lerp(a, b, rate)`: a fixed per-frame
// rate moves twice as far at 30fps as at 120fps, which is what made the scroll
// feel different on every machine.
function damp(rate, dt) {
    return 1 - Math.exp(-rate * dt);
}
// ─── Lab environment builders ─────────────────────────────────────────────────
function buildLabEnv(index) {
    const lab = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"][index];
    const g = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
    const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](lab.hex);
    const mat = (hex, wire = false, op = 1)=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
            color: hex,
            wireframe: wire,
            transparent: op < 1,
            opacity: op
        });
    switch(index){
        case 0:
            {
                for(let i = 0; i < 20; i++){
                    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OctahedronGeometry"](0.06 + Math.random() * 0.08), mat(lab.hex, true, 0.7));
                    m.position.set((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 2);
                    g.add(m);
                }
                break;
            }
        case 1:
            {
                const addBranch = (from, dir, depth)=>{
                    if (depth === 0) return;
                    const to = from.clone().addScaledVector(dir, 0.35);
                    const pts = [
                        from,
                        to
                    ];
                    g.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(pts), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                        color: lab.hex,
                        transparent: true,
                        opacity: 0.8
                    })));
                    const left = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](dir.x - 0.3, dir.y - 0.2, dir.z).normalize();
                    const right = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](dir.x + 0.3, dir.y - 0.2, dir.z).normalize();
                    addBranch(to, left, depth - 1);
                    addBranch(to, right, depth - 1);
                };
                addBranch(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0.8, 0), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, -1, 0), 4);
                break;
            }
        case 2:
            {
                for(let i = 1; i <= 5; i++){
                    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](i * 0.22, 0.012, 8, 48), mat(lab.hex, false, 0.8));
                    m.rotation.x = Math.PI / 2;
                    g.add(m);
                }
                const core = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.06, 12, 12), mat(lab.hex));
                g.add(core);
                break;
            }
        case 3:
            {
                const COUNT = 40;
                const pts = [];
                for(let i = 0; i <= COUNT; i++){
                    const angle = i / COUNT * Math.PI * 2;
                    const r = 0.8 + Math.sin(angle * 8) * 0.12;
                    pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](Math.cos(angle) * r, Math.sin(angle * 8) * 0.12, Math.sin(angle) * r));
                }
                g.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(pts), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                    color: lab.hex
                })));
                break;
            }
        case 4:
            {
                const s1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IcosahedronGeometry"](0.3, 2), mat(lab.hex, true, 0.7));
                s1.position.x = -0.5;
                const s2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["IcosahedronGeometry"](0.3, 2), mat(0xE05050, true, 0.7));
                s2.position.x = 0.5;
                const mid = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](0.15, 0.02, 8, 32), mat(lab.hex));
                g.add(s1, s2, mid);
                break;
            }
        case 5:
            {
                const N = 30;
                for(let i = 0; i < N; i++){
                    const angle = i * 2.4; // golden angle
                    const r = 0.08 * Math.sqrt(i);
                    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.04, 8, 8), mat(lab.hex));
                    m.position.set(Math.cos(angle) * r, i * 0.04 - 0.6, Math.sin(angle) * r);
                    g.add(m);
                }
                break;
            }
        case 6:
            {
                for(let i = 1; i <= 6; i++){
                    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](i * 0.18, 0.008, 6, 40), mat(lab.hex, false, 1 - i * 0.12));
                    m.rotation.x = Math.PI / 2;
                    g.add(m);
                }
                break;
            }
        case 7:
            {
                for(let i = 1; i <= 5; i++){
                    const m = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](i * 0.15, 16, 16), mat(lab.hex, true, 0.35));
                    g.add(m);
                }
                break;
            }
    }
    // Shared: glowing label plane + subtle particle cloud
    const pPos = new Float32Array(60);
    for(let i = 0; i < 20; i++){
        pPos[i * 3] = (Math.random() - 0.5) * 3;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 2;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 3;
    }
    const pGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
    pGeo.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](pPos, 3));
    g.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](pGeo, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
        color: c,
        size: 0.025,
        transparent: true,
        opacity: 0.7
    })));
    g.visible = false;
    return g;
}
// One icon per lab, in LABS order (Labregistry.ts). Rendered in DOM at each
// orb's projected screen position rather than baked into a texture, so they
// stay crisp at any distance and can carry the lab's name — which matters now
// that the legend card is gone and the orbs are the only navigation.
const LAB_ICONS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__House$3e$__["House"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"]
];
// Fixed two-column layout for the nav cards (order matches LABS). `top`/
// `left` position each card's icon corner; `path` is the SVG connector from
// icon to brain (viewBox 0 0 100 100, i.e. percent-of-viewport units);
// `dot` is the small waypoint marker along that path.
const NAV_LAYOUT = [
    {
        top: "22%",
        left: "4%",
        path: "M 10,27 C 22,27 28,28 38,34",
        dot: [
            22,
            27
        ]
    },
    {
        top: "16%",
        left: "67%",
        path: "M 68,20 C 58,20 55,22 50,28",
        dot: [
            58,
            20
        ]
    },
    {
        top: "44%",
        left: "4%",
        path: "M 10,49 C 24,49 30,49 38,49",
        dot: [
            24,
            49
        ]
    },
    {
        top: "76%",
        left: "4%",
        path: "M 10,80 C 24,77 30,68 40,58",
        dot: [
            24,
            77
        ]
    },
    {
        top: "36%",
        left: "71%",
        path: "M 72,41 C 62,41 58,43 52,46",
        dot: [
            62,
            41
        ]
    },
    {
        top: "58%",
        left: "72%",
        path: "M 73,63 C 63,63 58,58 54,52",
        dot: [
            63,
            63
        ]
    },
    {
        top: "78%",
        left: "66%",
        path: "M 67,82 C 58,79 54,70 48,58",
        dot: [
            58,
            79
        ]
    }
];
const SECTION_COMPONENTS = {
    home: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Home$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    programs: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Programs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    company: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Company$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    franchise: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Franchise$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    contact: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Contact$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    about: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$AboutUs$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    events: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Events$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
};
function App() {
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0); // current smooth scroll (0-1)
    const targetScrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0); // wheel target
    const activeLabRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inLabRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const mouseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const phaseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const autoScrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastTickRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const labEnvsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Audio → visuals bridge. The render loop reads these every frame to make
    // the brain react to the sound; they stay null while sound is muted.
    const analyserRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const audioBinsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Lets the render loop drive the audio mix from the live scroll value.
    const audioEngineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const brainSpinRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0); // accumulated yaw, so beats can speed it up
    const welcomeSpokenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false); // one welcome per auto-scroll run
    const welcomeCtxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const welcomeTimersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Which nav button is under the pointer, read by the render loop to light
    // up that button's neural fiber back to the brain. Also written straight
    // through — a hover shouldn't trigger a React re-render.
    const hoveredLabRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [activeLab, setActiveLab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [openSection, setOpenSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrollPhase, setScrollPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loadState, setLoadState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("loading");
    const [autoScroll, setAutoScroll] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [soundOn, setSoundOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const brainParts = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Sectionregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAIN_PARTS"];
    const ActiveSectionComponent = openSection ? SECTION_COMPONENTS[openSection] : null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            autoScrollRef.current = autoScroll;
        }
    }["App.useEffect"], [
        autoScroll
    ]);
    // ── Ambient audio engine ───────────────────────────────────────────────────
    // One graph for the whole journey, synthesised in Web Audio (no asset files),
    // built once when the user opts in. Layers:
    //   • drone   — a quiet consonant bed, strongest at the intro
    //   • blood   — filtered noise swished by an LFO on the heartbeat's cycle
    //   • whoosh  — a mild rising sweep while the camera flies into the brain
    //   • heart   — a soft lub-dub, rising as the labs come into view
    // The render loop calls setScroll() every frame (see audioEngineRef), so the
    // mix follows the camera instead of cutting between phases. Browsers block
    // audio that starts on its own, hence the opt-in toggle.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            if (!soundOn) return;
            let ctx;
            try {
                ctx = new AudioContext();
            } catch  {
                return;
            }
            void ctx.resume().catch({
                "App.useEffect": ()=>{}
            }["App.useEffect"]);
            const master = ctx.createGain();
            master.gain.value = 0;
            // Peaks can sum past full scale; the compressor catches them rather than
            // letting the mix clip into crackle.
            const limiter = ctx.createDynamicsCompressor();
            limiter.threshold.value = -8;
            limiter.ratio.value = 12;
            limiter.attack.value = 0.003;
            limiter.release.value = 0.25;
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.75;
            master.connect(analyser);
            analyser.connect(limiter);
            limiter.connect(ctx.destination);
            master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.5);
            analyserRef.current = analyser;
            audioBinsRef.current = new Uint8Array(analyser.frequencyBinCount);
            // ── Drone. Deliberately quiet: this used to carry the mix and boomed.
            const droneGain = ctx.createGain();
            droneGain.gain.value = 0;
            const droneFilter = ctx.createBiquadFilter();
            droneFilter.type = "lowpass";
            droneFilter.frequency.value = 480;
            droneFilter.connect(droneGain);
            droneGain.connect(master);
            const drones = [
                55,
                82.7,
                110.3
            ].map({
                "App.useEffect.drones": (freq, i)=>{
                    const osc = ctx.createOscillator();
                    osc.type = i === 0 ? "sawtooth" : "sine";
                    osc.frequency.value = freq;
                    const gain = ctx.createGain();
                    gain.gain.value = 0.14 / (i + 1);
                    osc.connect(gain);
                    gain.connect(droneFilter);
                    osc.start();
                    return osc;
                }
            }["App.useEffect.drones"]);
            // ── Shared white-noise source buffer for the blood and whoosh layers.
            const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
            const noiseData = noiseBuf.getChannelData(0);
            for(let i = 0; i < noiseData.length; i++)noiseData[i] = Math.random() * 2 - 1;
            // ── Blood flow. Bandpassed noise whose centre frequency and level are both
            // swept by LFOs at 0.71Hz — the same ~43bpm as the heartbeat — which is what
            // turns flat hiss into a circulatory swish.
            const bloodSrc = ctx.createBufferSource();
            bloodSrc.buffer = noiseBuf;
            bloodSrc.loop = true;
            const bloodFilter = ctx.createBiquadFilter();
            bloodFilter.type = "bandpass";
            bloodFilter.frequency.value = 340;
            bloodFilter.Q.value = 1.1;
            const bloodGain = ctx.createGain();
            bloodGain.gain.value = 0;
            bloodSrc.connect(bloodFilter);
            bloodFilter.connect(bloodGain);
            bloodGain.connect(master);
            bloodSrc.start();
            const HEART_HZ = 1 / 1.4;
            const bloodSweep = ctx.createOscillator();
            bloodSweep.frequency.value = HEART_HZ;
            const bloodSweepDepth = ctx.createGain();
            bloodSweepDepth.gain.value = 170; // ±170Hz around the band centre
            bloodSweep.connect(bloodSweepDepth);
            bloodSweepDepth.connect(bloodFilter.frequency);
            bloodSweep.start();
            // ── Whoosh. Only audible mid fly-in; setScroll drives level and brightness.
            const whooshSrc = ctx.createBufferSource();
            whooshSrc.buffer = noiseBuf;
            whooshSrc.loop = true;
            const whooshFilter = ctx.createBiquadFilter();
            whooshFilter.type = "bandpass";
            whooshFilter.frequency.value = 280;
            whooshFilter.Q.value = 0.75;
            const whooshGain = ctx.createGain();
            whooshGain.gain.value = 0;
            whooshSrc.connect(whooshFilter);
            whooshFilter.connect(whooshGain);
            whooshGain.connect(master);
            whooshSrc.start();
            // ── Heartbeat. Pitch-dropping thumps, low-passed so it's felt not heard.
            const heartGain = ctx.createGain();
            heartGain.gain.value = 0;
            const heartTone = ctx.createBiquadFilter();
            heartTone.type = "lowpass";
            heartTone.frequency.value = 150;
            heartTone.connect(heartGain);
            heartGain.connect(master);
            const thump = {
                "App.useEffect.thump": (at, level)=>{
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(78, at);
                    osc.frequency.exponentialRampToValueAtTime(32, at + 0.16);
                    gain.gain.setValueAtTime(0, at);
                    gain.gain.linearRampToValueAtTime(level, at + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
                    osc.connect(gain);
                    gain.connect(heartTone);
                    osc.start(at);
                    osc.stop(at + 0.45);
                }
            }["App.useEffect.thump"];
            const beat = {
                "App.useEffect.beat": ()=>{
                    const now = ctx.currentTime;
                    thump(now, 0.5); // lub
                    thump(now + 0.28, 0.32); // dub
                }
            }["App.useEffect.beat"];
            beat();
            const heartTimer = setInterval(beat, 1400);
            // ── Scroll → mix. setTargetAtTime ramps rather than jumps, so moving the
            // wheel quickly can't click or zip the audio.
            const smooth = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep;
            audioEngineRef.current = {
                setScroll (s) {
                    const now = ctx.currentTime;
                    const T = 0.25; // ramp constant
                    // Drone owns the intro and is gone once we're inside.
                    droneGain.gain.setTargetAtTime(1 - smooth(s, 0.15, 0.5), now, T);
                    // Blood rises as the camera closes on the brain and stays inside it.
                    bloodGain.gain.setTargetAtTime(0.075 * smooth(s, 0.05, 0.45), now, T);
                    // Whoosh is a bell over the fly-in, brightening as it goes.
                    const zoom = Math.sin(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].clamp((s - 0.15) / 0.5, 0, 1) * Math.PI);
                    whooshGain.gain.setTargetAtTime(0.05 * zoom, now, 0.18);
                    whooshFilter.frequency.setTargetAtTime(260 + s * 1500, now, 0.18);
                    // Heart is faint early, full once the labs are on screen.
                    heartGain.gain.setTargetAtTime(0.25 + 0.75 * smooth(s, 0.5, 0.85), now, T);
                }
            };
            return ({
                "App.useEffect": ()=>{
                    clearInterval(heartTimer);
                    audioEngineRef.current = null;
                    analyserRef.current = null;
                    audioBinsRef.current = null;
                    master.gain.cancelScheduledValues(ctx.currentTime);
                    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
                    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
                    setTimeout({
                        "App.useEffect": ()=>{
                            drones.forEach({
                                "App.useEffect": (osc)=>{
                                    try {
                                        osc.stop();
                                    } catch  {}
                                }
                            }["App.useEffect"]);
                            [
                                bloodSrc,
                                whooshSrc,
                                bloodSweep
                            ].forEach({
                                "App.useEffect": (n)=>{
                                    try {
                                        n.stop();
                                    } catch  {}
                                }
                            }["App.useEffect"]);
                            ctx.close().catch({
                                "App.useEffect": ()=>{}
                            }["App.useEffect"]);
                        }
                    }["App.useEffect"], 450);
                }
            })["App.useEffect"];
        }
    }["App.useEffect"], [
        soundOn
    ]);
    // ── Spoken welcome ─────────────────────────────────────────────────────────
    // A synthesised sci-fi sting (rising sweep → sub boom → shimmer tail) with
    // the voice landing on the boom. speechSynthesis output can't be routed
    // through Web Audio, so the voice itself can't be filtered or vocoded — the
    // futuristic character comes from the bed underneath it plus a lowered
    // pitch and slower delivery.
    const playWelcomeSting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[playWelcomeSting]": (ctx)=>{
            const master = ctx.createGain();
            master.gain.value = 0.5;
            const limiter = ctx.createDynamicsCompressor();
            limiter.threshold.value = -8;
            limiter.ratio.value = 12;
            master.connect(limiter);
            limiter.connect(ctx.destination);
            const t0 = ctx.currentTime;
            const VOICE_AT = 0.9; // the sweep peaks here and the voice comes in
            // Rising sweep — the "powering up" gesture.
            const sweep = ctx.createOscillator();
            const sweepGain = ctx.createGain();
            const sweepFilter = ctx.createBiquadFilter();
            sweep.type = "sawtooth";
            sweep.frequency.setValueAtTime(70, t0);
            sweep.frequency.exponentialRampToValueAtTime(880, t0 + VOICE_AT);
            sweepFilter.type = "lowpass";
            sweepFilter.frequency.setValueAtTime(400, t0);
            sweepFilter.frequency.exponentialRampToValueAtTime(4200, t0 + VOICE_AT);
            sweepGain.gain.setValueAtTime(0.0001, t0);
            sweepGain.gain.exponentialRampToValueAtTime(0.22, t0 + VOICE_AT * 0.8);
            sweepGain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 0.4);
            sweep.connect(sweepFilter);
            sweepFilter.connect(sweepGain);
            sweepGain.connect(master);
            sweep.start(t0);
            sweep.stop(t0 + VOICE_AT + 0.5);
            // Sub boom — the impact the voice rides in on.
            const boom = ctx.createOscillator();
            const boomGain = ctx.createGain();
            boom.type = "sine";
            boom.frequency.setValueAtTime(120, t0 + VOICE_AT);
            boom.frequency.exponentialRampToValueAtTime(38, t0 + VOICE_AT + 0.6);
            boomGain.gain.setValueAtTime(0.0001, t0 + VOICE_AT);
            boomGain.gain.linearRampToValueAtTime(0.5, t0 + VOICE_AT + 0.05);
            boomGain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 1.4);
            boom.connect(boomGain);
            boomGain.connect(master);
            boom.start(t0 + VOICE_AT);
            boom.stop(t0 + VOICE_AT + 1.5);
            // Shimmer tail — a bright cluster ringing out under the voice.
            [
                1568,
                2093,
                2637
            ].forEach({
                "App.useCallback[playWelcomeSting]": (freq, i)=>{
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = "sine";
                    osc.frequency.value = freq;
                    gain.gain.setValueAtTime(0.0001, t0 + VOICE_AT - 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.05 / (i + 1), t0 + VOICE_AT + 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + VOICE_AT + 1.9);
                    osc.connect(gain);
                    gain.connect(master);
                    osc.start(t0 + VOICE_AT - 0.1);
                    osc.stop(t0 + VOICE_AT + 2);
                }
            }["App.useCallback[playWelcomeSting]"]);
            return VOICE_AT;
        }
    }["App.useCallback[playWelcomeSting]"], []);
    const speakWelcome = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[speakWelcome]": ()=>{
            if (("TURBOPACK compile-time value", "object") === "undefined" || !("speechSynthesis" in window)) return;
            // "ree-ow-raw" = RIAURA (ree · ahw · raww). Spelled out because engines
            // mispronounce the brand as written, and lowercase + hyphens because an
            // all-caps spelling made the engine read letter pairs out individually
            // ("OW" → "oh double-you"). Never displayed — only ever heard.
            const utterance = new SpeechSynthesisUtterance("Welcome to ree-ow-raw");
            utterance.rate = 0.8; // deliberate, cinematic delivery
            utterance.pitch = 0.6; // lower = more synthetic
            utterance.volume = 1;
            let voiceDelayMs = 0;
            try {
                const ctx = new AudioContext();
                welcomeCtxRef.current = ctx;
                voiceDelayMs = playWelcomeSting(ctx) * 1000;
                welcomeTimersRef.current.push(window.setTimeout({
                    "App.useCallback[speakWelcome]": ()=>{
                        ctx.close();
                        welcomeCtxRef.current = null;
                    }
                }["App.useCallback[speakWelcome]"], 3400));
            } catch  {
            // No Web Audio — still say the line, just without the sting.
            }
            window.speechSynthesis.cancel(); // drop anything queued from a prior run
            welcomeTimersRef.current.push(window.setTimeout({
                "App.useCallback[speakWelcome]": ()=>window.speechSynthesis.speak(utterance)
            }["App.useCallback[speakWelcome]"], voiceDelayMs));
        }
    }["App.useCallback[speakWelcome]"], [
        playWelcomeSting
    ]);
    // Never leave speech, timers or an audio context running after unmount.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>({
                "App.useEffect": ()=>{
                    welcomeTimersRef.current.forEach(clearTimeout);
                    welcomeTimersRef.current = [];
                    welcomeCtxRef.current?.close().catch({
                        "App.useEffect": ()=>{}
                    }["App.useEffect"]);
                    welcomeCtxRef.current = null;
                    if (("TURBOPACK compile-time value", "object") !== "undefined" && "speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                    }
                }
            })["App.useEffect"]
    }["App.useEffect"], []);
    const openSectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            openSectionRef.current = openSection;
        }
    }["App.useEffect"], [
        openSection
    ]);
    const exitLab = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[exitLab]": ()=>{
            inLabRef.current = false;
            activeLabRef.current = null;
            setActiveLab(null);
            labEnvsRef.current.forEach({
                "App.useCallback[exitLab]": (env)=>{
                    env.visible = false;
                }
            }["App.useCallback[exitLab]"]);
        }
    }["App.useCallback[exitLab]"], []);
    const enterLab = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[enterLab]": (labIndex)=>{
            if (labIndex < 0 || labIndex >= __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].length) return;
            setOpenSection(null);
            targetScrollRef.current = 1;
            scrollRef.current = 0.82;
            inLabRef.current = true;
            activeLabRef.current = labIndex;
            setActiveLab(labIndex);
            labEnvsRef.current.forEach({
                "App.useCallback[enterLab]": (env, index)=>{
                    env.visible = index === labIndex;
                }
            }["App.useCallback[enterLab]"]);
        }
    }["App.useCallback[enterLab]"], []);
    // Clicking a brain region opens its section straight away — no
    // intermediate "which section?" dialog step.
    const openSectionOverlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[openSectionOverlay]": (sectionId)=>{
            console.log("openSectionOverlay called with:", sectionId); // <-- ADD THIS
            setOpenSection(sectionId);
        }
    }["App.useCallback[openSectionOverlay]"], []);
    const closeSectionOverlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "App.useCallback[closeSectionOverlay]": ()=>{
            setOpenSection(null);
        }
    }["App.useCallback[closeSectionOverlay]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "App.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            // ── Renderer ────────────────────────────────────────────────────────────
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                canvas,
                antialias: true,
                powerPreference: "high-performance",
                alpha: true
            });
            renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.outputColorSpace = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SRGBColorSpace"];
            renderer.toneMapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ACESFilmicToneMapping"];
            renderer.toneMappingExposure = 1.1;
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PCFSoftShadowMap"];
            renderer.setClearColor(0x000000, 0);
            // ── Scene & camera ───────────────────────────────────────────────────────
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.fog = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FogExp2"](0x030A18, 0.015);
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](45, window.innerWidth / window.innerHeight, 0.01, 100);
            camera.position.set(0, 0.05, 5.6);
            camera.lookAt(0, 0.05, 0);
            // ── Cinematic post-processing (lab page only) ───────────────────────────
            // Bloom + a combined vignette/grain/chromatic-aberration pass. Strength is
            // driven by scroll position every frame (see `postAmount` in the render
            // loop) and reaches zero at the intro, so the composer is built once but
            // the intro's rendered pixels are unaffected — at amount 0 every one of
            // these passes is a no-op.
            const composer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$EffectComposer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EffectComposer"](renderer);
            composer.addPass(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$RenderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["RenderPass"](scene, camera));
            const bloomPass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$UnrealBloomPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UnrealBloomPass"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](window.innerWidth, window.innerHeight), 0.55, 0.6, 0.72);
            bloomPass.strength = 0;
            composer.addPass(bloomPass);
            const cinematicShader = {
                uniforms: {
                    tDiffuse: {
                        value: null
                    },
                    uAmount: {
                        value: 0
                    },
                    uTime: {
                        value: 0
                    },
                    uAspect: {
                        value: window.innerWidth / window.innerHeight
                    }
                },
                vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
                fragmentShader: /* glsl */ `
        uniform sampler2D tDiffuse;
        uniform float uAmount;
        uniform float uTime;
        uniform float uAspect;
        varying vec2 vUv;

        float grain(vec2 uv, float t) {
          return fract(sin(dot(uv * t, vec2(12.9898, 78.233))) * 43758.5453);
        }

        void main() {
          vec2 uv = vUv;

          // Very subtle chromatic aberration, stronger toward the edges.
          vec2 centered = (uv - 0.5) * vec2(uAspect, 1.0);
          float dist = length(centered);
          vec2 dir = uv - 0.5;
          float aberration = 0.0016 * uAmount * dist;
          float r = texture2D(tDiffuse, uv - dir * aberration).r;
          float g = texture2D(tDiffuse, uv).g;
          float b = texture2D(tDiffuse, uv + dir * aberration).b;
          vec3 color = vec3(r, g, b);

          // Soft vignette — 1 (untouched) at center, fading toward the edges.
          // GLSL's smoothstep is only defined for edge0 < edge1, so this must
          // stay ascending; invert the result instead of swapping the edges.
          float vignette = 1.0 - smoothstep(0.35, 1.05, dist);
          color *= mix(1.0, vignette, uAmount * 0.55);

          // Faint, slowly-shifting film grain.
          float g2 = grain(uv, mod(uTime * 60.0, 1000.0)) - 0.5;
          color += g2 * 0.025 * uAmount;

          gl_FragColor = vec4(color, 1.0);
        }
      `
            };
            const cinematicPass = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$postprocessing$2f$ShaderPass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderPass"](cinematicShader);
            composer.addPass(cinematicPass);
            // No OutputPass: renderer.toneMapping stays on (matching the plain
            // render path used for the intro), and every material already bakes
            // ACES tone mapping + sRGB into its own fragment output under that
            // setting — adding OutputPass on top re-applies the curve a second time
            // and washes the whole frame toward white.
            // ── Simple env map for sheen/clearcoat reflections ───────────────────────
            const ec = document.createElement("canvas");
            ec.width = 4;
            ec.height = 2;
            const ectx = ec.getContext("2d");
            ectx.fillStyle = "#C8E0F0";
            ectx.fillRect(0, 0, 4, 1);
            ectx.fillStyle = "#0A0400";
            ectx.fillRect(0, 1, 4, 1);
            const envTex = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](ec);
            envTex.mapping = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EquirectangularReflectionMapping"];
            const pmrem = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["PMREMGenerator"](renderer);
            pmrem.compileEquirectangularShader();
            scene.environment = pmrem.fromEquirectangular(envTex).texture;
            pmrem.dispose();
            envTex.dispose();
            // ── Lights ───────────────────────────────────────────────────────────────
            const ambientLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0x080D1A, 2.5);
            scene.add(ambientLight);
            const hemiLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HemisphereLight"](0xC8E0F0, 0x1A0500, 0.7);
            scene.add(hemiLight);
            const keyLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xFFFFFF, 0.85);
            keyLight.position.set(2.5, 3, 3.5);
            keyLight.castShadow = true;
            keyLight.shadow.mapSize.set(1024, 1024);
            scene.add(keyLight);
            const warmFill = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](0xFF52D6, 1.1, 14); // magenta fill
            warmFill.position.set(-1.7, 0.4, 3.8);
            scene.add(warmFill);
            const coolFill = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](0x44E9FF, 1.05, 14); // cyan fill
            coolFill.position.set(1.9, -0.2, 3.8);
            scene.add(coolFill);
            const rimLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0x3FE0D0, 0.4); // teal rim
            rimLight.position.set(0.2, 2.8, -3.4);
            scene.add(rimLight);
            const backBounce = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointLight"](0x7A56FF, 0.3, 8); // violet bounce
            backBounce.position.set(0, -0.7, -2.5);
            scene.add(backBounce);
            // ── Neutral studio lights (redesign) ──────────────────────────────────
            // A second, independent rig for the light/premium theme: soft ambient,
            // a top-left key, and a gentle bottom fill — no colored accent lights.
            // Starts at zero intensity and crossfades in well past the intro (see
            // lightCrossfadeT in the render loop), while the rig above fades out —
            // so the intro renders under its original lights, completely unchanged,
            // and everything after it renders under this one instead.
            const ambientNeutral = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0xF5F5F7, 0);
            scene.add(ambientNeutral);
            const hemiNeutral = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HemisphereLight"](0xFFFFFF, 0xE8E4DC, 0);
            scene.add(hemiNeutral);
            const keyNeutral = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xFFFFFF, 0);
            keyNeutral.position.set(-3, 4, 3.5);
            scene.add(keyNeutral);
            const bottomFillNeutral = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xF0EEEA, 0);
            bottomFillNeutral.position.set(0.5, -3, 2);
            scene.add(bottomFillNeutral);
            const rimNeutral = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xFFFFFF, 0);
            rimNeutral.position.set(0.2, 2.8, -3.4);
            scene.add(rimNeutral);
            // ── Brain material (spec) ────────────────────────────────────────────────
            const brainMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#D8D3F2"),
                roughness: 0.24,
                metalness: 0.08,
                transmission: 0.08,
                thickness: 0.7,
                sheen: 1,
                sheenColor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#03267e"),
                clearcoat: 0.45,
                clearcoatRoughness: 0.08,
                ior: 1.48,
                envMapIntensity: 2,
                emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#1a0a2e"),
                emissiveIntensity: 0.05,
                transparent: true,
                opacity: 1,
                vertexColors: true
            });
            const brainWireMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0x53EEFF,
                wireframe: true,
                transparent: true,
                opacity: 0
            });
            // Medical-model material for the lab page — the intro keeps the
            // stylized magenta/cyan brainMat above, untouched; this one only appears
            // once the camera has passed through and settled on the lab picker.
            // White matte, minimal transmission (no transparent-glass look), a soft
            // coat for a touch of realism — reads as a clinical model, not a
            // hologram. Emissive pulses very faintly in the render loop.
            const labBrainMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshPhysicalMaterial"]({
                color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#8FC0E0"),
                roughness: 0.28,
                metalness: 0.5,
                transmission: 0,
                thickness: 1.4,
                ior: 1.4,
                attenuationColor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#3EA8D8"),
                attenuationDistance: 1.2,
                sheen: 0.45,
                sheenColor: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#4FE0FF"),
                clearcoat: 0.65,
                clearcoatRoughness: 0.15,
                envMapIntensity: 1.8,
                emissive: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#0FA8D8"),
                emissiveIntensity: 0.16,
                transparent: true,
                opacity: 0,
                vertexColors: true
            });
            // ── Brain group & hierarchy ──────────────────────────────────────────────
            const parallaxGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            const brainGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            parallaxGroup.add(brainGroup);
            scene.add(parallaxGroup);
            let brainMesh = null;
            let brainWireMesh = null;
            let brainGlowShell = null;
            let brainCyanShell = null;
            let labBrainMesh = null;
            let brainPartMeshes = [];
            let brainPartMaterials = [];
            // ── Load GLB (bundled asset) ─────────────────────────────────────────────
            const draco = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$DRACOLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DRACOLoader"]();
            draco.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
            const loader = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$examples$2f$jsm$2f$loaders$2f$GLTFLoader$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GLTFLoader"]();
            loader.setDRACOLoader(draco);
            const applyBrainModel = {
                "App.useEffect.applyBrainModel": (gltf)=>{
                    const model = gltf.scene;
                    const box = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Box3"]().setFromObject(model);
                    model.position.sub(box.getCenter(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()));
                    const size = box.getSize(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
                    const modelScale = 1.5 / Math.max(size.y, 0.01);
                    model.scale.setScalar(modelScale);
                    const scaledSize = size.clone().multiplyScalar(modelScale);
                    const safeX = Math.max(size.x * 0.5, 0.001);
                    const safeY = Math.max(size.y * 0.5, 0.001);
                    const safeZ = Math.max(size.z * 0.5, 0.001);
                    const magentaSide = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#FF63D5");
                    const centerViolet = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#C598FF");
                    const cyanSide = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#38E1FF");
                    const underside = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#5A3FE0");
                    const stemAccent = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#FFE4FA");
                    const highlightCol = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#FFFFFF");
                    const partDefs = [
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-scaledSize.x * 0.24, scaledSize.y * 0.15, scaledSize.z * 0.14),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.32, scaledSize.y * 0.34, scaledSize.z * 0.34)
                        },
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.24, scaledSize.y * 0.15, scaledSize.z * 0.14),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.32, scaledSize.y * 0.34, scaledSize.z * 0.34)
                        },
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-scaledSize.x * 0.28, -scaledSize.y * 0.08, scaledSize.z * 0.02),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.26, scaledSize.y * 0.28, scaledSize.z * 0.28)
                        },
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.28, -scaledSize.y * 0.08, scaledSize.z * 0.02),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.26, scaledSize.y * 0.28, scaledSize.z * 0.28)
                        },
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, scaledSize.y * 0.22, -scaledSize.z * 0.06),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.28, scaledSize.y * 0.28, scaledSize.z * 0.28)
                        },
                        {
                            center: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, -scaledSize.y * 0.37, -scaledSize.z * 0.06),
                            size: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](scaledSize.x * 0.24, scaledSize.y * 0.18, scaledSize.z * 0.22)
                        }
                    ];
                    const partGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
                    partGroup.renderOrder = 4;
                    brainGroup.add(partGroup);
                    partDefs.forEach({
                        "App.useEffect.applyBrainModel": (part, index)=>{
                            // These boxes exist purely as click/raycast targets for brain regions —
                            // fully invisible (opacity 0) so they never render as a flat rectangle,
                            // which at close camera range showed through as a sharp artifact.
                            // Raycasting doesn't care about opacity, only geometry + visibility,
                            // so hit-testing still works exactly the same.
                            const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                                color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](brainParts[index].color),
                                transparent: true,
                                opacity: 0,
                                depthWrite: false,
                                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"]
                            });
                            const mesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](part.size.x, part.size.y, part.size.z), material);
                            mesh.position.copy(part.center);
                            mesh.rotation.set(Math.sin(index * 0.9) * 0.2, Math.cos(index * 1.3) * 0.14, Math.sin(index * 0.7) * 0.1);
                            mesh.userData.partIndex = index;
                            mesh.userData.partName = brainParts[index].name;
                            mesh.userData.partDesc = brainParts[index].desc;
                            partGroup.add(mesh);
                            brainPartMeshes.push(mesh);
                            brainPartMaterials.push(material);
                            const halo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](part.size.x * 1.06, part.size.y * 1.06, part.size.z * 1.06), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                                color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](brainParts[index].color),
                                transparent: true,
                                opacity: 0,
                                depthWrite: false,
                                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"]
                            }));
                            halo.position.copy(part.center);
                            halo.userData.partIndex = index;
                            halo.userData.partName = brainParts[index].name;
                            halo.userData.partDesc = brainParts[index].desc;
                            partGroup.add(halo);
                            brainPartMeshes.push(halo);
                        }
                    }["App.useEffect.applyBrainModel"]);
                    model.traverse({
                        "App.useEffect.applyBrainModel": (child)=>{
                            if (child instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
                                const geometry = child.geometry;
                                const position = geometry.getAttribute("position");
                                if (position && !geometry.getAttribute("color")) {
                                    const colors = new Float32Array(position.count * 3);
                                    const localPoint = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                                    for(let i = 0; i < position.count; i++){
                                        localPoint.fromBufferAttribute(position, i);
                                        const side = localPoint.x / safeX;
                                        const ridge = localPoint.y / safeY;
                                        const depth = localPoint.z / safeZ;
                                        // One continuous blend, no hard branches — every transition zone
                                        // is deliberately wide so each term feathers into the next
                                        // rather than reading as a distinct, odd-looking patch.
                                        const color = magentaSide.clone().lerp(cyanSide, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(side, -0.85, 0.85));
                                        color.lerp(centerViolet, (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(Math.abs(side), 0, 0.9)) * 0.25);
                                        color.lerp(underside, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(-ridge, 0.15, 1.1) * 0.5);
                                        color.lerp(stemAccent, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(-ridge, 0.55, 1.2) * 0.3);
                                        color.lerp(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#0A0E1A"), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(-depth, 0.15, 1.15) * 0.08);
                                        const highlight = (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(Math.abs(ridge - 0.3), 0.2, 0.9)) * 0.12;
                                        color.lerp(highlightCol, highlight);
                                        colors[i * 3] = color.r;
                                        colors[i * 3 + 1] = color.g;
                                        colors[i * 3 + 2] = color.b;
                                    }
                                    geometry.setAttribute("color", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](colors, 3));
                                    geometry.attributes.color.needsUpdate = true;
                                }
                                child.material = brainMat;
                                child.castShadow = child.receiveShadow = child.frustumCulled = true;
                            }
                        }
                    }["App.useEffect.applyBrainModel"]);
                    brainGroup.add(model);
                    brainMesh = model;
                    // Wire overlay (for "entering" effect)
                    const wireClone = model.clone(true);
                    wireClone.traverse({
                        "App.useEffect.applyBrainModel": (c)=>{
                            if (c instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) c.material = brainWireMat;
                        }
                    }["App.useEffect.applyBrainModel"]);
                    brainGroup.add(wireClone);
                    brainWireMesh = wireClone;
                    const glowClone = model.clone(true);
                    glowClone.scale.multiplyScalar(1.03);
                    glowClone.traverse({
                        "App.useEffect.applyBrainModel": (c)=>{
                            if (c instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
                                c.material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                                    color: 0xFF59C8,
                                    transparent: true,
                                    opacity: 0.12,
                                    blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                                    depthWrite: false,
                                    side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BackSide"]
                                });
                            }
                        }
                    }["App.useEffect.applyBrainModel"]);
                    glowClone.position.x = -0.03;
                    brainGroup.add(glowClone);
                    brainGlowShell = glowClone;
                    const cyanGlowClone = model.clone(true);
                    cyanGlowClone.scale.multiplyScalar(1.045);
                    cyanGlowClone.traverse({
                        "App.useEffect.applyBrainModel": (c)=>{
                            if (c instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
                                c.material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                                    color: 0x34E6FF,
                                    transparent: true,
                                    opacity: 0.08,
                                    blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                                    depthWrite: false,
                                    side: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BackSide"]
                                });
                            }
                        }
                    }["App.useEffect.applyBrainModel"]);
                    cyanGlowClone.position.x = 0.04;
                    brainGroup.add(cyanGlowClone);
                    // Tracked so it can be hidden with the rest of the brain. Left untracked
                    // it stayed on permanently, and once the model itself was faded out it
                    // was the only thing left — a hollow cyan husk where the brain should be.
                    brainCyanShell = cyanGlowClone;
                    // ── Premium glass-tissue clone for the lab page ─────────────────────
                    // Same fold geometry, recolored with a translucent slate-blue cortex
                    // that carries a soft blue neural glow through the ridges and two thin
                    // veins catching the light. Geometry is deep-cloned per mesh so its
                    // vertex colors are independent of the intro model's — clone(true)
                    // alone would still share the same BufferGeometry (and therefore the
                    // same "color" attribute).
                    const labClone = model.clone(true);
                    const glassBase = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#A8D4EC"); // pale cyan-blue highlight tone
                    const glassDeep = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#1C4E70"); // deep AO in the folds — a real model
                    // reads as 3D from crevice shadow, not
                    // from scene lighting alone, so this
                    // needs to be genuinely dark, not just a
                    // slightly duller blue.
                    const neuralGlow = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#E8FBFF"); // bright cyan-white highlight
                    const veinBlue = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#3FCFFF"); // bright cyan energy line
                    const veinViolet = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#7A5CFF"); // violet counter-accent
                    labClone.traverse({
                        "App.useEffect.applyBrainModel": (child)=>{
                            if (child instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"]) {
                                const geometry = child.geometry.clone();
                                const position = geometry.getAttribute("position");
                                if (position) {
                                    const colors = new Float32Array(position.count * 3);
                                    const localPoint = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                                    for(let i = 0; i < position.count; i++){
                                        localPoint.fromBufferAttribute(position, i);
                                        const ridge = localPoint.y / safeY;
                                        const depth = localPoint.z / safeZ;
                                        const side = localPoint.x / safeX;
                                        // Warm ivory-gray glass, darkening toward the underside and the
                                        // back of the skull so the form reads as volume rather than a
                                        // flat tone.
                                        const color = glassBase.clone();
                                        color.lerp(glassDeep, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(-ridge, 0.1, 1.1) * 0.85);
                                        color.lerp(glassDeep, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(-depth, 0.15, 1.15) * 0.3);
                                        // Bright cyan highlight washing the upper ridges — wide and
                                        // soft so it reads as light catching the surface.
                                        const glowBand = (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(Math.abs(ridge - 0.4), 0.15, 0.9)) * 0.35;
                                        color.lerp(neuralGlow, glowBand);
                                        // Two thin glowing "energy" lines tracing the ridges — the
                                        // futuristic tell, more saturated than a natural vein would be.
                                        const veinA = (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(Math.abs(ridge - 0.58), 0.015, 0.09)) * 0.55;
                                        color.lerp(veinBlue, veinA);
                                        const veinB = (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(Math.abs(side - 0.3), 0.02, 0.1)) * 0.4;
                                        color.lerp(veinViolet, veinB);
                                        colors[i * 3] = color.r;
                                        colors[i * 3 + 1] = color.g;
                                        colors[i * 3 + 2] = color.b;
                                    }
                                    geometry.setAttribute("color", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](colors, 3));
                                    geometry.attributes.color.needsUpdate = true;
                                }
                                child.geometry = geometry;
                                child.material = labBrainMat;
                                child.castShadow = child.receiveShadow = child.frustumCulled = true;
                            }
                        }
                    }["App.useEffect.applyBrainModel"]);
                    brainGroup.add(labClone);
                    labClone.visible = false;
                    labBrainMesh = labClone;
                    setLoadState("ready");
                }
            }["App.useEffect.applyBrainModel"];
            loader.load(brainModelUrl, applyBrainModel, undefined, {
                "App.useEffect": ()=>{
                    const fallbackGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.75, 64, 48);
                    const fallbackMesh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](fallbackGeo, brainMat);
                    fallbackMesh.castShadow = true;
                    brainGroup.add(fallbackMesh);
                    brainMesh = fallbackMesh;
                    setLoadState("ready");
                }
            }["App.useEffect"]);
            // ── Neural pathways to each lab ───────────────────────────────────────────
            const pathwayGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            pathwayGroup.visible = false;
            parallaxGroup.add(pathwayGroup);
            // Each pathway is a thin, quiet curve from brain to card — 20% opacity
            // at rest, brightening on hover (see `hoveredLabRef`, set from the DOM
            // label's pointer events). The connector ends right on that lab's
            // glowing node (labCores, below); no separate traveling pulse.
            const pathwayMats = [];
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].forEach({
                "App.useEffect": (lab)=>{
                    const mid = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4);
                    const curve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuadraticBezierCurve3"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0, 0), mid, lab.pos);
                    const mat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                        color: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](lab.hex),
                        transparent: true,
                        opacity: 0
                    });
                    pathwayMats.push(mat);
                    pathwayGroup.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(curve.getPoints(28)), mat));
                }
            }["App.useEffect"]);
            // ── Lab portal nodes (icosahedra) ─────────────────────────────────────────
            const labGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            labGroup.visible = false;
            parallaxGroup.add(labGroup);
            const labCores = [];
            // One thin circular orbit around the brain (redesign) — replaces the old
            // per-lab spinning wireframe/ring "atom" decorations with a single quiet
            // ring, per the "extremely subtle connecting lines" brief.
            const orbitRing = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TorusGeometry"](1.05, 0.0025, 8, 96), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                color: 0xD5D8DC,
                transparent: true,
                opacity: 0
            }));
            orbitRing.rotation.x = Math.PI / 2.35;
            labGroup.add(orbitRing);
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].forEach({
                "App.useEffect": (lab)=>{
                    const c = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](lab.hex);
                    // A small glowing dot — the "tiny node" each connector ends on — not
                    // an icosahedron/wireframe cluster.
                    const core = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SphereGeometry"](0.035, 16, 16), new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshBasicMaterial"]({
                        color: c,
                        transparent: true,
                        opacity: 0
                    }));
                    core.position.copy(lab.pos);
                    core.userData.labPos = lab.pos;
                    labCores.push(core);
                    labGroup.add(core);
                }
            }["App.useEffect"]);
            // ── Background particles ──────────────────────────────────────────────────
            const BG_COUNT = 200;
            const bgPos = new Float32Array(BG_COUNT * 3);
            for(let i = 0; i < BG_COUNT; i++){
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(2 * Math.random() - 1);
                const r = 3.5 + Math.random() * 5;
                bgPos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
                bgPos[i * 3 + 1] = Math.cos(phi) * r * 0.6;
                bgPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
            }
            const bgGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            bgGeo.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](bgPos, 3));
            const bgPts = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](bgGeo, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                color: "#845312",
                size: 0.018,
                transparent: true,
                opacity: 0.35,
                sizeAttenuation: true,
                depthWrite: false
            }));
            scene.add(bgPts);
            // ── Ambient neural-wave lines ──────────────────────────────────────────
            // Replaces the old starfield — "no stars, no galaxy" per the redesign
            // brief. A handful of large, slow, near-flat sine curves, "almost
            // invisible." Faded in via waveOp well past S=0 in the render loop, so
            // the opening "RIAURA" screen is untouched.
            const waveGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            scene.add(waveGroup);
            const waveMats = [];
            for(let i = 0; i < 5; i++){
                // Kept within the camera's actual frustum at this distance — the
                // original wide/far spread landed mostly outside it and never
                // rendered.
                const amp = 0.6 + i * 0.25;
                const yBase = -1.3 + i * 0.65;
                const zBase = -1 - i * 0.4; // camera sits at z≈-3.5 — stay well in front of it
                const pts = [];
                for(let j = 0; j <= 64; j++){
                    const x = (j / 64 - 0.5) * 5;
                    const y = yBase + Math.sin(j * 0.35 + i) * amp * 0.25;
                    pts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](x, y, zBase));
                }
                const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(pts);
                const mat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                    color: 0xB8BCC2,
                    transparent: true,
                    opacity: 0
                });
                waveMats.push(mat);
                waveGroup.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](geo, mat));
            }
            // ── Ambient neuron network ───────────────────────────────────────────────
            // Scattered nodes wired to their nearest neighbours, sitting well behind
            // the brain — a quiet "neural network" texture for the background rather
            // than glowing circuitry on the brain itself (that was the old, much
            // brighter neuralSparkGroup, removed earlier). Same fade-in as the wave
            // lines, so the intro is untouched.
            const neuronGroup = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Group"]();
            scene.add(neuronGroup);
            const NEURON_COUNT = 34;
            const neuronPts = [];
            for(let i = 0; i < NEURON_COUNT; i++){
                // Kept within the camera's actual frustum at this distance (the
                // original wide/far spread landed mostly outside it and never
                // rendered). Radially biased outward so most nodes clear the brain's
                // own silhouette (~1.2 units) instead of being hidden behind it.
                const angle = Math.random() * Math.PI * 2;
                const radius = 1.3 + Math.random() * 1.3;
                neuronPts.push(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](Math.cos(angle) * radius, Math.sin(angle) * radius * 0.6, -0.3 - Math.random() * 1.5));
            }
            const neuronNodeMat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                color: 0x8890A0,
                size: 0.11,
                transparent: true,
                opacity: 0,
                sizeAttenuation: true,
                depthWrite: false
            });
            const neuronNodeGeo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints(neuronPts);
            neuronGroup.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](neuronNodeGeo, neuronNodeMat));
            // Wire each node to its couple of nearest neighbours — reads as a loose
            // web rather than a dense mesh.
            const neuronLinkMats = [];
            for(let i = 0; i < neuronPts.length; i++){
                const distances = neuronPts.map({
                    "App.useEffect.distances": (p, j)=>({
                            j,
                            d: i === j ? Infinity : p.distanceTo(neuronPts[i])
                        })
                }["App.useEffect.distances"]).sort({
                    "App.useEffect.distances": (a, b)=>a.d - b.d
                }["App.useEffect.distances"]).slice(0, 2);
                for (const { j, d } of distances){
                    if (j < i || d > 6) continue; // avoid drawing each link twice; skip far pairs
                    const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]().setFromPoints([
                        neuronPts[i],
                        neuronPts[j]
                    ]);
                    const mat = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LineBasicMaterial"]({
                        color: 0xB8BCC2,
                        transparent: true,
                        opacity: 0
                    });
                    neuronLinkMats.push(mat);
                    neuronGroup.add(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"](geo, mat));
                }
            }
            // ── Radial glow behind the brain (lab page only) ────────────────────────
            // The lab-page post-processing pass (cinematicPass, below) always writes
            // opaque alpha once active, so nothing behind the canvas — no CSS layer —
            // can show through it there. This sprite is what actually paints the
            // page's light background for the nav/lab screens: large enough to
            // fill the frame, near-solid color with only a soft fade at the very
            // edge, normal (not additive) blending so it replaces the render's black
            // clear color instead of glowing on top of it. Opacity is driven by
            // labBrainOp in the render loop, so it's fully off during the intro.
            const glowCanvas = document.createElement("canvas");
            glowCanvas.width = 256;
            glowCanvas.height = 256;
            const glowCtx = glowCanvas.getContext("2d");
            const glowGrad = glowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
            glowGrad.addColorStop(0, "rgba(16, 24, 40, 1)");
            glowGrad.addColorStop(0.6, "rgba(8, 12, 22, 1)");
            glowGrad.addColorStop(0.85, "rgba(5, 8, 16, 0.85)");
            glowGrad.addColorStop(1, "rgba(3, 5, 9, 0)");
            glowCtx.fillStyle = glowGrad;
            glowCtx.fillRect(0, 0, 256, 256);
            const glowTex = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](glowCanvas);
            const brainGlowBackdrop = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sprite"](new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpriteMaterial"]({
                map: glowTex,
                color: 0xffffff,
                transparent: true,
                opacity: 0,
                depthWrite: false,
                depthTest: false
            }));
            brainGlowBackdrop.scale.set(7, 7, 1);
            brainGlowBackdrop.position.set(0, 0.1, -2.2);
            brainGlowBackdrop.renderOrder = -1;
            scene.add(brainGlowBackdrop);
            // ── Lab environments ──────────────────────────────────────────────────────
            const labEnvs = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].map({
                "App.useEffect.labEnvs": (_, i)=>{
                    const env = buildLabEnv(i);
                    scene.add(env);
                    return env;
                }
            }["App.useEffect.labEnvs"]);
            labEnvsRef.current = labEnvs;
            // ── Raycaster for brain-part / lab click ──────────────────────────────────
            const raycaster = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Raycaster"]();
            const clickMouse = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"]();
            let sectionTransition = null;
            const beginSectionTransition = {
                "App.useEffect.beginSectionTransition": (sectionId, worldTarget)=>{
                    sectionTransition = {
                        active: true,
                        start: performance.now(),
                        duration: 900,
                        sectionId,
                        startPos: camera.position.clone(),
                        target: worldTarget.clone()
                    };
                }
            }["App.useEffect.beginSectionTransition"];
            const onClick = {
                "App.useEffect.onClick": (e)=>{
                    if (inLabRef.current || sectionTransition?.active) return;
                    clickMouse.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
                    raycaster.setFromCamera(clickMouse, camera);
                    // Brain-region hitboxes only become clickable once the user has left
                    // the intro screen — otherwise clicking anywhere on the brain during
                    // the "RIAURA" title screen would jump straight into a section.
                    const brainHits = scrollRef.current < 0.20 ? [] : raycaster.intersectObjects(brainPartMeshes);
                    if (brainHits.length) {
                        const hitObj = brainHits[0].object;
                        const idx = hitObj.userData.partIndex;
                        if (typeof idx === "number" && brainParts[idx]) {
                            const worldPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                            hitObj.getWorldPosition(worldPos);
                            beginSectionTransition(brainParts[idx].sectionId, worldPos);
                            return;
                        }
                    }
                    if (scrollRef.current < 0.75) return; // labs not visible yet
                    const hits = raycaster.intersectObjects(labCores);
                    if (hits.length) {
                        const idx = labCores.indexOf(hits[0].object);
                        if (idx >= 0) {
                            beginSectionTransition(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"][idx].sectionId, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"][idx].pos.clone());
                        }
                    }
                }
            }["App.useEffect.onClick"];
            canvas.addEventListener("click", onClick);
            // ── Mouse parallax ────────────────────────────────────────────────────────
            const onMouse = {
                "App.useEffect.onMouse": (e)=>{
                    mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
                    mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
                }
            }["App.useEffect.onMouse"];
            window.addEventListener("mousemove", onMouse);
            // ── Scroll (custom wheel, prevents page scroll) ───────────────────────────
            const onWheel = {
                "App.useEffect.onWheel": (e)=>{
                    if (inLabRef.current || openSectionRef.current || sectionTransition?.active) return;
                    e.preventDefault();
                    if (autoScrollRef.current) {
                        autoScrollRef.current = false;
                        setAutoScroll(false);
                    }
                    targetScrollRef.current = Math.max(0, Math.min(1, targetScrollRef.current + e.deltaY * 0.00045));
                }
            }["App.useEffect.onWheel"];
            window.addEventListener("wheel", onWheel, {
                passive: false
            });
            // Touch scroll
            let lastTouchY = 0;
            const onTouchStart = {
                "App.useEffect.onTouchStart": (e)=>{
                    lastTouchY = e.touches[0].clientY;
                }
            }["App.useEffect.onTouchStart"];
            const onTouchMove = {
                "App.useEffect.onTouchMove": (e)=>{
                    if (inLabRef.current || openSectionRef.current || sectionTransition?.active) return;
                    e.preventDefault();
                    if (autoScrollRef.current) {
                        autoScrollRef.current = false;
                        setAutoScroll(false);
                    }
                    const dy = lastTouchY - e.touches[0].clientY;
                    targetScrollRef.current = Math.max(0, Math.min(1, targetScrollRef.current + dy * 0.003));
                    lastTouchY = e.touches[0].clientY;
                }
            }["App.useEffect.onTouchMove"];
            window.addEventListener("touchstart", onTouchStart, {
                passive: true
            });
            window.addEventListener("touchmove", onTouchMove, {
                passive: false
            });
            // ── Resize ────────────────────────────────────────────────────────────────
            const onResize = {
                "App.useEffect.onResize": ()=>{
                    camera.aspect = window.innerWidth / window.innerHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(window.innerWidth, window.innerHeight);
                    composer.setSize(window.innerWidth, window.innerHeight);
                    cinematicPass.uniforms.uAspect.value = window.innerWidth / window.innerHeight;
                }
            }["App.useEffect.onResize"];
            window.addEventListener("resize", onResize);
            // ── Accessibility ─────────────────────────────────────────────────────────
            const isPaused = {
                v: false
            };
            const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const onVis = {
                "App.useEffect.onVis": ()=>{
                    isPaused.v = document.hidden;
                }
            }["App.useEffect.onVis"];
            document.addEventListener("visibilitychange", onVis);
            // ── Lab zoom target ───────────────────────────────────────────────────────
            const labCamTarget = {
                pos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                look: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            };
            // ── Render loop ───────────────────────────────────────────────────────────
            let animId = 0;
            const tick = {
                "App.useEffect.tick": ()=>{
                    animId = requestAnimationFrame(tick);
                    if (isPaused.v) return;
                    const now = performance.now();
                    const dt = lastTickRef.current ? Math.min((now - lastTickRef.current) / 1000, 0.05) : 0.016;
                    lastTickRef.current = now;
                    const t = performance.now() / 1000;
                    const aLab = activeLabRef.current;
                    if (autoScrollRef.current && aLab === null && !sectionTransition?.active) {
                        // Ease the auto-scroll up to speed; the smoothing below already
                        // decelerates the arrival, so no matching tail-off is needed.
                        const p = targetScrollRef.current;
                        const ramp = Math.min(1, p / 0.10);
                        const eased = ramp * ramp * (3 - 2 * ramp);
                        targetScrollRef.current = Math.min(1, p + dt * 0.115 * (0.25 + 0.75 * eased));
                        if (targetScrollRef.current >= 0.9995) {
                            targetScrollRef.current = 1;
                            autoScrollRef.current = false;
                            setAutoScroll(false);
                        }
                    }
                    // ── Smooth scroll ──────────────────────────────────────────────────────
                    scrollRef.current += (targetScrollRef.current - scrollRef.current) * damp(3.0, dt);
                    const S = scrollRef.current;
                    // Keep the audio mix tied to the camera (no-op while sound is muted).
                    audioEngineRef.current?.setScroll(S);
                    // ── Spoken welcome at the halfway point of an auto-scroll ─────────────
                    // Latched so it fires once per run, not every frame past 0.5. The
                    // Auto Scroll click resets the latch for the next run.
                    if (autoScrollRef.current && S >= 0.5 && !welcomeSpokenRef.current) {
                        welcomeSpokenRef.current = true;
                        speakWelcome();
                    }
                    // ── Phase detection → React state update ─────────────────────────────
                    const newPhase = S < 0.20 ? 0 : S < 0.45 ? 1 : S < 0.65 ? 2 : S < 0.82 ? 3 : 4;
                    if (newPhase !== phaseRef.current) {
                        phaseRef.current = newPhase;
                        setScrollPhase(newPhase);
                    }
                    // ── Beat detection ───────────────────────────────────────────────────
                    // Scoped to the intro, where the ambient audio plays. Drives the glow
                    // only — never the brain's transform, so nothing ever jitters.
                    const introAmount = noMotion ? 0 : 1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.02, 0.20);
                    let beat = 0;
                    const analyser = analyserRef.current;
                    const bins = audioBinsRef.current;
                    if (analyser && bins) {
                        analyser.getByteFrequencyData(bins);
                        let sum = 0;
                        const LOW_BINS = 8; // ~0-350Hz: the drone + heartbeat thumps
                        for(let i = 0; i < LOW_BINS; i++)sum += bins[i];
                        beat = sum / (LOW_BINS * 255);
                    }
                    // Gentle sine, not the heartbeat's sharp exponential attack — a snappy
                    // envelope on a glow reads as a flicker.
                    const softPulse = 0.5 + 0.5 * Math.sin(t * (2 * Math.PI / 4));
                    beat = Math.max(beat, softPulse * 0.4);
                    // ── Brain position + float ───────────────────────────────────────────
                    // Keeps turning continuously, even on the nav screen — the old code
                    // settled to a dead stop there so the DOM labels (once pinned to the
                    // orbs' projected positions) wouldn't drift off their targets. The nav
                    // cards are a fixed 2D layout now, not tied to the brain's rotation,
                    // so nothing needs it to stop anymore.
                    if (!noMotion && aLab === null) {
                        brainSpinRef.current += dt * 0.06;
                        brainGroup.rotation.y = BRAIN_YAW + brainSpinRef.current;
                        brainGroup.position.y = Math.sin(t * (2 * Math.PI / 5)) * 0.025;
                    }
                    // ── Breathing (lab page only) ─────────────────────────────────────────
                    // A slow, near-imperceptible scale pulse — ~6s per cycle — so the brain
                    // never reads as a static prop on the lab page. Amplitude ramps in only
                    // after 0.66, so at the intro (S ≈ 0) it is exactly zero: intro untouched.
                    const breathPhase = Math.sin(t * (2 * Math.PI / 6));
                    const breathAmount = noMotion ? 0 : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.66, 0.82);
                    brainGroup.scale.setScalar(1 + breathPhase * 0.012 * breathAmount);
                    // Soft glow swelling with the sound — light only, no movement.
                    brainMat.emissiveIntensity = 0.05 + beat * introAmount * 0.08;
                    // ── Lighting crossfade (redesign) ──────────────────────────────────────
                    // Original rig owns the intro outright (0 at S=0, so nothing there
                    // changes); the neutral studio rig takes over well before the lab page.
                    const lightCrossfadeT = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.2, 0.42);
                    ambientLight.intensity = 2.5 * (1 - lightCrossfadeT);
                    hemiLight.intensity = 0.7 * (1 - lightCrossfadeT);
                    keyLight.intensity = 0.85 * (1 - lightCrossfadeT);
                    warmFill.intensity = 1.1 * (1 - lightCrossfadeT);
                    coolFill.intensity = 1.05 * (1 - lightCrossfadeT);
                    rimLight.intensity = 0.4 * (1 - lightCrossfadeT);
                    backBounce.intensity = 0.3 * (1 - lightCrossfadeT);
                    ambientNeutral.intensity = 1.0 * lightCrossfadeT;
                    hemiNeutral.intensity = 0.4 * lightCrossfadeT;
                    keyNeutral.intensity = 1.7 * lightCrossfadeT;
                    bottomFillNeutral.intensity = 0.35 * lightCrossfadeT;
                    rimNeutral.intensity = 0.55 * lightCrossfadeT;
                    // ── Brain material fade as the camera passes through ──────────────────
                    // Solid → dissolves as the camera enters → invisible while inside.
                    // The stylized intro brain (brainMat, magenta/cyan) does NOT re-form on
                    // the far side any more — the lab page instead fades in a separate,
                    // realistically-colored clone (labBrainMat) built in applyBrainModel.
                    const introBrainOp = S < 0.40 ? 1 : S < 0.58 ? 1 - (S - 0.40) / 0.18 : 0;
                    // Reforms fully solid on the lab page — a real brain isn't translucent.
                    const LAB_BRAIN_OP = 1;
                    const labBrainFade = S < 0.66 ? 0 : Math.min(1, (S - 0.66) / 0.14);
                    const labBrainOp = labBrainFade * LAB_BRAIN_OP;
                    const wireOp = S > 0.40 && S < 0.65 ? Math.sin((S - 0.40) / 0.25 * Math.PI) * 0.55 : 0;
                    brainMat.opacity = introBrainOp;
                    brainWireMat.opacity = wireOp;
                    labBrainMat.opacity = labBrainOp;
                    // Emissive breathes with the same 6s cycle, so the tissue glows softly
                    // from within on the lab page.
                    labBrainMat.emissiveIntensity = labBrainFade * (0.1 + (0.5 + 0.5 * breathPhase) * 0.12);
                    if (brainMesh) brainMesh.visible = introBrainOp > 0.01;
                    if (brainWireMesh) brainWireMesh.visible = wireOp > 0.01;
                    if (brainGlowShell) brainGlowShell.visible = introBrainOp > 0.01;
                    if (brainCyanShell) brainCyanShell.visible = introBrainOp > 0.01;
                    if (labBrainMesh) labBrainMesh.visible = labBrainOp > 0.01;
                    brainGlowBackdrop.material.opacity = labBrainFade;
                    // ── Pathways fade in — thin, quiet connectors ──────────────────────────
                    // 20% opacity at rest, brightening when the matching nav card is
                    // hovered (hoveredLabRef, set from the DOM label's pointer events).
                    const pathOp = S < 0.65 ? 0 : S < 0.82 ? (S - 0.65) / 0.17 : 1;
                    pathwayGroup.visible = pathOp > 0.01;
                    pathwayGroup.rotation.y = brainGroup.rotation.y;
                    const hoveredLab = hoveredLabRef.current;
                    pathwayMats.forEach({
                        "App.useEffect.tick": (m, i)=>{
                            const active = i === hoveredLab;
                            m.opacity = pathOp * (active ? 0.55 : 0.2);
                        }
                    }["App.useEffect.tick"]);
                    // ── Lab portals (raycast targets only) ─────────────────────────────────
                    // The nav cards are now a fixed 2D layout (see the "lab-labels" JSX),
                    // not projected from these 3D orbs — so the orbs and the old 3D
                    // pathway/ring stay invisible, kept only as click targets for
                    // `onClick` raycasting against the brain.
                    const labOp = S < 0.78 ? 0 : S < 1.0 ? (S - 0.78) / 0.22 : 1;
                    labGroup.visible = labOp > 0.01;
                    labGroup.rotation.y = brainGroup.rotation.y;
                    labCores.forEach({
                        "App.useEffect.tick": (m)=>{
                            m.material.opacity = 0;
                        }
                    }["App.useEffect.tick"]);
                    orbitRing.material.opacity = 0;
                    // ── Background particles drift ────────────────────────────────────────
                    // Untouched at S=0 (opacity stays exactly 0.35, matching the intro
                    // exactly as before); fades out past the intro since the amber dust
                    // doesn't fit the new light theme further into the journey.
                    bgPts.rotation.y = t * 0.012;
                    bgPts.rotation.x = Math.sin(t * 0.007) * 0.06;
                    bgPts.material.opacity = 0.35 * (1 - __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.1, 0.22));
                    // Neural-wave lines fade in well past the intro.
                    const waveOp = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.15, 0.3) * 0.06;
                    waveMats.forEach({
                        "App.useEffect.tick": (m, i)=>{
                            m.opacity = waveOp * (0.7 + 0.3 * Math.sin(t * 0.05 + i));
                        }
                    }["App.useEffect.tick"]);
                    waveGroup.position.x = Math.sin(t * 0.01) * 0.4;
                    // Ambient neuron network — same fade-in point as the wave lines.
                    const neuronOp = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].smoothstep(S, 0.15, 0.3);
                    neuronNodeMat.opacity = neuronOp * 0.45;
                    neuronLinkMats.forEach({
                        "App.useEffect.tick": (m, i)=>{
                            m.opacity = neuronOp * 0.14 * (0.6 + 0.4 * Math.sin(t * 0.08 + i));
                        }
                    }["App.useEffect.tick"]);
                    neuronGroup.rotation.y = t * 0.003;
                    // ── Camera: section zoom-transition OR lab zoom OR scroll path ─────────
                    if (sectionTransition && sectionTransition.active) {
                        const elapsed = performance.now() - sectionTransition.start;
                        const raw = Math.min(1, elapsed / sectionTransition.duration);
                        const p = raw * raw * (3 - 2 * raw); // smoothstep ease
                        const target = sectionTransition.target;
                        const fromTarget = sectionTransition.startPos.clone().sub(target);
                        const startRadius = Math.max(fromTarget.length(), 0.4);
                        const endRadius = 0.55; // close, zoomed-in distance from target
                        const radius = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(startRadius, endRadius, p);
                        const orbitAngle = p * Math.PI * 0.6; // ~108° sweep around the target
                        const orbitedDir = fromTarget.normalize().applyAxisAngle(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 1, 0), orbitAngle);
                        const newPos = target.clone().add(orbitedDir.multiplyScalar(radius));
                        newPos.y += 0.06;
                        camera.position.copy(newPos);
                        camera.lookAt(target);
                        camera.rotateZ(Math.sin(p * Math.PI) * 0.045); // subtle cinematic roll
                        if (raw >= 1) {
                            sectionTransition.active = false;
                            const finishedId = sectionTransition.sectionId;
                            sectionTransition = null;
                            openSectionOverlay(finishedId);
                        }
                    } else if (aLab !== null) {
                        const labPos = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"][aLab].pos;
                        const camOffset = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, 0.1, 1.4);
                        labCamTarget.pos.copy(labPos).add(camOffset);
                        labCamTarget.look.copy(labPos);
                        const labRate = damp(4.0, dt);
                        camera.position.lerp(labCamTarget.pos, labRate);
                        const currentLook = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                        camera.getWorldDirection(currentLook);
                        const targetLook = labCamTarget.look.clone().sub(camera.position).normalize();
                        const newDir = currentLook.lerp(targetLook, labRate);
                        camera.lookAt(camera.position.clone().add(newDir));
                        if (labEnvs[aLab]) {
                            labEnvs[aLab].position.copy(labPos);
                            labEnvs[aLab].visible = true;
                            labEnvs[aLab].rotation.y = t * 0.4;
                        }
                    } else {
                        labEnvs.forEach({
                            "App.useEffect.tick": (e)=>{
                                e.visible = false;
                            }
                        }["App.useEffect.tick"]);
                        const { pos, look } = lerpCam(S);
                        const tPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](pos[0], pos[1], pos[2]);
                        const tLook = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](look[0], look[1], look[2]);
                        const camRate = damp(5.5, dt);
                        camera.position.lerp(tPos, camRate);
                        const MAX = 6 * Math.PI / 180;
                        const parallaxRate = damp(3.6, dt);
                        parallaxGroup.rotation.y += (mouseRef.current.x * MAX - parallaxGroup.rotation.y) * parallaxRate;
                        parallaxGroup.rotation.x += (-mouseRef.current.y * MAX * 0.5 - parallaxGroup.rotation.x) * parallaxRate;
                        const cl = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
                        camera.getWorldDirection(cl);
                        const tl = tLook.clone().sub(camera.position).normalize();
                        camera.lookAt(camera.position.clone().add(cl.lerp(tl, camRate)));
                    }
                    // Cinematic post-processing ramps in with the lab page — to guarantee
                    // the intro is pixel-identical to before, skip the composer entirely
                    // until there's something to do. renderer.toneMapping is left exactly
                    // as-is for both branches, so the RenderPass inside the composer bakes
                    // the same ACES curve into its output that the plain render path does.
                    const postAmount = labBrainFade;
                    if (postAmount > 0.005) {
                        bloomPass.strength = 0; // no bloom — premium/matte, not neon
                        cinematicPass.uniforms.uAmount.value = postAmount;
                        cinematicPass.uniforms.uTime.value = t;
                        composer.render();
                    } else {
                        renderer.render(scene, camera);
                    }
                }
            }["App.useEffect.tick"];
            tick();
            return ({
                "App.useEffect": ()=>{
                    cancelAnimationFrame(animId);
                    window.removeEventListener("mousemove", onMouse);
                    window.removeEventListener("wheel", onWheel);
                    window.removeEventListener("resize", onResize);
                    window.removeEventListener("touchstart", onTouchStart);
                    window.removeEventListener("touchmove", onTouchMove);
                    document.removeEventListener("visibilitychange", onVis);
                    canvas.removeEventListener("click", onClick);
                    renderer.dispose();
                    composer.dispose();
                    brainMat.dispose();
                    labBrainMat.dispose();
                    brainPartMaterials.forEach({
                        "App.useEffect": (material)=>material.dispose()
                    }["App.useEffect"]);
                    waveGroup.children.forEach({
                        "App.useEffect": (c)=>{
                            if (c instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"]) c.geometry.dispose();
                        }
                    }["App.useEffect"]);
                    waveMats.forEach({
                        "App.useEffect": (m)=>m.dispose()
                    }["App.useEffect"]);
                    neuronNodeGeo.dispose();
                    neuronNodeMat.dispose();
                    neuronGroup.children.forEach({
                        "App.useEffect": (c)=>{
                            if (c instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Line"]) c.geometry.dispose();
                        }
                    }["App.useEffect"]);
                    neuronLinkMats.forEach({
                        "App.useEffect": (m)=>m.dispose()
                    }["App.useEffect"]);
                    glowTex.dispose();
                    brainGlowBackdrop.material.dispose();
                }
            })["App.useEffect"];
        }
    }["App.useEffect"], [
        brainParts,
        openSectionOverlay,
        speakWelcome
    ]);
    // ── UI ─────────────────────────────────────────────────────────────────────
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: "100vw",
            height: "100vh",
            overflow: "hidden",
            background: "radial-gradient(130% 80% at 50% -10%, #101828 0%, #080C16 46%, #030509 100%)",
            cursor: scrollPhase >= 4 ? "pointer" : "default"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `rb-bg${scrollPhase !== 0 ? " rb-bg--hidden" : ""}`,
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rb-vignette"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1704,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rb-grain"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1705,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1703,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                style: {
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 1
                }
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1708,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: loadState === "ready" && activeLab === null && !openSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute pointer-events-none",
                    style: {
                        zIndex: 40,
                        top: "5vh",
                        left: "4vw",
                        display: "flex",
                        alignItems: "center",
                        gap: 12
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                position: "relative",
                                width: 30,
                                height: 30,
                                flexShrink: 0
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                    size: 30,
                                    strokeWidth: 1.6,
                                    style: {
                                        position: "absolute",
                                        inset: 0,
                                        color: "#B14CE0",
                                        clipPath: "inset(0 50% 0 0)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1724,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                    size: 30,
                                    strokeWidth: 1.6,
                                    style: {
                                        position: "absolute",
                                        inset: 0,
                                        color: "#3FE0D0",
                                        clipPath: "inset(0 0 0 50%)"
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1725,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1723,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                display: "flex",
                                flexDirection: "column",
                                gap: 2
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: "1.02rem",
                                        fontWeight: 700,
                                        letterSpacing: "0.08em",
                                        color: "#F5F8FF",
                                        lineHeight: 1
                                    },
                                    children: "RIAURA"
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1728,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: "0.5rem",
                                        fontWeight: 600,
                                        letterSpacing: "0.16em",
                                        color: "rgba(169,180,199,0.65)",
                                        textTransform: "uppercase",
                                        lineHeight: 1
                                    },
                                    children: "Human Intelligence Ecosystem"
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1731,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1727,
                            columnNumber: 13
                        }, this)
                    ]
                }, "wordmark", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1715,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1713,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                onClick: ()=>{
                    const next = !autoScroll;
                    setAutoScroll(next);
                    autoScrollRef.current = next;
                    // Re-arm the halfway welcome for this run; stopping cuts it short,
                    // including any sting/voice still queued behind a timer.
                    welcomeSpokenRef.current = false;
                    if (!next) {
                        welcomeTimersRef.current.forEach(clearTimeout);
                        welcomeTimersRef.current = [];
                        welcomeCtxRef.current?.close().catch(()=>{});
                        welcomeCtxRef.current = null;
                        if (("TURBOPACK compile-time value", "object") !== "undefined" && "speechSynthesis" in window) {
                            window.speechSynthesis.cancel();
                        }
                    }
                    if (next && !inLabRef.current) {
                        targetScrollRef.current = 0;
                    }
                },
                className: "absolute pointer-events-auto",
                style: {
                    zIndex: 40,
                    top: "6vh",
                    right: "4vw",
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "12px 20px",
                    borderRadius: "999px",
                    // Deliberately literal values here, not the shared --glass-skin/
                    // --clay-lift tokens (those now serve the light redesign) — this
                    // control is visible from the intro onward, and the intro must
                    // render exactly as it always has. scrollPhase === 0 keeps its
                    // original dark-glass look; everything past it gets the new
                    // light-glass look.
                    border: autoScroll ? "1px solid rgba(120,220,255,0.55)" : "1px solid rgba(255,255,255,0.14)",
                    background: autoScroll ? "linear-gradient(160deg, rgba(255,91,213,0.34), rgba(52,230,255,0.26)), rgba(255,255,255,0.12)" : "linear-gradient(155deg, rgba(255,255,255,0.11), rgba(255,255,255,0.02)), rgba(12,12,14,0.64)",
                    color: "white",
                    backdropFilter: "blur(20px) saturate(150%)",
                    WebkitBackdropFilter: "blur(20px) saturate(150%)",
                    boxShadow: autoScroll ? "inset 0 2px 2px rgba(255,255,255,0.32), inset 0 -4px 8px rgba(0,0,0,0.28), 0 16px 34px -12px rgba(0,0,0,0.7), 0 0 30px -6px rgba(79,230,255,0.4)" : "0 16px 34px -14px rgba(0,0,0,0.85), inset 0 2px 2px rgba(255,255,255,0.26)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    cursor: "pointer"
                },
                whileHover: {
                    scale: 1.03
                },
                whileTap: {
                    scale: 0.98
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: autoScroll ? "rb-heart-pulse" : undefined,
                        style: {
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            background: autoScroll ? "#5AEBFF" : "rgba(255,255,255,0.4)",
                            boxShadow: autoScroll ? "0 0 8px #5AEBFF" : "none",
                            flexShrink: 0
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1798,
                        columnNumber: 9
                    }, this),
                    autoScroll ? "Stop Auto Scroll" : "Auto Scroll"
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1739,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: loadState === "ready" && activeLab === null && !openSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].button, {
                    onClick: ()=>setSoundOn((v)=>!v),
                    "aria-label": soundOn ? "Mute sound" : "Play sound",
                    className: "absolute pointer-events-auto",
                    style: {
                        zIndex: 40,
                        top: "13vh",
                        left: "4vw",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 44,
                        height: 44,
                        borderRadius: "999px",
                        // Same "don't touch the intro" reasoning as the Auto Scroll
                        // button above — literal values, not the shared tokens.
                        border: soundOn ? "1px solid rgba(120,220,255,0.55)" : "1px solid rgba(255,255,255,0.14)",
                        background: soundOn ? "linear-gradient(160deg, rgba(255,91,213,0.34), rgba(52,230,255,0.26)), rgba(255,255,255,0.12)" : "linear-gradient(155deg, rgba(255,255,255,0.11), rgba(255,255,255,0.02)), rgba(12,12,14,0.64)",
                        color: "white",
                        backdropFilter: "blur(20px) saturate(150%)",
                        WebkitBackdropFilter: "blur(20px) saturate(150%)",
                        boxShadow: soundOn ? "inset 0 2px 2px rgba(255,255,255,0.32), inset 0 -4px 8px rgba(0,0,0,0.28), 0 16px 34px -12px rgba(0,0,0,0.7), 0 0 30px -6px rgba(79,230,255,0.4)" : "0 16px 34px -14px rgba(0,0,0,0.85), inset 0 2px 2px rgba(255,255,255,0.26)",
                        cursor: "pointer"
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    whileHover: {
                        scale: 1.06
                    },
                    whileTap: {
                        scale: 0.96
                    },
                    children: soundOn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Volume2$3e$__["Volume2"], {
                        size: 17,
                        strokeWidth: 1.7,
                        className: "rb-heart-pulse"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1857,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$volume$2d$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VolumeX$3e$__["VolumeX"], {
                        size: 17,
                        strokeWidth: 1.7
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1858,
                        columnNumber: 17
                    }, this)
                }, "sound-toggle", false, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1819,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1817,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: loadState === "loading" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute inset-0 flex flex-col items-center justify-center",
                    style: {
                        zIndex: 50,
                        background: "#020617"
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.9
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            animate: {
                                rotate: 360
                            },
                            transition: {
                                duration: 2.2,
                                repeat: Infinity,
                                ease: "linear"
                            },
                            style: {
                                width: 56,
                                height: 56,
                                borderRadius: "50%",
                                border: "2px solid transparent",
                                borderTopColor: "#3FE0D0",
                                borderRightColor: "rgba(63,224,208,0.2)",
                                marginBottom: 20
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1869,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: "0.7rem",
                                letterSpacing: "0.28em",
                                color: "rgba(169,180,199,0.55)",
                                textTransform: "uppercase"
                            },
                            children: "Initialising"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1871,
                            columnNumber: 13
                        }, this)
                    ]
                }, "loading", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1866,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1864,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: scrollPhase === 0 && loadState === "ready" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute inset-0 flex flex-col items-center justify-center pointer-events-none",
                    style: {
                        zIndex: 20,
                        mixBlendMode: "screen"
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.8
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            style: {
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: "clamp(2.8rem,6vw,5.5rem)",
                                fontWeight: 900,
                                letterSpacing: "0.35em",
                                color: "transparent",
                                WebkitTextStroke: "1px rgba(255,255,255,0.86)",
                                textShadow: "0 0 80px rgba(63,224,208,0.22), 0 0 24px rgba(255,91,213,0.18)",
                                textAlign: "center",
                                lineHeight: 1,
                                margin: 0
                            },
                            children: "RIAURA"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1884,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "clamp(0.65rem,1.4vw,0.88rem)",
                                fontWeight: 600,
                                letterSpacing: "0.32em",
                                color: "rgba(169,180,199,0.82)",
                                textTransform: "uppercase",
                                marginTop: "16px",
                                textAlign: "center"
                            },
                            children: "Human Intelligence Mapping System"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1887,
                            columnNumber: 13
                        }, this)
                    ]
                }, "intro", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1881,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1879,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: scrollPhase === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute inset-0 flex items-end justify-center pointer-events-none",
                    style: {
                        zIndex: 20,
                        paddingBottom: "12vh"
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.6
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            letterSpacing: "0.28em",
                            color: "rgba(63,224,208,0.7)",
                            textTransform: "uppercase",
                            textAlign: "center"
                        },
                        children: "Entering Neural Network"
                    }, void 0, false, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1900,
                        columnNumber: 13
                    }, this)
                }, "enter", false, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1897,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1895,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`,
                style: {
                    width: "34vw",
                    height: "34vw"
                },
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1913,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`,
                style: {
                    width: "46vw",
                    height: "46vw"
                },
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1914,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `brain-rings${scrollPhase === 4 ? " brain-rings--visible" : ""}`,
                style: {
                    width: "58vw",
                    height: "58vw"
                },
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1915,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "lab-labels",
                "aria-hidden": scrollPhase !== 4,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "lab-connectors",
                        "aria-hidden": "true",
                        viewBox: "0 0 100 100",
                        preserveAspectRatio: "none",
                        children: [
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].map((lab, i)=>{
                                const p = NAV_LAYOUT[i];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: p.path,
                                    fill: "none",
                                    stroke: lab.color,
                                    strokeWidth: "0.12",
                                    opacity: scrollPhase === 4 ? 0.35 : 0
                                }, lab.name, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1922,
                                    columnNumber: 15
                                }, this);
                            }),
                            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].map((lab, i)=>{
                                const p = NAV_LAYOUT[i];
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: p.dot[0],
                                    cy: p.dot[1],
                                    r: "0.5",
                                    fill: lab.color,
                                    opacity: scrollPhase === 4 ? 0.9 : 0
                                }, `${lab.name}-dot`, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1935,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/experience/App.tsx",
                        lineNumber: 1918,
                        columnNumber: 9
                    }, this),
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"].map((lab, i)=>{
                        const Icon = LAB_ICONS[i];
                        const p = NAV_LAYOUT[i];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "lab-label",
                            style: {
                                "--c": lab.color,
                                top: p.top,
                                left: p.left,
                                opacity: scrollPhase === 4 ? 1 : 0,
                                pointerEvents: scrollPhase === 4 ? "auto" : "none"
                            },
                            onClick: ()=>openSectionOverlay(lab.sectionId),
                            onPointerEnter: ()=>{
                                hoveredLabRef.current = i;
                            },
                            onPointerLeave: ()=>{
                                if (hoveredLabRef.current === i) hoveredLabRef.current = null;
                            },
                            onFocus: ()=>{
                                hoveredLabRef.current = i;
                            },
                            onBlur: ()=>{
                                if (hoveredLabRef.current === i) hoveredLabRef.current = null;
                            },
                            tabIndex: scrollPhase === 4 ? 0 : -1,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "lab-label__inner",
                                style: {
                                    animationDelay: `${i * -0.7}s`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "lab-label__icon",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            size: 20,
                                            strokeWidth: 1.7
                                        }, void 0, false, {
                                            fileName: "[project]/src/experience/App.tsx",
                                            lineNumber: 1968,
                                            columnNumber: 51
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/experience/App.tsx",
                                        lineNumber: 1968,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "lab-label__text",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "lab-label__name",
                                                children: lab.navLabel
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/App.tsx",
                                                lineNumber: 1970,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "lab-label__desc",
                                                children: lab.navDesc
                                            }, void 0, false, {
                                                fileName: "[project]/src/experience/App.tsx",
                                                lineNumber: 1971,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/experience/App.tsx",
                                        lineNumber: 1969,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/experience/App.tsx",
                                lineNumber: 1967,
                                columnNumber: 15
                            }, this)
                        }, lab.name, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1950,
                            columnNumber: 13
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1917,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: scrollPhase === 4 && activeLab === null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute pointer-events-none",
                    style: {
                        zIndex: 20,
                        top: "83vh",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        textAlign: "center"
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.8
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                margin: 0,
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "0.65rem",
                                fontWeight: 600,
                                letterSpacing: "0.25em",
                                color: "#8FA0C0",
                                textTransform: "uppercase"
                            },
                            children: "Click a pathway to"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1985,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            style: {
                                margin: "10px 0 0",
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)",
                                fontWeight: 700,
                                letterSpacing: "-0.01em",
                                color: "#F5F8FF"
                            },
                            children: [
                                "Explore a",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        background: "linear-gradient(120deg, #3FE0D0 0%, #7A5CFF 100%)",
                                        WebkitBackgroundClip: "text",
                                        backgroundClip: "text",
                                        WebkitTextFillColor: "transparent"
                                    },
                                    children: "Lab"
                                }, void 0, false, {
                                    fileName: "[project]/src/experience/App.tsx",
                                    lineNumber: 1999,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 1988,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                width: 56,
                                height: 3,
                                margin: "18px auto 0",
                                borderRadius: 3,
                                background: "linear-gradient(90deg, #3FE0D0, #7A5CFF)"
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 2010,
                            columnNumber: 13
                        }, this)
                    ]
                }, "labs-hint", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 1982,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 1980,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: scrollPhase === 4 && activeLab === null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute pointer-events-none flex flex-col items-center",
                    style: {
                        zIndex: 20,
                        bottom: "5vh",
                        left: "50%",
                        transform: "translateX(-50%)",
                        gap: 8
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: [
                            0,
                            1,
                            0.4,
                            1
                        ]
                    },
                    exit: {
                        opacity: 0,
                        transition: {
                            duration: 0.4
                        }
                    },
                    transition: {
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mouse$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mouse$3e$__["Mouse"], {
                            size: 18,
                            strokeWidth: 1.5,
                            color: "#9CA3AF"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 2030,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                margin: 0,
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "0.58rem",
                                fontWeight: 600,
                                letterSpacing: "0.22em",
                                color: "#9CA3AF",
                                textTransform: "uppercase"
                            },
                            children: "Scroll to explore"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 2031,
                            columnNumber: 13
                        }, this)
                    ]
                }, "phase4-scroll-hint", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 2026,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 2024,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: activeLab !== null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$LabSection$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    lab: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$experience$2f$Labregistry$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LABS"][activeLab],
                    onClose: exitLab
                }, `lab-${activeLab}`, false, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 2041,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 2039,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: ActiveSectionComponent && openSection && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActiveSectionComponent, {
                    onClose: closeSectionOverlay,
                    onEnterLab: enterLab,
                    ...openSection === "programs" ? {
                        onSelect: (id)=>{
                            if (id === "events") openSectionOverlay("events");
                        }
                    } : {}
                }, openSection, false, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 2052,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 2050,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: scrollPhase === 0 && loadState === "ready" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    className: "absolute pointer-events-none flex flex-col items-center",
                    style: {
                        zIndex: 20,
                        bottom: "7vh",
                        left: "50%",
                        transform: "translateX(-50%)"
                    },
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: [
                            0,
                            1,
                            0.4,
                            1
                        ]
                    },
                    exit: {
                        opacity: 0,
                        transition: {
                            duration: 0.4
                        }
                    },
                    transition: {
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                width: 1.5,
                                height: 32,
                                background: "linear-gradient(to bottom, transparent, rgba(63,224,208,0.6))",
                                marginBottom: 6
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 2070,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "0.58rem",
                                fontWeight: 600,
                                letterSpacing: "0.22em",
                                color: "rgba(169,180,199,0.45)",
                                textTransform: "uppercase"
                            },
                            children: "Scroll"
                        }, void 0, false, {
                            fileName: "[project]/src/experience/App.tsx",
                            lineNumber: 2071,
                            columnNumber: 13
                        }, this)
                    ]
                }, "scroll-hint", true, {
                    fileName: "[project]/src/experience/App.tsx",
                    lineNumber: 2066,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/experience/App.tsx",
                lineNumber: 2064,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/experience/App.tsx",
        lineNumber: 1700,
        columnNumber: 5
    }, this);
}
_s(App, "oBZBLLo4VQ0k1tHa0e7ESAyQpho=");
_c8 = App;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "CAM_POS$CAM_FRAMES.map");
__turbopack_context__.k.register(_c1, "CAM_POS");
__turbopack_context__.k.register(_c2, "CAM_LOOK$CAM_FRAMES.map");
__turbopack_context__.k.register(_c3, "CAM_LOOK");
__turbopack_context__.k.register(_c4, "POS_TANGENTS$[0, 1, 2].map");
__turbopack_context__.k.register(_c5, "POS_TANGENTS");
__turbopack_context__.k.register(_c6, "LOOK_TANGENTS$[0, 1, 2].map");
__turbopack_context__.k.register(_c7, "LOOK_TANGENTS");
__turbopack_context__.k.register(_c8, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_experience_0r9dmx9._.js.map