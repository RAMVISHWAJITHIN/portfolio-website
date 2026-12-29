# Ramvishwajithin Porandla

**Full-Stack Developer | AI Developer**

This repository is the source for my personal developer portfolio. The site presents my background, selected work, and ways to get in touch, with an interactive 3D landing experience on desktop, an AI chat assistant, appearance controls, and a playable chess page.

## Live portfolio

[https://ramvishwajithin-porandla.vercel.app/](https://ramvishwajithin-porandla.vercel.app/)

## Technologies used in this portfolio

The application stack below is taken from `package.json` and the source that actually imports or loads these libraries.

| Area | Technologies |
| --- | --- |
| UI | React 18, React DOM, TypeScript |
| Bundler and tooling | Vite, ESLint, Terser |
| Routing | React Router (`react-router-dom`) |
| 3D scene | Three.js, `three-stdlib` (GLTF, Draco, RGBE loaders), WebGL |
| Motion and scrolling | GSAP with ScrollTrigger, Lenis |
| Icons and loading UI | `react-icons`, `react-fast-marquee` |
| Chess page | `chess.js`, in-browser engine loaded from `/redoxchess.js` |
| AI assistant | Client chat UI posting to `/api/chat`, Groq Chat Completions API |
| Hosting extras | `@vercel/analytics`, `@vercel/speed-insights` |

`package.json` also lists `@react-three/fiber`, `@react-three/drei`, `@react-three/cannon`, `@react-three/rapier`, `@react-three/postprocessing`, and `stockfish.js`. The current source renders the character with Three.js directly and loads the chess engine from `public/redoxchess.js`.

## Key features

These behaviors are implemented in the current routes, components, and API handler.

- **Home page (`/`)** with landing, about, “What I Do”, career timeline, featured work, tech-stack display, and contact sections. Content is driven by `src/config.ts`.
- **Desktop 3D character** rendered with Three.js on viewports wider than 1024px. The model is loaded from `/models/character.enc`, decrypted in the browser, and decoded with Draco. If WebGL or the 3D chunk fails, `CharacterBoundary` hides the scene and the rest of the page still works.
- **Mobile landing photo** (`/images/profile.jpeg`) when the 3D character is not shown. The loading screen is skipped on smaller viewports.
- **Loading sequence** on desktop with a progress indicator and marquee text, then GSAP intro animation.
- **Smooth scrolling** with Lenis on the home page, plus a custom cursor on pointer devices.
- **All works page (`/myworks`)** listing every project from `src/config.ts`, with cards linking to each project URL.
- **Chess page (`/chess`)** where the visitor plays White against an in-browser engine. The board uses `chess.js` for rules and `/redoxchess.js` in a Web Worker. Controls include new game, undo, flip board, move history, captured pieces, and game status. `/play` redirects to `/chess`.
- **AI chat assistant** opened from the navbar (“Try AI Bot”). The widget sends user and assistant history to `POST /api/chat`. The server validates that history, prepends the portfolio system prompt from `shared/chat.js`, and calls Groq with model `openai/gpt-oss-20b`. `GROQ_API_KEY` stays on the server.
- **Appearance settings** for 25 color themes and 12 fonts. Choices persist in `localStorage` (`portfolio_theme`, `portfolio_font`) and are applied before first paint in `index.html`.
- **Responsive navigation** with About / Work / Contact section links, a mobile menu, and navbar actions for chat, appearance, and chess.
- **Vercel Analytics and Speed Insights** mounted in `src/App.tsx`.

## Project highlights

These are the projects listed in `src/config.ts` and shown on the home work section (first five) and `/myworks` (all nine).

1. **BookStore** — Full-Stack / E-commerce  
   Customer authentication, cart, book requests, inventory, orders, payments, reviews, wishlists, and an admin dashboard.  
   Stack listed on the site: React, Vite, Redux Toolkit, RTK Query, Firebase, Node.js, Express, MongoDB, Razorpay.  
   [Live project](https://book-store-frontend-nine-psi.vercel.app/)

2. **Pizzeria** — Angular / Full-Stack  
   Pizza customization, ingredient selection, search, category filtering, cart, and NgRx state.  
   Stack listed on the site: Angular 16, TypeScript, NgRx, RxJS, HTML, CSS.  
   [Live project](https://peppy-toffee-6c599b.netlify.app/)

3. **Quick Blogger** — AI-Powered Blogging  
   Admin-generated drafts with Google Gemini, ImageKit uploads, publishing, search, category filters, and moderated comments.  
   Stack listed on the site: React.js, Vite, Node.js, Express.js, MongoDB, Google Gemini API, ImageKit, JWT, Tailwind CSS, Vercel.  
   [Live project](https://quick-blogger.vercel.app/)

4. **Event Manager** — Event Planning  
   Create events, share invitation links, collect RSVPs, and track guest responses.  
   Stack listed on the site: Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Neon Auth.  
   [Live project](https://event-manager-red-tau.vercel.app/)

5. **Infinite Scroll** — API Integration  
   Cryptocurrency market data that loads more rows as the page is scrolled.  
   Stack listed on the site: React, Axios, Vite.  
   [Live project](https://cheery-pithivier-fa51b1.netlify.app/)

6. **Stopwatch** — Time Management  
   Start, stop, and reset an elapsed-time display.  
   Stack listed on the site: React, Vite, Tailwind CSS.  
   [Live project](https://iridescent-cendol-04ab3e.netlify.app/)

7. **Tic Tac Toe** — Browser Game  
   Two-player board with win detection and reset.  
   Stack listed on the site: React, Vite, Tailwind CSS.  
   [Live project](https://jocular-crisp-12424f.netlify.app/)

8. **To-do List** — Productivity  
   Add, remove, and reorder tasks.  
   Stack listed on the site: React, Vite, Tailwind CSS.  
   [Live project](https://earnest-begonia-81f60a.netlify.app/)

9. **Password Generator** — Utility Tool  
   Generate passwords from a chosen length and character types.  
   Stack listed on the site: React, Vite, Tailwind CSS.  
   [Live project](https://transcendent-toffee-7faefc.netlify.app/)

## Installation and local development

Requirements: Node.js (the GitHub Actions workflow uses Node 20) and npm.

```bash
git clone https://github.com/RAMVISHWAJITHIN/portfolio-website.git
cd portfolio-website
npm install
```

The chat assistant needs a Groq API key. Create a `.env` file in the project root (this file is gitignored):

```bash
GROQ_API_KEY=your_groq_api_key
```

Do not commit a real key. `vite.config.ts` reads `GROQ_API_KEY` from the environment and serves `POST /api/chat` during `npm run dev` and `npm run preview`. The local route uses the same validation and server-side system prompt as production. Without the key, `/api/chat` returns a server configuration error.

Start the development server:

```bash
npm run dev
```

`package.json` runs this as `vite --host`. Other scripts from `package.json`:

```bash
npm run lint
npm run preview
```

## Build

Production build (TypeScript project build, then Vite):

```bash
npm run build
```

That script is `tsc -b && vite build`. The static output is written to `dist`. Preview the production build locally with:

```bash
npm run preview
```

## Deployment

The live site is hosted on Vercel at [https://ramvishwajithin-porandla.vercel.app/](https://ramvishwajithin-porandla.vercel.app/).

Typical Vercel settings for this Vite app:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Serverless chat route:** `api/chat.js` handles `POST /api/chat`

`vercel.json` configures:

- **SPA routing:** a rewrite sends client routes to `/index.html`, while leaving `/api/`, `/assets/`, `/images/`, `/models/`, `/draco/`, `/video/`, `redoxchess.*`, favicon, and apple-touch-icon paths alone.
- **Security headers** on all routes: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `X-XSS-Protection: 1; mode=block`, and `Referrer-Policy: strict-origin-when-cross-origin`.
- **Cache headers** for `/assets/*` (one year, immutable), `/images`, `/models`, `/draco`, `/video`, and `/redoxchess.js` / `/redoxchess.wasm` (30 days with stale-while-revalidate).

In the Vercel project, add an environment variable named `GROQ_API_KEY` with your Groq API key so the deployed `/api/chat` function can reach the Groq API. Redeploy after adding or changing the variable.

## Contact and social links

- Portfolio: [https://ramvishwajithin-porandla.vercel.app/](https://ramvishwajithin-porandla.vercel.app/)
- GitHub: [https://github.com/RAMVISHWAJITHIN](https://github.com/RAMVISHWAJITHIN)
- Email: [ramvishwajithin@gmail.com](mailto:ramvishwajithin@gmail.com)
- LinkedIn: [https://linkedin.com/in/porandla-ramvishwajithin](https://linkedin.com/in/porandla-ramvishwajithin)
- X / Twitter: [https://x.com/ramvishwajithin](https://x.com/ramvishwajithin)
- Location: Hyderabad, India

Email, GitHub, LinkedIn, X, and location are the contact values used by the portfolio contact section and social icons in `src/config.ts`.
