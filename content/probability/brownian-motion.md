---
title: Brownian motion
tags: [brownian-motion, heat-kernel, path-properties, reflection-principle, diffusion]
created: 2026-10-24
related: [gaussian-distribution, random-walks-on-lattices-and-graphs, martingales-and-optional-stopping, ito-calculus-and-sdes, kolmogorov-equations-and-fokker-planck, feynman-kac-and-dirichlet-problem, ornstein-uhlenbeck-and-gaussian-processes, black-scholes-and-risk-neutral-pricing]
source: "Probability review section (2026-10)"
---

## Article

### Definition and construction

A **standard Brownian motion** on $\mathbb R$ is a process $(B_t)_{t\ge0}$ with $B_0 = 0$, independent increments, $B_t - B_s\sim\mathcal N(0,t-s)$ for $s<t$, and **continuous paths**. Equivalently: a centered Gaussian process with $\mathrm{Cov}(B_s,B_t) = s\wedge t$ and continuous paths. In $\mathbb R^d$, take $d$ independent coordinates. An **$(\mathcal F_t)$-Brownian motion** is adapted, with $B_t - B_s$ independent of $\mathcal F_s$.

Existence is not automatic, because continuity is not a property of finite-dimensional distributions. Three standard routes:
- **Kolmogorov extension plus Kolmogorov–Chentsov.** If $E|X_t - X_s|^\alpha \le C|t-s|^{1+\beta}$, then $X$ has a modification that is locally $\gamma$-Hölder for every $\gamma<\beta/\alpha$. For Brownian increments $E|B_t-B_s|^{2m} = (2m-1)!!\,|t-s|^m$, which gives every $\gamma < (m-1)/2m$, hence every $\gamma<1/2$.
- **Lévy–Ciesielski.** $B_t = \sum_n Z_n \int_0^t h_n$ with $(h_n)$ the Haar basis of $L^2[0,1]$ and $Z_n$ i.i.d. $\mathcal N(0,1)$; the series converges uniformly a.s.
- **Donsker's invariance principle.** Rescaled random walks $n^{-1/2}S_{\lfloor nt\rfloor}$ converge in law in $C[0,1]$ (see [random walks](#/note/random-walks-on-lattices-and-graphs)).

### Invariances

If $B$ is a standard BM, so are: $-B$; $c^{-1/2}B_{ct}$ for $c>0$ (**Brownian scaling**, the probabilistic form of the parabolic scaling $x\sim\sqrt t$); $B_{s+t}-B_s$ (independent of $\mathcal F_s$); and $tB_{1/t}$ (time inversion, extended by $0$ at $t=0$). In $\mathbb R^d$, $UB$ for any orthogonal $U$. Time inversion turns behaviour at $0$ into behaviour at $\infty$.

### Path properties

Almost surely:
- $t\mapsto B_t$ is locally $\gamma$-Hölder for every $\gamma<1/2$ and for no $\gamma\ge1/2$. **Lévy's modulus**: $\limsup_{h\downarrow0}\sup_{t\le1-h}|B_{t+h}-B_t|/\sqrt{2h\log(1/h)} = 1$.
- $B$ is **nowhere differentiable** (Paley–Wiener–Zygmund) and has **infinite total variation** on every interval.
- **Law of the iterated logarithm**: $\limsup_{t\to\infty} B_t/\sqrt{2t\log\log t} = 1$.
- The zero set is closed, unbounded, without isolated points, of Lebesgue measure 0 and Hausdorff dimension $1/2$.
- BM in $\mathbb R^d$ is pointwise recurrent for $d=1$, neighbourhood recurrent but never hits a given point for $d=2$, and transient ($|B_t|\to\infty$) for $d\ge3$.

### Quadratic variation

