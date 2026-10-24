---
title: Large deviations, Cramér and Sanov
tags: [probability, large-deviations, legendre-transform, relative-entropy, hamilton-jacobi, hopf-cole, freidlin-wentzell]
created: 2026-10-24
related: [laws-of-large-numbers-and-clt, concentration-inequalities, exponential-families-and-maximum-entropy, generating-functions-and-characteristic-functions, girsanov-and-hopf-cole, adaptive-learning-e-stability, stochastic-stability, selection-mutation-hamilton-jacobi, glioma-reaction-diffusion-personalisation, hj-wasserstein-applications]
source: "Probability review section (2026-10)"
---

## Article

The LLN says $P(\bar X_n \in A) \to 0$ when $A$ stays away from the mean. Large deviations says how fast: **exponentially, with a rate given by a convex variational problem**. For a PDE reader, the rate function is a Lagrangian, the log-mgf is the Hamiltonian, and the theory is the vanishing-viscosity limit of a log-transformed linear equation.

### Large deviation principles

A family $(Y_n)$ in a Polish space satisfies an **LDP with speed $n$ and rate function $I$** if $I:\mathcal X \to [0,\infty]$ is lower semicontinuous and
$$
\limsup_n \tfrac1n\log P(Y_n \in F) \le -\inf_F I \ \ (F \text{ closed}), \qquad \liminf_n \tfrac1n\log P(Y_n \in G) \ge -\inf_G I \ \ (G \text{ open}).
$$
$I$ is **good** if its sublevel sets are compact. Informally, $P(Y_n \approx y) \approx e^{-nI(y)}$, and a rare event happens in the cheapest way, at the minimizer of $I$ over the event.

### Cramér's theorem

