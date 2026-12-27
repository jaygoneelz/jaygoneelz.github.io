# jaygoneelz.github.io

My portfolio: games and software projects, case studies, CVs and playable browser builds. Live at [jaygoneelz.github.io](https://jaygoneelz.github.io/).

It's a static site with no build step. Everything is in `index.html`, served by GitHub Pages.

## Layout

| Path | What's there |
| --- | --- |
| `index.html` | The whole page: markup, styles, and the project data (`PROJECTS`, `META`, `CASES`) |
| `js/motion.js` | Scroll and entrance motion (Lenis and GSAP), off when the visitor prefers reduced motion |
| `vendor/` | Self-hosted Lenis, GSAP and ScrollTrigger, with their licences in `NOTICES.txt` |
| `images/` | Covers and case-study screenshots as JPG, with WebP versions for smaller screens |
| `games/` | Browser builds: 8-Bit Bounce, Side Scroller Shooter and Forklift |
| `resume/` | Games and software CVs as PDF |
| `tools/` | Scripts for the two jobs below |

## Adding or changing an image

1. Save it as a JPG in `images/`. Covers are 1184 × 740.
2. Run `python3 tools/make-webp.py` to create the WebP versions the page loads on phones and laptops.
3. Point the project's `image.src` in `META` at the JPG and write its alt text.

## Editing a script in index.html

The Content Security Policy only allows inline scripts whose hashes it lists. After changing any inline `<script>`, run:

```
python3 tools/csp-hashes.py index.html
```

## Licence

All rights reserved. You can view the site and link to it, but copying or reusing its text, code or images needs my written permission. See [LICENSE](LICENSE) for the details and for the third-party fonts and libraries, which keep their own licences. My project repositories have their own licences.
