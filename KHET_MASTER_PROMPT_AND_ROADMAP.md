# KHET — Premium Ittar E-Commerce
## Master Build Document: Roadmap + AI Prompt + File Structure + Setup Guide

---

## PART 1 — WHAT WE ARE BUILDING

**Brand:** Khet  
**Product:** Indian Ittar / Perfume  
**Goal:** Awwwards-level luxury e-commerce on Shopify OS 2.0  
**Stack:** Liquid + HTML + CSS + Vanilla JS + Three.js + GSAP + Lenis  
**No React. No Next.js. Pure Shopify native.**

---

## PART 2 — COMPLETE SECTION MAP

From the reference image + creative expansion:

| # | Section Name | File | 3D? | Key Animation |
|---|---|---|---|---|
| 01 | Navbar | `sections/header.liquid` | No | Scroll-hide, blur backdrop |
| 02 | Hero — 3D Perfume Stage | `sections/hero.liquid` | ✅ YES | Three.js bottle, parallax dust |
| 03 | The Collection | `sections/collection.liquid` | No | Horizontal drag scroll, hover 3D tilt |
| 04 | Fragrance Story | `sections/story.liquid` | No | Cinematic text reveal on scroll |
| 05 | Build Your Baksa | `sections/baksa.liquid` | ✅ YES | Rotating 3D gift box |
| 06 | Curated Combos | `sections/combos.liquid` | No | Marquee scroll, add-to-cart |
| 07 | Discovery Set | `sections/discovery.liquid` | No | Running marquee + hover expand |
| 08 | Ingredient Universe | `sections/ingredients.liquid` | No | Horizontal GSAP pin + scroll |
| 09 | Our Story | `sections/about.liquid` | No | Clip-path cinematic reveal |
| 10 | Reviews | `sections/reviews.liquid` | No | Minimal testimonial carousel |
| 11 | FAQ | `sections/faq.liquid` | No | Smooth accordion |
| 12 | Footer | `sections/footer.liquid` | No | Newsletter + links |

---

## PART 3 — 3D HERO CONCEPT (The Signature Element)

### What it does:
- Full-viewport Three.js canvas behind the hero
- Floating perfume bottle built in Three.js (no external GLB needed initially)
- **Swipe left / right OR arrow click → bottle model morphs/transitions to next perfume**
- Each perfume has different: glass color, cap material, label texture, ambient light color
- Floating dust particles around bottle (Points geometry)
- Scroll down → bottle scales down, flies into background, section transitions
- Background: deep warm black `#0A0604` with god-ray light shafts

### 5 Perfume Variants (Three.js geometry approach):
```
Perfume 1 → Amber glass, gold cap, warm orange light
Perfume 2 → Dark ruby glass, brass cap, deep red light  
Perfume 3 → Clear glass, silver cap, cool moonlight
Perfume 4 → Smoky black glass, matte cap, purple haze
Perfume 5 → Green-tinted glass, wooden cap, forest green light
```

Each variant = different `MeshPhysicalMaterial` properties (color, roughness, metalness, transmission, IOR)

---

## PART 4 — COMPLETE FILE STRUCTURE

```
khet/
│
├── assets/
│   ├── hero-3d.js              ← Three.js hero scene + bottle switcher
│   ├── baksa-3d.js             ← Rotating gift box Three.js
│   ├── lenis.min.js            ← Smooth scroll library
│   ├── gsap.min.js             ← GSAP core
│   ├── ScrollTrigger.min.js    ← GSAP ScrollTrigger plugin
│   ├── three.min.js            ← Three.js core
│   ├── theme.js                ← Global JS (nav, cart, utilities)
│   ├── theme.css               ← Global styles + CSS variables
│   ├── hero.css                ← Hero section specific styles
│   ├── collection.css          ← Collection section styles
│   ├── logo.svg                ← Khet logo
│   └── fonts/                  ← Self-hosted fonts (optional)
│
├── config/
│   ├── settings_schema.json    ← Theme editor settings
│   └── settings_data.json      ← Default values
│
├── layout/
│   └── theme.liquid            ← Master HTML wrapper (loads all scripts)
│
├── locales/
│   └── en.default.json         ← Text strings
│
├── sections/
│   ├── header.liquid           ← Navbar
│   ├── hero.liquid             ← 3D Hero section
│   ├── collection.liquid       ← Product grid/slider
│   ├── story.liquid            ← Brand story cinematic
│   ├── baksa.liquid            ← Build Your Baksa + 3D box
│   ├── combos.liquid           ← Curated combos
│   ├── discovery.liquid        ← Discovery set marquee
│   ├── ingredients.liquid      ← Horizontal scroll ingredients
│   ├── about.liquid            ← Our story
│   ├── reviews.liquid          ← Testimonials
│   ├── faq.liquid              ← FAQ accordion
│   └── footer.liquid           ← Footer
│
├── snippets/
│   ├── product-card.liquid     ← Reusable product card
│   ├── icon-cart.liquid        ← Cart icon SVG
│   ├── icon-search.liquid      ← Search icon SVG
│   └── icon-user.liquid        ← User icon SVG
│
└── templates/
    ├── index.json              ← Homepage (which sections load)
    ├── product.json            ← Product page
    ├── collection.json         ← Collection page
    └── page.json               ← Generic page
```

