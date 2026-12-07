// Run from any working directory: node scripts/build-reading.cjs
// Content is compiled to ordinary HTML so the reading view works without JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const { FIELD_NOTES, noteMarkup } = require('../docs/content.js');
const navigation = FIELD_NOTES.map(n=>`<a href="#${n.id}">${n.label}</a>`).join('\n');
const articles = FIELD_NOTES.map(n=>`<article class="reading-article" id="${n.id}" aria-labelledby="title-${n.id}"><p class="eyebrow">${n.category}</p><div class="dialog-body">${noteMarkup(n,`title-${n.id}`)}</div></article>`).join('\n');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="An accessible reading companion to Quantum Decoding Algorithms: finite fields, coding theory, DQI extensions, OPI, and LLM-assisted circuit design."><title>Field notes · The Decoding Archipelago</title><link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css"></head>
<body class="reading"><a class="skip-link" href="#field-notes">Skip to the field notes</a><header class="reading-header"><a class="brand" href="./"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 26V6h4V2h12v4h4v20h-5V10H9v16Z" fill="currentColor"/></svg><span>THE DECODING<br>ARCHIPELAGO</span></a><a class="outline-button" href="./">Explore the islands</a></header>
<main class="reading-main"><section class="reading-intro"><p class="eyebrow">THE POSTER, EXPANDED · QTML 2026</p><h1>Quantum ideas.<br>A little more room.</h1><p>All seven islands, collected as a readable guide. Follow the idea from a decoding problem to quantum interference, then explore the papers and people behind it.</p></section><div class="reading-grid"><nav class="reading-nav" aria-label="Field notes">${navigation}</nav><div id="field-notes">${articles}</div></div></main>
<footer class="reading-footer"><p>A companion to Jan Ljubas’s QTML 2026 poster · Stellenbosch, 6–11 December 2026.<br>Research sources checked 29–30 November 2026. This companion is a review and orientation guide; linked research papers specify their own assumptions.</p><a href="./">Interactive map</a><a href="https://quantumquintet.github.io/">The Quantum Quintet</a><a href="https://indico.nithecs.ac.za/event/12/contributions/386/" target="_blank" rel="noopener noreferrer">Conference abstract</a></footer></body></html>`;
fs.writeFileSync(path.join(__dirname,'../docs/reading.html'),html,'utf8');
console.log(`Generated reading.html with ${FIELD_NOTES.length} field notes.`);
