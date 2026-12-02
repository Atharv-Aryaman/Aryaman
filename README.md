# Aryaman Technologies — Global Corporate Website

A 100% frontend-only (**HTML, CSS, and Vanilla JavaScript**) website for **Aryaman Technologies Private Limited** (Pune, India) — housing all four company domains (**Mechanical**, **Civil**, **GIS**, and **Softwares / Generative CAD**) under one unified platform.

No backend server, database, or build step is required to run or host this site.

---

## 1. Project Structure

```text
ARYAMAN-WEBSITE/
├── index.html                      # Main landing page (/)
├── 404.html                        # Fallback error / not-found page
├── .nojekyll                       # Tells GitHub Pages to serve files as-is (skip Jekyll)
├── README.md                       # Project documentation
│
├── contact/
│   └── index.html                  # Standalone Contact & Enquiry page (/contact)
│
├── css/                            # Global, layout, section, and component stylesheets
│   ├── site.css                    # Master stylesheet (imports all modules + global layout)
│   ├── variables.css               # Brand palette (Navy #0b1f4d, Orange #f26a0a), dark/light & glass tokens
│   ├── navbar.css                  # Floating glass capsule navbar, theme toggle, mobile drawer
│   ├── footer.css                  # Unified glass footer
│   ├── hero.css                    # Centered hero, typewriter, and 4-domain quick-access strip
│   ├── expertise.css               # 4-domain Expertise cards (Mechanical, Civil, GIS, Softwares)
│   ├── products.css                # 3 flagship product cards (Design, Interactive ERP, GIS)
│   ├── solutions.css               # 4-tab Solutions stage, Mechanical filters, Engineering Copilot, GIS stats
│   ├── about.css                   # CTA band and About Us stats (20+ years, 100+ companies, 15+ team)
│   ├── why.css                     # The Aryaman Advantage cards and 5 Core Competency Depth rings
│   ├── faq.css                     # Accessible FAQ accordion
│   ├── contact.css                 # Contact cards and interactive enquiry form
│   └── components/
│       ├── buttons.css             # Glass float button system (.btn-primary, .btn-ghost, .btn-navy)
│       └── cards.css               # Reusable glassmorphic card styles
│
├── js/                             # Client-side interactivity (Vanilla JS)
│   ├── site.js                     # Theme toggle, mobile drawer, scroll progress, scroll-spy, typewriter, cloth grid canvas
│   ├── solutions.js                # Solutions tab switching, domain card deep-linking, Mechanical category filters
│   ├── faq.js                      # Accessible FAQ accordion (aria-expanded & hidden state)
│   └── contact.js                  # Enquiry form validation and mailto: composition
│
└── images/                         # Extracted standalone image assets and favicon
    ├── aryaman-technologies-pvt-ltd.png
    ├── aryaman-technologies-pvt-ltd-1.png
    ├── favicon.png
    ├── mechanical-engineering.jpg
    ├── civil-engineering.jpg
    ├── gis-and-land-mapping.jpg
    ├── softwares.jpg
    ├── design-software.jpg
    ├── interactive-erp-system.jpg
    └── gis-platforms.jpg
```

---

## 2. Features & Architecture

- **Multi-Domain Showcase (`#solutions`)**:
  - **Mechanical**: 10 code-compliant design tools with category filtering (`All Products`, `Process Equipment`, `Air & Gas System`, `Material Handling`, `Automation`) plus the 5-step **Engineering Copilot** pipeline.
  - **Civil**: Single-pipe & multi-culvert design systems following IS codes.
  - **GIS**: Maharashtra project outcomes (850 PMRDA villages, 50 Nagpur NMC villages, 11 Pune PMC villages, Jalna District land mapping) and **SKOCH Award: Semi-Finalist Recognition** for PAVITRA (Bhu Drushti).
  - **Softwares**: Physics-Informed AI, Generative CAD System, Custom Engineering Platforms, Urja Render Farm, Batimat Sheet Metal Development, and Interactive ERP System.
- **Dark & Light Theme**: Defaults to dark glassmorphism with a persistent Sun/Moon toggle (`localStorage` key `Aryaman_theme`).
- **Interactive Canvas**: Hardware-accelerated 2D cloth-mesh blueprint grid (`#clothGridCanvas`) that responds to cursor movement and respects `prefers-reduced-motion`.
- **Contact & Enquiry Flow**: Both the landing page (`#contact`) and `/contact` validate Name, Work Email, Domain, and Project Details in the browser and open a pre-filled `mailto:mail@aryamantechnologies.com` message.

---

## 3. Running Locally

Always preview via a local HTTP server (rather than opening `index.html` over `file://`) so relative and directory routes (`/contact/`) resolve properly.

### Option A: Node.js (`npx serve`)
```powershell
cd d:\CODING\ARYAMAN\ARYAMAN-WEBSITE
npx serve -l 3000
```
Open `http://localhost:3000`.

### Option B: Python (`http.server`)
```powershell
cd d:\CODING\ARYAMAN\ARYAMAN-WEBSITE
python -m http.server 3000 -b 127.0.0.1
```
Open `http://127.0.0.1:3000`.

---

## 4. Deployment

Because this is a static site with `.nojekyll` included, you can deploy the repository root directly to **GitHub Pages**, **Netlify**, **Vercel**, **Cloudflare Pages**, or any static web server.
