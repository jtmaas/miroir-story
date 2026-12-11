# Telstar Brands: brand story site

A static, one-page site that explains how our companies fit together for rep firms
and leadership:

**Chisage Holding Group** (parent) → **Telstar Brands** (brand house) → **Miroir · Telstar · TS Audio · Louie**

It covers the structure, a "who makes what" product finder, common name mix-ups, a chapter
for each brand with its full lineup, and links out to each consumer store. Every product
card links straight to its product page.

## Files

```
index.html          page structure and static copy
css/styles.css      all styling (no build step)
js/data.js          brands, copy, products, prices, links  <- edit this to update content
js/main.js          renders brand chapters, finder, filters, nav
assets/photos/      lifestyle photography (from the brand sites)
assets/products/    product images (from the brand stores)
assets/logos/       brand logos
```

## Updating content

Most edits happen in `js/data.js`: product names, prices, blurbs, links, brand copy and
the "at a glance" facts. Add a product by copying an existing entry, dropping its image in
`assets/products/`, and pointing `img` and `url` at it. Set `hero: true` to feature it as a
wide card.

Copy for the structure diagram, the mix-ups and the Chisage section lives in `index.html`.

## Previewing

Open `index.html` through any static web server, for example:

```
python3 -m http.server 4173
```

then visit http://localhost:4173.

## Hosting

Upload the folder as-is to any static host (Netlify, Vercel, GitHub Pages, S3, SharePoint,
or an internal web server). No build, no dependencies. Fonts load from Google Fonts.
If they can't load, the page falls back to system fonts.
