# Mean Field: series plan

One episode (with a companion article) per cluster of notes. Produce them in order with `/make-episode`,
which takes the first `planned` entry, and set each entry to `published` when its audio is committed. When new
notes arrive, add them to an existing entry that hasn't been produced yet, or add a new entry.

Status values: `planned`, `published`.

## Pilots

| id | title (working) | notes | status |
|---|---|---|---|
| discrete-heat-equation | The discrete heat equation (Markov chains) | probability tour, chapter `markov-chains` | published 2026-11-28 |
| adaptive-therapy | Adaptive therapy and containment | oncology tour, chapter `adaptive-therapy` | published 2026-11-28 |

## Probability for the PDE analyst (tour `probability-for-pde`)

| id | working title | notes | status |
|---|---|---|---|
| distributions-zoo | The zoo of distributions, and the PDEs behind them | chapter `distributions` | planned |
| three-scales-of-a-sum | Three scales of a sum: LLN, CLT, large deviations | chapter `limit-theorems` | planned |
| brownian-and-relatives | Brownian motion and its relatives | chapter `stochastic-processes` | planned |
| every-expectation-solves-a-pde | Every expectation solves a PDE | chapter `probability-and-pde` | planned |
| drift-prices-and-filters | Genetic drift, option prices and filters | chapter `applications` | planned |

## Cancer through games, control and PDEs (tour `cancer-games-control-pdes`)

| id | working title | notes | status |
|---|---|---|---|
| tumours-as-curves | Tumours as curves: growth laws and the first control problems | chapter `growth-and-control` | planned |
| cancer-as-evolution | Cancer as somatic evolution | chapter `stochastic-evolution` | planned |
| games-among-cells | Games among cells | chapter `evolutionary-games` | planned |
| geometric-control-of-therapy | Bang-bang, singular arcs and metronomic dosing | chapter `control` | planned |
| constrained-hamilton-jacobi | Phenotype space and constrained Hamilton–Jacobi equations | chapter `phenotype-structured` | planned |
| tumour-and-immune | Tumour, immune system and leukaemia | chapter `tumor-immune` | planned |
| space-and-mechanics | Tumours in space: free boundaries and Hele-Shaw | chapter `spatial-mechanical` | planned |
| where-the-field-stands | Where mathematical oncology stands, and where MFG fits | chapters `clinical`, `mean-field-and-beyond` | planned |

## Game theory

| id | working title | notes | status |
|---|---|---|---|
| replicator-and-ess | Replicator dynamics and evolutionary stability | replicator-dynamics, evolutionarily-stable-strategies, two-strategy-games, stag-hunt-risk-dominance, ess-refinements, replicator-microfoundations | planned |
| cycles-and-coexistence | Cycles, coexistence and the geometry of the simplex | replicator-kl-lyapunov, replicator-lotka-volterra, permanence-heteroclinic-cycles, potential-games, supermodular-games | planned |
| chance-in-finite-populations | Chance in finite populations | moran-fixation-probability, stochastic-stability, evolutionary-graph-theory | planned |
| adaptive-dynamics-branching | Adaptive dynamics and evolutionary branching | adaptive-dynamics, singular-strategies-branching, after-branching-limiting-similarity | planned |

## Economics

| id | working title | notes | status |
|---|---|---|---|
| mfg-meets-macro | Mean field games meet macroeconomics | econ-vocabulary-for-mfg, bewley-huggett-aiyagari, master-equation-and-rational-expectations, infinite-horizon-vs-steady-state | planned |
| learning-without-rational-expectations | Learning without rational expectations | learning-without-replays, adaptive-learning-e-stability, moll-ryzhik-learning-mfg, discounted-stationary-mfg | planned |
| nash-versus-stability | Nash versus stability across three literatures | gradient-play-stability, nash-stability-across-literatures | planned |

## Machine learning

| id | working title | notes | status |
|---|---|---|---|
| why-deep-learning-works | Why does deep learning work at all? | deep-learning-theory-overview, double-descent-and-implicit-bias, neural-tangent-kernel-and-mean-field, polyak-lojasiewicz-inequality, residual-and-dense-connections | planned |
| transformers-as-particles | Transformers as interacting particles | attention-query-key-value, transformer-token-lanes, transformer-mckean-vlasov-model, attention-gradient-flow-energy, attention-clustering-theorems, transformer-positional-encoding-pde | planned |
| training-as-control | Training a transformer as mean-field control | adjoint-backpropagation, transformer-head-measure, transformer-training-as-control, transformer-hjb-wasserstein | planned |
| how-llms-are-made | How large language models are made | llm-pretraining-and-scaling-laws, rlhf-and-rlaif, reasoning-models-and-test-time-compute, score-based-diffusion | planned |
| alignment-for-mathematicians | Alignment for mathematicians | reward-incentives-and-agency, scalable-oversight-and-ai-control, singular-learning-theory | planned |

## Mathematics, biology, philosophy

| id | working title | notes | status |
|---|---|---|---|
| hamilton-jacobi-on-measures | Hamilton–Jacobi equations on spaces of measures | hj-wasserstein-applications, weak-kam-wasserstein, bounded-support-topology | planned |
| entropy-and-shocks | What entropy really selects | entropy-solutions-physical-entropy, euler-shock-entropy-selection | planned |
| biology-for-mathematicians | Biology for a mathematician: proteins, enzymes, polyamines | gene-expression-and-assays, enzyme-active-sites, protein-structure-methods, polyamines-and-cancer | planned |
| credences-and-martingales | What a credence is, and where martingales got their name | bayesian-credences, martingale-word-history | planned |
