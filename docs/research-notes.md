# Quantum decoding: a reading map

Curated for the QTML 2026 poster. Primary sources checked on 29 November 2026, with the Google AI-compilation paper verified on 30 November 2026. This is a selective reading map, not an exhaustive literature review. The poster presents a tutorial; the numerical comparison is published asymptotic theory, not a new experiment.

## Start here

- **Our review:** Jan Ljubas and Tim Byrnes, [Quantum Decoding Algorithms: Quantum Speedups in Optimization](https://arxiv.org/abs/2605.00312) (2026). A self-contained route through finite fields, coding, max-LINSAT and the DQI construction.
- **DQI:** Jordan et al., [Optimization by Decoded Quantum Interferometry](https://arxiv.org/abs/2408.08292), [Nature 646, 831–836](https://doi.org/10.1038/s41586-025-09527-5) (2025; preprint 2024). Fourier transforms turn suitable optimization tasks into decoding. Structured OPI instances yield better approximation quality than known polynomial-time classical methods; this does not rule out future classical algorithms. The demonstrated sparse XORSAT benchmark was beaten by a tailored classical solver.

## The idea behind the portal

The decision vector determines many finite-field constraints. DQI prepares a weighted superposition of low-weight error patterns, computes their syndromes, and uses a coherent decoder to erase the error register. A Fourier transform then produces amplitudes that are a polynomial of the objective. With an appropriate polynomial, measurement favours higher-scoring assignments. Efficiency depends on the code, the decoder and the state-preparation/input-access costs. The decoder is part of the coherent computation; a destructive classical measurement at this step would change the algorithm.

OPI asks for a bounded-degree polynomial whose values belong to as many target sets as possible. Its algebraic structure gives a Reed–Solomon decoding subproblem. In the balanced asymptotic example at `n/p=0.1`, the plotted fraction is `0.5+sqrt(19)/20 ≈ 0.7179` for DQI and `0.55` for Prange. This is a comparison of approximate solution quality in a specified parameter regime, not a measured runtime ratio. See [the original Figure 3 and section 2](https://arxiv.org/html/2408.08292v5).

## Historical route

- **2005 / 2009 — Regev:** [On Lattices, Learning with Errors, Random Linear Codes, and Cryptography](https://cims.nyu.edu/~regev/papers/qcrypto.pdf). Quantum reductions linking lattice problems and noisy linear equations supply important ancestry; these are reductions, not a general efficient solver for LWE.
- **2022 — Yamakawa and Zhandry:** [Verifiable Quantum Advantage without Structure](https://arxiv.org/abs/2204.02063). Quantum/classical separations for NP search relative to a random oracle. Replacing that oracle with a concrete hash introduces assumptions.
- **2023 — Chailloux and Tillich:** [The Quantum Decoding Problem](https://arxiv.org/abs/2310.20651). Recovery of a codeword from a coherent superposition of noisy versions, with regimes differing from classical decoding.
- **2024 — Chailloux and Tillich:** [Quantum advantage from soft decoders](https://arxiv.org/abs/2411.12553), revised 2026. Soft decoding expands how Regev-style reductions can be used for OPI-related problems.

## From objectives to Hamiltonians

- **HDQI means Hamiltonian Decoded Quantum Interferometry**, not heuristic DQI. [Schmidhuber et al.](https://arxiv.org/abs/2510.07913) (2025) use coherent Bell measurements and symplectic codes to prepare polynomial spectral filters and Gibbs states. Both decoding and pilot-state preparation matter; the latter can be difficult for noncommuting Hamiltonians. Some examples have matching classical algorithms.
- [Bu, Gu and Li](https://arxiv.org/abs/2601.18773) (2026; revised 16 November) extend the treatment to Pauli Hamiltonians with general real coefficients, given a suitable decoding oracle.
- [Piveteau, Quek and Franco Garrido](https://arxiv.org/abs/2610.03566) (October 2026) introduce quantum-decoding HDQI. They investigate quantum decoders and achievable Gibbs temperatures; surpassing classical-decoder thresholds within the framework is not the same as outperforming every classical sampler.

## Implementation and current directions

- [Khattar et al., Verifiable Quantum Advantage via Optimized DQI Circuits](https://arxiv.org/abs/2510.10967) (2025; revised 18 November 2026): lower-resource reversible decoders and fault-tolerant resource estimates. A candidate advantage, not a hardware demonstration.
- [Rosmanis, A nearly linear-time DQI algorithm for OPI](https://arxiv.org/abs/2601.15171) (2026): avoids the original quadratic Dicke-state preparation; the stated complexity assumes random access to the input.
- [Gu et al., Discovering state-of-the-art quantum circuits with large language models](https://arxiv.org/abs/2610.22367) (October 2026): LLM-guided search proposes circuits, an independent evaluator checks and scores them. The DQI tasks include reversible Reed–Solomon and Hermitian-code decoding. The [uncompute repository](https://github.com/andigu/uncompute) contains circuits, tasks and an evaluator. The LLM helps design the circuit; it does not run as a quantum decoding oracle during execution.
- [Khattar, Rubin, Gidney, Broughton, Low and Babbush, Leveraging verifiable structure in quantum circuits to find more efficient compilations with agentic AI](https://arxiv.org/abs/2610.23832) (October 2026, v2): all authors are affiliated with Google Quantum AI in the [paper's full text](https://arxiv.org/html/2610.23832v2). The work provides a verifiable AI-agent compilation framework and benchmarks including the DQI Reed–Solomon decoder for OPI (section III.2), reporting internal AI-assisted improvements in section III. The [official Google announcement](https://opensource.googleblog.com/2026/10/announcing-verifiable-quantum-circuit-compilation-competition-on-kaggle.html) identifies Gemini-model runs. Approximate correctness depends on the test/input assumptions; this is circuit optimization, not a hardware advantage demonstration.
- [Shutty et al., Optimization Using Locally-Quantum Decoders](https://arxiv.org/abs/2604.24633) (2026): quantum decoding improves over belief propagation on studied XORSAT ensembles, but an enhanced Prange method matches the reported performance.
- [Anschuetz, Gamarnik and Lu](https://arxiv.org/abs/2509.14509) (revised August 2026): spin-glass obstructions under specified decoder assumptions. [Zhou et al.](https://arxiv.org/abs/2609.40345) (September 2026) show DQI with a quantum decoder can cross certain stable-sampler barriers; a classical Prange-based sampler reaches the same proven range. These results address different assumptions.
- [Ragavan and Shutty](https://arxiv.org/abs/2610.00502) (revised November 2026): OPI variants beyond coordinate-local constraints and beyond efficient classical decoding, including oracle-relative separations and candidate advantage regimes.

Open questions include better coherent decoders, useful new structured problem families, realistic resource costs, and stronger classical comparisons. The website's game is a navigation interface, not a quantum-algorithm simulation.
