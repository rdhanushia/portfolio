# Dhanushia R — Personal Portfolio Website

A modern, responsive, dark-mode personal portfolio website built with clean semantic **HTML**, **CSS**, and **JavaScript**.

## Folder Structure

```text
dhanushia-portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── profile.jpg            # Uploaded profile portrait (3:4 aspect ratio)
│   └── certificates/
│       ├── tech-talks.jpg         # Tech Talks – INVICTUS '26 participation certificate
│       ├── project-expo.jpg       # Project Expo participation certificate
│       └── fusion-2026.jpg        # FUSION 2026 – 24-Hours Hardware Hackathon certificate
└── README.md
```

## How to Preview Locally

Open `index.html` directly in any modern browser, or serve the folder locally:

```powershell
cd dhanushia-portfolio
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Where to Edit Your Content

| Item | Where to Update |
| --- | --- |
| **Profile Photograph** | Replace `assets/images/profile.jpg` (keep a portrait `3:4` ratio for best framing). |
| **Nexora Details** | Edit `PROJECTS_DATA.nexora` (`description`, `purpose`, `technologies`) in `js/script.js`. |
| **Certificate Images** | Replace `assets/certificates/tech-talks.jpg`, `assets/certificates/project-expo.jpg`, and `assets/certificates/fusion-2026.jpg` (paths are also listed in `CERTIFICATES_DATA` in `js/script.js`). |
| **Contact Details** | Edit `CONTACT_EMAIL` in `js/script.js` and the `mailto:`, GitHub, and LinkedIn links in `index.html`. |

## Included Sections & Features

- Floating glass-effect sticky navigation with active section indicator & responsive mobile menu
- Scroll progress indicator at the top
- Asymmetrical hero with original portrait photograph, gradient heading, and action buttons
- About Me bento-grid with personal profile details
- Education vertical academic timeline (`KPRIET`, `HSC 99.2%`, `SSLC 98.7%`)
- Programming Languages (`C Programming`, `Python`, `C++`)
- Projects (`RescueLink`, `Plastic Paver Blocks and Acoustic Panels`, `NEXORA`) with detailed modals
- Participation Certificates gallery with click-to-enlarge full-screen lightbox & keyboard navigation
- Activities & Participation section
- Languages (`English`, `தமிழ்` Tamil, `ಕನ್ನಡ` Kannada)
- Direct Contact card with `mailto:` link, working Copy Email button, GitHub & LinkedIn links
- Footer with copyright and Back to Top button
- Reduced-motion accessibility (`prefers-reduced-motion`) & graceful image fallback placeholders
