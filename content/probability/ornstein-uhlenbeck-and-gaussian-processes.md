---
title: Ornstein–Uhlenbeck and Gaussian processes
tags: [ornstein-uhlenbeck, gaussian-processes, mehler-formula, spectral-gap, gp-regression, fractional-brownian-motion]
created: 2026-10-24
related: [gaussian-distribution, brownian-motion, ito-calculus-and-sdes, kolmogorov-equations-and-fokker-planck, functional-inequalities-and-convergence-to-equilibrium, kalman-filter, score-based-diffusion, neural-tangent-kernel-and-mean-field, levy-processes-and-jumps]
source: "Probability review section (2026-10)"
---

## Article

### The OU process

For $\theta>0$, the **Ornstein–Uhlenbeck** SDE $dX_t = -\theta(X_t-\mu)\,dt + \sigma\,dW_t$ is linear, and Itô's formula applied to $e^{\theta t}X_t$ solves it:
$$
X_t = \mu + (X_0-\mu)e^{-\theta t} + \sigma\int_0^te^{-\theta(t-s)}\,dW_s .
$$
Given $X_0 = x$, $X_t\sim\mathcal N\big(\mu + (x-\mu)e^{-\theta t},\ \tfrac{\sigma^2}{2\theta}(1-e^{-2\theta t})\big)$. The **stationary law** is $\mathcal N(\mu,\sigma^2/2\theta)$, and the stationary covariance is $\mathrm{Cov}(X_s,X_t) = \tfrac{\sigma^2}{2\theta}e^{-\theta|t-s|}$. The half-life of a deviation is $\ln 2/\theta$. By Doob's theorem, OU is essentially the only stationary Gaussian Markov process (the others are its degenerate limits: i.i.d. noise and constants).

### Normalized OU: generator, Mehler, spectral gap

