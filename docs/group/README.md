# The Quantum Quintet group at SJTU

The group's website is live at [quantumquintet.github.io](https://quantumquintet.github.io/), with its own [repository](https://github.com/quantumquintet/quantumquintet.github.io). Make future group-site edits there.

The four HTML pages in this folder forward older links to the matching standalone pages. With JavaScript enabled, they also preserve query filters and section anchors. A meta refresh and a visible link provide fallbacks.

The catalog, assets and original layout source remain as a migration snapshot. The standalone repository has its own README and is the source for future group-site edits.

## View

Open https://quantumquintet.github.io/ for the group homepage. The former `/group/`, `/group/index.html`, `/group/research.html`, `/group/people.html` and `/group/publications.html` addresses forward there or to the matching page.

## Edit and regenerate

- People and papers: `docs/group/content.cjs`.
- Page layout and copy: `scripts/build-group.cjs`.
- Styles: `docs/group/group.css`.
- Search, filters and mobile navigation: `docs/group/group.js`.

Run `npm run build:group` to regenerate the four forwarding pages. Direct HTML edits will be overwritten. The exporter rewrites the output directory to the standalone `/docs` layout, where the same generator renders the full snapshot instead of forwarding. The generator uses only Node built-ins.

## People

The six members appear together in one grid, with Nana first. All six portraits are supplied as JPEGs in `photos/`. Their files are unchanged; `photoX`, `photoY` and `photoZoom` control CSS framing in a 4:5 frame.

Edit each person's `bio` and `links` fields to add their description or profile links. Empty fields are simply omitted from the page.

## Publications

The catalog stores title, authors, year, topic tags, venue and URL, with an optional short summary. The generator sorts entries newest first and derives publication counts and year filters from the catalog. Topic tags include `algorithms`, `learning`, `continuous` and `foundations`.

Search matches title, author, venue and summary, with accent-insensitive matching. Topic, year and keyword filters combine and their state is reflected in the URL. All papers remain readable without JavaScript. Keep one entry per work when a preprint later receives journal publication details.

## Verification

Run `npm run check` for script and local-link checks. Review changed layouts on a wide screen and at phone width.

## Standalone GitHub Pages site

The standalone site publishes from the `main` branch and `/docs` folder of its own repository. The conference companion keeps its current address.

`npm run export:group` creates a migration snapshot in `build/quantumquintet.github.io/`. It is not a sync command: do not overwrite newer changes in the standalone repository with this copy.
