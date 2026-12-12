# A Story from Every Governorate

A bilingual (Arabic / English) website showcasing Egypt's governorates,
landmarks, heritage crafts, local products, and artisans, styled with a
colorful Nubian palette (white, sky blue, yellow, pink, and green).

Built with **React + Tailwind CSS**, organized into small, readable files.
Each file starts with a short comment describing its purpose.

## Getting started

```bash
npm install
npm run dev
```

Note: `index.src.html` is the development entry point. Before running or
building, copy it over `index.html`:

```bash
cp index.src.html index.html
npm run build
```

The build output is generated in `dist/` and then copied to the repository
root for deployment via GitHub Pages.

## Project structure

```
src/
  main.jsx            React entry point
  App.jsx             App shell: providers, header/footer, and routes
  index.css           Theme colors, fonts, and shared utility classes

  data.js             Governorates, landmarks, products, experiences, crafts
  data-artisans.js    Artisan profiles
  data-stories.js     Governorate stories
  i18n.js             UI translations (Arabic / English)

  context/            Shared application state
    LanguageContext   Current language plus t() and pick() helpers
    CartContext       Shopping cart (persisted in localStorage)
    FavoritesContext  Favorites (persisted in localStorage)

  components/         Reusable UI components
    Header            Top navigation (links, search, cart, language)
    Footer            Site footer
    ProductCard       Single product card
    FavoriteButton    Favorite toggle button
    GlobalSearch      Site-wide search
    ShareButtons      Share actions
    GuideAssistant    Floating guide (page help, tour, Q&A)
    HieroglyphTool    Name-to-hieroglyphs converter
    Reveal / TiltCard / Counter / WordReveal
                      Lightweight presentation wrappers

  pages/              One file per page
    Home              Landing page
    Map               Flat top-down map of Egypt
    Governorate       Governorate details
    Landmark          Landmark details
    Shop / Product    Store and product details
    Cart              Shopping cart
    Crafts            Heritage crafts
    Experiences       Tourism experiences
    Artisans / Artisan Artisan list and profile
    Stories / Story   Story list and article
    Hieroglyph        "Your name in hieroglyphs"
    Favorites         Saved items
    About / Contact / Faq / Login / Signup / NotFound

  lib/                Helpers and supporting data
    guideData.js      Guide responses and tour steps
    hieroglyphs.js    Hieroglyph sign mapping
    visitGuide.js     Landmark visit information
```

## Making changes

- **Colors:** edit the `@theme` section in `src/index.css`.
- **Governorates or products:** edit `src/data.js`; duplicate an existing
  entry and update its fields.
- **UI text:** edit `src/i18n.js` (Arabic and English).
- **A page:** open its file in `src/pages/`; each section is labeled with a
  comment.
- **Map pins:** defined in the `PINS` array at the top of
  `src/pages/Map.jsx`, positioned with percentage coordinates (x, y) over
  the map image.

## Dependencies

- `react` and `react-dom` — UI rendering
- `react-router-dom` — client-side routing
- `tailwindcss` — styling

No animation or 3D libraries are used; simple motion effects (hover states,
marquee) are implemented with CSS and Tailwind only.
