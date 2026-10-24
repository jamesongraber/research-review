---
title: Poincaré, log-Sobolev and convergence to equilibrium
tags: [poincare-inequality, log-sobolev, bakry-emery, entropy-dissipation, fokker-planck, langevin-dynamics, concentration, metastability]
created: 2026-10-24
related: [kolmogorov-equations-and-fokker-planck, feynman-kac-and-dirichlet-problem, mixing-times-and-spectral-gap, concentration-inequalities, ornstein-uhlenbeck-and-gaussian-processes, markov-chain-monte-carlo, mckean-vlasov-and-propagation-of-chaos, polyak-lojasiewicz-inequality, score-based-diffusion, neural-tangent-kernel-and-mean-field, entropy-solutions-physical-entropy]
source: "Probability review section (2026-10)"
---

## Article

How fast does Fokker–Planck forget its initial datum? Functional inequalities for the invariant measure answer this, and they also give concentration of measure. Setting throughout: $\pi = e^{-V}dx$ is a probability measure on $\mathbb R^d$ with $V\in C^2$, $L = \Delta - \nabla V\cdot\nabla$ is the [Langevin generator](#/note/kolmogorov-equations-and-fokker-planck/langevin-dynamics-and-gibbs-measures), $P_t = e^{tL}$, and $\mathcal E(f) = \int|\nabla f|^2d\pi = -\int fLf\,d\pi$ is the Dirichlet form. The law $\rho_t$ of $dX = -\nabla V\,dt + \sqrt2\,dW$ has relative density $h_t = \rho_t/\pi$ solving $\partial_th = Lh$. The discrete-time analogue is the [spectral gap of a Markov chain](#/note/mixing-times-and-spectral-gap).

### Poincaré inequality

$\pi$ satisfies a **Poincaré inequality** with constant $\lambda > 0$ if
$$
\lambda\operatorname{Var}_\pi(f) \le \int|\nabla f|^2\,d\pi \qquad\text{for all } f\in H^1(\pi).
$$
The best $\lambda$ is the spectral gap of $-L$ on $L^2(\pi)$. It is **equivalent** to exponential $L^2$ convergence:
$$
\operatorname{Var}_\pi(P_tf)\le e^{-2\lambda t}\operatorname{Var}_\pi(f),
$$
since $\frac{d}{dt}\operatorname{Var}(P_tf) = -2\mathcal E(P_tf)$, and differentiating at $t = 0$ gives the converse. For densities, $\chi^2(\rho_t\,|\,\pi) = \operatorname{Var}_\pi(h_t)\le e^{-2\lambda t}\chi^2(\rho_0\,|\,\pi)$.

- **Gaussian.** For $\gamma = \mathcal N(0, I)$, $L$ is the OU generator, with Hermite polynomials as eigenfunctions and spectrum $\{0, -1, -2, \dots\}$. So $\lambda = 1$, attained by linear $f$.
- **Brascamp–Lieb.** If $V$ is strictly convex, $\operatorname{Var}_\pi(f)\le\int\nabla f\cdot(\nabla^2V)^{-1}\nabla f\,d\pi$.
- **Concentration.** Poincaré implies **exponential** concentration of Lipschitz functions, $\pi(|f - \int f\,d\pi|\ge r)\le Ce^{-c\sqrt\lambda\,r}$.

### Log-Sobolev inequality

$\pi$ satisfies **LSI($\rho$)** if, with $\operatorname{Ent}_\pi(g) = \int g\log g\,d\pi - \int g\,d\pi\log\int g\,d\pi$,
$$
\operatorname{Ent}_\pi(f^2)\le\frac2\rho\int|\nabla f|^2\,d\pi .
$$
Put $f = \sqrt h$ with $\nu = h\pi$. Since $\int|\nabla\sqrt h|^2d\pi = \frac14 I(\nu\,|\,\pi)$, this is equivalent to
$$
H(\nu\,|\,\pi)\le\frac1{2\rho}\,I(\nu\,|\,\pi), \qquad I(\nu\,|\,\pi) = \int\Big|\nabla\log\frac{d\nu}{d\pi}\Big|^2d\nu .
$$
- **Gaussian.** $\mathcal N(0,\sigma^2I)$ satisfies LSI($1/\sigma^2$) with the sharp constant, independent of dimension (Gross 1975).
- **LSI($\rho$) implies Poincaré($\rho$).** Put $f = 1 + \epsilon g$: $\operatorname{Ent}(f^2) = 2\epsilon^2\operatorname{Var}(g) + O(\epsilon^3)$.
- **The converse fails.** $e^{-|x|^\alpha}$ on $\mathbb R$ satisfies Poincaré iff $\alpha\ge1$ and LSI iff $\alpha\ge2$. LSI forces Gaussian tails, $\int e^{\epsilon|x|^2}d\pi < \infty$ for some $\epsilon > 0$, while the exponential law has only exponential tails.
- **Concentration (Herbst).** LSI($\rho$) gives Gaussian concentration, $\pi(f\ge\int f + r)\le e^{-\rho r^2/2}$ for 1-Lipschitz $f$ ([concentration inequalities](#/note/concentration-inequalities)).
- **Transport (Otto–Villani).** LSI($\rho$) implies Talagrand's inequality $W_2(\nu,\pi)^2\le\frac2\rho H(\nu\,|\,\pi)$.
- **Hypercontractivity (Gross).** LSI is equivalent to $\|P_t\|_{L^p\to L^q}\le1$ for $q - 1\le e^{2\rho t}(p - 1)$.

### Entropy dissipation

Along Fokker–Planck, $\partial_t\rho = \nabla\cdot(\rho\nabla\log(\rho/\pi))$, integration by parts gives the **de Bruijn identity**
$$
\frac{d}{dt}H(\rho_t\,|\,\pi) = -I(\rho_t\,|\,\pi).
$$
So LSI($\rho$) gives $\frac{d}{dt}H\le-2\rho H$, and
$$
H(\rho_t\,|\,\pi)\le e^{-2\rho t}H(\rho_0\,|\,\pi).
$$
Conversely, this decay for all $\rho_0$ implies LSI($\rho$) (differentiate at $t = 0$). Unlike the $\chi^2$ bound, it needs only finite entropy initially. Pinsker's inequality, $\|\rho_t - \pi\|_{TV}\le\sqrt{H/2}$, turns it into a total-variation bound. Check: OU from $\mathcal N(m_0, s_0^2)$ stays Gaussian with $m_t = m_0e^{-t}$ and $s_t^2 = 1 + (s_0^2 - 1)e^{-2t}$. Numerically, $\mathrm{KL}_t/(e^{-2t}\mathrm{KL}_0)\le1$ over a grid of $(m_0, s_0, t)$, with equality for pure mean shifts.

### Bakry–Émery criterion

Define $\Gamma(f) = |\nabla f|^2$ and $\Gamma_2(f) = \tfrac12L\Gamma(f) - \nabla f\cdot\nabla Lf$. Bochner's formula gives
$$
\Gamma_2(f) = \|\nabla^2f\|_{HS}^2 + \nabla f\cdot\nabla^2V\,\nabla f .
$$
**Theorem (Bakry–Émery).** If $\nabla^2V\ge\kappa I$ with $\kappa > 0$, then $\pi$ satisfies LSI($\kappa$), and hence Poincaré($\kappa$).

*Proof idea.* $\Gamma_2\ge\kappa\Gamma$ (the curvature-dimension condition $CD(\kappa,\infty)$) gives $\frac{d}{dt}I(\rho_t\,|\,\pi)\le-2\kappa I(\rho_t\,|\,\pi)$. Integrating the de Bruijn identity then gives $H(\rho_0) = \int_0^\infty I(\rho_t)\,dt\le I(\rho_0)/(2\kappa)$. The Gaussian $\mathcal N(0,\kappa^{-1}I)$ shows that the constant is sharp.

**Coupling proof of contraction.** Drive two copies with the same $W$. Then $d(X - Y) = -(\nabla V(X) - \nabla V(Y))\,dt$, so $\frac{d}{dt}|X - Y|^2\le-2\kappa|X - Y|^2$. Hence $W_p(\rho_t,\rho'_t)\le e^{-\kappa t}W_p(\rho_0,\rho'_0)$ for every $p$. This is the probabilistic face of the $\kappa$-displacement convexity of $H(\cdot\,|\,\pi)$.

**Otto calculus, briefly.** Fokker–Planck is the $W_2$ gradient flow of $H(\cdot\,|\,\pi)$ (Jordan–Kinderlehrer–Otto), with squared gradient norm $I$. So LSI is exactly the [PL inequality](#/note/polyak-lojasiewicz-inequality/łojasiewicz-exponents-and-log-sobolev) for relative entropy, and Bakry–Émery is "$\kappa$-convex implies PL with constant $\kappa$".

### Holley–Stroock perturbation

If $\pi$ satisfies LSI($\rho$) and $d\tilde\pi = Z^{-1}e^{-W}d\pi$ with $W$ bounded, then $\tilde\pi$ satisfies LSI($\rho\,e^{-\operatorname{osc}W}$), where $\operatorname{osc}W = \sup W - \inf W$. The same holds for Poincaré. *Proof.* Write $\operatorname{Ent}_{\tilde\pi}(f^2) = \inf_{c > 0}\int\big(f^2\log\frac{f^2}{c} - f^2 + c\big)\,d\tilde\pi$, with a nonnegative integrand. Comparing $d\tilde\pi/d\pi$ with its sup and inf costs $e^{-\inf W}$ on the entropy side and $e^{\sup W}$ on the energy side.

So **convex plus bounded** is enough: $V = U + W$ with $\nabla^2U\ge\kappa$ and $W$ bounded gives LSI. This covers, e.g., any uniformly convex potential modified arbitrarily on a compact set, such as a double well $|x|^2/2 + W$ with $W$ a compactly supported bump. The constant, however, is exponentially bad at low temperature. For $\pi_\varepsilon\propto e^{-V/\varepsilon}$ with a double well, Holley–Stroock gives a constant of order $e^{-\operatorname{osc}W/\varepsilon}$. The truth for the spectral gap is $e^{-\Delta V/\varepsilon}$ up to prefactors, where $\Delta V$ is the barrier seen from the shallower well. That is the [Kramers time](#/note/feynman-kac-and-dirichlet-problem/kramers-escape-problem) inverted: **metastability is a small spectral gap**.

### Applications

- **Langevin MCMC.** For $\pi$ satisfying LSI($\rho$) with $L$-Lipschitz $\nabla V$, the unadjusted Langevin algorithm contracts KL to $\pi$ geometrically, at a rate of order $\rho h$ per step, down to a bias floor of order $hdL^2/\rho$ (Vempala–Wibisono 2019; constants unverified). Isoperimetry, not convexity, is the operative assumption ([MCMC](#/note/markov-chain-monte-carlo)).
- **Diffusion models.** The forward OU process $dX = -X\,dt + \sqrt2\,dW$ gives $\mathrm{KL}(p_T\,|\,\gamma)\le e^{-2T}\mathrm{KL}(p_0\,|\,\gamma)$ by LSI(1). That bounds the error of starting the reverse process from $\gamma = \mathcal N(0, I)$ ([score-based diffusion](#/note/score-based-diffusion)).
- **Mean-field neural networks.** Entropy-regularized training is a [McKean–Vlasov](#/note/mckean-vlasov-and-propagation-of-chaos) Langevin dynamics. A uniform LSI for the associated Gibbs measures gives exponential convergence of mean-field Langevin (Chizat 2022; Nitanda–Wu–Suzuki 2022) ([mean-field networks](#/note/neural-tangent-kernel-and-mean-field)).
- **High-dimensional statistics.** Dimension-free Gaussian concentration via Herbst is the workhorse behind many non-asymptotic bounds.

## Cards

Q: State the Poincaré inequality for $\pi$ and its dynamical equivalent.
A: $\lambda\operatorname{Var}_\pi(f)\le\int|\nabla f|^2d\pi$. It is equivalent to $\operatorname{Var}_\pi(P_tf)\le e^{-2\lambda t}\operatorname{Var}_\pi(f)$, i.e. $\chi^2(\rho_t\,|\,\pi)\le e^{-2\lambda t}\chi^2(\rho_0\,|\,\pi)$. The best $\lambda$ is the spectral gap of $-L$.
See: Poincaré inequality

Q: State the log-Sobolev inequality LSI($\rho$) in entropy–Fisher form.
A: $H(\nu\,|\,\pi)\le\frac1{2\rho}I(\nu\,|\,\pi)$ with $I = \int|\nabla\log\frac{d\nu}{d\pi}|^2d\nu$. Equivalently, $\operatorname{Ent}_\pi(f^2)\le\frac2\rho\int|\nabla f|^2d\pi$.
See: Log-Sobolev inequality

Q: What are the log-Sobolev and Poincaré constants of $\mathcal N(0,\sigma^2I)$?
A: Both are $1/\sigma^2$, independent of dimension. For $\sigma = 1$ the spectrum of the OU generator is $\{0, -1, -2,\dots\}$ with Hermite eigenfunctions, and LSI(1) is Gross's inequality.
See: Log-Sobolev inequality

Q: Why does LSI imply Poincaré, and why does the converse fail?
A: Linearize LSI at $f = 1 + \epsilon g$: $\operatorname{Ent}(f^2)\approx2\epsilon^2\operatorname{Var}(g)$. The converse fails because LSI forces Gaussian tails: the two-sided exponential law $e^{-|x|}/2$ satisfies Poincaré but not LSI.
See: Log-Sobolev inequality

Q: What is $\frac{d}{dt}H(\rho_t\,|\,\pi)$ along Langevin Fokker–Planck, and what rate does LSI($\rho$) give?
A: $-I(\rho_t\,|\,\pi)$ (de Bruijn). With LSI, $\frac{d}{dt}H\le-2\rho H$, so $H(\rho_t\,|\,\pi)\le e^{-2\rho t}H(\rho_0\,|\,\pi)$.
See: Entropy dissipation

Q: State the Bakry–Émery criterion.
A: If $\pi = e^{-V}$ with $\nabla^2V\ge\kappa I$, $\kappa > 0$, then $\pi$ satisfies LSI($\kappa$), hence Poincaré($\kappa$). In $\Gamma$-calculus, the hypothesis is $\Gamma_2\ge\kappa\Gamma$, by Bochner's formula $\Gamma_2(f) = \|\nabla^2f\|^2 + \nabla f\cdot\nabla^2V\nabla f$.
See: Bakry–Émery criterion

Q: How does synchronous coupling prove $W_2$ contraction for Langevin when $\nabla^2V\ge\kappa$?
A: With the same Brownian motion, $d(X - Y) = -(\nabla V(X) - \nabla V(Y))\,dt$ has no noise, and strong convexity gives $\frac{d}{dt}|X - Y|^2\le-2\kappa|X - Y|^2$. So $W_p(\rho_t,\rho'_t)\le e^{-\kappa t}W_p(\rho_0,\rho'_0)$.
See: Bakry–Émery criterion

Q: State the Holley–Stroock perturbation lemma.
A: If $\pi$ satisfies LSI($\rho$) and $d\tilde\pi\propto e^{-W}d\pi$ with $W$ bounded, then $\tilde\pi$ satisfies LSI($\rho\,e^{-\operatorname{osc}W}$), and similarly for Poincaré. So convex plus bounded potentials satisfy LSI.
See: Holley–Stroock perturbation

Q: Why do the Poincaré and log-Sobolev constants of $e^{-V/\varepsilon}$ for a double-well $V$ collapse as $\varepsilon\to0$?
A: Metastability. Mass must cross a barrier, which takes the Kramers time $\sim e^{\Delta V/\varepsilon}$, so the spectral gap is $\sim e^{-\Delta V/\varepsilon}$. Bakry–Émery fails because $V$ is not convex, and Holley–Stroock gives only an exponentially small constant.
See: Holley–Stroock perturbation

Q: In what sense is LSI a PL inequality?
A: Fokker–Planck is the $W_2$ gradient flow of $H(\cdot\,|\,\pi)$, and the squared Wasserstein gradient norm is the Fisher information $I$. LSI, $H\le\frac1{2\rho}I$, is PL for relative entropy, and Bakry–Émery is "$\kappa$-convex implies PL($\kappa$)".
See: Bakry–Émery criterion

Q: What concentration does each inequality give for 1-Lipschitz $f$?
A: LSI($\rho$) gives Gaussian concentration $\pi(f\ge\int f + r)\le e^{-\rho r^2/2}$ (Herbst). Poincaré gives only exponential concentration, $\le Ce^{-c\sqrt\lambda\,r}$.
See: Log-Sobolev inequality

## Quiz

Q: The two-sided exponential law $\pi(dx) = \tfrac12e^{-|x|}dx$ on $\mathbb R$ satisfies…
- [x] a Poincaré inequality but no log-Sobolev inequality
- [ ] both a Poincaré and a log-Sobolev inequality
- [ ] neither
- [ ] a log-Sobolev inequality but no Poincaré inequality
E: For $e^{-|x|^\alpha}$, Poincaré holds iff $\alpha\ge1$ and LSI iff $\alpha\ge2$. The last option is impossible, because LSI($\rho$) implies Poincaré($\rho$).
See: Log-Sobolev inequality

Q: Let $\nabla^2V\ge\kappa I$ and let $\rho_t$ solve the Fokker–Planck equation of $dX = -\nabla V\,dt + \sqrt2\,dW$. Then $H(\rho_t\,|\,e^{-V})$ decays at least like…
- [ ] $e^{-\kappa t}$
- [x] $e^{-2\kappa t}$
- [ ] $e^{-\kappa t/2}$
- [ ] $e^{-4\kappa t}$
E: Bakry–Émery gives LSI($\kappa$), and $\frac{d}{dt}H = -I\le-2\kappa H$. The rate $e^{-\kappa t}$ is the $W_2$ contraction rate from coupling, which is a different quantity.
See: Entropy dissipation

Q: $\pi$ satisfies LSI($\rho$) and $d\tilde\pi\propto e^{-W}d\pi$ with $\sup W - \inf W = 3$. Holley–Stroock guarantees LSI for $\tilde\pi$ with constant…
- [x] $\rho\,e^{-3}$
- [ ] $\rho\,e^{3}$
- [ ] $\rho - 3$
- [ ] $\rho$, because bounded perturbations don't change the constant
E: The density ratio costs $e^{-\inf W}$ on the entropy side and $e^{\sup W}$ on the energy side. Together they cost $e^{\operatorname{osc}W}$, which divides $\rho$.
See: Holley–Stroock perturbation

Q: With the convention $\operatorname{Ent}_\pi(f^2)\le\frac2\rho\int|\nabla f|^2d\pi$, the sharp log-Sobolev constant $\rho$ of $\mathcal N(0,\sigma^2I_d)$ is…
- [x] $1/\sigma^2$
- [ ] $\sigma^2$
- [ ] $1/(2\sigma^2)$
- [ ] $d/\sigma^2$
E: By Bakry–Émery with $V = |x|^2/(2\sigma^2)$, $\nabla^2V = \sigma^{-2}I$, and Gaussians are the equality case. The constant does not depend on $d$, which is why Gaussian concentration is dimension-free.
See: Log-Sobolev inequality
