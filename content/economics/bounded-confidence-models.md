---
title: "Bounded confidence: Hegselmann–Krause, Deffuant–Weisbuch and the 2R conjecture"
tags: [opinion-dynamics, bounded-confidence, polarization, clustering, consensus, hegselmann-krause, deffuant-weisbuch]
created: 2026-11-29
related: [degroot-consensus, kinetic-opinion-models, bayesian-persuasion, attention-clustering-theorems, mckean-vlasov-and-propagation-of-chaos]
source: "Background for the persuasion and opinion dynamics research thread (Research Hub card persuasion) and the Mean Field episode 'How opinions move'. Checked against Blondel–Hendrickx–Tsitsiklis (IEEE TAC 2009) and the review of Castellano, Fortunato and Loreto (Rev. Mod. Phys. 2009)."
---

## Article

Change one thing in [DeGroot's model](#/note/degroot-consensus): people only listen to others whose opinions are already close to their own. The trust weights now depend on the state, the dynamics become nonlinear, and instead of consensus the population typically splits into clusters that stop talking to each other. Bounded confidence is the simplest mechanism that produces polarization and fragmentation out of pure compromise, with nobody ever moving away from anyone.

### Hegselmann–Krause

Opinions $x_i \in \mathbb R$, confidence radius $R$. Synchronously, every agent moves to the average of all opinions within $R$ of her own, herself included:
$$
x_i(t+1) = \frac{1}{|N_i(t)|}\sum_{j \in N_i(t)} x_j(t), \qquad N_i(t) = \{j : |x_i(t) - x_j(t)| < R\}.
$$
The model is Krause's; it is usually cited through Hegselmann and Krause, "Opinion dynamics and bounded confidence: models, analysis and simulation", *JASSS* 5(3) (2002). It is meant for meetings where everyone hears everyone compatible at once. Conventions ($<$ or $\le$, $R$ or $\varepsilon$) vary.

Facts in one dimension (Blondel, Hendrickx and Tsitsiklis, *IEEE Trans. Automat. Control* 54(11) (2009), collecting earlier results):
- **Order is preserved**: if $x_i(0) \le x_j(0)$ then $x_i(t) \le x_j(t)$ for all $t$.
- **Finite-time convergence**: every opinion reaches a limit after finitely many steps, and in the limit any two agents either agree exactly or are at least $R$ apart. Distinct clusters must be at least $R$ apart, or they would still see each other and keep moving.

For uniform initial opinions on $[0,1]$ and many agents on a complete graph, simulations give consensus iff $R$ exceeds a threshold of about $0.2$ (Fortunato 2005, as reported in the Castellano–Fortunato–Loreto review).

### The 2R conjecture

Simulations with many agents spread uniformly show clusters separated not by $R$ but by about $2R$, in fact close to $2.2R$ (BHT 2009, Figs. 1 and 3). The only easy bound is $R$. The observation was named the **2R conjecture** by the same authors (ECC 2007).

BHT's partial explanation is a stability notion. An equilibrium is **stable** if adding one agent of small weight cannot make clusters merge. Two clusters closer than about $2R$ fail this: a tiny agent placed between them, within $R$ of both, pulls each toward the centre of mass, the gap closes, and they merge. For clusters of **equal weight**, stability holds iff they are at least $2R$ apart. With unequal weights the bound is smaller than $2R$, consistent with simulations of uneven initial densities. They conjecture that for i.i.d. initial opinions from a continuous bounded density with connected support, the probability of reaching a stable equilibrium tends to $1$ as the number of agents grows. They also introduce a continuum-of-agents model, prove it is the finite-horizon limit of the discrete one, and show that its solutions keep a positive density of agents between forming clusters, so they never converge to an unstable equilibrium.

Status: open as a theorem. A 2025 arXiv preprint (Dey, Etesami and Gopalan, arXiv 2508.08299) treats the infinite-agent dynamics on point processes and announces a proof "in expectation". Its precise statement was not checked for this note.

### Deffuant–Weisbuch

Deffuant, Neau, Amblard and Weisbuch, "Mixing beliefs among interacting agents", *Advances in Complex Systems* 3 (2000), 87–98. Interactions are **pairwise and random**. Pick two agents; if $|x_i - x_j| < d$, both move toward each other,
$$
x_i \leftarrow x_i + \mu(x_j - x_i), \qquad x_j \leftarrow x_j + \mu(x_i - x_j), \qquad \mu \in (0, \tfrac12],
$$
and otherwise nothing happens. With $\mu = \tfrac12$ they meet in the middle. Each encounter preserves the pair's mean, so **the global mean opinion is conserved**. This is the property that makes the kinetic limit clean ([kinetic models](#/note/kinetic-opinion-models)).

Numerical facts for uniform initial opinions on $[0,1]$:
- The number of final clusters is about the integer part of $1/(2d)$ (Weisbuch, Deffuant, Amblard and Nadal, 2002). Heuristically, each cluster swallows an interval of opinions of width about $2d$.
- Consensus for $d > 1/2$, on complete graphs, lattices, random and scale-free graphs (Fortunato 2004; Lorenz and Urbig 2007).

On the complete graph the density of opinions obeys a Boltzmann-type rate equation (Ben-Naim, Krapivsky and Redner, *Physica D* 183 (2003), 190–204). Its numerical solutions end as a sum of Dirac masses: major clusters, a central cluster, and tiny **minor clusters** (mass below $10^{-2}$) between them, appearing and disappearing in a periodic sequence of bifurcations as the confidence range varies.

### Why a PDE person should care

The continuum version is an aggregation equation with a discontinuous interaction kernel (an indicator of $|x - y| < R$), whose long-time limits are sums of Dirac masses. The metastable "few clusters, slowly merging" picture is the same one seen in [self-attention dynamics](#/note/attention-clustering-theorems). The hard question is the one in the 2R conjecture: which of the many stationary sums of Diracs the dynamics selects from generic initial data. Thin populations between clusters decide it.

## Cards

Q: State the Hegselmann–Krause update.
A: Synchronously, each agent moves to the average of all opinions (her own included) within the confidence radius $R$ of her own.
See: Hegselmann–Krause

Q: How does the Deffuant–Weisbuch model differ from Hegselmann–Krause?
A: Encounters are pairwise and random: two agents within distance $d$ each move a fraction $\mu \le \tfrac12$ toward the other. Hegselmann–Krause averages over all compatible agents at once.
See: Deffuant–Weisbuch

Q: Why is the mean opinion conserved in the Deffuant–Weisbuch model?
A: Each encounter moves the two agents by equal and opposite amounts, $\pm\mu(x_j - x_i)$, so the pair's sum is unchanged.
See: Deffuant–Weisbuch

Q: Why must distinct Hegselmann–Krause clusters at equilibrium be at least $R$ apart?
A: Otherwise agents in one cluster would still see the other and move toward it, so the configuration would not be stationary.
See: Hegselmann–Krause

Q: In Hegselmann–Krause with many uniformly spread agents, what cluster spacing is observed, and what is proved?
A: About $2.2R$ is observed. Only $\ge R$ is easy. Stability against a small added agent forces $\ge 2R$ for equal-weight clusters, but that typical outcomes are stable is still a conjecture.
See: The 2R conjecture

Q: Why are two equal Hegselmann–Krause clusters at distance $1.5R$ unstable in the Blondel–Hendrickx–Tsitsiklis sense?
A: A tiny agent at the midpoint is within $R$ of both. It pulls each cluster toward the middle, the gap closes, and the clusters merge, however small the added agent.
See: The 2R conjecture

Q: Rule of thumb for the number of final clusters in Deffuant–Weisbuch with uniform opinions on $[0,1]$?
A: About $\lfloor 1/(2d) \rfloor$ (numerical): each cluster absorbs an opinion interval of width about $2d$.
See: Deffuant–Weisbuch

## Quiz

Q: Two equal-weight Hegselmann–Krause clusters sit at distance $1.5R$. This configuration is…
- [ ] not an equilibrium, because clusters must be at least $2R$ apart
- [x] an equilibrium, but not stable to adding a small agent between them
- [ ] a stable equilibrium, because $1.5R > R$
- [ ] not an equilibrium, because the clusters still interact
E: At distance above $R$ the clusters do not see each other, so nothing moves. But a small agent at the midpoint sees both and drags them together, so it is not stable in the BHT sense, which needs $2R$ for equal weights.
See: The 2R conjecture

Q: Deffuant–Weisbuch with $d = 0.1$ and uniform initial opinions on $[0,1]$ typically ends with about how many major clusters?
- [ ] $10$
- [x] $5$
- [ ] $2$
- [ ] $1$
E: The numerical rule is about $\lfloor 1/(2d)\rfloor = 5$. Using $1/d$ forgets that each cluster absorbs opinions from both sides, an interval of width about $2d$.
See: Deffuant–Weisbuch

Q: On a large complete graph with uniform initial opinions on $[0,1]$, simulations show that the confidence bound needed for consensus is…
- [ ] the same for both models, because both are averaging dynamics
- [ ] larger for Hegselmann–Krause, because synchronous updates overshoot
- [x] larger for Deffuant–Weisbuch (about $1/2$) than for Hegselmann–Krause (about $0.2$)
- [ ] $1/2$ for both, by the conservation of the mean
E: The reported thresholds are about $0.2$ for Hegselmann–Krause on the complete graph and $1/2$ for Deffuant–Weisbuch on many graphs. Both are numerical findings, not theorems.
See: Hegselmann–Krause