---

## PART 5 — COMPLETE SETUP GUIDE

### Prerequisites to Install

```bash
# 1. Node.js (v18 or above — REQUIRED)
# Download from: https://nodejs.org
node --version   # verify: v18+

# 2. Shopify CLI (global install)
npm install -g @shopify/cli @shopify/theme

# 3. Verify
shopify version

# 4. VS Code Extensions to install:
# - Shopify Liquid (official by Shopify)
# - Prettier (code formatter)
# - GitLens (optional but useful)
```

### Shopify Partner Setup (Free)

```
1. Go to: https://partners.shopify.com
2. Create free Partner Account
3. Go to Stores → Add Store → Development Store
4. Name it: khet-dev
5. This is your FREE unlimited dev store
```

### Clone & Start Project

```bash
# Option A: Start from scratch (recommended for custom theme)
mkdir khet-theme
cd khet-theme
shopify theme init     # creates base theme structure

# Option B: Clone Dawn (Shopify's official starter)
git clone https://github.com/Shopify/dawn.git khet-theme
cd khet-theme

# Connect to your dev store
shopify theme dev --store=khet-dev.myshopify.com
# → Opens browser preview at: http://127.0.0.1:9292
# → Hot reload on: CSS, Liquid changes
# → Use Chrome only (Shopify limitation)
```

### Daily Workflow

```bash
# Start dev server
shopify theme dev --store=khet-dev.myshopify.com

# Push changes to store
shopify theme push --store=khet-dev.myshopify.com

# Pull changes from store (if edited in Shopify admin)
shopify theme pull --store=khet-dev.myshopify.com

# Check for errors
shopify theme check
```

---

## PART 6 — THE AI GENERATION PROMPT

> Use this prompt with any AI code generator (Cursor, v0, Claude, ChatGPT) to generate starting code.

---

