# Mean Field: series plan

One episode (with a companion article) per cluster of notes. Produce them in order with `/make-episode`,
which takes the first `planned` or `needs notes` entry, and set each entry to `published` when its audio is committed. When new
notes arrive, add them to an existing entry that hasn't been produced yet, or add a new entry.

Status values: `needs notes` (write the study notes first), `planned` (notes exist), `published <date>`.

## Pilots

| id | title (working) | notes | status |
|---|---|---|---|
| discrete-heat-equation | The discrete heat equation (Markov chains) | probability tour, chapter `markov-chains` | published 2026-11-28 |
| adaptive-therapy | Adaptive therapy and containment | oncology tour, chapter `adaptive-therapy` | published 2026-11-28 |

## From the Research Hub (added 2026-11-28)

Background topics behind the owner's research threads (cards in
`C:\Users\Jameson_Graber\OneDrive - Baylor University\Documents\My Papers\_Research Hub\threads\`). These are
learning material around the threads, not the owner's own results. Episodes must not present unpublished work
from the hub as established.

For `needs notes` entries, `/make-episode` first writes the listed notes (new ids, verified against sources),
then the episode and article. The note ids are suggestions, and the subject folder is in brackets.

| id | working title | card | notes | status |
|---|---|---|---|---|
| which-equilibrium | Which equilibrium? Selection across five literatures | selection | existing: ess-refinements, stochastic-stability, adaptive-learning-e-stability, gradient-play-stability, nash-stability-across-literatures, entropy-solutions-physical-entropy, euler-shock-entropy-selection, discounted-stationary-mfg, stag-hunt-risk-dominance | published 2026-12-07 |
| alignment-as-a-contract | Alignment as a contract problem | alignecon | new [economics]: principal-agent-moral-hazard (Holmström 1979 informativeness, Holmström–Milgrom linear contracts); relative-performance-and-tournaments (Lazear–Rosen, common shocks, relative performance evaluation); continuous-time-and-mean-field-contracts (Sannikov; many-agent contracts as MFG, e.g. Elie–Mastrolia–Possamaï) | published 2026-11-29 |
| ai-control-as-a-game | AI control as a game | aicontrol | new [machine-learning]: ai-control-protocols (trusted and untrusted monitoring, control evaluations, Greenblatt et al.); games-for-ai-control (Griffin et al. 2024). Existing: scalable-oversight-and-ai-control | published 2026-11-29 |
| how-opinions-move | How opinions move: consensus, polarization and persuasion | persuasion | new [economics]: degroot-consensus (link markov-chain-basics); bounded-confidence-models (Hegselmann–Krause, Deffuant); kinetic-opinion-models (Toscani's Boltzmann and Fokker–Planck limits); bayesian-persuasion (Kamenica–Gentzkow, concavification) | published 2026-11-29 |
| ideas-and-growth | Growth as a mean field game of ideas | lucasmoll | new [economics]: lucas-moll-knowledge-diffusion (the model, its HJB–FP structure, the balanced growth path); idea-search-and-growth (Kortum, Perla–Tonetti, why diffusion gives growth) | published 2026-11-29 |
| wealth-tails-and-interest-rate | Why wealth has fat tails, and what that does to interest rates | inequality, wealth | new [economics]: pareto-tails-of-wealth (random growth, Kesten, Gabaix–Lasry–Lions–Moll on the speed of transitions); saving-glut-of-the-rich (Mian–Straub–Sufi). Existing: bewley-huggett-aiyagari, heavy-tailed-and-stable-laws | published 2026-11-29 |
| spatial-evolutionary-games | Evolutionary games in space | cprit | new [mathematical-oncology]: spatially-inhomogeneous-evolutionary-games (Ambrosio–Fornasier–Morandotti–Savaré); replicator-diffusion-pdes. Existing: spatial-games-in-tumours, replicator-dynamics | needs notes |
| damping-that-climbs | Damping that climbs a ladder: indirect stabilization | multilayer | new [mathematics]: kalman-rank-condition (controllability and observability, Hautus test); indirect-stabilization (damping one component of a coupled system, Russell, Alabau-Boussouira); rotating-shallow-water-and-geostrophy (why geostrophic states are not damped) | needs notes |
| deep-learning-as-mean-field-control | What is proved about training as mean-field control (added 2026-12-07) | transformers | new [machine-learning]: mean-field-optimal-control-of-deep-learning (E–Han–Li, arXiv 1807.01083: value function on Wasserstein space, HJB, mean-field Pontryagin principle, for ResNets); mean-field-limits-of-transformers-literature (the published literature the card lists as being read, e.g. arXiv 2605.16747, 2603.09571, 2604.01978, 2611.38475; verify every statement against the papers, and leave out the card's open questions). Existing: adjoint-backpropagation, transformer-training-as-control, transformer-hjb-wasserstein. Check overlap with `training-as-control` below before producing | needs notes |

## AI safety (added 2026-11-29)

Follow-ons to `alignment-as-a-contract`, `ai-control-as-a-game` and `alignment-for-mathematicians`.

| id | working title | notes | status |
|---|---|---|---|
| interpretability | Opening the black box: mechanistic interpretability | new [machine-learning]: features-and-superposition, circuits-and-probing | published 2026-11-29 |
| scheming-and-evaluations | Testing a system that might be testing you | new [machine-learning]: deceptive-alignment-and-scheming, dangerous-capability-evaluations | published 2026-11-29 |
| racing-to-the-precipice | Racing to the precipice: the game theory of AI development | new [game-theory]: ai-race-models, commitment-and-verification-in-ai-governance | published 2026-11-29 |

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
| mfg-meets-macro | Mean field games meet macroeconomics | econ-vocabulary-for-mfg, bewley-huggett-aiyagari, master-equation-and-rational-expectations, infinite-horizon-vs-steady-state | published 2026-11-29 |
| learning-without-rational-expectations | Learning without rational expectations | learning-without-replays, adaptive-learning-e-stability, moll-ryzhik-learning-mfg, discounted-stationary-mfg | published 2026-11-29 |
| nash-versus-stability | Nash versus stability across three literatures | gradient-play-stability, nash-stability-across-literatures | published 2026-11-29 |

## Machine learning

| id | working title | notes | status |
|---|---|---|---|
| why-deep-learning-works | Why does deep learning work at all? | deep-learning-theory-overview, double-descent-and-implicit-bias, neural-tangent-kernel-and-mean-field, polyak-lojasiewicz-inequality, residual-and-dense-connections | planned |
| transformers-as-particles | Transformers as interacting particles | attention-query-key-value, transformer-token-lanes, transformer-mckean-vlasov-model, attention-gradient-flow-energy, attention-clustering-theorems, transformer-positional-encoding-pde | planned |
| training-as-control | Training a transformer as mean-field control | adjoint-backpropagation, transformer-head-measure, transformer-training-as-control, transformer-hjb-wasserstein | planned |
| how-llms-are-made | How large language models are made | llm-pretraining-and-scaling-laws, rlhf-and-rlaif, reasoning-models-and-test-time-compute, score-based-diffusion | planned |
| alignment-for-mathematicians | Alignment for mathematicians | reward-incentives-and-agency, scalable-oversight-and-ai-control, singular-learning-theory | published 2026-11-29 |

## Mathematics, biology, philosophy

| id | working title | notes | status |
|---|---|---|---|
| hamilton-jacobi-on-measures | Hamilton–Jacobi equations on spaces of measures | hj-wasserstein-applications, weak-kam-wasserstein, bounded-support-topology | planned |
| entropy-and-shocks | What entropy really selects | entropy-solutions-physical-entropy, euler-shock-entropy-selection | planned |
| biology-for-mathematicians | Biology for a mathematician: proteins, enzymes, polyamines | gene-expression-and-assays, enzyme-active-sites, protein-structure-methods, polyamines-and-cancer | planned |
| credences-and-martingales | What a credence is, and where martingales got their name | bayesian-credences, martingale-word-history | planned |
