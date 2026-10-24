---
title: Wright–Fisher and the Kimura diffusion
tags: [probability, population-genetics, wright-fisher, diffusion-approximation, fixation-probability, coalescent]
created: 2026-10-24
related: [moran-fixation-probability, stochastic-stability, control-of-evolving-populations, bernoulli-binomial-poisson, beta-dirichlet-uniform, hitting-times-and-harmonic-functions, kolmogorov-equations-and-fokker-planck, ito-calculus-and-sdes, branching-process-resistance, pre-existing-resistance, neutral-evolution-debate]
source: "Probability review section (2026-10)"
---

## Article

The Wright–Fisher model is the basic model of **genetic drift**: random sampling of genes in a finite population. Its diffusion limit, with generator $\frac12x(1-x)\partial_x^2$, is the prototype of a degenerate diffusion on a simplex. Fixation probabilities, absorption times and stationary laws all come from one-dimensional ODEs.

### The Wright–Fisher chain

A haploid population has $N$ individuals, each carrying allele $A$ or $a$. Let $X_n$ be the number of $A$ in generation $n$ and $x = X_n/N$. The next generation is formed by $N$ independent draws from the gene pool:
$$
X_{n+1}\mid X_n \sim \operatorname{Bin}\big(N,\ p(x)\big).
$$
- **Neutral:** $p(x) = x$.
- **Selection:** $A$ has relative fitness $1+s$, so $p(x) = \dfrac{(1+s)x}{1+sx}$.
- **Mutation** after selection, $A \to a$ with probability $u$ and $a \to A$ with probability $v$: $p \mapsto p(1-u) + (1-p)v$.

**Convention.** This note uses $N$ gene copies and measures diffusion time in units of $N$ generations. A diploid population of $N$ individuals has $2N$ copies, so replace $N$ by $2N$ throughout. Kimura's classical formulas, with $4Ns$ and $4Nu$, are the diploid versions. In applications $N$ is the effective population size $N_e$.

### Neutral drift

With $p(x) = x$, $(X_n)$ is a bounded martingale, absorbed at $0$ and $N$. Hence:

- **Fixation probability** $= x_0$, by optional stopping. A new mutant fixes with probability $1/N$.
- **Heterozygosity decays geometrically and exactly:** $E[x_{n+1}(1-x_{n+1})\mid x_n] = (1 - \frac1N)\,x_n(1-x_n)$, since $E[x_{n+1}^2\mid x_n] = x_n^2 + x_n(1-x_n)/N$.
- **Molecular clock.** With neutral mutation rate $\mu$ per copy per generation, $N\mu$ new mutants arise per generation and each fixes with probability $1/N$. The substitution rate is $\mu$, **independent of $N$**.

### The diffusion limit

Let $\Delta x = x_{n+1} - x_n$. The first two conditional moments are
$$
E[\Delta x\mid x] = p(x) - x, \qquad \operatorname{Var}[\Delta x\mid x] = \frac{p(x)(1-p(x))}{N},
$$
and $E[(\Delta x)^4\mid x] = O(N^{-2})$. Take weak selection and mutation, $s = \alpha/N$, $u = \beta_u/N$, $v = \beta_v/N$. Then $p(x) - x = sx(1-x) - ux + v(1-x) + O(N^{-2})$. Per unit of time $t = n/N$, multiply both moments by $N$:
$$
b(x) = \alpha x(1-x) + \beta_v(1-x) - \beta_ux, \qquad a(x) = x(1-x).
$$
**Theorem (diffusion approximation; Ethier–Kurtz).** Under this scaling, $x_{\lfloor Nt\rfloor}$ converges in law on $D([0,\infty),[0,1])$ to the diffusion with generator
$$
\mathcal Lf = \tfrac12x(1-x)f'' + b(x)f',
$$
i.e. $dX = b(X)\,dt + \sqrt{X(1-X)}\,dW$. The square-root coefficient is not Lipschitz at $0$ and $1$, but it is $\frac12$-Hölder, so pathwise uniqueness holds (Yamada–Watanabe). The proof is generator convergence on polynomials, which form a core. The operator is **not uniformly elliptic**: it degenerates at the boundary, and the boundary behaviour depends on $b$.

