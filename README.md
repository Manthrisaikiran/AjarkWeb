<<<<<<< HEAD
# Ajark IT Solutions – React website

React 19 + Vite. Front-end only (no backend).

## Structure
```
ajark-react/
├── index.html                  Vite entry page (fonts, meta, #root)
├── package.json
├── vite.config.js
├── public/images/              project + service images, favicon (served as /images/...)
└── src/
    ├── main.jsx                mounts <App />
    ├── App.jsx                 theme, scroll progress, cursor glow, nav highlight
    ├── data.js                 all text content: services, projects, quotes, stats
    ├── hooks.js                useReveal, useInView, tilt handlers
    ├── confetti.js             form success effect
    ├── styles/style.css        all styles (light/dark, animations, responsive)
    └── components/
        ├── Preloader.jsx   Header.jsx   Hero.jsx   Partner.jsx   Marquee.jsx
        ├── Services.jsx    Learn.jsx    Projects.jsx   Proof.jsx
        ├── Contact.jsx     Footer.jsx   Title.jsx   Photo.jsx
```

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # test the production build
```

## Deploy on Vercel
Import the GitHub repo. Vercel detects Vite automatically:
Build Command `npm run build`, Output Directory `dist`. Click Deploy.

## Editing content
Change text, prices, projects and testimonials in `src/data.js`.
Replace photos in `public/images/` keeping the same file names.

## Notes
- The contact form validates in the browser, then opens WhatsApp (+91 90303 20411) with the message filled in. It does not send email or store data.
- Hero dashboard numbers are sample data.
- Footer Privacy / Terms / Refund links are placeholders (`#`).
=======
# AjarkWeb
>>>>>>> origin/main
