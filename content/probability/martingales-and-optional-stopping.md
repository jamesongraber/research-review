---
title: Martingales and optional stopping
tags: [martingales, optional-stopping, conditional-expectation, doob-inequalities, gamblers-ruin, risk-neutral-pricing]
created: 2026-10-24
related: [martingale-word-history, hitting-times-and-harmonic-functions, brownian-motion, poisson-process, ito-calculus-and-sdes, black-scholes-and-risk-neutral-pricing, bayesian-credences, moran-fixation-probability, kolmogorov-equations-and-fokker-planck]
source: "Probability review section (2026-10)"
---

## Article

### Conditional expectation

Let $X\in L^1(\Omega,\mathcal F,P)$ and $\mathcal G\subset\mathcal F$ a sub-σ-algebra. $E[X\mid\mathcal G]$ is the a.s. unique $\mathcal G$-measurable integrable $Y$ with $E[Y\mathbf 1_A] = E[X\mathbf 1_A]$ for all $A\in\mathcal G$. It exists by Radon–Nikodym. On $L^2$ it is the **orthogonal projection** onto $L^2(\mathcal G)$, and it is a contraction on every $L^p$, $p\ge1$. Rules: tower property $E[E[X\mid\mathcal G]\mid\mathcal H] = E[X\mid\mathcal H]$ for $\mathcal H\subset\mathcal G$; taking out what is known, $E[ZX\mid\mathcal G] = Z\,E[X\mid\mathcal G]$ for bounded $\mathcal G$-measurable $Z$; conditional Jensen.

### Martingales