Take $dX = -X\,dt + \sqrt2\,dW$ in $\mathbb R^d$. Its generator and invariant measure are
$$
L = \Delta - x\cdot\nabla, \qquad \gamma = \mathcal N(0,I_d).
$$
$L$ is symmetric in $L^2(\gamma)$, with Dirichlet form $-\int f\,Lg\,d\gamma = \int\nabla f\cdot\nabla g\,d\gamma$. The semigroup is given by **Mehler's formula**
$$
P_tf(x) = \int f\big(e^{-t}x + \sqrt{1-e^{-2t}}\,y\big)\,\gamma(dy),
$$
an interpolation between $f(x)$ at $t=0$ and $\int f\,d\gamma$ as $t\to\infty$. In 1D its kernel with respect to $\gamma$, with $\rho = e^{-t}$, is
$$
\sum_{n\ge0}\rho^n\frac{He_n(x)He_n(y)}{n!} = \frac{1}{\sqrt{1-\rho^2}}\exp\Big(-\frac{\rho^2(x^2+y^2) - 2\rho xy}{2(1-\rho^2)}\Big),
$$
where $He_n$ are the probabilists' Hermite polynomials. They are the eigenfunctions: $L\,He_\alpha = -|\alpha|\,He_\alpha$ for multi-indices $\alpha$, so the spectrum of $-L$ is $\{0,1,2,\dots\}$ and the **spectral gap is $1$**. Equivalently, the **Gaussian Poincaré inequality** $\mathrm{Var}_\gamma(f)\le\int|\nabla f|^2\,d\gamma$ holds, with $\|P_tf - \textstyle\int f\,d\gamma\|_{L^2(\gamma)}\le e^{-t}\|f - \textstyle\int f\,d\gamma\|_{L^2(\gamma)}$, and the constant is dimension-free. OU also satisfies the log-Sobolev inequality (Gross) and Nelson's hypercontractivity: see [functional inequalities](#/note/functional-inequalities-and-convergence-to-equilibrium). Conjugating by $\sqrt\gamma$ turns $-L$ into the harmonic oscillator $-\Delta + |x|^2/4 - d/2$ on $L^2(dx)$. The Fokker–Planck equation is $\partial_t\rho = \Delta\rho + \nabla\cdot(x\rho)$, and $h = \rho/\gamma$ solves $\partial_th = Lh$.

### OU in physics and finance

- **Langevin velocity** (Uhlenbeck–Ornstein 1930). A particle of mass $m$ with friction $\zeta$: $m\,dv = -\zeta v\,dt + \sqrt{2\zeta k_BT}\,dW$. The stationary law is the Maxwellian $\mathcal N(0,k_BT/m)$, and the velocity decorrelates on the time scale $m/\zeta$. The position $x_t = \int_0^tv$ has $\mathrm{Var}\,x_t\approx 2Dt$ for $t\gg m/\zeta$, with $D = k_BT/\zeta$ (Einstein relation; Green–Kubo $D = \int_0^\infty E[v_0v_s]\,ds$). This is how Einstein's [Brownian motion](#/note/brownian-motion) emerges from Newtonian dynamics.
- **Vasicek short rate** (1977): $dr = \kappa(\bar r - r)\,dt + \sigma\,dW$. It is mean-reverting and Gaussian, so rates can go negative (CIR replaces $\sigma$ with $\sigma\sqrt r$). Zero-coupon bond prices are exponential-affine: $P(t,T) = \exp(A(\tau) - B(\tau)r_t)$ with $B(\tau) = (1-e^{-\kappa\tau})/\kappa$, $\tau = T-t$.
- **ML.** The variance-preserving forward SDE of [score-based diffusion](#/note/score-based-diffusion) is a time-changed OU process.

### Gaussian processes

A process $(X_t)_{t\in T}$ (any index set) is **Gaussian** if all finite-dimensional marginals are Gaussian. Its law is determined by the mean $m(t)$ and the covariance kernel $k(s,t)$. Any symmetric positive semidefinite kernel arises this way (Kolmogorov extension). By **Bochner**, a continuous stationary kernel $k(s,t) = \kappa(t-s)$ on $\mathbb R^d$ is positive semidefinite iff $\kappa$ is the Fourier transform of a finite nonnegative (spectral) measure.

| process | covariance | notes |
|---|---|---|
| Brownian motion | $s\wedge t$ | Green's function of $-\partial_t^2$, $u(0)=0$, $u'(1)=0$ |
| Brownian bridge on $[0,1]$ | $s\wedge t - st$ | $B_t - tB_1$; Dirichlet Green's function |
| stationary OU | $\frac{\sigma^2}{2\theta}e^{-\theta\lvert t-s\rvert}$ | Matérn-$\tfrac12$ |
| fractional BM, $H\in(0,1)$ | $\tfrac12(s^{2H}+t^{2H}-\lvert t-s\rvert^{2H})$ | $H=\tfrac12$ is BM |
| squared exponential | $e^{-\lvert s-t\rvert^2/2\ell^2}$ | $C^\infty$ samples |

Covariances are Green's functions. The bridge is also BM conditioned on $B_1 = 0$, and it solves $db = -\frac{b}{1-t}\,dt + dW$. Mercer's theorem then gives the **Karhunen–Loève** expansion $B_t = \sum_{k\ge1}Z_k\frac{\sqrt2\sin((k-\frac12)\pi t)}{(k-\frac12)\pi}$ on $[0,1]$. More generally, the Matérn field on $\mathbb R^d$ with smoothness $\nu$ solves the SPDE $(\kappa^2-\Delta)^{(\nu+d/2)/2}u = \text{white noise}$ (Whittle; Lindgren–Rue–Lindström). **Fractional BM** $B^H$ is $H$-self-similar with stationary increments and is Hölder of every order $<H$. Its increments are positively correlated (long memory) for $H>\tfrac12$ and negatively for $H<\tfrac12$. Its mean square displacement $t^{2H}$ is the Gaussian model of anomalous diffusion, and for $H\neq\tfrac12$ it is neither Markov nor a semimartingale.

### GP regression

Put a prior $f\sim GP(0,k)$ and observe $y_i = f(x_i) + \varepsilon_i$ with $\varepsilon\sim\mathcal N(0,s^2I)$. Writing $K = k(X,X)$ and $k_* = k(X,x_*)$, Gaussian conditioning (a Schur complement, see [Gaussian distribution](#/note/gaussian-distribution)) gives
$$
E[f(x_*)\mid y] = k_*^{\top}(K+s^2I)^{-1}y, \qquad \mathrm{Var}[f(x_*)\mid y] = k(x_*,x_*) - k_*^{\top}(K+s^2I)^{-1}k_* .
$$
The posterior mean is the **kernel ridge regression** estimator, the minimizer of $\sum_i(y_i - f(x_i))^2 + s^2\|f\|_{\mathcal H_k}^2$ over the RKHS $\mathcal H_k$. But the GP's sample paths almost surely lie outside $\mathcal H_k$ when $\mathcal H_k$ is infinite-dimensional. For BM, $\mathcal H_k$ is the Cameron–Martin space $\{h: h(0)=0,\ h'\in L^2\}$ (see [Girsanov](#/note/girsanov-and-hopf-cole)). Kernel hyperparameters are fit by maximizing the log marginal likelihood $-\tfrac12y^{\top}(K+s^2I)^{-1}y - \tfrac12\log\det(K+s^2I) - \tfrac n2\log2\pi$. The cost is $O(n^3)$, except for Markov kernels such as OU and Matérn with half-integer $\nu$ in 1D, where a [Kalman filter](#/note/kalman-filter) does it in $O(n)$. Infinitely wide random networks are GPs, the starting point of the [NTK](#/note/neural-tangent-kernel-and-mean-field).

## Cards

Q: Stationary law and stationary covariance of $dX = -\theta(X-\mu)\,dt + \sigma\,dW$?
A: $\mathcal N(\mu,\sigma^2/2\theta)$, with $\mathrm{Cov}(X_s,X_t) = \frac{\sigma^2}{2\theta}e^{-\theta|t-s|}$.
See: The OU process

Q: Generator and invariant measure of $dX = -X\,dt + \sqrt2\,dW$?
A: $L = \Delta - x\cdot\nabla$, with invariant (and reversible) measure $\gamma = \mathcal N(0,I)$.
See: Normalized OU: generator, Mehler, spectral gap

Q: State Mehler's formula for the OU semigroup.
A: $P_tf(x) = \int f(e^{-t}x + \sqrt{1-e^{-2t}}\,y)\,\gamma(dy)$.
See: Normalized OU: generator, Mehler, spectral gap

Q: What are the eigenfunctions and spectral gap of $L = \Delta - x\cdot\nabla$ on $L^2(\gamma)$?
A: Hermite polynomials, $L\,He_\alpha = -|\alpha|He_\alpha$. Spectrum of $-L$ is $\{0,1,2,\dots\}$, so the gap is $1$ in every dimension.
See: Normalized OU: generator, Mehler, spectral gap

Q: What functional inequality is equivalent to the OU spectral gap being $1$?
A: The Gaussian Poincaré inequality $\mathrm{Var}_\gamma(f)\le\int|\nabla f|^2\,d\gamma$ (dimension-free).
See: Normalized OU: generator, Mehler, spectral gap

Q: How does the Langevin velocity model recover Einstein's diffusion coefficient?
A: Velocity is OU, $m\,dv = -\zeta v\,dt + \sqrt{2\zeta k_BT}\,dW$. For $t\gg m/\zeta$ the position has $\mathrm{Var}\,x_t\approx2Dt$ with $D = \int_0^\infty E[v_0v_s]\,ds = k_BT/\zeta$.
See: OU in physics and finance

Q: What is the main defect of the Vasicek model, and the usual fix?
A: Rates are Gaussian, so they can go negative. CIR uses $\sigma\sqrt r$ instead.
See: OU in physics and finance

Q: Covariance of the Brownian bridge on $[0,1]$, and two ways to get it from BM?
A: $s\wedge t - st$. Either $B_t - tB_1$, or BM conditioned on $B_1 = 0$.
See: Gaussian processes

Q: For which Hurst indices does fractional BM have positively correlated increments?
A: $H>\tfrac12$ (long memory). For $H<\tfrac12$ they are negatively correlated, and $H=\tfrac12$ is BM.
See: Gaussian processes

Q: GP regression posterior mean, and which classical estimator is it?
A: $k_*^{\top}(K+s^2I)^{-1}y$, which is kernel ridge regression with regularization $s^2\|f\|_{\mathcal H_k}^2$.
See: GP regression

## Quiz

Q: For $dX = -\theta X\,dt + \sigma\,dW$, the stationary variance is…
- [ ] $\sigma^2/\theta$
- [x] $\sigma^2/(2\theta)$
- [ ] $\sigma/(2\theta)$
- [ ] $\sigma^2/(2\theta^2)$
E: Stationarity of $\mathrm{Var}$ gives $-2\theta v + \sigma^2 = 0$. Equivalently $\int_0^\infty\sigma^2e^{-2\theta s}\,ds$.
See: The OU process

Q: For the OU semigroup with generator $\Delta - x\cdot\nabla$ on $\mathbb R^d$, the $L^2(\gamma)$ decay rate of $P_tf - \int f\,d\gamma$ is…
- [x] $e^{-t}$, independent of $d$
- [ ] $e^{-t/d}$
- [ ] $e^{-2t}$
- [ ] $e^{-dt}$
E: The first nonzero eigenvalue of $-L$ is $1$ (the linear Hermite polynomials), in every dimension.
See: Normalized OU: generator, Mehler, spectral gap

Q: Which kernel gives the stationary OU process as a Gaussian process?
- [ ] $e^{-|s-t|^2/2\ell^2}$
- [x] $e^{-\theta|s-t|}$ up to a constant
- [ ] $s\wedge t$
- [ ] $s\wedge t - st$
E: The exponential kernel, i.e. Matérn-$\tfrac12$. Its samples are continuous but nowhere differentiable, unlike the $C^\infty$ samples of the squared exponential kernel.
See: Gaussian processes

Q: In GP regression with kernel $k$, the posterior variance at $x_*$ is…
- [ ] $k(x_*,x_*) + k_*^{\top}(K+s^2I)^{-1}k_*$
- [x] $k(x_*,x_*) - k_*^{\top}(K+s^2I)^{-1}k_*$
- [ ] $k(x_*,x_*) - k_*^{\top}K^{-1}k_* + s^2$
- [ ] $s^2$
E: Schur complement of the joint Gaussian covariance. It does not depend on $y$, only on where the data are.
See: GP regression