Let $X_i$ be i.i.d. in $\mathbb R^d$ with log-mgf $\Lambda(\lambda) = \log Ee^{\langle\lambda,X_1\rangle} \in (-\infty,\infty]$, and let
$$
\Lambda^*(x) = \sup_{\lambda}\big(\langle\lambda,x\rangle - \Lambda(\lambda)\big)
$$
be its Legendre–Fenchel transform. Then $\bar X_n$ satisfies an LDP with rate $\Lambda^*$. In $d = 1$ this needs no hypothesis at all. In $\mathbb R^d$ it holds when $0$ is in the interior of $\{\Lambda < \infty\}$, and then $\Lambda^*$ is a good convex rate function. Always $\Lambda^* \ge 0$, with $\Lambda^*(EX_1) = 0$ when the mean exists. In $d = 1$ the upper bound is non-asymptotic: $P(\bar X_n \ge x) \le e^{-n\Lambda^*(x)}$ for $x \ge EX_1$, which is the [Chernoff bound](#/note/concentration-inequalities).

| law | $\Lambda(\lambda)$ | $\Lambda^*(x)$ |
|---|---|---|
| $N(\mu,\sigma^2)$ | $\mu\lambda + \sigma^2\lambda^2/2$ | $(x-\mu)^2/(2\sigma^2)$ |
| Bernoulli$(p)$ | $\log(1 - p + pe^\lambda)$ | $x\log\frac xp + (1-x)\log\frac{1-x}{1-p}$, $x \in [0,1]$ |
| Poisson$(\theta)$ | $\theta(e^\lambda - 1)$ | $x\log\frac x\theta - x + \theta$, $x \ge 0$ |
| Exp$(1)$ | $-\log(1-\lambda)$, $\lambda < 1$ | $x - 1 - \log x$, $x > 0$ |

Only the Gaussian rate is quadratic. Near the mean every $\Lambda^*$ is $\approx (x-\mu)^2/(2\sigma^2)$, matching the CLT, but the tails differ. Example: $100$ fair coins give at least $70$ heads with probability $3.9\times10^{-5}$. The Chernoff bound $e^{-100\Lambda^*(0.7)}$, with $\Lambda^*(0.7) = 0.0823$, gives $2.7\times10^{-4}$. The exponent is right and the missing factor is the polynomial prefactor of order $n^{-1/2}$ (Bahadur–Rao).

**Heavy tails.** If $\Lambda(\lambda) = \infty$ for every $\lambda > 0$ (e.g. lognormal or Pareto steps), then $\Lambda^*(x) = 0$ for all $x \ge EX_1$: the decay of $P(\bar X_n \ge x)$ is subexponential, and the deviation is typically produced by **one big jump**, not by many small ones.

### Exponential tilting

The lower bound comes from a change of measure. For $x$ in the interior of the range of $\nabla\Lambda$, choose $\lambda_x$ with $\nabla\Lambda(\lambda_x) = x$ and define the **tilted law** $d\mu_{\lambda}(y) = e^{\langle\lambda,y\rangle - \Lambda(\lambda)}d\mu(y)$. Under $\mu_{\lambda_x}$ the mean is $x$, so $\{\bar X_n \approx x\}$ is typical. The likelihood ratio on that event is about $e^{-n(\langle\lambda_x,x\rangle - \Lambda(\lambda_x))} = e^{-n\Lambda^*(x)}$. The same picture gives the **Gibbs conditioning principle**: conditioned on $\bar X_n \ge x$ (for $x > EX_1$), $X_1$ converges in law to $\mu_{\lambda_x}$. In finance and physics language, conditioning on a rare average is equivalent to an exponential (Esscher, Boltzmann) reweighting. Tilted proposals are also the standard importance-sampling scheme for rare events.

### Sanov's theorem

Let $X_i$ be i.i.d. $\mu$ on a Polish space $E$ and let $L_n = \frac1n\sum_{i\le n}\delta_{X_i}$. Then $L_n$ satisfies an LDP in $\mathcal P(E)$ (weak topology) with the good rate function
$$
H(\nu\mid\mu) = \int\log\frac{d\nu}{d\mu}\,d\nu \quad (\nu \ll \mu), \qquad +\infty \text{ otherwise}.
$$
For a finite alphabet this is counting: $P(L_n = \nu) = e^{-nH(\nu\mid\mu) + O(\log n)}$ for each type $\nu$. In statistics this is the error exponent of hypothesis testing. Data from $\mu$ look as though they came from $\nu$ with probability $\approx e^{-nH(\nu\mid\mu)}$ (Stein's lemma).

### Contraction principle and Varadhan's lemma

**Contraction.** If $Y_n$ satisfies an LDP with good rate $I$ and $f$ is continuous, then $f(Y_n)$ satisfies an LDP with good rate $J(z) = \inf\{I(y) : f(y) = z\}$. Applied to Sanov with $f(\nu) = \int y\,d\nu$ (continuous for bounded $X$):
$$
\Lambda^*(x) = \inf\Big\{H(\nu\mid\mu) : \int y\,\nu(dy) = x\Big\},
$$
and the minimizer is the tilted law $\mu_{\lambda_x}$. This is the maximum-entropy duality of [exponential families](#/note/exponential-families-and-maximum-entropy).

**Varadhan's lemma.** If $Y_n$ satisfies an LDP with good rate $I$ and $\varphi$ is continuous and bounded above, then
$$
\lim_n\tfrac1n\log Ee^{n\varphi(Y_n)} = \sup_y\big(\varphi(y) - I(y)\big).
$$
This is Laplace's method in infinite dimensions. With $Y_n = L_n$ and $\varphi(\nu) = \int f\,d\nu$ for bounded continuous $f$, it gives back the Gibbs–Donsker–Varadhan formula $\log\int e^f d\mu = \sup_\nu\big(\int f\,d\nu - H(\nu\mid\mu)\big)$.

### The Hamilton–Jacobi equation behind Cramér

**Brownian case (Hopf–Cole).** Let $u^\varepsilon$ solve $\partial_tu^\varepsilon = \frac\varepsilon2\Delta u^\varepsilon$ with $u^\varepsilon(0,\cdot) = e^{f/\varepsilon}$, so that $u^\varepsilon(t,x) = Ee^{f(x + \sqrt\varepsilon W_t)/\varepsilon}$. Then $\varphi^\varepsilon = \varepsilon\log u^\varepsilon$ solves
$$
\partial_t\varphi^\varepsilon = \tfrac12|\nabla\varphi^\varepsilon|^2 + \tfrac\varepsilon2\Delta\varphi^\varepsilon.
$$
As $\varepsilon \to 0$ (for $f$ bounded and Lipschitz), $\varphi^\varepsilon$ converges to the viscosity solution of $\partial_t\varphi = \frac12|\nabla\varphi|^2$, given by the Hopf–Lax formula $\varphi(t,x) = \sup_y\big(f(y) - |y-x|^2/(2t)\big)$. Varadhan's lemma gives the same answer from the probability side, since $\sqrt\varepsilon W_t$ has rate $|y|^2/(2t)$.

**General steps.** Replace Brownian motion by the walk $Y^\varepsilon_t = \varepsilon S_{t/\varepsilon}$ with steps of log-mgf $\Lambda$ (finite everywhere), and set $\varphi^\varepsilon(t,x) = \varepsilon\log Ee^{f(x + Y^\varepsilon_t)/\varepsilon}$. Conditioning on the first step gives the exact recursion
$$
\frac{\varphi^\varepsilon(t+\varepsilon,x) - \varphi^\varepsilon(t,x)}{\varepsilon} = \log E\exp\Big(\frac{\varphi^\varepsilon(t,x+\varepsilon X) - \varphi^\varepsilon(t,x)}{\varepsilon}\Big) \;\longrightarrow\; \Lambda(\nabla\varphi).
$$
The limit is the HJ equation
$$
\partial_t\varphi = \Lambda(\nabla\varphi), \qquad \varphi(t,x) = \sup_y\Big(f(y) - t\,\Lambda^*\Big(\frac{y-x}{t}\Big)\Big).
$$
**The Hamiltonian is the log-mgf and the Lagrangian is the Cramér rate.** Optimal paths are straight lines, with velocity $\nabla\Lambda(p)$, the mean of the tilted law. The path-space version is Mogulskii's theorem: $Y^\varepsilon$ has an LDP on paths with action $\int_0^T\Lambda^*(\dot\gamma)\,dt$. For Brownian motion it is Schilder's theorem, with action $\frac12\int|\dot\gamma|^2dt$. The same log transform in trait space and physical space gives the HJ limits in [Dirac concentration](#/note/selection-mutation-hamilton-jacobi) and [glioma fronts](#/note/glioma-reaction-diffusion-personalisation). The control interpretation is in [Girsanov and Hopf–Cole](#/note/girsanov-and-hopf-cole).

### Freidlin–Wentzell

For $dX^\varepsilon = b(X^\varepsilon)dt + \sqrt\varepsilon\,\sigma(X^\varepsilon)dW$ with $b,\sigma$ Lipschitz and $a = \sigma\sigma^\top$ uniformly positive definite, $X^\varepsilon$ satisfies an LDP on $C([0,T])$ with speed $1/\varepsilon$ and action
$$
S_T(\gamma) = \tfrac12\int_0^T\big(\dot\gamma - b(\gamma)\big)^\top a(\gamma)^{-1}\big(\dot\gamma - b(\gamma)\big)dt,
$$
the Lagrangian dual to $H(x,p) = b\cdot p + \frac12p^\top a(x)p$. The **quasipotential** $V(x) = \inf\{S_T(\gamma) : \gamma(0) = x^*,\ \gamma(T) = x,\ T > 0\}$ from a stable point $x^*$ governs exits from its basin $D$: under standard hypotheses, $\varepsilon\log E\tau^\varepsilon \to \min_{\partial D}V$. For a gradient flow $b = -\nabla U$ with $\sigma = I$, $V = 2(U - U(x^*))$, so exits take time $\approx e^{2\Delta U/\varepsilon}$. These are the escape times in [constant-gain learning](#/note/adaptive-learning-e-stability/rare-escapes) and the mechanism behind [stochastic stability](#/note/stochastic-stability).

## Cards

Q: State Cramér's theorem in one line.
A: For i.i.d. $X_i$ (in $\mathbb R$; in $\mathbb R^d$ if $0 \in \operatorname{int}\{\Lambda < \infty\}$), $\bar X_n$ satisfies an LDP with rate $\Lambda^*$, the Legendre transform of the log-mgf $\Lambda(\lambda) = \log Ee^{\lambda\cdot X_1}$.
See: Cramér's theorem

Q: What is the Cramér rate function of Bernoulli$(p)$?
A: $\Lambda^*(x) = x\log\frac xp + (1-x)\log\frac{1-x}{1-p}$ on $[0,1]$: the relative entropy of Bernoulli$(x)$ with respect to Bernoulli$(p)$.
See: Cramér's theorem

Q: What is the Cramér rate function of Poisson$(\theta)$?
A: $\Lambda^*(x) = x\log(x/\theta) - x + \theta$ for $x \ge 0$, from $\Lambda(\lambda) = \theta(e^\lambda - 1)$.
See: Cramér's theorem

Q: What happens to Cramér's theorem when $Ee^{\lambda X} = \infty$ for every $\lambda > 0$?
A: It still holds in $d = 1$, but $\Lambda^*(x) = 0$ for $x \ge EX_1$: upper deviations of $\bar X_n$ are subexponentially rare, and they are typically caused by one big jump.
See: Cramér's theorem

Q: Conditioned on the rare event $\bar X_n \ge x > EX_1$, what does $X_1$ look like for large $n$?
A: It is distributed according to the exponentially tilted law $e^{\lambda_xy - \Lambda(\lambda_x)}\mu(dy)$, with $\lambda_x$ chosen so that its mean is $x$ (Gibbs conditioning).
See: Exponential tilting

Q: What is the rate function in Sanov's theorem?
A: The relative entropy $H(\nu\mid\mu) = \int\log\frac{d\nu}{d\mu}d\nu$ for the empirical measure of i.i.d. $\mu$ samples, in the weak topology on $\mathcal P(E)$.
See: Sanov's theorem

Q: How does Cramér's rate follow from Sanov's?
A: By the contraction principle with $\nu \mapsto \int y\,d\nu$: $\Lambda^*(x) = \inf\{H(\nu\mid\mu) : \int y\,d\nu = x\}$, attained at the tilted law (rigorous for bounded $X$).
See: Contraction principle and Varadhan's lemma

Q: State Varadhan's lemma.
A: If $Y_n$ has an LDP with good rate $I$ and $\varphi$ is continuous and bounded above, then $\frac1n\log Ee^{n\varphi(Y_n)} \to \sup(\varphi - I)$. It is Laplace's method on path or measure space.
See: Contraction principle and Varadhan's lemma

Q: $u^\varepsilon$ solves $u_t = \frac\varepsilon2\Delta u$. Which equation does $\varphi^\varepsilon = \varepsilon\log u^\varepsilon$ solve, and what is the limit?
A: $\varphi_t = \frac12|\nabla\varphi|^2 + \frac\varepsilon2\Delta\varphi$. As $\varepsilon \to 0$, the viscosity solution of $\varphi_t = \frac12|\nabla\varphi|^2$, given by Hopf–Lax.
See: The Hamilton–Jacobi equation behind Cramér

Q: For the scaled random walk $\varepsilon S_{t/\varepsilon}$, what are the Hamiltonian and the Lagrangian of the limiting HJ equation?
A: The Hamiltonian is the log-mgf $\Lambda(p) = \log Ee^{p\cdot X}$ of a step. The Lagrangian is its Legendre transform, the Cramér rate $\Lambda^*$. The limit equation is $\varphi_t = \Lambda(\nabla\varphi)$.
See: The Hamilton–Jacobi equation behind Cramér

Q: Freidlin–Wentzell for $dX = -\nabla U(X)dt + \sqrt\varepsilon\,dW$: how long does it take to leave the basin of a minimum?
A: $E\tau^\varepsilon \approx e^{2\Delta U/\varepsilon}$, where $\Delta U$ is the barrier height. The quasipotential is $2(U - U(x^*))$.
See: Freidlin–Wentzell

## Quiz

Q: $X_i$ i.i.d. $N(0,\sigma^2)$. The HJ equation obtained from $\varphi^\varepsilon(t,x) = \varepsilon\log Ee^{f(x + \varepsilon S_{t/\varepsilon})/\varepsilon}$ as $\varepsilon \to 0$ is…
- [x] $\varphi_t = \frac{\sigma^2}{2}|\nabla\varphi|^2$
- [ ] $\varphi_t = \sigma^2|\nabla\varphi|^2$
- [ ] $\varphi_t = \frac{1}{2\sigma^2}|\nabla\varphi|^2$
- [ ] $\varphi_t = \frac{\sigma^2}{2}\Delta\varphi$
E: The Hamiltonian is the log-mgf of a step, $\Lambda(p) = \sigma^2|p|^2/2$. The Lagrangian $|q|^2/(2\sigma^2)$ is the Cramér rate. The viscous term disappears in the limit.
See: The Hamilton–Jacobi equation behind Cramér

Q: $X_i$ i.i.d. Poisson$(2)$. To leading exponential order, $P(\bar X_n \ge 4)$ is…
- [x] $e^{-n(4\log2 - 2)}$
- [ ] $e^{-n}$, from the Gaussian rate $(4-2)^2/(2\cdot2)$
- [ ] $e^{-n(4\log 2)}$
- [ ] $e^{-n(2\log2 - 1)}$
E: $\Lambda^*(x) = x\log(x/\theta) - x + \theta = 4\log2 - 4 + 2 = 4\log 2 - 2 \approx 0.77$. The Gaussian rate $1$ is wrong away from the mean.
See: Cramér's theorem

Q: Small-noise gradient diffusion $dX = -U'(X)dt + \sqrt\varepsilon\,dW$, barrier $\Delta U$. The mean exit time from the well behaves like…
- [x] $e^{2\Delta U/\varepsilon}$
- [ ] $e^{\Delta U/\varepsilon}$
- [ ] $e^{\Delta U/(2\varepsilon)}$
- [ ] $\varepsilon^{-1}\Delta U$
E: The quasipotential is $V = 2(U - U(x^*))$: the action of the time-reversed path $\dot\gamma = +U'(\gamma)$ is $\frac12\int|2U'|^2 = 2\int U'\dot\gamma = 2\Delta U$. A diffusion coefficient $\varepsilon$ means variance $\varepsilon$ per unit time, and the invariant density is $\propto e^{-2U/\varepsilon}$.
See: Freidlin–Wentzell

Q: Which statement about Cramér's theorem in $d = 1$ is correct?
- [x] It holds for every i.i.d. sequence, but the rate can vanish on a half-line when the mgf is infinite for $\lambda > 0$
- [ ] It requires $Ee^{\lambda X} < \infty$ for all $\lambda$
- [ ] It requires finite variance, like the CLT
- [ ] The rate function is always $(x-\mu)^2/(2\sigma^2)$
E: In one dimension Cramér needs no moment hypothesis. Heavy right tails give $\Lambda^* = 0$ to the right of the mean, so there is no exponential decay there.
See: Cramér's theorem
