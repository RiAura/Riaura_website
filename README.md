# RiAura &times; Porsche 911 Carrera Edition

## Expo landing page

The cross-platform RiAura landing page is in [native](native/README.md). From this branch, run `cd native && npm ci && npm run web` to start it, or run `npm run ios` or `npm run android` from the same directory.

## Interactive 3D Human Brain & Performance Architecture

A high-performance interactive 3D web experience marrying the design language of the **[Porsche 911 Carrera](https://www.porsche.com/middle-east/_india_/models/911/carrera-models/911-carrera/)** with **RiAura - Beyond Awakening** and cutting-edge 3D neuroanatomical visualization.

---

## Overview

This project transforms the existing interactive 3D engine into an ultra-luxury automotive UI/UX design inspired by Porsche Middle East / India:

1. **Brand Identity & Logo**:
   - Integrated the official **RiAura - Beyond Awakening** dual-hemisphere tree of life emblem.
   - Configured high-resolution favicons (`favicon.ico`, `favicon-32x32.png`, `favicon-192x192.png`, `apple-touch-icon`).

2. **Porsche Design System (PDS) UI Architecture**:
   - **Top Global Header**: Minimalist frosted glass navbar (`backdrop-filter: blur(20px)`), animated hamburger drawer trigger, Porsche tracked typography, and Middle East / India region badge.
   - **Slide-in Mega Drawer**: Categorized navigation for models, anatomical systems, and configurator tools.
   - **Sticky Model Sub-Nav**: Anchored navigation bar with scrollspy indicators (`Overview`, `3D Studio`, `Highlights`, `Design`, `Technical Data`, `Configurator`) and a signature Guards Red "Configure" CTA.
   - **Cinematic Hero Stage**: Bold editorial typography ("ICONS. ETERNAL. BEYOND AWAKENING"), action buttons, and a 4-pill performance telemetry bar (Acceleration 4.1 s, 290 kW / 394 PS, 86 Billion Neurons, 120 m/s Conduction Velocity).
   - **Interactive 3D Studio**: Seamlessly frames the Three.js WebGL engine in a dark obsidian studio canvas (`#0b0d0e` & radial studio lighting), with reskinned floating structure selectors, depth peeling slider, and HUD fact cards.
   - **Engineering Highlights Grid**: 6 luxury editorial cards linking Porsche automotive dynamics (Boxer engine, PDK, PASM, Sport Plus) with cognitive neurobiology.
   - **Design & Craftsmanship Section**: Split showcase featuring cortical micro-architectures and GLSL subsurface scattering shaders.
   - **Technical Specifications**: Authentic Porsche data sheet layout with collapsible accordions (Power Unit, Performance, Drivetrain, Capacities).
   - **Personalization Studio**: Interactive Porsche paint swatches (Guards Red, GT Silver, Gentian Blue, Racing Yellow, Jet Black, Crayon) and wheel packages.
   - **Floating Action Bar**: Sticky bottom bar with model pricing and quick action buttons appearing dynamically on scroll.
   - **Corporate Footer**: Porsche directory columns, newsletter subscription, legal disclaimers, and scientific attributions.

---

## Quick Start

1. Start the server:
   ```bash
   npm start
   # or
   node server.js
   ```

2. Open in your browser:
   [http://localhost:8080/](http://localhost:8080/)
   or direct state:
   [http://localhost:8080/#intro=false&focus=Brain-cerebral_hemisphere-left&zoom=true](http://localhost:8080/#intro=false&focus=Brain-cerebral_hemisphere-left&zoom=true)

3. Run verification tests:
   ```bash
   node test_server.js
   ```

---

## File Structure

```
├── index.html                    # Redesigned Porsche 911 Carrera UI layout
├── server.js                     # Node static server with MIME types
├── test_server.js                # Automated endpoint verification suite
├── css/
│   ├── porsche-design.css        # Porsche Design System & RiAura styling
│   ├── chosen.css                # Dropdown menu styling
│   └── brainfacts2/3DBrain/      # 3D canvas and HUD base styles
├── images/
│   ├── riaura-logo.png           # RiAura - Beyond Awakening logo
│   ├── riaura-emblem.png         # Cropped high-resolution emblem
│   └── favicon.png               # Brand favicon
├── favicon.ico                   # Standard ICO favicon
├── favicon-32x32.png             # 32x32 PNG favicon
├── favicon-192x192.png           # 192x192 PNG web app icon
├── scripts/                      # Three.js (r85), Maya JSON models & shaders
└── shaders/                      # GLSL vertex & fragment shaders
```
