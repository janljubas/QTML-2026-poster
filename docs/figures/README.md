# Review figures

These figures accompany the OPI island and the reading guide.

- `opi-review.svg`: redrawn in TikZ from the review's OPI example, using the editable `opi-review.tex` alongside it. All target sets and evaluation points are unchanged. White background and thin dashed Bezier curves give a visual guide between the discrete samples; these curves are not real-valued evaluations of the finite-field quadratics.
- `mopi-review.svg`: rendered from the unchanged `Figures/mOPI.tex` with pdfLaTeX and pgfplots 1.18 in a standalone wrapper, then converted with Poppler. The wrapper sets a 510 pt line width and adds a 5 pt border.

Source: Jan Ljubas and Tim Byrnes, *Quantum Decoding Algorithms: Quantum Speedups in Optimization*, [arXiv:2605.00312](https://arxiv.org/abs/2605.00312). The OPI example is over F7 and the mOPI example is over F5. Curves and surfaces illustrate discrete field evaluations.

- `decoding-example5.svg`: Example 5's original `Figures/codeword_tsne_plot.eps`, converted with Ghostscript and Poppler without redrawing. The t-SNE coordinates illustrate the codewords; decoding is based on Hamming distance, not the embedding's Euclidean distances.
- `decoding-example5-detail.svg`: same vector artwork, with viewBox `245 285 220 100` focusing on the received word and nearest codeword for phone screens. Full-size links always open the complete original plot.

To rebuild the OPI illustration from the repository root (requires pdfLaTeX and Poppler):

```powershell
New-Item -ItemType Directory -Force build/figures | Out-Null
pdflatex -interaction=nonstopmode -halt-on-error -output-directory=build/figures docs/figures/opi-review.tex
pdftocairo -svg build/figures/opi-review.pdf docs/figures/opi-review.svg
```
