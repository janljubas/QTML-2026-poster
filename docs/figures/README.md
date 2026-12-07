# Review figures

These figures accompany the OPI island and the reading guide.

- `opi-review.svg`: converted from the review's `Figures/dual_polynomial_field_plot.eps` using Ghostscript and Poppler, without redrawing the artwork.
- `mopi-review.svg`: rendered from the unchanged `Figures/mOPI.tex` with pdfLaTeX and pgfplots 1.18 in a standalone wrapper, then converted with Poppler. The wrapper sets a 510 pt line width and adds a 5 pt border.

Source: Jan Ljubas and Tim Byrnes, *Quantum Decoding Algorithms: Quantum Speedups in Optimization*, [arXiv:2605.00312](https://arxiv.org/abs/2605.00312). The OPI example is over F7 and the mOPI example is over F5. Curves and surfaces illustrate discrete field evaluations.

- `decoding-example5.svg`: Example 5's original `Figures/codeword_tsne_plot.eps`, converted with Ghostscript and Poppler without redrawing. The t-SNE coordinates illustrate the codewords; decoding is based on Hamming distance, not the embedding's Euclidean distances.
- `decoding-example5-detail.svg`: same vector artwork, with viewBox `245 285 220 100` focusing on the received word and nearest codeword for phone screens. Full-size links always open the complete original plot.
