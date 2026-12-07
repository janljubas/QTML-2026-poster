# Quantum Decoding Algorithms · QTML 2026

A poster and playable companion to *Quantum Decoding Algorithms: Quantum Speedups in Optimization* by Jan Ljubas and Tim Byrnes. Explore the research through an 8-bit island world, or read the same material as a conventional guide.

- [Main website](docs/index.html)
- [Reading guide](docs/reading.html)
- [The Quantum Quintet — group website](https://quantumquintet.github.io/)
- [Poster PDF](poster/qtml-poster.pdf)

## Run locally

With Node.js 18 or newer installed, run:

```sh
npm run dev
```

Open [the companion](http://127.0.0.1:4173/) or [the group website](http://127.0.0.1:4173/group/). Stop the server with Ctrl+C. No dependency installation is needed.

## Edit the websites

Island descriptions and research links live in `docs/content.js`. After changing them, regenerate the reading guide:

```sh
npm run build:reading
```

The world and movement are in `docs/game.js`; its appearance is in `docs/style.css`.

The group website now has its own [repository](https://github.com/quantumquintet/quantumquintet.github.io). Make future group-site changes there; its README covers editing and publishing.

This repository keeps a copy under `docs/group/` so older links still work. `npm run build:group` rebuilds that copy, and `npm run export:group` exports a snapshot to `build/quantumquintet.github.io/`. These copies do not automatically sync with the standalone site.

Run `npm run check` and `npm run test:game` to check links, scripts and game behavior.

## Edit the poster

The A0 portrait poster is in [poster/poster.tex](poster/poster.tex). Build it with pdfLaTeX:

```sh
pdflatex -jobname=qtml-poster -output-directory=poster poster/poster.tex
```

See the [poster notes](poster/README.md) for Overleaf and print instructions. The QR points to the planned [GitHub Pages website](https://janljubas.github.io/QTML-2026-poster/); check the live destination before printing.
