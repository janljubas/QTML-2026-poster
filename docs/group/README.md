# The Quantum Quintet group at SJTU

An editable group-site draft with five pages: Home, Research, People, Publications, and Sources. The people page has space for Nana and five PhD researchers in a single grid.

## View

Serve the repository's `docs/` folder and open `/group/`. No framework, package installation, network assets or build step is required to view the generated site. Paths also work under the GitHub Pages project prefix.

## Edit and regenerate

- **People and papers:** edit `docs/group/content.cjs`.
- **Page structure and editorial copy:** edit `scripts/build-group.cjs`.
- **Visual design:** edit `docs/group/group.css`.
- **Search, filters and mobile menu:** edit `docs/group/group.js`.
- Run `npm run build:group` from the repository root after changing content or page templates. It regenerates the five HTML pages. Direct edits to those HTML files will be overwritten.

The generator uses only Node built-ins. It is a maintenance tool, not a runtime dependency.

## Add the real portraits

1. Place photographs under `docs/group/photos/`, preferably at least 800 × 1000 pixels.
2. In the corresponding `people` entry in `content.cjs`, set `photo: "photos/nana-liu.jpg"` (or the actual filename) and an accurate `alt` description.
3. For the unnamed members, replace `name: null` and `bio: null`; add only approved profile links.
4. Run `npm run build:group`.

Portrait frames use a 4:5 aspect ratio and `object-fit: cover`. Use a centered, generous crop. Keep `photo: null` until the image exists: the page then shows the intentional geometric placeholder, not a broken image. Internal IDs `phd-1` through `phd-5` identify the five unnamed slots; those numbers are not presented as names.

Nana’s card is the first people entry. Her biography, portrait and links use the same fields as the other members.

## Publications

Eight selected papers are included, linked to verified arXiv records. Fields are title, authors, publication year, topics, venue, URL and a short original summary. Categories are `algorithms`, `learning`, and `continuous`; multiple categories are supported.

The generated list should stay sorted newest first in `content.cjs`. Search matches title, author, venue and summary, with accent-insensitive matching (for example, `Schrodingerisation` matches `Schrödingerisation`). Topic, year and keyword filters combine. Filter state is reflected in the URL for shareable views. All papers remain readable without JavaScript.

## Editorial and design notes

- The name comes from the user; earlier QIT wording is superseded.
- The five student names, bios and all photographs remain intentionally unfilled.
- Academic rank is phrased as “Principal investigator”; primary pages disagree on rank.
- The 2024 continuous-variable learning article is PRR **6, 033280**.
- Two research-group sites informed structure: Harvard's Lukin Group and MIT's Quantum Photonics & AI group. No assets or branding were copied. Public provenance is in `sources.html`.
- The five-part Quintet mark is original and provisional. It is not an official university mark.
- No invented events, openings, achievements, staff identities or contact addresses.
- Public release and final content approval are not part of this draft revision.

## Verification

Run `npm run check` to check scripts and local links. After changing the layout, preview it on both a wide screen and a phone-sized window.

