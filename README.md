# zacharynicoll.com

[![Netlify Status](https://api.netlify.com/api/v1/badges/9c703388-ae23-45cb-8e1b-6d26e482f4f1/deploy-status)](https://app.netlify.com/sites/zacharynicoll/deploys)

A simple little site to find out more about me and/or what I've done. For the most part it's technical skills-related, but not completely. Enjoy!

## Built with

- [React](https://react.dev/) + [React Router](https://reactrouter.com/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [SunCalc](https://github.com/mourner/suncalc), so the theme goes dark before dawn
- Deployed on [Netlify](https://www.netlify.com/)

## Running it locally

In case someone thinks they know me better than I do, feel free to open up a PR!

```sh
git clone https://github.com/turtleguyy/zdn.git
cd zdn
npm install
npm run dev
```

Other scripts:

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the production build locally   |
| `npm run lint`    | Run ESLint                           |
| `npm run format`  | Format everything with Prettier      |

Requires Node 18 or newer (see `.node-version`).

## Where things live

- `src/routes/`: one file per page (`Home`, `Projects` for /experience, `CaseStudies`)
- `src/layout/Layout.jsx`: sidebar, photo, social links, and nav
- `src/index.css`: Tailwind theme tokens and base styles
- `public/`: résumé PDFs, images, and other static files
- `netlify.toml`: redirects, including the SPA fallback
