# Roman Rozanov — Portfolio Website

Personal digital business card and portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Quick Customization

All project links, personal photos, and contact settings live in one file:
- [`src/config/site.ts`](src/config/site.ts)

### Adding Personal Photos & Project Screenshots
1. Place your images in `public/images/`, for example:
   - `public/images/roman-hero.jpg`
   - `public/images/roman-about.jpg`
   - `public/images/freduccio.jpg`
   - `public/images/cafe-lemon.jpg`
2. Update the matching paths in `src/config/site.ts`:
   - `photos.hero` / `photos.about`
   - `projects[i].previewImage`

### Updating Project URLs
- Edit `projects[i].url` in `src/config/site.ts` (for example, add the final public URL for **Cafe Lemon** when ready).

## Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