Neutral absorption time: $T(x) = E_x\tau$ solves $\frac12x(1-x)T'' = -1$, $T(0) = T(1) = 0$, so
$$
T(x) = -2\big[x\log x + (1-x)\log(1-x)\big] \ \text{(units of } N \text{ generations)}.
$$
From $x = \frac12$ this is about $1.39N$ generations. Conditioned on fixation, a new mutant takes about $2N$ generations ($4N$ for diploids). For $N = 40$ the exact chain gives $53.7$ and $77.0$ generations, against $55.5$ and $79.0$ from the diffusion.

### Fixation probability with selection

The fixation probability $u(x) = P_x(X_\tau = 1)$ is $\mathcal L$-harmonic: $\mathcal Lu = 0$ with $u(0) = 0$, $u(1) = 1$ (the continuous version of [first-step analysis](#/note/hitting-times-and-harmonic-functions)). In general $u(x) = \int_0^xS'/\int_0^1S'$ with scale density $S'(y) = \exp(-\int^y 2b/a)$. With selection only, $u'' = -2\alpha u'$:
$$
u(x) = \frac{1 - e^{-2Nsx}}{1 - e^{-2Ns}}.
$$
For a single mutant, $x = 1/N$ and $s$ small:
$$
u(1/N) \approx \frac{2s}{1 - e^{-2Ns}} \ \to\ 2s \quad (Ns \gg 1).
$$
This is Haldane's $2s$, which is also the survival probability of a branching process with Poisson$(1+s)$ offspring ([branching processes](#/note/branching-process-resistance)). Deleterious mutants ($s < 0$) fix with probability $\approx 2|s|/(e^{2N|s|} - 1)$, exponentially small in $N|s|$. The **nearly neutral** zone is $N|s| \lesssim 1$, where drift and selection are comparable. Check against the exact chain with $N = 50$, $s = 0.02$: exact $0.0451$, diffusion $0.0454$, and $0.0451$ with $s$ replaced by $\log(1+s)$.

### Comparison with the Moran process

In the [Moran process](#/note/moran-fixation-probability), one birth–death event replaces one individual, and $N$ events make one generation. Per generation the drift is again $sx(1-x)$, but the variance is $2x(1-x)/N$, **twice** Wright–Fisher's. So Moran with $N$ individuals has the genetic drift of Wright–Fisher with $N/2$ copies. Its diffusion gives $u(x) = (1-e^{-Nsx})/(1-e^{-Ns})$ and $u(1/N) \approx s/(1-e^{-Ns})$, matching the exact Moran formula $(1-1/r)/(1-r^{-N})$ with $r = 1+s$. For $N = 50$, $s = 0.02$: Moran $0.0312$ and Wright–Fisher $0.0451$. The general rule is that a beneficial mutant fixes with probability $\approx 2s/\sigma^2$, where $\sigma^2$ is the offspring variance per generation: $1$ for Wright–Fisher (Poisson offspring) and $2$ for Moran.

### Mutation and the beta stationary law

With $\beta_u, \beta_v > 0$ the diffusion is ergodic. The stationary Fokker–Planck equation $(\frac12a\rho)'' - (b\rho)' = 0$ with zero flux gives $(a\rho)'/(a\rho) = 2b/a$, so
$$
\rho(x) \propto e^{2\alpha x}\,x^{2\beta_v - 1}(1-x)^{2\beta_u - 1}.
$$
Without selection this is **Beta$(2Nv,\,2Nu)$** (diploid: Beta$(4Nv, 4Nu)$, Wright's formula), with mean $v/(u+v)$, the deterministic mutation balance. If $2Nv < 1$ and $2Nu < 1$ the density is U-shaped: drift beats mutation, and the population is usually nearly fixed. The same threshold decides the boundary: by comparison with a squared Bessel process, $0$ is hit in finite time iff $2Nv < 1$. Check: for $N = 200$, $u = 0.002$, $v = 0.004$, the exact chain's stationary variance is $0.0657$, against $0.0654$ for Beta$(1.6, 0.8)$.

**Matching other parametrizations.** The [beta and Dirichlet note](#/note/beta-dirichlet-uniform) writes the neutral generator as $\frac12x(1-x)f'' + (u(1-x) - vx)f'$ with stationary law Beta$(2u, 2v)$. Here $u$ is the scaled rate *into* $A$ and $v$ the scaled rate *out of* $A$, so its $(u, v)$ is this note's $(\beta_v, \beta_u) = (Nv, Nu)$, with the same time unit. Both give Beta$(2Nv, 2Nu)$. In the diploid convention with time in $2N$ generations and $\theta = 4N\mu$, the law is Beta$(\theta_{a\to A}, \theta_{A\to a})$; for symmetric mutation it is Beta$(\theta, \theta)$, which is U-shaped iff $\theta < 1$. That note also has the beta facts used here: mean, variance, and conjugacy.

### Moments and the coalescent

The neutral generator maps polynomials to polynomials:
$$
\mathcal Lx^n = \tbinom n2\big(x^{n-1} - x^n\big).
$$
So the eigenvalues are $-\binom n2$, $n = 0,1,2,\dots$, with polynomial eigenfunctions, and the slowest nontrivial mode, rate $1$, is the heterozygosity. The formula also gives a **moment duality**: $E_x[X_t^n] = E_n[x^{K_t}]$, where $K_t$ is a pure death process jumping $k \to k-1$ at rate $\binom k2$. That process is **Kingman's coalescent** (block counting), the genealogy of a sample of $n$ genes run backward in time. "All $n$ sampled genes are $A$" is the event "all their ancestors were $A$". The expected time to the most recent common ancestor of $n$ genes is $2(1 - 1/n)$ time units.

### Applications

- **Neutral theory.** The molecular clock and the $1/N$ fixation baseline underlie neutrality tests and the [neutral-evolution debate](#/note/neutral-evolution-debate) in cancer genomics.
- **Inference.** Allele-frequency spectra and divergence times are fitted with this diffusion and the coalescent.
- **Control.** Steering drug resistance gives an HJB equation with $\mathcal L$ as the controlled generator ([control of evolving populations](#/note/control-of-evolving-populations)).

## Cards

Q: Wright–Fisher, $N$ gene copies: what are $E[\Delta x\mid x]$ and $\operatorname{Var}[\Delta x\mid x]$ for one generation?
A: $E = p(x) - x$ (zero if neutral, $\approx sx(1-x)$ with selection) and $\operatorname{Var} = p(1-p)/N$. Time is rescaled by $N$ generations so that the variance becomes $x(1-x)$ per unit time.
See: The diffusion limit

Q: What is the generator of the Wright–Fisher diffusion with selection $\alpha = Ns$ and mutation $\beta_u = Nu$, $\beta_v = Nv$?
A: $\mathcal Lf = \frac12x(1-x)f'' + [\alpha x(1-x) + \beta_v(1-x) - \beta_ux]f'$, with time in units of $N$ generations ($2N$ for diploids).
See: The diffusion limit

Q: Why does neutral heterozygosity $x(1-x)$ decay at rate exactly $1/N$ per generation?
A: $E[x'^2\mid x] = x^2 + x(1-x)/N$ and $E[x'\mid x] = x$, so $E[x'(1-x')\mid x] = (1 - 1/N)x(1-x)$. In the diffusion, $\mathcal L[x(1-x)] = -x(1-x)$.
See: Neutral drift

Q: Why is the neutral substitution rate equal to the mutation rate $\mu$, whatever $N$ is?
A: $N\mu$ new mutants arise per generation and each fixes with probability $1/N$ (fixation probability equals the initial frequency, since $x_n$ is a martingale), so substitutions occur at rate $N\mu\cdot\frac1N = \mu$.
See: Neutral drift

Q: Fixation probability in the Wright–Fisher diffusion with selection $s$, starting from frequency $x$?
A: $u(x) = (1 - e^{-2Nsx})/(1 - e^{-2Ns})$, the solution of $\frac12x(1-x)u'' + sNx(1-x)u' = 0$, $u(0) = 0$, $u(1) = 1$ ($4Ns$ for diploids).
See: Fixation probability with selection

Q: Why does a beneficial mutant fix with probability $\approx 2s$ in Wright–Fisher but $\approx s$ in Moran?
A: The fixation probability is $\approx 2s/\sigma^2$, with $\sigma^2$ the offspring variance per generation: $1$ for Wright–Fisher's Poisson offspring, $2$ for Moran, whose drift is twice as fast per generation.
See: Comparison with the Moran process

Q: What is the stationary law of the neutral Wright–Fisher diffusion with two-way mutation $u$ ($A \to a$) and $v$ ($a \to A$)?
A: Beta$(2Nv, 2Nu)$ in the haploid convention (Beta$(4Nv, 4Nu)$ for diploids), from zero flux, $(a\rho)' = 2b\rho$. Its mean is $v/(u+v)$.
See: Mutation and the beta stationary law

Q: When is the stationary allele-frequency density U-shaped, and what does that mean?
A: When $2Nv < 1$ and $2Nu < 1$ (haploid scaling): drift is stronger than mutation, and the population is nearly fixed most of the time. Then $0$ and $1$ are also hit in finite time.
See: Mutation and the beta stationary law

Q: What is the moment duality between the neutral Wright–Fisher diffusion and Kingman's coalescent?
A: $\mathcal Lx^n = \binom n2(x^{n-1} - x^n)$, so $E_x[X_t^n] = E_n[x^{K_t}]$, where $K_t$ drops from $k$ to $k-1$ at rate $\binom k2$: $n$ sampled genes are all $A$ iff their $K_t$ ancestors are.
See: Moments and the coalescent

Q: What is the expected absorption time of the neutral Wright–Fisher diffusion from frequency $x$?
A: $T(x) = -2[x\log x + (1-x)\log(1-x)]$ in units of $N$ generations, the solution of $\frac12x(1-x)T'' = -1$ with $T(0) = T(1) = 0$. From $x = 1/2$ it is about $1.39N$ generations.
See: The diffusion limit

## Quiz

Q: Diploid population of $N$ individuals, additive selection coefficient $s$, new mutant at frequency $1/(2N)$, $Ns \gg 1$. Its fixation probability is approximately…
- [x] $2s$
- [ ] $s$
- [ ] $4s$
- [ ] $1/(2N)$
E: With $2N$ copies, $u(x) = (1 - e^{-4Nsx})/(1 - e^{-4Ns})$, and $x = 1/(2N)$ gives $(1 - e^{-2s})/(1 - e^{-4Ns}) \approx 2s$. $s$ is the Moran answer, $4s$ double-counts the factor $2$, and $1/(2N)$ is the neutral baseline.
See: Fixation probability with selection

Q: Neutral Wright–Fisher with $N$ copies and mutation $u = v = 1/(4N)$. The stationary allele frequency is…
- [x] Beta$(1/2, 1/2)$, U-shaped
- [ ] uniform on $[0,1]$
- [ ] Beta$(1/4, 1/4)$
- [ ] concentrated near $1/2$
E: The haploid law is Beta$(2Nv, 2Nu)$ = Beta$(1/2,1/2)$. Uniform needs $2Nu = 2Nv = 1$. Beta$(1/4,1/4)$ forgets the factor $2$ from $(a\rho)' = 2b\rho$.
See: Mutation and the beta stationary law

Q: A Moran population of $N$ individuals has the same genetic drift per generation as a Wright–Fisher population of…
- [x] $N/2$ copies
- [ ] $N$ copies
- [ ] $2N$ copies
- [ ] $N^2$ copies
E: The Moran variance per generation ($N$ events) is $2x(1-x)/N$, against $x(1-x)/N$ for Wright–Fisher, so its effective size is $N/2$.
See: Comparison with the Moran process

Q: What is the slowest decay rate of the neutral Wright–Fisher diffusion (time in units of $N$ generations), and which observable decays at that rate?
- [x] $1$, the heterozygosity $x(1-x)$
- [ ] $1/2$, the mean frequency
- [ ] $0$, since the process converges to the uniform law
- [ ] $3$, the third moment
E: The eigenvalues are $-\binom n2$. Those for $n = 0, 1$ vanish and belong to the conserved harmonic functions $1$ and $x$, and the first decaying mode is $n = 2$, rate $1$: $E[X_t(1-X_t)] = e^{-t}x(1-x)$.
See: Moments and the coalescent
