# AgriMitra AI Promotional Website

🌐 **Live Website Preview:** [http://www.agrimitrabharatai.com/](http://www.agrimitrabharatai.com/)

A public marketing site told as one vertical journey: Home, About, Modules, an interactive module book, and Contact. One 3D agriculture drone flies along with the scroll position. No logins, no admin area.

## Features

- Interactive 3D agriculture drone animation
- Vertical scrolling website experience
- Interactive module book
- Home, About, Modules and Contact sections
- Responsive design
- WebGL fallback support

## Installation & Setup

```bash
npm install
npm run dev      # local development
npm run build    # type-check and production build into dist/
npm run preview  # serve the production build
npm run lint
```

## Website Preview

Visit the live website:

👉 [www.agrimitrabharatai.com](http://www.agrimitrabharatai.com/)

## Where to edit

| What | File |
| --- | --- |
| Module book pages and benefits | `src/data/modules.ts` |
| Contact email, phone, address, navigation | `src/data/site.ts` |
| Photographs and their credits | `src/data/photos.ts` |
| Artwork cut-outs and icons | `src/data/art.ts`, `src/assets/agrimitra/` |
| What is painted on covers and pages | `src/book/painters/books.ts` |
| Drone flight path and manoeuvres | `src/three/World/flightPath.ts` |
| Book animation (bookcase, hover pull-out, opening over the shelf, page turns) | `src/three/World/Book.tsx` |
| Sections (the reader is a popup over Modules, `Reader.tsx`) | `src/components/Sections/` |
| Layout and responsive rules | `src/styles/` |

Add `?webgl=off` to the address to preview the fallback without 3D. `#about`, `#modules` and `#contact` link straight to a section.

The drone is `public/models/drone.glb`, a copy of the Sketchfab model "Drone For agriculture (Low Poly)" with smaller textures. Its CC BY 4.0 credit (Bharat Nagar, Sketchfab) is listed in `src/data/photos.ts` and shown in the footer; keep it.

## Before launch

- Set `CONTACT_EMAIL` and the contact details in `src/data/site.ts`. Until then the form tells the visitor that nothing was sent. With an email set it opens the visitor's own email app.
- The artwork in `src/assets/agrimitra/` and `src/assets/New Asset/` is WebP, shrunk from the original PNGs for fast loading.
- The photos on the book pages are openly licensed stand-ins from Wikimedia Commons (one was taken in Cambodia, one in the Philippines). Replace them, or keep the credits for the CC BY images. Photos of identifiable people used in promotion may also need their consent.
- The interface mock-ups on the pages are illustrations, labelled as such, not screenshots.
