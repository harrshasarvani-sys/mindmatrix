MINDMATRIX — AWARD-WINNING WEBSITE
=====================================

WHAT'S INSIDE
-------------
mindmatrix/
├── index.html          Full site markup (all sections, semantic HTML5)
├── style.css           All styling — dark, cinematic, glassmorphism EdTech aesthetic
├── script.js           All interactions — nav, reveal animations, interactive demo, FAQ, cursor, etc.
├── assets/
│   ├── mindmatrix-logo.png   Your official logo (used as-is throughout)
│   └── hero-video.mp4        NOT INCLUDED — see "Adding your hero video" below
└── README.txt          This file

HOW TO USE
----------
1. Unzip the folder.
2. Double-click index.html to open it directly in any browser — no server, no build step, no npm required.
3. To publish it, drag the whole "mindmatrix" folder onto Netlify Drop (https://app.netlify.com/drop),
   or upload it to any static host.

HERO / CINEMATIC VIDEO
-----------------------
assets/hero-video.mp4 is now included and wired into both the hero background and the
"See the MindMatrix Difference" cinematic section, with full playback controls (play/pause,
mute/unmute, fullscreen) on the cinematic player. Note the source clip is portrait-oriented,
so it's shown center-cropped (object-fit: cover) to fill the widescreen hero and cinematic
frames — swap in a landscape cut of the same video later if you'd like less cropping.

To replace it, just overwrite assets/hero-video.mp4 with a new file of the same name.

CAL.COM BOOKING
----------------
The Discovery Call section uses the official Cal.com inline embed, pointed at:
https://cal.com/harrsha/mindmatrix-call
No custom or fake booking system was created, per the brief. If you ever change your Cal.com
username or event slug, update the calLink value near the bottom of index.html (search for
"mindmatrix-call").

WHAT TO PERSONALIZE BEFORE LAUNCH
-----------------------------------
- Testimonials section: currently uses clearly labeled placeholder quotes. Swap in real
  family testimonials when you have them (search for "Placeholder" in index.html).
- Footer email: currently harrshasarvani@gmail.com, as specified in the brief.
- Open Graph image: currently points at the logo; swap for a dedicated share image if desired.

DESIGN NOTES
------------
- Typefaces: Fraunces (display/editorial warmth), Manrope (body), JetBrains Mono (labels,
  data, eyebrows) — loaded from Google Fonts via CDN link tags in index.html.
- Signature element: the gold "infinity thread" motif (traditional-vs-MindMatrix divider,
  the Child→Growth flow diagram) echoes the infinity mark in your logo — a visual metaphor
  for a learning experience that keeps adapting and looping back to the child.
- Fully responsive: desktop, laptop, tablet, and mobile, with a dedicated animated mobile menu.
- Respects prefers-reduced-motion, uses semantic HTML, ARIA attributes, visible focus states,
  and accessible form labels throughout.
- No React, no Node.js, no npm, no backend, no build tools — just HTML, CSS, and vanilla JS.

Enjoy the launch!