```
SYSTEM ROLE:
You are a senior Shopify theme developer and creative technologist 
specializing in award-winning luxury e-commerce experiences.
You write clean, modular, well-commented code using Shopify OS 2.0 architecture.

PROJECT:
Build the complete starting structure and HERO SECTION (working, functional) 
for "Khet" — a premium Indian Ittar/Perfume brand e-commerce website on Shopify OS 2.0.

BRAND IDENTITY:
- Name: Khet
- Aesthetic: Dark luxury. Ancient ritual meets modern minimalism.
- Colors: 
    --color-bg: #0A0604 (near-black warm)
    --color-gold: #C9A84C (matte gold)
    --color-amber: #D4742A (warm amber)
    --color-cream: #F2EBD9 (warm cream text)
    --color-dark: #1A1208 (section separator)
- Typography:
    Display: "Cormorant Garamond" (Google Fonts) — for headings
    Body: "Inter" or "DM Sans" — for UI text
    Accent/Script: "Playfair Display Italic" — for taglines
- Tone: Cinematic. Moody. Ritualistic. Premium.

TECH STACK (NO REACT — pure Shopify native):
- Shopify OS 2.0 (Liquid templating)
- HTML5 + CSS3 (CSS variables, no Tailwind)
- Vanilla JavaScript (ES6+)
- Three.js (loaded from assets/)
- GSAP + ScrollTrigger (loaded from assets/)
- Lenis smooth scroll (loaded from assets/)

GENERATE THE FOLLOWING FILES IN FULL:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 1: layout/theme.liquid
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Master HTML wrapper. Must include:
- <!DOCTYPE html> with proper meta tags
- Google Fonts: Cormorant Garamond (300,400,600 italic), Inter (400,500)
- CSS variables in :root (all brand colors + spacing scale)
- Include all asset JS files at bottom: three.min.js, gsap.min.js, 
  ScrollTrigger.min.js, lenis.min.js, theme.js
- Lenis smooth scroll initialized globally in <script> tag
- GSAP ScrollTrigger registered globally
- {{ content_for_header }} in <head>
- {{ content_for_layout }} in <body>
- Global CSS reset + base styles

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 2: assets/theme.css
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Global styles:
- CSS variables (colors, typography, spacing, z-index system)
- CSS reset (*, box-sizing, margin, padding)
- Body: background #0A0604, color #F2EBD9, font-family Inter
- Smooth scroll behavior
- Basic utility classes: .container (max-width 1280px, centered)
- Section base styles
- Button styles: .btn-primary (gold border, cream text, hover fill)
- Scrollbar custom styles (dark + gold thumb)
- Basic responsive breakpoints

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 3: sections/header.liquid
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Transparent navbar that:
- Fixed position, z-index 100
- Logo left (text "khet" in Cormorant Garamond italic + small brand mark)
- Nav links center: COLLECTION | COMBOS | DISCOVERY SET | OUR STORY | REVIEWS
- Icons right: search, user, cart (SVG icons inline)
- On scroll past 80px → adds class .scrolled → dark background #0A0604 + border bottom
- Smooth transition (opacity + backdrop-filter)
- Mobile: hamburger menu (CSS only toggle)
- Shopify section schema at bottom with customization settings

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 4: sections/hero.liquid
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This is the MAIN DELIVERABLE. Build it completely.

HTML structure:
- Full viewport height section (#hero)
- <canvas id="hero-canvas"> covering full section (position absolute, z-index 1)
- Content overlay (position relative, z-index 2) with:
    - Small eyebrow text: "SINCE 2020 · CRAFTED IN INDIA"
    - Headline: "Rooted in" (normal weight)
    - Display word: "culture" (large Cormorant Italic, color #C9A84C)
    - Subline: "bottled for the bold"
    - CTA button: "SHOP NOW"
    - Vertical slide counter: "01 / 05" on the right
- Left arrow + Right arrow buttons (or keyboard) to switch perfumes
- Section progress dots (5 dots) on right edge
- Scroll hint at bottom: animated down arrow

CSS:
- Hero fills 100vh
- Canvas absolute, covers full section
- Text overlay: positioned lower-right (like reference image)
- All text animations handled by GSAP on load
- Arrow buttons: minimal, positioned sides

JAVASCRIPT (inline <script> in section OR reference assets/hero-3d.js):
Build complete Three.js hero scene:

1. SCENE SETUP:
   - THREE.WebGLRenderer (antialias: true, alpha: true)
   - Renderer size = window innerWidth x innerHeight
   - PerspectiveCamera(45, aspect, 0.1, 100) at z=5
   - Scene background: null (CSS handles it)
   - Ambient + Point + Directional lights
   - Enable shadows

2. PERFUME BOTTLE GEOMETRY (built in Three.js — no GLB):
   Build bottle from primitives:
   - Body: CylinderGeometry(0.3, 0.35, 1.6, 32) — the main bottle body
   - Shoulder: CylinderGeometry(0.15, 0.3, 0.3, 32) — bottle neck taper  
   - Neck: CylinderGeometry(0.12, 0.15, 0.3, 32) — thin neck
   - Cap: CylinderGeometry(0.18, 0.18, 0.4, 32) — the wooden/metal cap
   - Group all into bottleGroup
   - Apply MeshPhysicalMaterial to body (transmission, roughness, IOR)

3. FIVE PERFUME VARIANTS (array):
   Each variant object has:
   {
     name: "Kala Khus",
     bodyColor: 0xC47A2A,       // amber
     capColor: 0x8B6914,        // gold cap
     transmission: 0.9,
     roughness: 0.05,
     metalness: 0.1,
     lightColor: 0xD4742A,      // warm orange point light
     particleColor: 0xD4A050,   // dust particle color
     ambientIntensity: 0.3
   }
   Define all 5 variants with different colors/materials.

4. PARTICLE SYSTEM:
   - 200 floating dust particles (THREE.Points)
   - BufferGeometry with random positions in sphere radius 3
   - PointsMaterial (size: 0.02, color matches current variant)
   - Animate with slow rotation per frame

5. BOTTLE SWITCH ANIMATION (GSAP):
   function switchPerfume(index):
   - GSAP timeline:
     - Tween bottle scale to 0, move to right side (x: +2), opacity 0 → 200ms
     - Update all materials to new variant colors → instant
     - Tween bottle back from left (x: -2) scale up → 300ms ease
     - Update particle colors
     - Update UI counter and dots

6. MOUSE PARALLAX:
   - Track mousemove on window
   - bottleGroup.rotation.y += (mouseX - bottleGroup.rotation.y) * 0.05
   - bottleGroup.rotation.x += (mouseY - bottleGroup.rotation.x) * 0.05

7. SCROLL ANIMATION (ScrollTrigger):
   - On scroll: bottle moves up + scale down
   - gsap.to(bottleGroup.position, {y: 3, scrollTrigger: {trigger: "#hero", scrub: 1}})

8. KEYBOARD + CLICK CONTROLS:
   - Arrow left/right keys: switch variant
   - Button click: switch variant
   - Swipe (touch): switch variant
   - Loop through 0-4 index

9. ANIMATE LOOP:
   - requestAnimationFrame
   - Slow idle rotation: bottleGroup.rotation.y += 0.003
   - Particle rotation
   - renderer.render(scene, camera)

10. RESIZE HANDLER:
    - Update camera aspect + renderer size on window resize

Shopify section schema at bottom:
{
  name: "Hero",
  settings: [
    { type: "text", id: "headline", label: "Headline", default: "Rooted in" },
    { type: "text", id: "display_word", label: "Display Word", default: "culture" },
    { type: "text", id: "subline", label: "Subline", default: "bottled for the bold" }
  ],
  presets: [{ name: "Hero" }]
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 5: templates/index.json
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
JSON template for homepage. Include sections:
- header (order 1)
- hero (order 2)
Only include these two for now. Structure:
{
  "sections": {
    "header": { "type": "header", "settings": {} },
    "hero": { "type": "hero", "settings": {} }
  },
  "order": ["header", "hero"]
}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

FILE 6: assets/theme.js
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Global JS:
- Lenis smooth scroll initialization
- GSAP + ScrollTrigger registration
- Navbar scroll detection (add/remove .scrolled class)
- Mobile menu toggle
- Cart drawer open/close (placeholder)
- Page load animation (body fade in)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

OUTPUT FORMAT:
- Output each file clearly labeled
- Full working code, no placeholders, no "add your code here" comments
- Code must be production-ready and run correctly in a Shopify dev store
- Include helpful comments explaining key sections
- Three.js code must run without external GLB models — geometry only
- All files must work together as a complete system

START: Output FILE 1 (theme.liquid) first, then proceed in order.
```