For partitions $0=t_0<\dots<t_n=t$ with mesh $|\pi|\to0$,
$$
\sum_i (B_{t_{i+1}} - B_{t_i})^2 \longrightarrow t \quad\text{in } L^2,
$$
because the sum has mean $t$ and variance $2\sum_i(\Delta t_i)^2\le 2t|\pi|$. Convergence is almost sure along nested partitions (e.g. dyadic) or when $\sum_n|\pi_n|<\infty$. The supremum over *all* partitions is a.s. infinite, so this is not a $2$-variation in the classical sense. $\langle B\rangle_t = t$ is the single fact behind the Itô correction "$dB^2 = dt$" (see [Itô calculus](#/note/ito-calculus-and-sdes)), and it also explains infinite total variation: a continuous path of finite variation has zero quadratic variation.

### Markov and strong Markov property

For a stopping time $\tau$ with $\tau<\infty$ a.s., the process $(B_{\tau+t}-B_\tau)_{t\ge0}$ is a standard BM independent of $\mathcal F_{\tau}$ (strong Markov property). **Blumenthal's 0–1 law**: every event in $\mathcal F_{0+}$ has probability $0$ or $1$. For example, BM started at $0$ immediately takes both signs and returns to $0$ infinitely often in every $[0,\varepsilon]$.

### Reflection principle

Let $M_t = \max_{s\le t}B_s$ and $a>0$. Reflecting the path after $\tau_a = \inf\{t: B_t = a\}$ (strong Markov plus symmetry) gives, for $b\le a$,
$$
P(M_t\ge a,\ B_t\le b) = P(B_t \ge 2a-b), \qquad P(M_t\ge a) = 2P(B_t\ge a) = P(|B_t|\ge a).
$$
So $M_t \overset{d}{=} |B_t|$ for each fixed $t$. Consequences: $P(\tau_a\le t) = 2P(B_t\ge a)$, the density of $\tau_a$ is $\dfrac{a}{\sqrt{2\pi t^3}}e^{-a^2/2t}$ (the Lévy distribution, a $1/2$-stable law), $\tau_a<\infty$ a.s. but $E\tau_a = \infty$, and $E e^{-\lambda\tau_a} = e^{-a\sqrt{2\lambda}}$. Discretely monitored maxima undershoot $M_t$, which matters in simulation and for barrier options.

### The heat kernel and the generator

The transition density of BM in $\mathbb R^d$ is the **heat kernel**
$$
p_t(x,y) = (2\pi t)^{-d/2}\exp\Big(-\frac{|x-y|^2}{2t}\Big),
$$
which solves $\partial_t p = \tfrac12\Delta_x p = \tfrac12\Delta_y p$. The generator is $\tfrac12\Delta$ (on $C^2_c$, say), so for bounded continuous $f$, $u(t,x) = E_x f(B_t)$ solves $\partial_t u = \tfrac12\Delta u$, $u(0,\cdot) = f$. Note the $\tfrac12$: the physicist's $\partial_t\rho = D\Delta\rho$ is the law of $\sqrt{2D}\,B_t$. Exit problems become elliptic problems: $u(x) = E_x f(B_{\tau_D})$ is harmonic in $D$ with boundary values $f$ (see [Feynman–Kac and the Dirichlet problem](#/note/feynman-kac-and-dirichlet-problem)), and rotation invariance of BM is the mean-value property.

### Applications

- **Physics.** Einstein (1905) derived the diffusion equation for suspended particles and the relation $D = k_BT/(6\pi\eta r)$ (Stokes–Einstein), with mean square displacement $E|X_t - X_0|^2 = 2dDt$ in $\mathbb R^d$. Perrin's measurements of this displacement gave Avogadro's number. The [Langevin/OU model](#/note/ornstein-uhlenbeck-and-gaussian-processes) explains why the displacement is diffusive only on time scales longer than the velocity relaxation time.
- **Finance.** Bachelier (1900) modelled prices by BM. The modern model is geometric BM $S_t = S_0\exp((\mu-\sigma^2/2)t+\sigma B_t)$, which leads to [Black–Scholes](#/note/black-scholes-and-risk-neutral-pricing).
- **Wiener measure** is the reference Gaussian measure on path space for statistical mechanics (path integrals), filtering and [Girsanov](#/note/girsanov-and-hopf-cole).

## Cards

Q: Define standard Brownian motion as a Gaussian process.
A: A centered Gaussian process with $\mathrm{Cov}(B_s,B_t) = s\wedge t$ and continuous paths (so $B_0=0$).
See: Definition and construction

Q: Which Hölder exponents does a Brownian path have?
A: A.s. locally $\gamma$-Hölder for every $\gamma<1/2$ and for no $\gamma\ge1/2$. Lévy's modulus is $\sqrt{2h\log(1/h)}$.
See: Path properties

Q: Why does Kolmogorov–Chentsov give Brownian paths every Hölder exponent $<1/2$?
A: $E|B_t-B_s|^{2m} = c_m|t-s|^m$, so with $\alpha=2m$, $1+\beta = m$ we get every $\gamma<(m-1)/2m$, and $(m-1)/2m\to1/2$.
See: Definition and construction

Q: Why does the quadratic variation $\sum(\Delta B)^2$ converge to $t$ in $L^2$?
A: The sum has mean $\sum\Delta t_i = t$ and variance $2\sum(\Delta t_i)^2\le2t|\pi|\to0$.
See: Quadratic variation

Q: Why must a Brownian path have infinite total variation?
A: A continuous path of finite variation $V$ has $\sum(\Delta x)^2\le V\max|\Delta x|\to0$, but Brownian quadratic variation is $t>0$.
See: Quadratic variation

Q: State the reflection principle for $M_t = \max_{s\le t}B_s$.
A: For $a>0$, $P(M_t\ge a) = 2P(B_t\ge a)$, so $M_t\overset{d}{=}|B_t|$.
See: Reflection principle

Q: Is the hitting time $\tau_a$ of level $a>0$ finite? Integrable?
A: $\tau_a<\infty$ a.s., but $E\tau_a=\infty$. It has density $a(2\pi t^3)^{-1/2}e^{-a^2/2t}$ (tail $\sim t^{-1/2}$) and Laplace transform $e^{-a\sqrt{2\lambda}}$.
See: Reflection principle

Q: Generator and transition density of $d$-dimensional BM?
A: Generator $\tfrac12\Delta$; transition density the heat kernel $(2\pi t)^{-d/2}e^{-|x-y|^2/2t}$, solving $\partial_t p = \tfrac12\Delta p$.
See: The heat kernel and the generator

Q: Which process has density solving $\partial_t\rho = D\Delta\rho$, and what is its mean square displacement in $\mathbb R^d$?
A: $\sqrt{2D}\,B_t$, with $E|X_t-X_0|^2 = 2dDt$.
See: The heat kernel and the generator

## Quiz

Q: For standard BM and $a>0$, $P(\max_{s\le t}B_s\ge a)$ equals…
- [ ] $P(B_t\ge a)$
- [x] $2P(B_t\ge a)$
- [ ] $2P(B_t\ge 2a)$
- [ ] $P(B_t \ge a)^2$
E: Paths that reach $a$ and end below $a$ are in bijection with those ending above $a$ (reflect after $\tau_a$), so the probability doubles.
See: Reflection principle

Q: Which statement about Brownian paths is FALSE?
- [ ] They are a.s. $0.49$-Hölder on $[0,1]$
- [ ] They have a.s. infinite variation on every interval
- [x] They are a.s. differentiable at Lebesgue-almost every $t$
- [ ] Their zero set a.s. has Hausdorff dimension $1/2$
E: Brownian paths are a.s. nowhere differentiable (Paley–Wiener–Zygmund). "Differentiable a.e." holds for monotone or BV functions, which Brownian paths are not.
See: Path properties

Q: The density of $X_t = \sigma B_t$ solves…
- [ ] $\partial_t\rho = \sigma^2\Delta\rho$
- [x] $\partial_t\rho = \tfrac12\sigma^2\Delta\rho$
- [ ] $\partial_t\rho = \tfrac12\sigma\Delta\rho$
- [ ] $\partial_t\rho = 2\sigma^2\Delta\rho$
E: The generator of BM is $\tfrac12\Delta$, so $\sigma B$ has generator $\tfrac12\sigma^2\Delta$. A diffusion coefficient $D$ corresponds to $\sigma = \sqrt{2D}$.
See: The heat kernel and the generator

Q: For $d$-dimensional BM, which is correct?
- [ ] It is recurrent in every dimension
- [ ] It hits every point in $d=2$
- [x] It is neighbourhood recurrent in $d=2$ and transient in $d\ge3$
- [ ] It is transient in $d\ge2$
E: As for Pólya's random walk, $d=2$ is critical: BM returns to every ball infinitely often but a.s. never hits a fixed point other than its start.
See: Path properties
