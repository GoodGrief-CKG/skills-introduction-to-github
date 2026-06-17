# Mind the Machine — Go AI-Native

A bold, single-page marketing website for helping companies move **from manual & analog to fully AI-native** — with a virtual C-suite, a legacy-system exit plan, workforce reskilling, and a call to action for the **Mind the Machine** podcast.

> Design language: black + white + electric yellow. Big type, high contrast, punchy — energetic like a modern creator brand, but focused squarely on **AI for business**.

## ✨ What's on the page

| Section | What it does |
| --- | --- |
| **Hero** | The core promise: analog → AI-native, with at-a-glance stats. |
| **Real-time Before/After** | An interactive toggle **and** a draggable divider that turns a disconnected analog system into one connected AI interface. |
| **The Shift (Evidence)** | Animated stat cards showing companies abandoning legacy systems and the ROI of going AI-native. |
| **Virtual C-Suite** | What a team of AI agents (AI CFO/CMO/COO/CHRO/CTO) does alongside humans. |
| **The Staging Process** | The 5-stage path a company actually takes to go native. |
| **Strategy on 3 Fronts** | Back end · Consumer · Workforce — the full-stack play. |
| **Topics** | The themes covered on the show and in the work. |
| **Podcast CTA** | "Mind the Machine" with placeholder links for Apple / Spotify / YouTube / RSS. |
| **Free Resources** | Curated, linked, no-gate learning resources. |
| **Sources** | Honest attribution for the statistics used. |

## 🗂 Project structure

```
index.html        # all page content
css/styles.css    # the black/white/yellow design system
js/main.js        # toggle + drag slider, count-up stats, scroll reveals, SVG illustrations
.github/workflows/deploy-pages.yml   # publishes the site to GitHub Pages
```

## 🚀 Make it a public website (GitHub Pages)

This repo ships with a Pages deploy workflow. To go live:

1. Push this branch (already configured) — the **Deploy website to GitHub Pages** workflow runs automatically.
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Wait for the green check on the deploy workflow. Your site appears at:
   `https://<your-username>.github.io/<repo-name>/`

To preview locally, just open `index.html` in a browser, or run a tiny server:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## ✏️ Make it yours

- **Brand name / copy:** edit the text directly in `index.html`.
- **Podcast links:** replace the `#` placeholders on the `data-podcast` buttons in the Podcast section.
- **Contact:** update the `mailto:hello@mindthemachine.ai` link in the final CTA.
- **Colors:** all defined as CSS variables at the top of `css/styles.css` (`--yellow`, `--black`, …).
- **Stats:** numbers live in `index.html`; see the **Sources** section and verify before quoting publicly.

## ⚠️ A note on the statistics

The figures are directional and paraphrased from widely cited public research (McKinsey, Stanford HAI, Gartner, IDC, WEF). They're great for momentum, but **confirm the latest published numbers before using them in formal materials**.
