# Simar — Portfolio

Personal portfolio of **Harsimar Singh Toor**, full-stack developer. Built with Next.js (App Router) and TypeScript. No UI libraries: the effects are written by hand.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, run this once before deploying to catch errors
```

## Put it live on Vercel

1. Create a new **public** GitHub repo (for example `portfolio`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio v1"
   git branch -M main
   git remote add origin https://github.com/HarsimarToor/portfolio.git
   git push -u origin main
   ```
2. On vercel.com: **Add New → Project → Import** the repo → **Deploy**. No settings to change.
3. Once it's live, copy the address (e.g. `https://simar-toor.vercel.app`). In Vercel: **Settings → Environment Variables**, add
   `NEXT_PUBLIC_SITE_URL` = that address, then **Redeploy**. This makes link previews on LinkedIn and Messenger show your card.

Tip: in Vercel **Settings → Domains** you can rename the free address to something like `simar-toor.vercel.app`.

## Make the contact form deliver email

1. Go to https://web3forms.com, enter `itsharsimartoor@gmail.com`, and they email you an access key.
2. In Vercel add the environment variable `NEXT_PUBLIC_WEB3FORMS_KEY` = your key, then redeploy.
3. For local testing, copy `.env.example` to `.env.local` and paste the key there.

Without a key the form still works: it opens the visitor's email app with the message filled in.

## Where to change things

| I want to… | Edit |
| --- | --- |
| Change any text (bio, projects, skills, awards) | `lib/data.ts` |
| Replace the résumé | `public/resume.pdf` (keep the same file name) |
| Add the SBG Expo certificate | put the photo in `public/images/`, then in `lib/data.ts` replace the `null` in the second `wins` item (instructions are in a comment there) |
| Swap a photo | replace the file in `public/images/` with the same name |
| Colors and fonts | top of `app/globals.css` (`:root`) and `app/layout.tsx` |
| Add another case study | copy `app/projects/boltsync/` and its data block |

## What's inside

```
app/
  layout.tsx              fonts, page title, link-preview settings
  page.tsx                the home page, section by section
  globals.css             all styling, including the phone layout
  projects/boltsync/      BoltSync case study page
  not-found.tsx           blueprint-style 404
  icon.svg                browser tab icon
  opengraph-image.tsx     the card shown when the link is shared
components/
  Loader.tsx              "rendering" loading screen (once per visit)
  Nav.tsx                 header + full-screen phone menu
  Hero.tsx                name, photo, cursor X-ray, Inspect button on phones
  AsciiPortrait.tsx       converts your photo to text art in the browser
  Reveal.tsx              blocks that render in from a blueprint on scroll
  Sections.tsx            highlights, paths, about, work, experience, skills
  Wins.tsx                awards with photo zoom
  Contact.tsx             copy-email button + contact form
  Gallery.tsx             case study screenshots with full-size view
lib/data.ts               every piece of text on the site
public/                   photos, screenshots, résumé
```

## Accessibility and performance notes

- Animations switch off for visitors who set "reduce motion" on their device.
- Everything works with a keyboard; menus close with Escape.
- Photos are resized and served as WebP/AVIF automatically by Next.js.
