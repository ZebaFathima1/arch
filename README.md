# AutoFixX — Frontend

This repository contains the AutoFixX marketing and demo frontend built with Next.js, Tailwind CSS, Framer Motion, GSAP, and a light Three.js hero.

## Local setup

Install deps:

```bash
npm install
```

Required (optional) packages for full features:

- `@supabase/supabase-js` — Supabase auth integration (optional)
- `@monaco-editor/react` — Monaco editor in dashboard (optional)

Install with:

```bash
npm install @supabase/supabase-js @monaco-editor/react
```

Run dev server:

```bash
npm run dev
```

Build (production):

```bash
npm run build
```

## QA Checklist

- [ ] Hero shows headline: "AutoFixX fixes broken code before it reaches production." and subtle slow background motion.
- [ ] How It Works page presents 3 steps and reveals them slowly on scroll.
- [ ] Demo page runs the demo button and center visualizer reflects processing (dispatches `afx-processing` / `afx-done`).
- [ ] Playground page connects to backend via `NEXT_PUBLIC_BACKEND_URL` and progressively reveals fixed code.
- [ ] Reduced-motion: when OS `prefers-reduced-motion` is enabled, scroll parallax and GSAP timelines are disabled.
- [ ] Accessibility: focus-visible outlines present; interactive elements reachable by keyboard.

## Notes

- Use `NEXT_PUBLIC_BACKEND_URL` to point the playground to your FastAPI backend.
- Visualizer listens to `afx-processing` and `afx-done` events if not provided a `state` prop.

Optional environment variables:

- `NEXT_PUBLIC_SUPABASE_URL` — your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase anon key
- `NEXT_PUBLIC_BACKEND_URL` — backend URL for code fixing API

Auth flow notes:

- The project ships with a mock client-side auth for quick testing (login/signup store a cookie `afx_session`).
- To enable real auth, install `@supabase/supabase-js`, set the Supabase env vars above and the auth pages will call Supabase.

# AutoFixX

AI-powered code bug fixing assistant. Paste your bug, get the fix instantly.

## Features

- **AI-Powered Bug Fixing**: Trained on real GitHub bug-fix datasets
- **Multi-Language Support**: JavaScript, Python, Java, C++, and more
- **Modern UI**: Dark theme with neon accents and glassmorphism
- **Responsive Design**: Works on desktop and mobile
- **Fast & Efficient**: Optimized for performance

## Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Code Editor**: Monaco Editor
- **API Client**: Axios
- **Deployment**: Cloudflare Pages

## Getting Started

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file with:

```
NEXT_PUBLIC_BACKEND_URL=https://your-fastapi-backend-url.com
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Landing page
│   ├── playground/
│   │   └── page.tsx        # Main AutoFixX interface
│   ├── how-it-works/
│   │   └── page.tsx        # How it works page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── docs/
│       └── page.tsx        # API documentation
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Landing hero section
│   ├── AnimatedCode.tsx    # Code animation demo
│   ├── Features.tsx        # Features section
│   ├── HowItWorks.tsx      # How it works section
│   └── Footer.tsx          # Footer
└── globals.css             # Global styles with dark theme
```

## Deployment

This project is configured for static export and can be deployed to Cloudflare Pages.

Build the project:

```bash
npm run build
```

The static files will be generated in the `out/` directory.

## API Integration

The playground sends POST requests to the backend API:

```javascript
{
  "bug_description": "Description of the bug",
  "broken_code": "The problematic code"
}
```

Expected response:

```javascript
{
  "fixed_code": "The corrected code",
  "confidence": 0.95
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
