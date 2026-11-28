# Lahiru Sandaruwan Portfolio (Next.js)

Stack: HTML · CSS · JavaScript · React · Next.js (App Router)

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Structure

```
app/
  layout.js        <html>, <head>, fonts, title and description
  page.js          puts the sections together in order
  globals.css      the full stylesheet (unchanged from the original)
components/
  Overlays.js      loader, stardust canvas, page curtain
  Nav.js Hero.js About.js Skills.js Experience.js
  Projects.js Education.js Contact.js Footer.js
  ui.js            logo mark, pixel button label, SVG sprite
  Effects.js       client component that starts all animations
lib/
  portfolio.js     every animation and interaction (stardust portrait,
                   pixel buttons, project dissolve, curtain navigation,
                   forms, glass sheen), with cleanup for React
data/
  content.js       projects, skills, education, stack list, image paths
public/images/
  portrait.webp    hero portrait (same image the original embedded)
  logo.png         LD logo (same image the original embedded)
```

To edit text, projects, skills or education, change `data/content.js` or the
matching component. The original single file `index (4).html` is kept for reference.
