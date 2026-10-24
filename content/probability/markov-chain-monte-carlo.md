---
title: "Markov chain Monte Carlo: Metropolis–Hastings, Gibbs and Langevin"
tags: [markov-chains, mcmc, bayesian-statistics, metropolis-hastings, gibbs-sampling, langevin-dynamics]
created: 2026-10-24
related: [stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, kolmogorov-equations-and-fokker-planck, functional-inequalities-and-convergence-to-equilibrium, score-based-diffusion, polyak-lojasiewicz-inequality, neural-tangent-kernel-and-mean-field, bayesian-credences, exponential-families-and-maximum-entropy, gaussian-distribution]
source: "Probability review section (2026-10)"
---

## Article

MCMC runs the theory of stationary distributions backwards. Given a target $\pi$, design a kernel $P$ that is $\pi$-invariant, irreducible and aperiodic. Then the [ergodic theorem](#/note/stationary-distributions-and-ergodic-theorem) turns one long trajectory into estimates $\frac1n\sum_{k<n}f(X_k) \to \pi(f)$.

### The idea

Typically $\pi = \tilde\pi/Z$ is known only up to its normalizing constant. In Bayesian statistics the target is the posterior $\pi(\theta\mid y) \propto L(y\mid\theta)\,p(\theta)$, where $Z = \int L\,p$ (the evidence) is an intractable high-dimensional integral. MCMC never needs $Z$, only ratios $\pi(y)/\pi(x)$. The price is that the samples are correlated, and their law is $\pi$ only asymptotically.

### Metropolis–Hastings

Choose a proposal kernel $q(x,y)$. From $x$:
1. draw $Y \sim q(x,\cdot)$;
2. accept ($X_{n+1} = Y$) with probability
$$
\alpha(x,y) = \min\Big\{1,\ \frac{\pi(y)\,q(y,x)}{\pi(x)\,q(x,y)}\Big\},
$$
and otherwise stay ($X_{n+1} = x$).

So $P(x,y) = q(x,y)\alpha(x,y)$ for $y \ne x$, and the rejected mass sits on the diagonal. $Z$ cancels in the ratio.

### Why it works: detailed balance

For $x \ne y$,
$$
\pi(x)q(x,y)\alpha(x,y) = \min\{\pi(x)q(x,y),\ \pi(y)q(y,x)\},
$$
which is symmetric in $x,y$. So $P$ satisfies [detailed balance](#/note/stationary-distributions-and-ergodic-theorem/detailed-balance-and-reversibility) and $\pi$ is stationary. Detailed balance gives only invariance. Convergence also needs **irreducibility** (e.g. $q$ irreducible on $\{\pi > 0\}$) and **aperiodicity** (automatic if some proposal is rejected with positive probability). On general state spaces, $\pi$-irreducibility is the relevant notion, and Tierney (1994) gives conditions under which MH converges in total variation from every starting point. Other acceptance rules also give detailed balance, e.g. Barker's $\alpha = \frac{\pi(y)q(y,x)}{\pi(x)q(x,y) + \pi(y)q(y,x)}$. MH's rule accepts as often as possible, and by Peskun's ordering this minimizes the asymptotic variance among such rules. Checked in exact rational arithmetic: MH on $6$ states, with symmetric $\pm1$ and asymmetric ($0.7/0.3$) proposals, leaves $\pi$ invariant and satisfies detailed balance.

### Random-walk Metropolis and optimal scaling

With a symmetric proposal $q(x,y) = q(y-x)$, the acceptance probability is $\min\{1, \pi(y)/\pi(x)\}$: always move uphill, and move downhill with probability equal to the ratio. Step size is a trade-off. Small steps are almost always accepted but explore diffusively, in time of order $1/\text{step}^2$. Large steps are almost always rejected. For product targets in dimension $d$ with proposals $N(x, \ell^2 I/d)$, Roberts, Gelman and Gilks (1997) showed that one coordinate, sped up by a factor $d$, converges to a **Langevin diffusion**. The efficiency is maximized at acceptance rate $\approx 0.234$, and the cost is $O(d)$ steps. For MALA (below) the scale is $d^{-1/3}$ and the optimal acceptance is $\approx 0.574$ (Roberts–Rosenthal 1998). These are theorems for product-like targets and rules of thumb otherwise.

### Gibbs sampling

For $x = (x_1,\dots,x_d)$, update coordinate $i$ by sampling from the full conditional $\pi(x_i\mid x_{-i})$. Each update $K_i$ is an MH step whose proposal is the full conditional, with acceptance probability exactly $1$. In $L^2(\pi)$, $K_if = E_\pi[f\mid x_{-i}]$ is a conditional expectation, i.e. an **orthogonal projection**: self-adjoint and idempotent.
- **Random scan** $\frac1d\sum_iK_i$ is reversible.
- **Systematic scan** $K_1K_2\cdots K_d$ is $\pi$-invariant but in general not reversible (a product of non-commuting projections). The palindromic scan $K_1\cdots K_dK_d\cdots K_1$ is reversible.
- **Irreducibility can fail.** If $\pi$ is uniform on $\{(0,0),(1,1)\}$, no single-coordinate move is possible.

Gibbs sampling is natural for graphical models and for conditionally conjugate hierarchical models. Examples are heat-bath (Glauber) dynamics for the Ising model, image restoration (Geman–Geman 1984, who named the sampler), and data augmentation.

### Example: Gibbs on a correlated Gaussian

Let $(X,Y)$ be standard bivariate normal with correlation $\rho$. Then $X\mid Y = y \sim N(\rho y, 1-\rho^2)$, and symmetrically for $Y$. Under systematic scan,
$$
X_{n+1} = \rho^2X_n + \sqrt{1-\rho^4}\,\varepsilon_{n+1},
$$
an AR(1) with coefficient $\rho^2$. The $x$-chain has spectral gap $1 - \rho^2$ and integrated autocorrelation time $\tau = (1+\rho^2)/(1-\rho^2)$, about $100$ for $\rho = 0.99$. Simulated lag-1 autocorrelations: $0.2506$, $0.8088$ and $0.9798$ for $\rho = 0.5$, $0.9$, $0.99$, against $\rho^2$. Coordinate moves cannot travel along a thin diagonal ridge. The remedies are to reparametrize (rotate) or to update correlated blocks jointly.

### Error, variance and effective sample size

Under a CLT, $\sqrt n\,(\hat f_n - \pi(f)) \Rightarrow N(0,\sigma_f^2)$ with
$$
\sigma_f^2 = \operatorname{Var}_\pi(f)\Big(1 + 2\sum_{k\ge1}\rho_k\Big) = \operatorname{Var}_\pi(f)\,\tau_{\mathrm{int}}(f), \qquad \mathrm{ESS} = n/\tau_{\mathrm{int}},
$$
where $\rho_k$ is the lag-$k$ autocorrelation of $f(X_k)$ under stationarity. Two cases where the CLT holds: finite irreducible chains, via the [Poisson equation](#/note/stationary-distributions-and-ergodic-theorem/the-poisson-equation-and-the-markov-chain-clt); and reversible chains started in stationarity with $\sigma_f^2 < \infty$ (Kipnis–Varadhan 1986). For a reversible $P$ with spectral gap $\gamma$, $\sigma_f^2 = \langle\bar f, (I+P)(I-P)^{-1}\bar f\rangle_\pi$, so
$$
\sigma_f^2 \le \Big(\frac2\gamma - 1\Big)\operatorname{Var}_\pi(f).
$$
**Bias and variance are separate questions.** The mixing time controls the bias after burn-in ($\|\mu P^b - \pi\|_{TV} \le d(b)$), and the gap controls the variance of the averages ([mixing](#/note/mixing-times-and-spectral-gap)).

### Diagnostics, in principle

**No diagnostic computed from the output can prove convergence.** A chain trapped in one mode of a bimodal target looks perfectly stationary, and the escape time grows like $e^{\Delta U/\varepsilon}$ (Arrhenius/Kramers). What practice does instead:
- run several chains from overdispersed starting points and compare them;
- use the Gelman–Rubin $\hat R$, which compares between-chain and within-chain variance. $\hat R \approx 1$ is necessary, not sufficient;
- look at trace plots, and estimate autocorrelations and ESS by batch means or spectral methods;
- discard a burn-in.

Theoretical guarantees come from drift-and-minorization bounds (Rosenthal 1995), from explicit spectral gap or log-Sobolev estimates, or from exact sampling by coupling from the past (Propp–Wilson 1996).

### Langevin dynamics, ULA and MALA

The diffusion analogue of a reversible MH chain is the **overdamped Langevin equation**
$$
dX_t = -\nabla U(X_t)\,dt + \sqrt2\,dW_t, \qquad \pi \propto e^{-U},
$$
for smooth $U$ with $\int e^{-U} < \infty$ (e.g. $\nabla U$ Lipschitz and $U$ confining). Its generator $L = \Delta - \nabla U\cdot\nabla = e^{U}\nabla\cdot(e^{-U}\nabla\,\cdot)$ is **self-adjoint in $L^2(\pi)$** with Dirichlet form $\int|\nabla f|^2\,d\pi$. The Fokker–Planck equation
$$
\partial_t\rho = \nabla\cdot(\rho\nabla U) + \Delta\rho = \nabla\cdot\big(\rho\,\nabla\log(\rho/\pi)\big)
$$
is the Wasserstein gradient flow of $\mathrm{KL}(\rho\,\|\,\pi)$. If $\nabla^2U \ge \kappa I$ with $\kappa > 0$, Bakry–Émery gives a log-Sobolev inequality and $\mathrm{KL}(\rho_t\|\pi) \le e^{-2\kappa t}\mathrm{KL}(\rho_0\|\pi)$ ([functional inequalities](#/note/functional-inequalities-and-convergence-to-equilibrium), [PL](#/note/polyak-lojasiewicz-inequality)).

- **ULA** (unadjusted Langevin, the Euler–Maruyama scheme): $X_{k+1} = X_k - h\nabla U(X_k) + \sqrt{2h}\,\xi_{k+1}$. It is **biased**: its invariant law $\pi_h \ne \pi$, with $O(h)$ error for smooth, strongly log-concave $U$. For $U = x^2/2$, $X_{k+1} = (1-h)X_k + \sqrt{2h}\,\xi$, whose stationary law is $N\big(0, \frac{1}{1 - h/2}\big)$, and it is unstable for $h \ge 2$. Simulated variance $1.331$ at $h = 0.5$ (exact $4/3$).
- **MALA** (Metropolis-adjusted Langevin): use the ULA step as an MH proposal, $q(x,\cdot) = N(x - h\nabla U(x), 2hI)$, and accept or reject. This makes the chain exactly $\pi$-invariant, so the discretization bias disappears. Simulated on $N(0,1)$ with $h = 1$: variance $1.003$, acceptance $0.78$.
- **Relatives**: Hamiltonian Monte Carlo (momentum plus leapfrog plus an MH correction); stochastic-gradient Langevin dynamics, which uses minibatch gradients and decreasing steps; and the annealed Langevin sampling of [score-based diffusion models](#/note/score-based-diffusion).

### Applications

- **Bayesian statistics**: posteriors of hierarchical models, ODE and PDE models calibrated to data (e.g. tumour growth), and model averaging ([credences](#/note/bayesian-credences)).
- **Statistical physics**: Metropolis et al. (1953) introduced the algorithm to compute an equation of state. Ising and lattice gauge simulations followed.
- **Biology**: Bayesian phylogenetics (posteriors over trees) and coalescent-based inference in population genetics.
- **Machine learning and optimization**: Bayesian neural networks, energy-based models, and simulated annealing ($\pi_\beta \propto e^{-\beta U}$ with $\beta_n \to \infty$; convergence to global minima requires logarithmically slow cooling). The mean-field Langevin view of [two-layer networks](#/note/neural-tangent-kernel-and-mean-field) treats training itself as a Langevin dynamics on measures.

## Cards

Q: Write the Metropolis–Hastings acceptance probability.
A: $\alpha(x,y) = \min\Big\{1, \dfrac{\pi(y)q(y,x)}{\pi(x)q(x,y)}\Big\}$. On rejection the chain stays at $x$.
See: Metropolis–Hastings

Q: Why does Metropolis–Hastings never need the normalizing constant of the posterior?
A: $\pi$ enters only through the ratio $\pi(y)/\pi(x)$, in which $Z$ cancels. So the unnormalized likelihood × prior suffices.
See: The idea

Q: One-line proof that Metropolis–Hastings leaves $\pi$ invariant?
A: For $x\ne y$, $\pi(x)q(x,y)\alpha(x,y) = \min\{\pi(x)q(x,y), \pi(y)q(y,x)\}$ is symmetric, which is detailed balance.
See: Why it works: detailed balance

Q: Detailed balance gives $\pi$-invariance. What else does an MH chain need in order to converge to $\pi$?
A: Irreducibility (e.g. a proposal that can reach all of $\{\pi>0\}$) and aperiodicity (automatic if rejections have positive probability). On general spaces, $\pi$-irreducibility and Harris-type conditions.
See: Why it works: detailed balance

Q: Random-walk Metropolis in high dimension $d$ (product targets): optimal proposal scale and acceptance rate?
A: Proposal variance $\ell^2/d$, tuned so that the acceptance rate is $\approx 0.234$. The rescaled dynamics is a Langevin diffusion, and the cost is $O(d)$ steps. For MALA, the scale is $d^{-1/3}$ and the acceptance $\approx 0.574$.
See: Random-walk Metropolis and optimal scaling

Q: Why is a single Gibbs update an orthogonal projection in $L^2(\pi)$?
A: $K_if = E_\pi[f\mid x_{-i}]$: resampling $x_i$ from its full conditional is conditional expectation, which is self-adjoint and idempotent. As an MH step it has acceptance probability $1$.
See: Gibbs sampling

Q: Is systematic-scan Gibbs reversible?
A: In general no. $K_1\cdots K_d$ is $\pi$-invariant, but a product of non-commuting projections is not self-adjoint. Random scan $\frac1d\sum K_i$ and the palindromic scan are reversible.
See: Gibbs sampling

Q: Systematic-scan Gibbs on a bivariate normal with correlation $\rho$: what is the $x$-chain?
A: An AR(1), $X_{n+1} = \rho^2X_n + \sqrt{1-\rho^4}\,\varepsilon$, with spectral gap $1-\rho^2$ and $\tau_{\mathrm{int}} = (1+\rho^2)/(1-\rho^2)$. It is slow for strong correlation.
See: Example: Gibbs on a correlated Gaussian

Q: Asymptotic variance and ESS of an MCMC average, and the spectral-gap bound?
A: $\sigma_f^2 = \operatorname{Var}_\pi(f)(1 + 2\sum_k\rho_k)$ and $\mathrm{ESS} = n/\tau_{\mathrm{int}}$. For reversible $P$ with gap $\gamma$, $\sigma_f^2 \le (2/\gamma - 1)\operatorname{Var}_\pi f$.
See: Error, variance and effective sample size

Q: Why can no output-based diagnostic prove that an MCMC chain has converged?
A: A chain trapped in one mode of a multimodal target looks stationary, and the escape time is exponential in the barrier height. Diagnostics like $\hat R$ can only detect disagreement between chains.
See: Diagnostics, in principle

Q: What is the overdamped Langevin generator, and in what sense is it the continuous analogue of reversible MCMC?
A: $L = \Delta - \nabla U\cdot\nabla$, self-adjoint in $L^2(e^{-U})$ with Dirichlet form $\int|\nabla f|^2\,d\pi$. Its Fokker–Planck equation is the Wasserstein gradient flow of $\mathrm{KL}(\cdot\,\|\,\pi)$.
See: Langevin dynamics, ULA and MALA

Q: ULA with step $h$ on the target $N(0,1)$: what is its stationary law?
A: $N(0, 1/(1-h/2))$. The recursion $X_{k+1} = (1-h)X_k + \sqrt{2h}\xi$ has variance $2h/(1-(1-h)^2)$. The bias is $O(h)$, and the chain is unstable for $h \ge 2$.
See: Langevin dynamics, ULA and MALA

Q: What does MALA fix relative to ULA, and how?
A: The discretization bias. It uses the Langevin step as a Metropolis–Hastings proposal, $N(x - h\nabla U(x), 2hI)$, and the accept/reject step makes the chain exactly $\pi$-invariant.
See: Langevin dynamics, ULA and MALA

## Quiz

Q: With an asymmetric proposal, you use the acceptance probability $\min\{1, \pi(y)/\pi(x)\}$ and forget the ratio $q(y,x)/q(x,y)$. The chain…
- [x] converges, if it is irreducible and aperiodic, to a law that is in general not $\pi$
- [ ] still targets $\pi$, only more slowly
- [ ] targets $\pi$, because detailed balance holds for any acceptance rule
- [ ] rejects every proposal
E: Detailed balance needs $\pi(x)q(x,y)\alpha(x,y)$ to be symmetric. Without the Hastings correction, a proposal biased in one direction pushes the chain that way, and the stationary law is no longer $\pi$.
See: Why it works: detailed balance

Q: Systematic-scan Gibbs on a bivariate normal with correlation $0.9$. The lag-1 autocorrelation of the $x$-chain is…
- [x] $0.81$
- [ ] $0.9$
- [ ] $0.19$
- [ ] $0.95$
E: $X_{n+1} = \rho^2X_n + \text{noise}$, with $\rho^2 = 0.81$ (simulated $0.809$). The spectral gap of the $x$-chain is $0.19$.
See: Example: Gibbs on a correlated Gaussian

Q: The unadjusted Langevin algorithm with step $h = 0.5$ on the target $N(0,1)$ has stationary variance…
- [x] $4/3$
- [ ] $1$
- [ ] $3/4$
- [ ] $2$
E: $1/(1 - h/2) = 4/3$, so ULA overdisperses. Variance $1$ would need the Metropolis correction (MALA), and $2$ is the value at $h = 1$.
See: Langevin dynamics, ULA and MALA

Q: Four chains all report $\hat R \approx 1.00$. This shows that…
- [x] the chains do not visibly disagree, though they may all have missed a mode
- [ ] the chains have converged to $\pi$
- [ ] the posterior is approximately Gaussian
- [ ] the effective sample size is large
E: $\hat R$ compares between-chain and within-chain variance. It is a necessary check, not a proof. If every chain is trapped in the same mode, $\hat R$ looks fine.
See: Diagnostics, in principle
