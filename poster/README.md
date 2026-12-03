# Quantum Decoding Algorithms poster

An editable A0 portrait poster (841 x 1189 mm), with a slightly lighter navy background (`#1D2C48`), light text and mint/coral accents, a central title and QR code, and a white results panel. The upper diagram follows Jan's supplied general-flow/DQI schematic. His latest results-figure and takeaway edits are retained.

## Build

From the `poster` directory, using pdfLaTeX:

```powershell
pdflatex -no-shell-escape -interaction=nonstopmode -halt-on-error -jobname=qtml-poster poster.tex
pdflatex -no-shell-escape -interaction=nonstopmode -halt-on-error -jobname=qtml-poster poster.tex
pdftoppm -scale-to 2000 -png -singlefile qtml-poster.pdf qtml-poster-preview
python verify_science.py
```

For Overleaf, upload `poster.tex`, select pdfLaTeX, and compile. No external assets are needed. Packages: geometry, fontenc, lmodern, helvet, amsmath, amssymb, tikz, fixcmex, qrcode and hyperref. Typography, diagrams, graph and QR are vectors.

## Figures

The general row and narrower DQI row are centred together, with seven equal 152 x 72 mm boxes. DQI node labels are 36 pt and equations 25 pt. Coral links the generic decoding blocks to the title; mint marks DQI-specific content, including OPI. The measurement and uncomputation labels are centred in their arrow gaps. The result comparison uses a coral arrow with two filled triangular heads; all user-edited graph label positions are retained.

The upper figure shows the general optimization/associated-decoding/coherent-decoder/measurement flow, with a DQI state-preparation zoom below. The three states are weighted errors, errors with their syndromes, and syndromes after uncomputing the error register. The sums are restricted to errors of weight at most the correctable radius. H denotes the associated code's check matrix. The inverse-QFT convention assumes the instance-dependent amplitudes include the forward-Fourier phases of the desired solution state. The zoom spans both middle blocks because the first two states involve preparation and syndrome computation, not just decoding. No additional decoder-function notation is introduced.

The lower graph follows the balanced, large-field OPI comparison in Jordan et al., Figure 3, using the proportions from the Quantum Days slides and Jan's latest labels and typography. DQI is teal; the classical baseline is gray. The mint region is the difference between the curves. The caption identifies the baseline as Prange's algorithm, not a bound on all classical algorithms.

For `rho=n/p`, the curves are `0.5 + 0.5*sqrt(2*rho-rho*rho)` and `0.5 + rho/2`. Their largest difference is at `rho=1-1/sqrt(2)`, approximately `0.293`: DQI achieves about 85.4%, the baseline 64.6%, and the difference is 20.7 percentage points. Values are rounded independently. The graph shows expected solution quality, not runtime or hardware data. The full OPI instance has `m=p-1` constraints; normalization by `p` is asymptotic. Balanced means target-set density approaches `1/2`.

The earlier Prepare / Decode / Interfere diagram is preserved as standalone LaTeX, PDF and SVG in `figures/` for possible later website use.

Sources: [DQI, Figure 3 and section 2](https://arxiv.org/html/2408.08292v5), [Ljubas and Byrnes review](https://arxiv.org/abs/2605.00312), and the supplied Quantum Days presentation, slides 4, 5, 7 and 8.

## Printing

The QR encodes `https://janljubas.github.io/QTML-2026-poster/`. The page uses light text on navy, with bright mint/coral accents; the white results panel keeps dark text. A0 portrait is the agreed working size. Print at 100%; the PDF has no added bleed or crop marks. Confirm any production requirements with the printer and check the QR destination on a phone before printing.
