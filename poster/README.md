# Quantum Decoding Algorithms poster

An editable A0 portrait draft (841 x 1189 mm), selected by the presenter for now. This is not a verified conference size requirement. `poster.tex` is the only design source. It uses pdfLaTeX, TikZ, Helvetica-compatible Nimbus Sans and Latin Modern math. All typography, plots, decoration and QR modules in the PDF are vectors.

## Build

Run from the repository root with TeX Live or MiKTeX:

```powershell
pdflatex -interaction=nonstopmode -halt-on-error -jobname=qtml-poster -output-directory=poster poster/poster.tex
pdflatex -interaction=nonstopmode -halt-on-error -jobname=qtml-poster -output-directory=poster poster/poster.tex
pdftoppm -scale-to 1800 -png -singlefile poster/qtml-poster.pdf poster/qtml-poster-preview
```

For Overleaf, upload `poster.tex`, select pdfLaTeX and compile. The result does not require any external assets or the manuscript's files. Required packages are part of standard TeX distributions: geometry, fontenc, lmodern, helvet, amsmath, amssymb, tikz, qrcode, hyperref.

## Design and content

- Central title and 144 mm QR symbol, white quiet zone; two science figures only.
- Upper figure is a conceptual state-preparation pipeline. The basis labels illustrate error/syndrome pairs; omitted amplitudes encode the instance. The decoder acts coherently on its supported error set. The histogram is explicitly schematic and depicts the intended bias with a suitable amplifying polynomial, not numerical data.
- Lower figure redraws the asymptotic balanced OPI comparison from Jordan et al. (2025), Figure 3, with the correct analytic curve. It compares DQI with the named Prange baseline, not all possible classical algorithms.
- Author names and shortened collective institutions follow the supplied manuscript. Jan's current affiliation can be revised separately; SJTU has not been silently added to the manuscript's affiliations.

For `rho=n/p`, the plotted curves are `0.5 + 0.5*sqrt(2*rho-rho*rho)` (DQI) and `0.5 + rho/2` (Prange). At `rho=0.1`, these are `0.7179449472` and `0.55`. The full OPI problem has `m=p-1`; use of `p` as the normalized constraint count is asymptotic. Balanced means the target-set density approaches `1/2`. Efficient reversible decoding and state preparation are conditions, not generic guarantees for all max-LINSAT instances.

Primary sources: [DQI, Figure 3 and section 2](https://arxiv.org/html/2408.08292v5), [review](https://arxiv.org/abs/2605.00312). The independent Python check is `python poster/verify_science.py`.

## Before printing

The QR encodes `https://janljubas.github.io/QTML-2026-poster/`. Its pixels have been decoded successfully from the rendered poster, but that destination is not yet verified live. Publish and verify the destination on a phone before printing. Update the literal URL in both the QR command and printed address if hosting changes. Remove the draft footer only after content, affiliations, size and destination are agreed.

The PDF has no added bleed or crop marks. Ask the printer whether either is needed. Print at 100% size. A0 is confirmed as the presenter's working format, not as a conference-mandated format.
