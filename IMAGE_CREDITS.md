# Image credits and sources

## Photographs in use

All photographs currently on the site were extracted from the company's own **2025 company profile PDF** (`Global Balance Investments_120355.pdf`, pages 5–11). They are stored in `src/assets/photos/` and published as responsive WebP derivatives.

| File                             | Profile page | Used on                                                       | Notes                                   |
| -------------------------------- | ------------ | ------------------------------------------------------------- | --------------------------------------- |
| `profile-survey-team.jpg`        | 8            | Home hero, Construction hero, Solutions, Experience, OG image | Site team around a surveying instrument |
| `profile-structure-progress.jpg` | 11           | Home intro, CTA band, Experience                              | Building under construction             |
| `profile-reinforcement-mesh.jpg` | 6            | Home divisions, Solutions hero, Construction, Experience      | Slab reinforcement                      |
| `profile-masonry-works.jpg`      | 7            | About hero, Home, Construction, Experience                    | Masonry and scaffold                    |
| `profile-site-slab-pour.jpg`     | 5            | Experience hero, About, Home                                  | Slab and formwork                       |
| `profile-crane-scaffold.jpg`     | 9            | Home, Construction, Experience                                | Crane and scaffolding                   |

Every use is labelled "Photograph: company profile" or accompanied by a note that the images illustrate the type of work supported and are **not presented as named or completed projects**.

**Provenance to confirm (see CONTENT_ASSUMPTIONS.md):** the business owner should confirm that the company holds the right to publish these photographs and that they depict work it was involved in. The overalls in `profile-survey-team.jpg` carry a logo that should be checked.

## Unsplash photography — not yet added

The brief asked for curated Unsplash photography (warehouses, tools, construction professionals, software teams, server rooms). During this build the development environment could not reach `unsplash.com` or `images.unsplash.com`, and the browser connection attempts failed, so **no Unsplash images were downloaded**. No hot-linked or random-image URLs were used.

To add them later:

1. Download each chosen photo from its Unsplash page (or via the Unsplash API, triggering the download endpoint as the API guidelines require).
2. Add it to `src/assets/photos/` and register it in `src/data/images.ts` with `source: 'unsplash'` and a credit of the form `Photo by <Name> on Unsplash`.
3. Add a row below with the photo URL, photographer and placement.

Suggested placements: Hardware division hero and home panel (workshop tools / hardware store), Technology division hero and home panel (developers or network infrastructure), About page secondary image. Unsplash images must never be captioned as company projects or staff.

| Photo URL | Photographer | Placement | Licence          |
| --------- | ------------ | --------- | ---------------- |
| —         | —            | —         | Unsplash Licence |

## Brand assets

- `src/assets/brand/logo-lockup.png`, `logo-full.png`, `public/favicon.ico`, `public/icon-*.png`, `public/apple-touch-icon.png`: derived from the supplied `GB Global Sustainable Investment Logo` (white background removed; navigation version omits the tagline).
- `public/og-image.jpg`: composed from the logo and `profile-survey-team.jpg`.
- Icons: [Lucide](https://lucide.dev) (ISC licence).
- Fonts: Manrope and Inter, self-hosted via Fontsource (SIL Open Font Licence).
