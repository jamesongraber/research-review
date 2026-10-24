---
title: Kolmogorov equations and Fokker–Planck
tags: [diffusions, generators, kolmogorov-equations, fokker-planck, invariant-measures, langevin-dynamics, duality]
created: 2026-10-24
related: [ito-calculus-and-sdes, continuous-time-markov-chains, ornstein-uhlenbeck-and-gaussian-processes, feynman-kac-and-dirichlet-problem, functional-inequalities-and-convergence-to-equilibrium, mckean-vlasov-and-propagation-of-chaos, markov-chain-monte-carlo, wright-fisher-and-kimura-diffusion, score-based-diffusion, discounted-stationary-mfg, adaptive-learning-e-stability]
source: "Probability review section (2026-10)"
---

## Article

The dictionary of this chapter. A diffusion is a Markov semigroup, its generator is a second-order operator, expectations of functions of the path solve the **backward** equation in the starting point, and the law solves the **forward** (Fokker–Planck) equation. The two are adjoint. The discrete-state version is in [continuous-time Markov chains](#/note/continuous-time-markov-chains): $P' = QP$ (backward) and $p' = pQ$ (master equation).

### Setting and the generator

Let $b:\mathbb R^d\to\mathbb R^d$ and $\sigma:\mathbb R^d\to\mathbb R^{d\times m}$ be globally Lipschitz and $W$ an $m$-dimensional Brownian motion. Then $dX_t = b(X_t)\,dt + \sigma(X_t)\,dW_t$, $X_0 = x$, has a unique strong solution with $E\sup_{t\le T}|X_t|^p < \infty$ for every $p$, and $X$ is a strong Markov Feller process ([Itô calculus and SDEs](#/note/ito-calculus-and-sdes)). With $a = \sigma\sigma^\top$ the **generator** is
$$
Lf = b\cdot\nabla f + \tfrac12\, a : \nabla^2 f = \sum_i b_i\,\partial_i f + \tfrac12\sum_{i,j} a_{ij}\,\partial_{ij} f .
$$
By Itô's formula, $M^f_t = f(X_t) - f(X_0) - \int_0^t Lf(X_s)\,ds$ is a martingale for $f \in C^2_c$. Stroock and Varadhan turned this into a definition: a law on path space under which every $M^f$ is a martingale solves the **martingale problem** for $L$. It is well posed (unique in law) for instance when $a$ is bounded, continuous and uniformly elliptic and $b$ is bounded measurable. The semigroup $P_tf(x) = E_x f(X_t)$ satisfies $\frac{d}{dt}P_tf = LP_tf = P_tLf$ for nice $f$.

### The backward equation

$u(t,x) = E_x f(X_t)$ solves $\partial_t u = Lu$, $u(0,\cdot) = f$. The operator acts on the **starting point** $x$. In terminal-value form, $v(t,x) = E[f(X_T)\mid X_t = x]$ solves $\partial_t v + Lv = 0$, $v(T,\cdot) = f$, integrated backward from $T$, exactly like an HJB equation with no control. How regular $u$ is depends on the hypotheses:

- **Smooth coefficients.** If $b, \sigma$ have bounded derivatives up to order 2 and $f \in C^2_b$, the flow $x \mapsto X^x_t$ is twice differentiable (in $L^p$) and $u \in C^{1,2}$ is a classical solution.
- **Uniform ellipticity.** If $\xi^\top a\,\xi \ge \lambda|\xi|^2$ with $\lambda > 0$ and $a, b$ are bounded and Hölder, $L$ has a fundamental solution $p(t,x,y)$ (parametrix and Schauder theory). Then $X_t$ has density $p(t,x,\cdot)$, and $u = \int p(t,x,y)f(y)\,dy$ is $C^{1,2}$ on $(0,\infty)\times\mathbb R^d$ even for bounded measurable $f$.
- **Degenerate, Lipschitz coefficients.** If $b,\sigma$ are only Lipschitz and $f$ is bounded and uniformly continuous, $u$ is continuous and is the unique bounded **viscosity solution**.

**Representation implies uniqueness.** If $v \in C^{1,2}((0,T]\times\mathbb R^d)\cap C([0,T]\times\mathbb R^d)$ solves $\partial_tv = Lv$, $v(0)=f$, and has polynomial growth, then $s\mapsto v(t-s, X_s)$ is a local martingale by Itô. Polynomial growth and the moment bounds make it a true martingale on $[0,t]$, and comparing $s = 0$ with $s = t$ gives $v(t,x) = E_xf(X_t)$. Some growth class is necessary: Tychonoff's example is a nonzero solution of the heat equation with zero initial data.

### The forward equation

Let $\mu_t$ be the law of $X_t$. Taking expectations in Itô's formula, $\frac{d}{dt}\int f\,d\mu_t = \int Lf\,d\mu_t$ for $f\in C^\infty_c$. That is, $\partial_t\mu = L^*\mu$ in the sense of distributions:
$$
\partial_t \mu = -\nabla\cdot(b\,\mu) + \tfrac12\sum_{i,j}\partial_{ij}(a_{ij}\,\mu).
$$
This **Fokker–Planck** (forward Kolmogorov) equation holds with no regularity of $\mu_t$. A density exists under uniform ellipticity, or under Hörmander's bracket condition (hypoelliptic case, e.g. kinetic Langevin below). The transition density $p(t,x,y)$ solves the backward equation in $(t,x)$ and the forward equation in $(t,y)$.

Uniqueness of measure-valued solutions is the delicate direction. The **superposition principle** (Figalli 2008 for bounded coefficients, Trevisan 2016 under integrability) says that every narrowly continuous probability solution with $\int_0^T\!\int(|b| + |a|)\,d\mu_t\,dt < \infty$ is the flow of marginals of some solution of the martingale problem. So well-posedness of the martingale problem implies uniqueness for Fokker–Planck in that class.

### Duality

The two equations are adjoint:
$$
\langle \mu_t, f\rangle = \langle \mu_0, P_t f\rangle, \quad\text{i.e. } \mu_t = \mu_0P_t .
$$
More generally, if $v$ solves $\partial_s v + Lv = 0$ on $[0,T]$, then $\frac{d}{ds}\int v(s,\cdot)\,d\mu_s = \int(\partial_s v + Lv)\,d\mu_s = 0$. This is the Holmgren-type uniqueness argument: two solutions of Fokker–Planck with the same $\mu_0$ give the same $\int f\,d\mu_T$ for every $f$ whose backward problem has a solution that can be used as a test function. In a mean field game the HJB equation runs backward and the Fokker–Planck equation forward. The linearized MFG system is an adjoint pair of this type, and the [Lasry–Lions monotonicity computation](#/note/discounted-stationary-mfg/the-lasry-lions-computation-with-a-discount) is this duality applied to $\frac{d}{dt}\int (u - u')\,d(m - m')$.

### Invariant measures

A probability $\pi$ is **invariant** if $\pi P_t = \pi$ for all $t$. Then $\int Lf\,d\pi = 0$ for all $f \in C^\infty_c$, i.e. $L^*\pi = 0$ weakly. Conversely, infinitesimal invariance implies invariance when the martingale problem is well posed (Echeverría's theorem).

- **Existence (Has'minskii).** If there is a $C^2$ function $\varphi \to \infty$ at infinity with $L\varphi \le -1$ outside a compact set, the time averages $\frac1t\int_0^t P_s(x,\cdot)\,ds$ are tight, and any limit point is invariant (Krylov–Bogoliubov).
- **Uniqueness and convergence.** If in addition $a$ is uniformly elliptic on compacts, the semigroup is strong Feller and irreducible, so $\pi$ is unique and $P_t(x,\cdot) \to \pi$ in total variation.
- **Example.** For OU, $dX = -\theta X\,dt + \sigma\,dW$, $\pi = \mathcal N\big(0, \sigma^2/(2\theta)\big)$ ([Ornstein–Uhlenbeck](#/note/ornstein-uhlenbeck-and-gaussian-processes)).

$\pi$ is **reversible** if $L$ is symmetric on $L^2(\pi)$. For $dX = b\,dt + \sqrt2\,dW$ and $\pi = e^{-V}$: since $\Delta\pi = -\nabla\cdot(\pi\nabla V)$, one has $L^*\pi = -\nabla\cdot\big((b + \nabla V)\pi\big)$. So $\pi$ is invariant iff $b = -\nabla V + \gamma$ with $\nabla\cdot(\gamma\,e^{-V}) = 0$, and reversible iff $\gamma = 0$. Adding such a divergence-free $\gamma$ keeps the target and can speed up convergence, a trick used in sampling.

### Langevin dynamics and Gibbs measures

**Overdamped Langevin:** $dX = -\nabla V(X)\,dt + \sqrt 2\,dW$, with $V\in C^2$ and $Z = \int e^{-V} < \infty$. A sufficient condition for non-explosion is $x\cdot\nabla V(x) \ge -C(1+|x|^2)$, since then $L|x|^2 \le 2d + 2C(1+|x|^2)$. The generator is
$$
Lf = \Delta f - \nabla V\cdot\nabla f = e^{V}\,\nabla\cdot\big(e^{-V}\nabla f\big),
\qquad \int g\,Lf\,d\pi = -\int \nabla f\cdot\nabla g\,d\pi,
$$
so $L$ is symmetric and nonpositive on $L^2(\pi)$ with $\pi = e^{-V}/Z$, the **Gibbs measure**. Fokker–Planck takes the form
$$
\partial_t\rho = \Delta\rho + \nabla\cdot(\rho\nabla V) = \nabla\cdot\Big(\rho\,\nabla\log\frac{\rho}{\pi}\Big),
$$
and the relative density $h_t = \rho_t/\pi$ solves $\partial_t h = Lh$: for a reversible diffusion, the forward equation written relative to $\pi$ is the backward equation. At temperature $\varepsilon$, $dX = -\nabla V\,dt + \sqrt{2\varepsilon}\,dW$ has $\pi_\varepsilon \propto e^{-V/\varepsilon}$. With noise $dW$ (no $\sqrt2$) the stationary law is $e^{-2V}$. Compare the constant-gain learning density $e^{-2U/(\kappa\sigma^2)}$ in [adaptive learning](#/note/adaptive-learning-e-stability/what-the-shocks-do).

**Kinetic (underdamped) Langevin:** $dX = P\,dt$, $dP = -\nabla V(X)\,dt - \gamma P\,dt + \sqrt{2\gamma}\,dW$. The invariant law is $e^{-V(x) - |p|^2/2}$: the Hamiltonian part preserves it, and the OU part in $p$ preserves the Gaussian in $p$. Noise acts only on $p$, so the generator is hypoelliptic rather than elliptic. The process is not reversible (only up to the momentum flip $p\mapsto -p$), and its convergence is proved by hypocoercivity (Villani).

### Applications

- **Sampling.** The unadjusted Langevin algorithm $x_{k+1} = x_k - h\nabla V(x_k) + \sqrt{2h}\,\xi_k$ is Euler–Maruyama for Langevin. Its invariant law is biased by $O(h)$, and MALA removes the bias with a Metropolis step ([MCMC](#/note/markov-chain-monte-carlo)). Rates come from [functional inequalities](#/note/functional-inequalities-and-convergence-to-equilibrium).
- **Generative models.** In [score-based diffusion](#/note/score-based-diffusion) the forward noising is an OU process, $p_t$ solves Fokker–Planck, and the probability-flow ODE is Fokker–Planck rewritten as a continuity equation.
- **Physics and chemistry.** The Smoluchowski equation for a Brownian particle in a potential is Fokker–Planck for overdamped Langevin with $\varepsilon = k_BT$, and its stationary law is the Boltzmann distribution. Exit rates over barriers are in [Feynman–Kac and the Dirichlet problem](#/note/feynman-kac-and-dirichlet-problem).
- **Population genetics.** Kimura's fixation probabilities solve the backward equation of $\tfrac12 x(1-x)\partial_{xx}$, and the allele-frequency density solves the forward one ([Wright–Fisher](#/note/wright-fisher-and-kimura-diffusion)).

## Cards

Q: What is the generator of $dX = b(X)\,dt + \sigma(X)\,dW$?
A: $Lf = b\cdot\nabla f + \tfrac12\operatorname{tr}\big(\sigma\sigma^\top\nabla^2 f\big)$, i.e. $\sum_i b_i\partial_i f + \tfrac12\sum_{ij}a_{ij}\partial_{ij}f$ with $a = \sigma\sigma^\top$.
See: Setting and the generator

Q: What PDE does $u(t,x) = E_x f(X_t)$ solve, and in what sense is it "backward"?
A: $\partial_t u = Lu$, $u(0) = f$, with $L$ acting on the starting point $x$. In terminal form $v(t,x) = E[f(X_T)\mid X_t = x]$ solves $\partial_t v + Lv = 0$, $v(T) = f$, run backward from $T$ like an HJB equation.
See: The backward equation

Q: Why must a classical solution of $\partial_t v = Lv$, $v(0) = f$, with polynomial growth equal $E_xf(X_t)$?
A: By Itô, $s\mapsto v(t-s,X_s)$ is a local martingale. Polynomial growth plus moment bounds make it a true martingale, so its values at $s=0$ and $s=t$ have equal expectations. Without a growth class this fails (Tychonoff's nonzero solution of the heat equation with zero data).
See: The backward equation

Q: When is $E_x f(X_t)$ a classical solution for merely bounded measurable $f$, and what is it when the diffusion is degenerate?
A: Classical for $t>0$ if $a$ is uniformly elliptic with bounded Hölder coefficients (there is a smooth fundamental solution). With only Lipschitz, possibly degenerate coefficients and $f$ bounded uniformly continuous, it is the unique bounded viscosity solution.
See: The backward equation

Q: Write the Fokker–Planck equation for the law of $dX = b\,dt + \sigma\,dW$. Why does it hold with no regularity of the law?
A: $\partial_t\mu = -\nabla\cdot(b\mu) + \tfrac12\sum_{ij}\partial_{ij}(a_{ij}\mu)$. It is the statement $\frac{d}{dt}\int f\,d\mu_t = \int Lf\,d\mu_t$ for test functions $f$, which follows from Itô's formula by taking expectations, so it holds in the sense of distributions.
See: The forward equation

Q: State the duality between the backward and forward equations in one line.
A: $\langle\mu_t, f\rangle = \langle\mu_0, P_tf\rangle$. Equivalently, if $\partial_s v + Lv = 0$, then $s\mapsto\int v(s,\cdot)\,d\mu_s$ is constant. In MFG this is the HJB/Fokker–Planck adjoint pair behind the Lasry–Lions computation.
See: Duality

Q: For $dX = b\,dt + \sqrt2\,dW$, which drifts leave $\pi\propto e^{-V}$ invariant, and which make it reversible?
A: Invariant iff $b = -\nabla V + \gamma$ with $\nabla\cdot(\gamma e^{-V}) = 0$. Reversible iff $\gamma = 0$, i.e. a gradient drift.
See: Invariant measures

Q: What Lyapunov condition gives existence of an invariant probability for a diffusion?
A: Has'minskii: a $C^2$ function $\varphi\to\infty$ with $L\varphi \le -1$ outside a compact set. It makes the time averages of $P_t(x,\cdot)$ tight, and their limit points are invariant (Krylov–Bogoliubov).
See: Invariant measures

Q: Why is overdamped Langevin $dX = -\nabla V\,dt + \sqrt2\,dW$ reversible with respect to $e^{-V}$?
A: $Lf = e^{V}\nabla\cdot(e^{-V}\nabla f)$, so $\int g\,Lf\,d\pi = -\int\nabla f\cdot\nabla g\,d\pi$, which is symmetric in $f,g$.
See: Langevin dynamics and Gibbs measures

Q: For a reversible diffusion with invariant law $\pi$, what equation does the relative density $h_t = \rho_t/\pi$ solve?
A: The backward equation $\partial_t h = Lh$. For Langevin, $\partial_t\rho = \nabla\cdot(\rho\nabla\log(\rho/\pi))$ becomes $\partial_t h = \Delta h - \nabla V\cdot\nabla h$.
See: Langevin dynamics and Gibbs measures

Q: What is the invariant law of kinetic Langevin $dX = P\,dt$, $dP = -\nabla V\,dt - \gamma P\,dt + \sqrt{2\gamma}\,dW$, and why is its analysis harder?
A: $e^{-V(x) - |p|^2/2}$. Noise acts only on $p$, so the generator is hypoelliptic, not elliptic, and the process is not reversible. Convergence needs hypocoercivity.
See: Langevin dynamics and Gibbs measures

## Quiz

Q: What is the stationary law of $dX = -\nabla V(X)\,dt + dW$ (unit noise, no $\sqrt2$)?
- [ ] $\propto e^{-V}$
- [ ] $\propto e^{-V/2}$
- [x] $\propto e^{-2V}$
- [ ] none, because the process is not reversible
E: The noise is $\sqrt{2\varepsilon}\,dW$ with $\varepsilon = \tfrac12$, so $\pi \propto e^{-V/\varepsilon} = e^{-2V}$. The process is reversible, since the drift is a gradient and the noise is isotropic.
See: Langevin dynamics and Gibbs measures

Q: Which equation does the law of $dX = b(X)\,dt + \sigma(X)\,dW$ satisfy, with $a = \sigma\sigma^\top$ not constant?
- [x] $\partial_t\mu = -\nabla\cdot(b\mu) + \tfrac12\sum_{ij}\partial_{ij}(a_{ij}\mu)$
- [ ] $\partial_t\mu = \nabla\cdot(b\mu) + \tfrac12\sum_{ij}\partial_{ij}(a_{ij}\mu)$
- [ ] $\partial_t\mu = b\cdot\nabla\mu + \tfrac12\sum_{ij}a_{ij}\partial_{ij}\mu$
- [ ] $\partial_t\mu = -\nabla\cdot(b\mu) + \tfrac12\nabla\cdot(a\nabla\mu)$
E: The forward operator is the formal adjoint $L^*$. The third option is the backward operator $L$. The last one differs from the correct one by $\tfrac12\nabla\cdot\big((\nabla\cdot a)\mu\big)$ when $a$ depends on $x$.
See: The forward equation

Q: A probability $\pi$ is invariant for the diffusion with generator $L$ (well-posed martingale problem) iff…
- [x] $\int Lf\,d\pi = 0$ for all $f\in C_c^\infty$
- [ ] $L\pi = 0$
- [ ] $L$ is symmetric on $L^2(\pi)$
- [ ] $\int f\,Lf\,d\pi \le 0$ for all $f\in C_c^\infty$
E: Invariance is $L^*\pi = 0$, and the converse direction is Echeverría's theorem. Symmetry is reversibility, which is sufficient but not necessary (add a divergence-free drift). The last condition only says $L$ is dissipative in $L^2(\pi)$.
See: Invariant measures

Q: Which extra hypothesis makes a classical solution of $\partial_t v = \tfrac12\Delta v$, $v(0) = f$, equal to $E f(x + W_t)$?
- [ ] $f$ bounded
- [ ] $v$ continuous up to $t = 0$
- [x] $v$ of polynomial growth in $x$, uniformly in $t$
- [ ] $f$ smooth with compact support
E: The growth bound turns the local martingale $v(t-s, x+W_s)$ into a martingale. Tychonoff's example is a nonzero solution with zero data, so no condition on $f$ alone can be enough.
See: The backward equation
