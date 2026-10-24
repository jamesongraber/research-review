---
title: Generating functions and characteristic functions
tags: [probability, generating-functions, characteristic-functions, cumulants, branching-processes, weak-convergence]
created: 2026-10-24
related: [bernoulli-binomial-poisson, geometric-negative-binomial, heavy-tailed-and-stable-laws, laws-of-large-numbers-and-clt, large-deviations-cramer-sanov, branching-process-resistance, pre-existing-resistance, continuous-time-markov-chains, selection-mutation-hamilton-jacobi]
source: "Probability review section (2026-10)"
---

## Article

Transforms turn independent sums into products, random sums into compositions, and weak convergence into pointwise convergence. For branching processes they turn a Markov chain on $\mathbb N$ into iteration of a single function, and in continuous time into a first-order PDE.

### The four transforms

| | definition | defined for | what it gives |
|---|---|---|---|
| pgf | $G(z) = \mathbb Ez^X$, $X\in\mathbb N$ | $\lvert z\rvert\le1$ | $\mathbb P(X=k) = G^{(k)}(0)/k!$; $G^{(k)}(1^-) = \mathbb E[X(X-1)\cdots(X-k+1)]$ |
| mgf | $M(s) = \mathbb Ee^{sX}$ | an interval containing $0$ (maybe only $\{0\}$) | $M^{(k)}(0) = \mathbb EX^k$ if $0$ is interior |
| cf | $\varphi(t) = \mathbb Ee^{itX}$ | all $t\in\mathbb R$ | $\varphi^{(k)}(0) = i^k\mathbb EX^k$ if $\mathbb E\lvert X\rvert^k<\infty$ |
| cgf | $K(s) = \log M(s)$ | where $M<\infty$ | cumulants $\kappa_n = K^{(n)}(0)$ |

The cf always exists, satisfies $\lvert\varphi\rvert\le1$, is uniformly continuous and positive definite, and $\varphi(-t) = \overline{\varphi(t)}$. $K$ is convex (by Hölder) and strictly convex unless $X$ is a.s. constant. The cumulants are $\kappa_1 = \mathbb EX$, $\kappa_2 = \operatorname{Var}X$, $\kappa_3 = \mathbb E(X-\mu)^3$ and $\kappa_4 = \mathbb E(X-\mu)^4-3\sigma^4$. They **add** over independent sums and scale as $\kappa_n(cX) = c^n\kappa_n(X)$. The Gaussian is the law whose cumulants vanish beyond order $2$, and the Poisson the law whose cumulants are all equal.