---

## PART 7 — SECTIONS BEYOND REFERENCE (Creative Additions)

| Section | What Makes it Special |
|---|---|
| **Ingredient Universe** | Horizontal pin + scroll — each ingredient zooms in with name + origin |
| **Fragrance Story** | Text reveals word-by-word like perfume dispersing, clip-path wipe |
| **The Ritual** | Cinematic vertical scroll — pouring process in 4 steps with parallax |
| **Scent Profile** | SVG radar/spider chart — shows notes (top/heart/base) per product |
| **Limited Edition** | Black card with gold foil texture CSS, countdown timer |
| **Founder Letter** | Handwriting-style text reveal, signature animation |

---

## PART 8 — PHASE ROADMAP

```
PHASE 0 (Week 1) — Setup + Hero Foundation
├── Install Node, Shopify CLI
├── Create dev store on partners.shopify.com  
├── Generate hero.liquid with Three.js bottle
├── 5 perfume variants working
├── Navbar done
└── Deploy to dev store → client preview

PHASE 1 (Week 2) — Core Commerce
├── Collection section (horizontal scroll)
├── Individual product cards
├── Product detail page
└── Cart drawer (AJAX, no page reload)

PHASE 2 (Week 3) — Experience Sections
├── Build Your Baksa (3D gift box)
├── Curated Combos (marquee slider)
├── Discovery Set section
└── Ingredient Universe (horizontal GSAP pin)

PHASE 3 (Week 4) — Story + Social Proof
├── Fragrance Story / Brand Story
├── Our Story (about)
├── Reviews carousel
└── FAQ accordion

PHASE 4 (Week 5) — Polish + Ship
├── Mobile optimization
├── Performance audit (Lighthouse 90+)
├── SEO meta tags
├── Final animations refinement
└── Push to production Shopify store
```

---

## PART 9 — KEY COMMANDS REFERENCE

```bash
# Install
npm install -g @shopify/cli @shopify/theme

# Start dev
shopify theme dev --store=YOURSTORE.myshopify.com

# Push to store
shopify theme push

# Pull from store  
shopify theme pull

# Lint check
shopify theme check

# Package theme as ZIP (for upload or handoff)
shopify theme package
```

---

## PART 10 — THREE.JS QUICK REFERENCE (For You)

```javascript
// The 4 things every Three.js scene needs:
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, width/height, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: myCanvas, antialias: true });
renderer.render(scene, camera);   // draws one frame

// Add a mesh:
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Animate:
function tick() {
  requestAnimationFrame(tick);
  mesh.rotation.y += 0.01;
  renderer.render(scene, camera);
}
tick();

// Glass/liquid material (for perfume bottle):
const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0xC47A2A,
  transmission: 0.9,     // see-through
  roughness: 0.05,       // smooth
  metalness: 0.1,
  ior: 1.5,              // glass refraction index
  thickness: 0.5,
});
```

---

*Document Version: 1.0 | Project: Khet Premium Perfume | Stack: Shopify OS 2.0 + Three.js + GSAP*
