---
title: Lévy processes and jumps
tags: [levy-processes, levy-khintchine, stable-processes, fractional-laplacian, nonlocal-operators, jump-diffusions]
created: 2026-10-24
related: [poisson-process, brownian-motion, heavy-tailed-and-stable-laws, generating-functions-and-characteristic-functions, kolmogorov-equations-and-fokker-planck, feynman-kac-and-dirichlet-problem, black-scholes-and-risk-neutral-pricing, ornstein-uhlenbeck-and-gaussian-processes]
source: "Probability review section (2026-10)"
---

## Article

### Definition

A **Lévy process** in $\mathbb R^d$ is a process with $X_0 = 0$, independent and stationary increments, and stochastic continuity ($X_s\to X_t$ in probability as $s\to t$). It then has a càdlàg version, which we always take. Brownian motion with drift and the [Poisson process](#/note/poisson-process) are the two basic examples. Stochastic continuity rules out jumps at fixed times; jumps happen at random times. The law of $X_1$ is **infinitely divisible**, and conversely every infinitely divisible law is the law of $X_1$ for a unique Lévy process.

### Lévy–Khintchine formula

$E\,e^{i\xi\cdot X_t} = e^{t\psi(\xi)}$, with the **characteristic exponent**
$$
\psi(\xi) = i\,b\cdot\xi - \tfrac12\,\xi\cdot A\xi + \int_{\mathbb R^d\setminus\{0\}}\big(e^{i\xi\cdot y} - 1 - i\,\xi\cdot y\,\mathbf 1_{|y|<1}\big)\,\nu(dy),
$$
where $b\in\mathbb R^d$, $A$ is symmetric positive semidefinite, and the **Lévy measure** $\nu$ satisfies $\nu(\{0\}) = 0$ and $\int\min(1,|y|^2)\,\nu(dy)<\infty$. The **triplet** $(b,A,\nu)$ is unique, and any such triplet occurs. The integrability condition is exactly what makes the integrand, which is $O(|y|^2)$ near $0$ and bounded at infinity, integrable. The cutoff $\mathbf 1_{|y|<1}$ is a convention: changing it changes $b$.

### Lévy–Itô decomposition

The jumps $\Delta X_s = X_s - X_{s-}$ form a [Poisson random measure](#/note/poisson-process/compound-inhomogeneous-and-random-measures) $N$ on $[0,\infty)\times\mathbb R^d$ with intensity $dt\otimes\nu$. With $\tilde N = N - dt\otimes\nu$,
$$
X_t = bt + A^{1/2}W_t + \int_{|y|\ge1}y\,N([0,t],dy) + \int_{|y|<1}y\,\tilde N([0,t],dy),
$$
with the four pieces independent: a drift, a Brownian motion, a **compound Poisson** process of big jumps (rate $\nu(|y|\ge1)<\infty$), and an $L^2$ martingale of compensated small jumps. Small jumps may be infinitely many, and then they are summable only after compensation. Consequences:
- $\nu(\mathbb R^d)<\infty$ iff jumps are a.s. finitely many on bounded intervals (then $X$ is a BM with drift plus a compound Poisson process);
- $X$ has paths of finite variation iff $A = 0$ and $\int\min(1,|y|)\,\nu(dy)<\infty$;
- $E|X_t|^p<\infty$ iff $\int_{|y|\ge1}|y|^p\,\nu(dy)<\infty$. Moments are governed by the big jumps alone.

A **subordinator** is a nondecreasing Lévy process: $E e^{-\lambda T_t} = e^{-t\phi(\lambda)}$ with $\phi(\lambda) = \beta\lambda + \int_0^\infty(1-e^{-\lambda y})\,\nu(dy)$, $\beta\ge0$, $\int\min(1,y)\,\nu<\infty$. Example: the [Brownian hitting times](#/note/brownian-motion/reflection-principle) $a\mapsto\tau_a$ form a $\tfrac12$-stable subordinator with $\phi(\lambda) = \sqrt{2\lambda}$.

### Generator: an integro-differential operator

For $f\in C^2_c$ (or Schwartz),
$$
Lf(x) = b\cdot\nabla f(x) + \tfrac12A:D^2f(x) + \int\big[f(x+y) - f(x) - y\cdot\nabla f(x)\,\mathbf 1_{|y|<1}\big]\,\nu(dy).
$$
Since $L\,e^{i\xi\cdot x} = \psi(\xi)\,e^{i\xi\cdot x}$, $L$ is the **Fourier multiplier with symbol $\psi$**, translation invariant and nonlocal as soon as $\nu\ne0$. For a [compound Poisson](#/note/poisson-process) process the integral term is the bounded operator $\lambda\int[f(x+y)-f(x)]\,\mu(dy)$. Courrège's theorem runs this backwards: an operator on $C_c^\infty$ that satisfies the positive maximum principle has this form, with $x$-dependent coefficients. So "Markov generator" means "integro-differential operator of Lévy type". Densities solve the forward equation $\partial_t\rho = L^*\rho$, with $L^*$ the operator of the triplet $(-b,A,\nu(-dy))$, as in [Kolmogorov equations](#/note/kolmogorov-equations-and-fokker-planck).

### α-stable processes and the fractional Laplacian

For $0<\alpha<2$, the **rotationally symmetric α-stable process** has $\psi(\xi) = -|\xi|^\alpha$, so $E e^{i\xi\cdot X_t} = e^{-t|\xi|^\alpha}$. Its triplet is $(0, 0, C_{d,\alpha}|y|^{-d-\alpha}dy)$, and its generator is minus the **fractional Laplacian**:
$$
(-\Delta)^{\alpha/2}f(x) = C_{d,\alpha}\,\mathrm{P.V.}\!\int_{\mathbb R^d}\frac{f(x) - f(x+y)}{|y|^{d+\alpha}}\,dy, \qquad C_{d,\alpha} = \frac{2^\alpha\,\Gamma\big(\frac{d+\alpha}2\big)}{\pi^{d/2}\,|\Gamma(-\frac\alpha2)|}.
$$
(For $d=1$, $\alpha=1$, $C = 1/\pi$: the Cauchy process, with density $\frac{t}{\pi(t^2+x^2)}$.) Properties:
- **self-similarity**: $X_{ct}\overset d= c^{1/\alpha}X_t$, so spread grows like $t^{1/\alpha}$, faster than diffusive;
- **heavy tails**: $P(|X_1|>r)\sim c\,r^{-\alpha}$, so $E|X_1|^p<\infty$ iff $p<\alpha$ (no variance; no mean if $\alpha\le1$). See [heavy-tailed and stable laws](#/note/heavy-tailed-and-stable-laws);
- **heat kernel** $p_t(x)\asymp\min\big(t^{-d/\alpha},\ t|x|^{-d-\alpha}\big)$: a polynomial tail, not a Gaussian one;
- **subordination**: if $W$ is a BM with generator $\Delta$ and $T$ an independent $\tfrac\alpha2$-stable subordinator with $\phi(\lambda) = \lambda^{\alpha/2}$, then $W_{T_t}$ is this process. Analytically, $(-\Delta)^{s}f = \frac{1}{|\Gamma(-s)|}\int_0^\infty(f - e^{t\Delta}f)\,t^{-1-s}\,dt$ for $0<s<1$.

At $\alpha = 2$, $e^{-t|\xi|^2}$ is BM with **variance $2t$**, i.e. generator $\Delta$, not $\tfrac12\Delta$. The Dirichlet problem for $(-\Delta)^{\alpha/2}$ on a domain $D$ needs data on all of $\mathbb R^d\setminus D$, not just on $\partial D$, because the process exits by jumping and lands anywhere outside: $u(x) = E_x g(X_{\tau_D})$.

### Applications

- **Jump models in finance.** Merton's (1976) jump-diffusion adds compound Poisson jumps with Gaussian sizes to log-prices. Variance gamma, CGMY and Kou's double-exponential model are other Lévy log-prices. They produce volatility smiles and skews, and option prices solve a partial **integro**-differential equation. The market is incomplete: the equivalent martingale measure is not unique.
- **Insurance.** The Cramér–Lundberg surplus $u + ct - \sum_{i\le N_t}Y_i$ is a Lévy process. Ruin probabilities come from its exponential martingale.
- **Anomalous diffusion.** Lévy flights (α-stable jumps) give superdiffusion with spread $t^{1/\alpha}$, and their densities solve the fractional heat equation $\partial_tu = -(-\Delta)^{\alpha/2}u$. Continuous-time random walks with heavy-tailed waiting times give subdiffusion and fractional time derivatives instead. Gaussian anomalous diffusion is [fractional BM](#/note/ornstein-uhlenbeck-and-gaussian-processes/gaussian-processes). Lévy-flight foraging in ecology is a contested hypothesis.

## Cards

Q: Write the Lévy–Khintchine exponent $\psi$ and the condition on the Lévy measure.
A: $\psi(\xi) = ib\cdot\xi - \tfrac12\xi\cdot A\xi + \int(e^{i\xi\cdot y}-1-i\xi\cdot y\mathbf 1_{|y|<1})\,\nu(dy)$, with $\nu(\{0\})=0$ and $\int\min(1,|y|^2)\,\nu(dy)<\infty$.
See: Lévy–Khintchine formula

Q: Why does the Lévy measure need $\int\min(1,|y|^2)\,d\nu<\infty$ and not $\int\min(1,|y|)\,d\nu<\infty$?
A: After compensation, $e^{i\xi y}-1-i\xi y = O(|y|^2)$ near $0$, so small jumps need only be square-summable. Only finite-variation processes need $\int\min(1,|y|)\,d\nu<\infty$.
See: Lévy–Khintchine formula

Q: State the Lévy–Itô decomposition.
A: $X_t = bt + A^{1/2}W_t + {}$ (compound Poisson of jumps $|y|\ge1$) ${}+{}$ (compensated sum of jumps $|y|<1$), with the four parts independent and the jumps a Poisson random measure of intensity $dt\otimes\nu$.
See: Lévy–Itô decomposition

Q: What decides whether a Lévy process has a finite $p$-th moment?
A: Only the big jumps: $E|X_t|^p<\infty$ iff $\int_{|y|\ge1}|y|^p\,\nu(dy)<\infty$.
See: Lévy–Itô decomposition

Q: What is the generator of a Lévy process with triplet $(b,A,\nu)$?
A: $Lf = b\cdot\nabla f + \tfrac12A:D^2f + \int[f(x+y)-f(x)-y\cdot\nabla f(x)\mathbf 1_{|y|<1}]\,\nu(dy)$: the Fourier multiplier with symbol $\psi$.
See: Generator: an integro-differential operator

Q: Lévy measure and generator of the symmetric α-stable process with $E e^{i\xi X_t} = e^{-t|\xi|^\alpha}$?
A: $\nu(dy) = C_{d,\alpha}|y|^{-d-\alpha}dy$, and the generator is $-(-\Delta)^{\alpha/2}$.
See: α-stable processes and the fractional Laplacian

Q: Which moments does a symmetric α-stable law ($0<\alpha<2$) have?
A: $E|X|^p<\infty$ iff $p<\alpha$: never a variance, and no mean when $\alpha\le1$. Tails decay like $r^{-\alpha}$.
See: α-stable processes and the fractional Laplacian

Q: Why does the Dirichlet problem for the fractional Laplacian need exterior data on $\mathbb R^d\setminus D$?
A: The α-stable process leaves $D$ by a jump and lands anywhere outside, so $u(x) = E_xg(X_{\tau_D})$ uses $g$ on the whole complement.
See: α-stable processes and the fractional Laplacian

Q: How is the α-stable process obtained from Brownian motion by subordination?
A: Run a BM with generator $\Delta$ at an independent $\tfrac\alpha2$-stable subordinator: $W_{T_t}$, with $E e^{-\lambda T_t} = e^{-t\lambda^{\alpha/2}}$.
See: α-stable processes and the fractional Laplacian

## Quiz

Q: Which Lévy process has paths of finite variation?
- [ ] Brownian motion with drift
- [ ] Symmetric 1.5-stable process
- [x] Symmetric 0.5-stable process
- [ ] Any Lévy process with $A = 0$
E: Finite variation iff $A=0$ and $\int\min(1,|y|)\,d\nu<\infty$. For $\nu\propto|y|^{-1-\alpha}$ this holds iff $\alpha<1$. $A=0$ alone is not enough.
See: Lévy–Itô decomposition

Q: The process with $E e^{i\xi X_t} = e^{-t\xi^2}$ is…
- [ ] standard BM
- [x] BM with variance $2t$, generator $\partial_x^2$
- [ ] BM with variance $t/2$
- [ ] a 2-stable process with infinite variance
E: $e^{-t\xi^2} = e^{-\frac12(2t)\xi^2}$. So the "α = 2" end of the stable family is $\sqrt2B$, with generator $\Delta$, which matches the normalization $-(-\Delta)^{\alpha/2}$.
See: α-stable processes and the fractional Laplacian

Q: For the symmetric α-stable process in $\mathbb R^d$, the transition density decays in $|x|$ like…
- [ ] $e^{-|x|^2/4t}$
- [ ] $e^{-|x|^\alpha/t}$
- [x] $t\,|x|^{-d-\alpha}$
- [ ] $|x|^{-\alpha}$
E: For large $|x|$, $p_t(x)\asymp t|x|^{-d-\alpha}$: a single big jump, at rate $\nu(dy)\propto|y|^{-d-\alpha}$ during time $t$. The $r^{-\alpha}$ is the tail of the distribution function, not the density.
See: α-stable processes and the fractional Laplacian

Q: A Lévy process has finite Lévy measure $\nu$, $A = 0$ and $b = 0$. Then it is…
- [x] a compound Poisson process (up to the drift $-\int_{|y|<1}y\,\nu(dy)$ from the cutoff convention)
- [ ] a Poisson process
- [ ] a process with infinitely many jumps in every interval
- [ ] necessarily a pure-jump martingale
E: With $\nu$ finite there are finitely many jumps, at rate $\nu(\mathbb R^d)$, and the compensator of the small jumps is a finite drift. With integrable jumps it is a martingale iff its mean $t\int_{|y|\ge1}y\,\nu(dy)$ vanishes.
See: Lévy–Itô decomposition
