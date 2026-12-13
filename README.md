# EDUNOVA — Premium Educational Technology Platform

Edunova is an integrated educational technology platform connecting **Students, Colleges, and Companies** through verified skill architectures and institutional collaboration.

Built with **HTML5, CSS3, and Vanilla JavaScript** only. No frontend frameworks, no build steps required.

---

## 📁 Project Structure

```
Edunova/
│
├── index.html              # Landing Page
├── login.html              # Portal Sign In (Student, College, Company)
├── dashboard.html          # Authenticated Stakeholder Portal (Dynamic Role Views)
├── README.md               # Platform Documentation
│
├── css/
│   ├── style.css           # Global tokens, typography, navbar & footer
│   ├── landing.css         # Hero nexus, 6 dimensions, pillars, bento & workflow
│   ├── login.css           # Split-screen auth layout, role selectors & form states
│   ├── dashboard.css       # Portal layout, role metric cards & live ledger
│   └── animations.css      # Keyframes, scroll reveals & accessibility
│
├── js/
│   ├── main.js             # Sticky navbar, mobile menu drawer & scroll-spy
│   ├── landing.js          # Interactive Triad Nexus telemetry & pillar tabs
│   ├── login.js            # Role selection enforcement, validation & session launch
│   ├── dashboard.js        # Stakeholder portal rendering & quick role switcher
│   └── animations.js       # IntersectionObserver reveals, counters & parallax
│
└── assets/
    ├── icons/              # Modular SVG assets
    │   ├── logo-emblem.svg
    │   ├── student-cap.svg
    │   ├── college-crest.svg
    │   ├── company-briefcase.svg
    │   ├── shield-verified.svg
    │   ├── mail.svg
    │   ├── lock.svg
    │   ├── eye.svg
    │   ├── eye-off.svg
    │   ├── compass.svg
    │   ├── arrow-right.svg
    │   ├── check-circle.svg
    │   └── layers.svg
    └── images/
        └── ecosystem-blueprint.svg
```

---

## 🚀 How to Run

Because this project is built entirely on native web standards:

1. **Directly in Browser**: Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.
2. **With a Local HTTP Server**:
   ```bash
   # Using Python 3
   python -m http.server 8080

   # Or using Node.js npx serve
   npx serve .
   ```
   Then open `http://localhost:8080` in your browser.

---

## 🎨 Design System

- **Deep Forest Green**: `#0f2c1d`, `#0a1f14`, `#133624`
- **Muted Emerald & Sage**: `#2d8a5b`, `#41a874`, `#6ec497`, `#a3deb9`
- **Warm White & Canvas**: `#faf9f5`, `#f4f2ea`, `#ffffff`
- **Deep Charcoal Typography**: `#161917`, `#444c47`, `#6f7a73`
- **Typography Pairing**: *Newsreader* (Editorial Serif) + *Plus Jakarta Sans* (Clean Modern UI)

---

## 🌟 Key Features

1. **Interactive 3D Tri-Pillar Ecosystem Nexus**:
   - Central Edunova Core connected to Students, Colleges, and Companies via animated SVG telemetry lines.
   - Dual gyroscopic 3D orbital rings spinning in 3D spatial perspective (`perspective: 1400px; transform-style: preserve-3d;`).
   - Central holographic pulsating light pillar and floating elevated nodes (`translateZ(40px)`).
   - Smooth mouse-following 3D pitch/yaw tracking with dampened lerp physics across the hero section.

2. **3D Card Tilt Physics & Dynamic Specular Glare**:
   - Native Vanilla JS 3D tilt tracking on all feature cards, dimension cards, and workflow step cards.
   - Dynamic cursor-derived specular highlight reflection overlay (`--glare-x`, `--glare-y`).
   - Tactile 3D button press physics on login role selectors and primary buttons.

3. **The Three Pillars**:
   - Interactive switcher showcasing dedicated environments for Students (Milestone Ledger), Colleges (Placement & Curriculum Matrix), and Companies (Verified Candidate Discovery Lattice).

4. **Eight Core Capabilities (Bento Grid)**:
   - Personalized Learning, Study Resources, Skill Development, Academic Management, Project Portfolios, Career Guidance, Placement Opportunities, and Industry Collaboration.

5. **Split-Screen Authentication (`login.html`)**:
   - Dynamic live 3D role preview card reflecting active selection.
   - Role enforcement (Student / College / Company) with physical 3D key depression states.
   - Real-time email validation, password visibility toggle, accessible modals, and prototype confirmation.