**Sums and random sums.** For independent $X$ and $Y$, $G_{X+Y} = G_XG_Y$, and likewise for $M$ and $\varphi$. If $S = \sum_{i=1}^NY_i$ with $N$ independent of the i.i.d. $Y_i$, then
$$
G_S = G_N\circ G_Y \quad(\text{or } \varphi_S = G_N\circ\varphi_Y),\qquad \mathbb ES = \mathbb EN\,\mathbb EY,\quad \operatorname{Var}S = \mathbb EN\operatorname{Var}Y+\operatorname{Var}N\,(\mathbb EY)^2.
$$
For example, $N\sim\mathrm{Poi}(\lambda)$ and $Y\sim\mathrm{Bernoulli}(p)$ give $e^{\lambda(1-p+pz-1)}$, which is [Poisson thinning](#/note/bernoulli-binomial-poisson/thinning-and-colouring).

### Uniqueness and inversion

- **The cf determines the law.** Lévy's inversion formula: for continuity points $a<b$ of the law $\mu$,
$$
\mu(a,b] = \lim_{T\to\infty}\frac1{2\pi}\int_{-T}^T\frac{e^{-ita}-e^{-itb}}{it}\varphi(t)\,dt.
$$
  If $\varphi\in L^1$, $X$ has the bounded continuous density $f(x) = \frac1{2\pi}\int e^{-itx}\varphi(t)\,dt$.
- **An mgf finite on $(-\varepsilon,\varepsilon)$ determines the law**, and then the moments determine it too. Moments alone can fail: the lognormal shares its moment sequence with other laws. Carleman's condition $\sum_n m_{2n}^{-1/(2n)} = \infty$ is sufficient for moment determinacy.
- **Bochner**: $\varphi$ is a cf iff it is positive definite, continuous, and $\varphi(0) = 1$. **Pólya's criterion** (sufficient): if $\varphi$ is real, even, continuous, convex on $(0,\infty)$, $\varphi(0) = 1$ and $\varphi(t)\to0$, then it is a cf.
- **Example.** $e^{-\lvert t\rvert^\alpha}$ is a cf iff $0<\alpha\le2$ (the [stable laws](#/note/heavy-tailed-and-stable-laws/stable-laws)). For $\alpha>2$, $\varphi''(0) = 0$ would force $\mathbb EX^2 = 0$, so $X = 0$ and $\varphi\equiv1$, a contradiction.

### Lévy's continuity theorem

$X_n\to X$ in distribution iff $\varphi_n(t)\to\varphi_X(t)$ for every $t$. Moreover, if $\varphi_n\to\psi$ pointwise and $\psi$ is **continuous at $0$**, then $\psi$ is the cf of some $X$ and $X_n\to X$ in distribution. Continuity at $0$ is exactly tightness: $X_n\sim N(0,n)$ has $\varphi_n\to\mathbf 1_{\{t=0\}}$, and the mass escapes to infinity.

Analogues: $\mathbb N$-valued $X_n\to X$ iff $G_n(z)\to G(z)$ for all $z\in[0,1)$. Convergence of mgfs on a neighbourhood of $0$ to an mgf implies convergence in law (Curtiss).

One-line proofs:
- **CLT**: for mean $0$ and variance $1$, $\varphi(t) = 1-\frac{t^2}2+o(t^2)$, so $\varphi(t/\sqrt n)^n\to e^{-t^2/2}$ ([CLT](#/note/laws-of-large-numbers-and-clt)).
- **Law of rare events**: $(1+p_n(z-1))^n\to e^{\lambda(z-1)}$.
- **Large deviations**: the Legendre transform $K^*$ of the cgf is Cramér's rate function ([large deviations](#/note/large-deviations-cramer-sanov)).

### Galton–Watson: iterating the pgf

Let $Z_0 = 1$ and $Z_{n+1} = \sum_{i=1}^{Z_n}\xi_{n,i}$, with i.i.d. offspring numbers of pgf $f$, mean $m = f'(1)$ and variance $\sigma^2$. By the random-sum rule,
$$
\mathbb E z^{Z_n} = f_n(z) = \underbrace{f\circ\cdots\circ f}_{n}(z),
\qquad \mathbb EZ_n = m^n,\qquad \operatorname{Var}Z_n = \begin{cases}\sigma^2m^{n-1}\frac{m^n-1}{m-1}, & m\ne1,\\ n\sigma^2, & m=1.\end{cases}
$$
The **extinction probability** $q = \lim_nf_n(0)$ is the **smallest fixed point of $f$ in $[0,1]$**. If $\mathbb P(\xi = 1)<1$, then $q = 1$ iff $m\le1$. The picture: $f$ is convex on $[0,1]$ with $f(1) = 1$ and slope $m$ at $1$. In the supercritical case, $W_n = Z_n/m^n$ is a nonnegative martingale converging a.s. to some $W$, and **Kesten–Stigum**: $\mathbb P(W>0) = 1-q$ iff $\mathbb E[\xi\log\xi]<\infty$; otherwise $W = 0$ a.s. (Checked: Poisson(2) offspring give $q = 0.2032$, and simulation matches the variance formula.)

### Continuous time: branching as a first-order PDE

In a **Markov branching process**, each individual lives an $\mathrm{Exp}(a)$ time and is then replaced by $k$ offspring with probability $p_k$, independently of everything else. Let $u(z) = a\big(\sum_kp_kz^k - z\big)$ and $F(t,z) = \mathbb E[z^{Z_t}\mid Z_0 = 1]$. Then:
- **backward equation** (condition on the first event): $\partial_tF = u(F)$, an ODE in $t$ for each $z$;
- **forward equation** (sum the master equation against $z^n$): $\partial_tF = u(z)\,\partial_zF$, a linear transport PDE;
- $F(0,z) = z$ and $F(t+s,\cdot) = F(t,F(s,\cdot))$. So $F(t,\cdot) = \Phi_t$, the flow of $\dot z = u(z)$, and the transport PDE is solved by its own characteristics. From $Z_0 = k$ the pgf is $F^k$.

The extinction probability is the smallest zero of $u$ in $[0,1]$. For the linear birth–death process, $u(z) = bz^2-(b+d)z+d = (z-1)(bz-d)$, whose zeros $1$ and $d/b$ give extinction probability $\min(1,d/b)$. The closed-form $F$ was checked to satisfy both equations to $10^{-11}$, with $F(t,0)\to d/b$. Multitype processes with mutation give coupled systems, and time-dependent rates (drug schedules) make the characteristics non-autonomous ([branching and resistance](#/note/branching-process-resistance/generating-functions-are-a-first-order-pde)).

### Applications

- **Surnames.** Watson and Galton (1875) posed the extinction-of-families problem. Their solution erred in concluding that every family dies out, and the criticality theorem above corrects it.
- **Epidemics.** $R_0 = m$, and $1-q$ is the probability that one case starts a major outbreak. Overdispersed (NB) offspring lower it sharply at fixed $R_0$ ([superspreading](#/note/geometric-negative-binomial/applications)).
- **Cancer.** A new resistant cell with birth rate $b>d$ escapes extinction with probability $1-d/b$, the factor that multiplies mutation rates in resistance-risk formulas ([pre-existing resistance](#/note/pre-existing-resistance)).
- **Statistics and physics.** Edgeworth expansions correct the CLT by $\kappa_3$, $\kappa_4$. In statistical mechanics the cgf is the free energy.

## Cards

Q: In a Galton–Watson process with offspring pgf $f$, what is the pgf of $Z_n$, and what is $\mathbb EZ_n$?
A: The $n$-fold composition $f\circ\cdots\circ f$, and $\mathbb EZ_n = m^n$ with $m = f'(1)$.
See: Galton–Watson: iterating the pgf

Q: How is the Galton–Watson extinction probability characterized, and when is it $1$?
A: It is the smallest fixed point of $f$ in $[0,1]$. Excluding $\mathbb P(\xi=1) = 1$, it is $1$ iff $m\le1$, by convexity of $f$ with $f(1) = 1$.
See: Galton–Watson: iterating the pgf

Q: What is the Kesten–Stigum condition?
A: For supercritical Galton–Watson, $Z_n/m^n\to W$ with $\mathbb P(W>0) = 1-q$ iff $\mathbb E[\xi\log\xi]<\infty$. Otherwise $W = 0$ a.s.
See: Galton–Watson: iterating the pgf

Q: Markov branching process with $u(z) = a(\sum p_kz^k - z)$: what are the backward and forward equations for $F(t,z) = \mathbb E_1z^{Z_t}$?
A: Backward: $\partial_tF = u(F)$. Forward: $\partial_tF = u(z)\partial_zF$, a first-order linear PDE whose characteristic flow is $\dot z = u(z)$.
See: Continuous time: branching as a first-order PDE

Q: Linear birth–death with rates $b>d$: extinction probability from one individual, read off from $u$?
A: $u(z) = (z-1)(bz-d)$, whose smallest zero in $[0,1]$ is $d/b$.
See: Continuous time: branching as a first-order PDE

Q: In Lévy's continuity theorem, why must the limit $\psi$ be continuous at $0$?
A: Continuity at $0$ is tightness. Without it mass can escape: $N(0,n)$ has $\varphi_n\to\mathbf 1_{\{t=0\}}$, which is not a cf.
See: Lévy's continuity theorem

Q: Why is $e^{-t^4}$ not a characteristic function?
A: Its second derivative at $0$ vanishes, which would force $\mathbb EX^2 = 0$, hence $X = 0$ and $\varphi\equiv1$. In general $e^{-\lvert t\rvert^\alpha}$ is a cf iff $\alpha\le2$.
See: Uniqueness and inversion

Q: Do moments determine a law? Do mgfs?
A: An mgf finite near $0$ does, and then so do the moments. Moments alone need not: the lognormal is moment-indeterminate. Carleman's condition is a sufficient criterion.
See: Uniqueness and inversion

Q: $S = \sum_{i=1}^NY_i$ with $N$ independent of i.i.d. $Y_i$: what are the pgf and the variance of $S$?
A: $G_S = G_N\circ G_Y$, and $\operatorname{Var}S = \mathbb EN\operatorname{Var}Y+\operatorname{Var}N(\mathbb EY)^2$.
See: The four transforms

Q: Fourth cumulant in terms of central moments, and the key property of cumulants?
A: $\kappa_4 = \mathbb E(X-\mu)^4-3\sigma^4$. Cumulants add over independent summands and scale as $c^n$.
See: The four transforms

## Quiz

Q: The offspring pgf is $f(z) = \frac14+\frac14z+\frac12z^2$. The extinction probability is…
- [x] $1/2$
- [ ] $1$
- [ ] $1/4$
- [ ] $4/5$
E: $m = \frac14+1 = 1.25>1$, so $q<1$. The fixed points solve $2z^2-3z+1 = 0$, giving $z = 1/2$ and $1$, and $q$ is the smaller one. $1/4 = f(0)$ is only the probability of extinction in the first generation, and $1/m = 0.8$ is not a formula for $q$.
See: Galton–Watson: iterating the pgf

Q: A linear birth–death process with birth rate $3$ and death rate $1$ starts from one individual. Its extinction probability is…
- [x] $1/3$
- [ ] $1/4$
- [ ] $2/3$
- [ ] $0$
E: It is $d/b$, the other zero of $u(z) = (z-1)(3z-1)$. $1/4 = d/(b+d)$ is the probability that the *first* event is a death.
See: Continuous time: branching as a first-order PDE

Q: Which of these is a characteristic function?
- [x] $e^{-\lvert t\rvert}$
- [ ] $e^{-t^4}$
- [ ] $\mathbf 1_{\{t=0\}}$
- [ ] $2-e^{-t^2}$
E: $e^{-\lvert t\rvert}$ is the Cauchy cf. $e^{-t^4}$ fails the second-moment argument, the indicator is not continuous, and $2-e^{-t^2}$ exceeds $1$ in modulus.
See: Uniqueness and inversion

Q: $N\sim\mathrm{Poi}(\lambda)$ and, independently, $Y_i\sim\mathrm{Bernoulli}(p)$ i.i.d. Then $\sum_{i=1}^NY_i$ is…
- [x] $\mathrm{Poi}(\lambda p)$
- [ ] $\mathrm{Bin}(\lambda,p)$
- [ ] negative binomial
- [ ] $\mathrm{Poi}(\lambda)$ scaled by $p$
E: $G_N(G_Y(z)) = e^{\lambda(1-p+pz-1)} = e^{\lambda p(z-1)}$. This is Poisson thinning.
See: The four transforms
