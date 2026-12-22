# DEVA DHANISH V — Portfolio

A premium, futuristic personal portfolio for **DEVA DHANISH V**, first-year B.E. CSE (Cyber Security) student at KPR Institute of Engineering and Technology, Coimbatore.

Built with React, TypeScript, Tailwind CSS, Framer Motion and Lucide React, on a dark-navy theme with electric-blue and purple accents, glassmorphism cards and an animated digital-grid background.

## Features

- Sticky navigation with responsive mobile menu
- Animated hero typing effect, terminal-style illustration and replaceable profile photo
- Academic timeline, interactive skill cards and expandable project cards
- Filterable certificate gallery with preview modals and local image upload/replace
- Working contact form with server-side validation, honeypot, timing check and per-IP rate limiting (Supabase edge function)
- Downloadable PDF resume, back-to-top button, scroll-reveal animations
- SEO metadata, keyboard-friendly focus states and `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev
```

Open the local preview URL shown in the terminal.

### Production build

```bash
npm run build
npm run preview
```

## Replacing Images

All images live in `public/images/` and can be swapped with real files of the same name (or update the paths in `src/data/content.ts`):

| File | Used for |
| --- | --- |
| `public/images/profile.svg` | Hero profile photo |
| `public/images/street-light.svg` | Automatic Street Light project |
| `public/images/project-expo.svg` | Project Expo 2026 card |
| `public/images/e-summit.svg` | E-Summit '26 card |

Certificate images: visitors can upload their own certificate scans through each certificate card ("Add Image" / "Replace Image"). These are stored only in the visitor's browser (private, per-device) and can be reset per card. There are no fake credential IDs, dates or verification links anywhere in the site.

## Resume

The downloadable resume is `public/resume.pdf`. Replace that file with a newer PDF (keep the same name) to update what the "Download Resume" button serves.

## Contact Form Backend

Messages are handled by a `contact` Supabase Edge Function:

- Server-side validation of name, email format and message length
- Hidden honeypot field + submit-timing check to silently drop bots
- Rate limiting: max 3 messages per 10 minutes per hashed IP (raw IPs are never stored — only a SHA-256 hash)
- Messages are stored in a private database table; the website itself has no read access

For a new local or hosted setup, copy `.env.example` to `.env` and set the Supabase project URL and public anon key. Apply the migrations in `supabase/migrations` and deploy the `contact` Edge Function in your own Supabase project. Keep service-role keys and other secrets on the server.

## Deployment

The site is a static build (`dist/` after `npm run build`) and can be hosted on any static hosting service. Point the hosting at the `dist` directory; the contact function runs server-side on Supabase independently of where the frontend is hosted.