Given a filtration $(\mathcal F_t)$, an adapted integrable process $X$ is a **martingale** if $E[X_t\mid\mathcal F_s] = X_s$ for $s\le t$ (submartingale: $\ge$; supermartingale: $\le$). The name comes from a betting system (see [the history of the word](#/note/martingale-word-history)): $X$ is the fortune in a fair game. Examples:
- partial sums of independent mean-zero variables; products of independent mean-one variables;
- **Doob martingales** $E[Z\mid\mathcal F_n]$, e.g. a Bayesian posterior mean (see [Bayesian credences](#/note/bayesian-credences));
- likelihood ratios $dQ|_{\mathcal F_n}/dP|_{\mathcal F_n}$;
- for BM: $B_t$, $B_t^2 - t$, $\exp(\theta B_t - \theta^2t/2)$; for [Poisson](#/note/poisson-process): $N_t - \lambda t$.

The bridge to PDE: for a Markov process with generator $L$, $f(X_t) - f(X_0) - \int_0^t Lf(X_s)\,ds$ is a martingale for $f$ in the domain of $L$. So $f(X_t)$ is a martingale when $Lf = 0$ (**harmonic functions give martingales**), and a supermartingale when $Lf\le0$. Stroock and Varadhan turned this around into a definition: $X$ "solves the martingale problem for $L$". See [Kolmogorov equations](#/note/kolmogorov-equations-and-fokker-planck).

### Optional stopping

A **stopping time** satisfies $\{\tau\le t\}\in\mathcal F_t$ for all $t$. If $X$ is a martingale, the stopped process $X_{\tau\wedge n}$ is a martingale, so $E X_{\tau\wedge n} = E X_0$. Passing to $E X_\tau = E X_0$ needs a hypothesis. **Optional stopping theorem** (discrete time): $E X_\tau = E X_0$ if one of the following holds:
1. $\tau$ is **bounded**;
2. $\tau<\infty$ a.s. and $(X_{\tau\wedge n})_n$ is **uniformly integrable** (e.g. $|X_{\tau\wedge n}|\le K$);
3. $E\tau<\infty$ and the increments are **bounded**: $E[|X_{n+1}-X_n|\mid\mathcal F_n]\le K$.

For a right-continuous martingale in continuous time, (1) and (2) carry over.

**The classic counterexample.** Let $S_n$ be simple symmetric random walk from $0$ and $\tau = \inf\{n: S_n = 1\}$. By recurrence $\tau<\infty$ a.s., yet $S_\tau = 1\ne 0 = E S_0$. All three hypotheses fail: $\tau$ is unbounded; $S_{\tau\wedge n}\le1$ but it is unbounded below and not UI; the increments are bounded but $E\tau = \infty$. The same mechanism defeats the doubling strategy.

### Gambler's ruin by optional stopping

Simple random walk from $x\in\{0,\dots,N\}$, steps $+1$ w.p. $p$ and $-1$ w.p. $q = 1-p$, $\tau$ = first exit time from $\{1,\dots,N-1\}$. Here $E\tau<\infty$ (geometric tails) and the increments are bounded, so (3) applies.
- **Fair case** $p = q = 1/2$: $S_n$ gives $P_x(S_\tau = N) = x/N$, and $S_n^2 - n$ gives $E_x\tau = x(N-x)$.
- **Biased case**: $(q/p)^{S_n}$ is a martingale, so $P_x(S_\tau = N) = \dfrac{(q/p)^x - 1}{(q/p)^N - 1}$, and $S_n - (p-q)n$ gives $E_x\tau = \dfrac{x - N\,P_x(S_\tau = N)}{q-p}$.

These are the solutions of the discrete Dirichlet problems in [hitting times and harmonic functions](#/note/hitting-times-and-harmonic-functions), and the same computation gives [Moran fixation probabilities](#/note/moran-fixation-probability). The Brownian version: for $B$ from $0$ and $\tau$ the exit time of $(-a,b)$, $P(B_\tau = b) = a/(a+b)$ and $E\tau = ab$. And $\exp(\theta B_t - \theta^2t/2)$ stopped at $\tau_a$ is bounded by $e^{\theta a}$, which gives $E e^{-\lambda\tau_a} = e^{-a\sqrt{2\lambda}}$.

### Doob's inequalities

For a nonnegative submartingale $X$ (e.g. $|M|$ for a martingale $M$) and $\lambda>0$:
$$
\lambda\,P\Big(\max_{k\le n}X_k\ge\lambda\Big)\le E\Big[X_n;\ \max_{k\le n}X_k\ge\lambda\Big]\le E X_n, \qquad \Big\|\max_{k\le n}X_k\Big\|_p\le\frac{p}{p-1}\|X_n\|_p\quad(p>1).
$$
The $L^p$ bound fails at $p=1$ (one needs $L\log L$). Example: $E\sup_{s\le t}B_s^2\le4t$. These maximal inequalities are what make the Itô integral a continuous martingale and drive the Picard iteration for SDEs.

### Convergence theorems

- An $L^1$-bounded submartingale ($\sup_n E|X_n|<\infty$) converges **a.s.** to an integrable $X_\infty$ (Doob, by the upcrossing inequality). Nonnegative supermartingales always converge a.s.
- Convergence also holds **in $L^1$** iff $(X_n)$ is UI, iff $X_n = E[X_\infty\mid\mathcal F_n]$ (a closed martingale). For $p>1$, $L^p$-bounded martingales converge a.s. and in $L^p$.
- **Lévy's upward theorem**: $E[Z\mid\mathcal F_n]\to E[Z\mid\mathcal F_\infty]$ a.s. and in $L^1$. Posterior means converge.
- **Counterexample**: $X_n = \prod_{i\le n}\xi_i$ with $\xi_i\in\{0,2\}$ fair coin flips. $E X_n = 1$ for all $n$, but $X_n\to0$ a.s. Likewise $e^{B_t - t/2}\to0$ a.s.

### Brownian martingales

**Lévy's characterization**: a continuous local martingale $M$ with $M_0 = 0$ and $\langle M\rangle_t = t$ (equivalently $M_t^2 - t$ a local martingale) is a Brownian motion. **Dambis–Dubins-Schwarz**: every continuous local martingale is a time-changed BM, $M_t = W_{\langle M\rangle_t}$. **Martingale representation**: every $L^2$ martingale of the Brownian filtration is $M_0 + \int_0^t H_s\,dB_s$ (see [Itô calculus](#/note/ito-calculus-and-sdes)).

### Pricing

In a frictionless market with discounted price $\tilde S_t$, the **fundamental theorem of asset pricing** says that (in a finite market) there is no arbitrage iff there is a probability $Q\sim P$ under which $\tilde S$ is a martingale. In continuous time the condition is "no free lunch with vanishing risk" (Delbaen–Schachermayer). The arbitrage-free price of a payoff $H$ at $T$ is then $E^Q[e^{-rT}H]$, and the market is complete iff $Q$ is unique. Martingale representation supplies the hedge, and [Girsanov](#/note/girsanov-and-hopf-cole) constructs $Q$; see [Black–Scholes](#/note/black-scholes-and-risk-neutral-pricing).

## Cards

Q: What is $E[X\mid\mathcal G]$ on $L^2$?
A: The orthogonal projection of $X$ onto the closed subspace $L^2(\Omega,\mathcal G,P)$.
See: Conditional expectation

Q: Optional stopping with an unbounded $\tau$ but $E\tau<\infty$: what extra hypothesis gives $E X_\tau = E X_0$?
A: Bounded increments: $E[|X_{n+1}-X_n|\mid\mathcal F_n]\le K$. (The other sufficient conditions are $\tau$ bounded, or $X_{\tau\wedge n}$ UI.)
See: Optional stopping

Q: Simple symmetric random walk from 0 stopped at $\tau = \inf\{n:S_n=1\}$: why does $E S_\tau = 1$ not contradict optional stopping?
A: $\tau$ is a.s. finite but unbounded, $E\tau=\infty$, and $S_{\tau\wedge n}$ (bounded above by 1, unbounded below) is not UI. None of the hypotheses holds.
See: Optional stopping

Q: Fair gambler's ruin on $\{0,\dots,N\}$ from $x$: which martingale gives the expected duration $E_x\tau$, and what is it?
A: $S_n^2 - n$, giving $E_x\tau = E_xS_\tau^2 - x^2 = Nx - x^2 = x(N-x)$ (using $P_x(S_\tau = N) = x/N$).
See: Gambler's ruin by optional stopping

Q: Which martingale gives the biased gambler's ruin probability, and what is it?
A: $(q/p)^{S_n}$, giving $P_x(\text{hit }N) = \dfrac{(q/p)^x-1}{(q/p)^N-1}$.
See: Gambler's ruin by optional stopping

Q: For a Markov process with generator $L$, when is $f(X_t)$ a martingale?
A: When $Lf=0$ (and $f$ is in the domain of $L$): $f(X_t) - \int_0^t Lf(X_s)\,ds$ is always a martingale.
See: Martingales

Q: State Doob's $L^p$ maximal inequality. Does it hold for $p=1$?
A: For a nonnegative submartingale and $p>1$, $\|\max_{k\le n}X_k\|_p\le\frac p{p-1}\|X_n\|_p$. It fails for $p=1$.
See: Doob's inequalities

Q: When does a martingale converge in $L^1$, and not just a.s.?
A: Iff it is uniformly integrable, iff it is closed: $X_n = E[X_\infty\mid\mathcal F_n]$.
See: Convergence theorems

Q: State Lévy's characterization of Brownian motion.
A: A continuous local martingale $M$ with $M_0 = 0$ and $\langle M\rangle_t = t$ is a standard BM.
See: Brownian martingales

Q: What does the fundamental theorem of asset pricing say (finite market)?
A: No arbitrage iff there is an equivalent probability $Q$ under which discounted prices are martingales. Prices are $E^Q$ of discounted payoffs.
See: Pricing

## Quiz

Q: A martingale $X$ and a stopping time $\tau$ with $\tau<\infty$ a.s. Which extra hypothesis alone does NOT guarantee $E X_\tau = E X_0$?
- [ ] $\tau\le 100$ a.s.
- [ ] $|X_{\tau\wedge n}|\le K$ for all $n$
- [ ] $E\tau<\infty$ and $|X_{n+1}-X_n|\le K$
- [x] $|X_{n+1}-X_n|\le K$
E: Bounded increments alone is not enough: simple random walk stopped at 1 has bounded increments and $\tau<\infty$ a.s., but $E\tau = \infty$ and $E S_\tau = 1$.
See: Optional stopping

Q: Brownian motion from $0$, $\tau$ = exit time of $(-a,b)$ with $a,b>0$. Then $E\tau$ equals…
- [x] $ab$
- [ ] $ab/(a+b)$
- [ ] $(a+b)^2/4$
- [ ] $\infty$
E: $B_t^2 - t$ stopped at $\tau$ gives $E\tau = E B_\tau^2 = b^2\frac{a}{a+b} + a^2\frac{b}{a+b} = ab$. It is the solution of $\tfrac12u'' = -1$ with zero boundary values, at $0$.
See: Gambler's ruin by optional stopping

Q: $X_n = \prod_{i\le n}\xi_i$ with i.i.d. $\xi_i$ uniform on $\{0,2\}$. Which is true?
- [ ] $X_n\to1$ in $L^1$
- [x] $X_n\to0$ a.s. but not in $L^1$
- [ ] $X_n$ does not converge a.s., since it is not UI
- [ ] $X_n\to0$ in $L^1$ since $X_n\to0$ a.s.
E: $X_n$ is a nonnegative martingale, so it converges a.s. (here to 0), but $E X_n = 1$ for all $n$, so it is not UI and the convergence is not in $L^1$.
See: Convergence theorems

Q: For a nonnegative submartingale, which maximal inequality holds in general?
- [x] $\lambda P(\max_{k\le n}X_k\ge\lambda)\le E X_n$
- [ ] $E\max_{k\le n}X_k\le E X_n$
- [ ] $\|\max_{k\le n}X_k\|_1\le C\|X_n\|_1$ for a universal $C$
- [ ] $\|\max_{k\le n}X_k\|_2\le\|X_n\|_2$
E: The weak-type bound holds; the $L^p$ bound has constant $p/(p-1)$, which is $2$ for $p=2$ and blows up as $p\downarrow1$.
See: Doob's inequalities
