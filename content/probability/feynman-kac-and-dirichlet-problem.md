---
title: Feynman–Kac and the Dirichlet problem
tags: [feynman-kac, dirichlet-problem, exit-times, harmonic-measure, potential-theory, kramers, metastability]
created: 2026-10-24
related: [kolmogorov-equations-and-fokker-planck, brownian-motion, martingales-and-optional-stopping, hitting-times-and-harmonic-functions, girsanov-and-hopf-cole, functional-inequalities-and-convergence-to-equilibrium, black-scholes-and-risk-neutral-pricing, wright-fisher-and-kimura-diffusion, large-deviations-cramer-sanov, adaptive-learning-e-stability]
source: "Probability review section (2026-10)"
---

## Article

The [backward equation](#/note/kolmogorov-equations-and-fokker-planck/the-backward-equation) with a potential, a source, and a domain. Throughout, $X$ solves $dX = b(t,X)\,dt + \sigma(t,X)\,dW$ with $b, \sigma$ Lipschitz in $x$ (uniformly in $t$) and of linear growth, and $L$ is its generator. The discrete analogue, first-step analysis for chains, is in [hitting times and harmonic functions](#/note/hitting-times-and-harmonic-functions).

### The Feynman–Kac formula

Let $c \ge 0$ (or bounded below) and $g, f$ be continuous with polynomial growth. Suppose $v\in C^{1,2}([0,T)\times\mathbb R^d)\cap C([0,T]\times\mathbb R^d)$ has polynomial growth and solves
$$
\partial_t v + Lv - c\,v + g = 0 \ \text{ on } [0,T)\times\mathbb R^d, \qquad v(T,\cdot) = f .
$$
Then
$$
v(t,x) = E_{t,x}\Big[f(X_T)\,e^{-\int_t^T c(s,X_s)\,ds} + \int_t^T g(s,X_s)\,e^{-\int_t^s c(r,X_r)\,dr}\,ds\Big].
$$
*Proof.* Apply Itô to $Y_s = v(s,X_s)e^{-\int_t^s c} + \int_t^s g\,e^{-\int_t^r c}\,dr$. Its drift is $e^{-\int_t^s c}(\partial_tv + Lv - cv + g) = 0$, so $Y$ is a local martingale. Localize, then pass to the limit by dominated convergence, which is where $c$ bounded below, polynomial growth and the moment bounds of $X$ are used.

This is a uniqueness and representation theorem. For existence, the right-hand side is a classical solution if $L$ is uniformly elliptic and the coefficients, $c$ and $g$ are bounded and Hölder (Friedman). Under the Lipschitz hypotheses alone, with continuous data, it is a continuous viscosity solution, unique in the polynomial-growth class by comparison.

**Black–Scholes.** Under the risk-neutral measure, $dS = rS\,dt + \sigma S\,dW$. Take $c \equiv r$, $g = 0$ and $f(s) = (s-K)^+$. Then $v(t,s) = E[e^{-r(T-t)}(S_T - K)^+\mid S_t = s]$ solves $\partial_tv + rs\,\partial_sv + \tfrac12\sigma^2s^2\partial_{ss}v - rv = 0$. The payoff is not $C^2$, which is why the theorem asks for $C^{1,2}$ only on $[0,T)$. The operator degenerates at $s = 0$, and $x = \log s$ turns it into a constant-coefficient heat equation ([Black–Scholes](#/note/black-scholes-and-risk-neutral-pricing)). The price, $10.4506$ for $S_0 = K = 100$, $r = 0.05$, $\sigma = 0.2$, $T = 1$, was checked by Monte Carlo, and the PDE residual of the closed form by finite differences.

### Killing and Schrödinger operators

$e^{-\int_t^T c}$ is a survival probability: kill $X$ at rate $c(X_s)$, so that $P(\zeta > T\mid X) = e^{-\int_t^T c}$. Then $v = E[f(X_T);\,\zeta > T]$, and $L - c$ is the generator of the killed process. For Brownian motion, $\tfrac12\Delta - c$ is a Schrödinger operator, which was Kac's motivation (imaginary-time Schrödinger equation). If $c \to \infty$ at infinity, $-\frac1t\log E_x e^{-\int_0^t c(W_s)\,ds} \to \lambda_0$, the bottom of the spectrum of $-\tfrac12\Delta + c$. In economics, $c$ is a discount rate, and Feynman–Kac is the linear (uncontrolled) case of a discounted HJB equation.

**When the potential is unbounded below, the formula can blow up.** The Cameron–Martin computation
$$
E\exp\Big(-\lambda\int_0^T W_s^2\,ds\Big) = \big(\cosh(\sqrt{2\lambda}\,T)\big)^{-1/2}
$$
(checked by Monte Carlo at $\lambda = T = 1$: $0.677$), continued to $\lambda < 0$, gives $(\cos\sqrt{2|\lambda|}\,T)^{-1/2}$. So $E\exp\big(\lambda\int_0^TW^2\big) < \infty$ iff $\lambda T^2 < \pi^2/8$. Correspondingly, the solution of $\partial_tv + \tfrac12 v'' + \lambda x^2v = 0$ blows up at a finite horizon.

### Exit times: Dirichlet and Poisson problems

Let $D\subset\mathbb R^d$ be bounded and open, and $\tau = \inf\{t\ge0: X_t\notin D\}$. Assume $\sup_{x\in D} E_x\tau < \infty$, which holds e.g. if $a_{11} \ge \lambda > 0$ on $\bar D$ and $b$ is bounded (test the function $e^{\alpha x_1}$). If $u\in C^2(D)\cap C(\bar D)$ solves
$$
Lu = -g \ \text{ in } D, \qquad u = \varphi \ \text{ on } \partial D,
$$
with $g, \varphi$ bounded and continuous, then
$$
u(x) = E_x\Big[\varphi(X_\tau) + \int_0^\tau g(X_s)\,ds\Big].
$$
*Proof.* Dynkin's formula up to the exit time $\tau_n$ of $D_n = \{\operatorname{dist}(\cdot,\partial D) > 1/n\}$, then $n\to\infty$, using $\tau_n\uparrow\tau$, $E\tau < \infty$ and the continuity of $u$ on $\bar D$.

- **Harmonic measure.** With $g = 0$, $u(x) = \int\varphi\,d\omega_x$, where $\omega_x(A) = P_x(X_\tau\in A)$. For Brownian motion in the ball $B_R$, $\omega_x(dz) = \dfrac{R^2 - |x|^2}{R\,|S^{d-1}|\,|x - z|^d}\,\sigma(dz)$ (the Poisson kernel), and $\omega_0$ is uniform on the sphere.
- **Mean exit time.** With $\varphi = 0$, $g = 1$, $E_x\tau$ solves $Lu = -1$. For Brownian motion ($L = \tfrac12\Delta$) in $B_R\subset\mathbb R^d$,
$$
E_x\tau = \frac{R^2 - |x|^2}{d}.
$$
A Monte Carlo check in $d = 3$ from $|x|^2 = 0.29$ gives $0.250, 0.243, 0.2367$ at step sizes $8\cdot10^{-4}, 2\cdot10^{-4}, 5\cdot10^{-5}$ (exact $0.2367$; discrete monitoring overestimates $\tau$ by $O(\sqrt{\Delta t})$). The same run reproduced $E_x\varphi(W_\tau) = \varphi(x)$ for the harmonic $\varphi = z_1^2 - z_2^2$.
- **Annulus.** $P_x(\text{hit } |z| = R \text{ before } |z| = r)$ is $\dfrac{\log|x| - \log r}{\log R - \log r}$ in $d = 2$ and $\dfrac{r^{2-d} - |x|^{2-d}}{r^{2-d} - R^{2-d}}$ in $d\ge3$. Letting $R\to\infty$ gives neighbourhood recurrence in $d = 2$ and transience in $d\ge 3$.
- **Walk on spheres.** Since $\omega_x$ for the largest ball around $x$ inside $D$ is uniform, one can jump from $x$ to a uniform point on that sphere and repeat until close to $\partial D$. This is a mesh-free Monte Carlo solver for the Dirichlet problem, which evaluates $u$ at a single point.

### Regular points and the cone condition

The converse question: does $u(x) := E_x\varphi(W_\tau)$ solve the Dirichlet problem for Brownian motion? In $D$, always: the strong Markov property at the exit time of a small ball, together with rotation invariance, gives the mean-value property, so $u$ is harmonic. At the boundary, call $z\in\partial D$ **regular** if $P_z(\sigma_D = 0) = 1$, where $\sigma_D = \inf\{t > 0: W_t\notin D\}$. By Blumenthal's 0–1 law this probability is $0$ or $1$. Then $u$ is continuous at $z$ with $u(z) = \varphi(z)$ for every bounded continuous $\varphi$ **iff** $z$ is regular.

- **Exterior cone condition** (sufficient). If some truncated open cone with vertex $z$ lies in $D^c$, then $z$ is regular, since Brownian motion from $z$ enters the cone at arbitrarily small times by scaling and 0–1.
- **Wiener's criterion** (exact, $d\ge3$). $z$ is regular iff $\sum_k 2^{k(d-2)}\operatorname{Cap}(A_k) = \infty$, with $A_k = D^c\cap\{2^{-k-1}\le|x - z|\le 2^{-k}\}$.
- **Counterexamples.** In the punctured ball $B\setminus\{0\}$, $d\ge2$, the origin is irregular because Brownian motion does not hit points. $u$ is the harmonic extension of $\varphi|_{\partial B}$ and ignores $\varphi(0)$. In $d = 3$, the tip of a sufficiently thin spike of $D^c$ pointing into $D$ (Lebesgue's spine) is irregular.

For uniformly elliptic $L$ with Lipschitz coefficients, the cone condition is still sufficient. For degenerate $L$ the boundary condition can be lost where the process does not exit. For example, $dX = dt$ on $(0,1)$ exits only at $1$, so $u \equiv \varphi(1)$ and the datum at $0$ is never seen. In such cases $u$ can be discontinuous, and one works with viscosity solutions with generalized boundary conditions.

### Kramers' escape problem

Take $d = 1$ and $dX = -V'(X)\,dt + \sqrt{2\varepsilon}\,dW$, where $V$ is a double well with minimum $m$, barrier top $s$ and $\Delta V = V(s) - V(m)$. Let $\tau_b$ be the hitting time of a point $b > s$. Then $u(x) = E_x\tau_b$ solves $\varepsilon u'' - V'u' = -1$ on $(-\infty,b)$, with $u(b) = 0$ and a reflecting condition at $-\infty$. Hence
$$
E_x\tau_b = \frac1\varepsilon\int_x^b e^{V(y)/\varepsilon}\int_{-\infty}^y e^{-V(z)/\varepsilon}\,dz\,dy .
$$
Laplace's method ($y$ near $s$, $z$ near $m$) gives the **Eyring–Kramers formula**
$$
E_m\tau_b \simeq \frac{2\pi}{\sqrt{V''(m)\,|V''(s)|}}\;e^{\Delta V/\varepsilon}, \qquad \varepsilon\to0 .
$$
Hitting the barrier top itself takes half as long, since only half of the Gaussian integral at $s$ counts. Checked for $V = x^4/4 - x^2/2$, $b = 1$: the exact integral divided by the asymptotic is $1.22, 1.11, 1.04, 1.02$ at $\varepsilon = 0.1, 0.05, 0.025, 0.0125$, and Monte Carlo at $\varepsilon = 0.1$ gives $67\pm3$ against the exact $66.3$.

The **Arrhenius law** (rate $\propto e^{-\Delta V/k_BT}$) is the chemistry reading: a reaction crosses an energy barrier. In $\mathbb R^d$ the prefactor becomes $\frac{2\pi}{|\lambda_-(s)|}\sqrt{|\det\nabla^2V(s)|/\det\nabla^2V(m)}$, where $s$ is the saddle and $\lambda_-(s)$ the negative eigenvalue of $\nabla^2V(s)$. This was proved by Bovier, Eckhoff, Gayrard and Klein with potential theory. For non-gradient drifts, $\Delta V$ is replaced by the Freidlin–Wentzell quasipotential ([large deviations](#/note/large-deviations-cramer-sanov); [rare escapes in learning](#/note/adaptive-learning-e-stability/rare-escapes)).

**Population genetics.** For $\tfrac12x(1-x)\partial_{xx}$ (neutral Wright–Fisher), the mean absorption time solves $\tfrac12x(1-x)u'' = -1$, $u(0) = u(1) = 0$, so $u(x) = -2[x\log x + (1-x)\log(1-x)]$ in the diffusion's time units ([Wright–Fisher](#/note/wright-fisher-and-kimura-diffusion)).

## Cards

Q: State the Feynman–Kac formula for $\partial_tv + Lv - cv + g = 0$, $v(T) = f$.
A: $v(t,x) = E_{t,x}\big[f(X_T)e^{-\int_t^Tc(s,X_s)ds} + \int_t^Tg(s,X_s)e^{-\int_t^sc(r,X_r)dr}ds\big]$, with $X$ the diffusion generated by $L$ started at $x$ at time $t$.
See: The Feynman–Kac formula

Q: In the Feynman–Kac representation theorem, what are "$c$ bounded below" and "$v$ of polynomial growth" for?
A: Itô makes $v(s,X_s)e^{-\int c} + \int g\,e^{-\int c}$ only a local martingale. To pass to the limit after localizing (dominated convergence) one needs the exponential factor bounded, which comes from $c\ge -C$, and $v$, $f$, $g$ controlled by the moments of $X$, which comes from polynomial growth.
See: The Feynman–Kac formula

Q: For which $\lambda > 0$ is $E\exp\big(\lambda\int_0^TW_s^2\,ds\big)$ finite, and what does this say about Feynman–Kac?
A: Iff $\lambda T^2 < \pi^2/8$, from $(\cos\sqrt{2\lambda}\,T)^{-1/2}$. A potential unbounded below ($c = -\lambda x^2$) can make the representation, and the PDE solution, blow up in finite time.
See: Killing and Schrödinger operators

Q: Black–Scholes as Feynman–Kac: which diffusion, which $c$, which terminal data?
A: Risk-neutral GBM $dS = rS\,dt + \sigma S\,dW$, constant killing $c = r$ (discounting), $f = (s-K)^+$. Then $v$ solves $\partial_tv + rsv_s + \tfrac12\sigma^2s^2v_{ss} - rv = 0$.
See: The Feynman–Kac formula

Q: What is $E_x\tau$ for Brownian motion exiting the ball $B_R\subset\mathbb R^d$, and which PDE gives it?
A: $(R^2 - |x|^2)/d$. It solves $\tfrac12\Delta u = -1$ in $B_R$, $u = 0$ on $\partial B_R$ (the generator of Brownian motion is $\tfrac12\Delta$, not $\Delta$).
See: Exit times: Dirichlet and Poisson problems

Q: Why is harmonic measure from the center of a ball uniform, and which algorithm uses it?
A: Brownian motion is rotation invariant, so its exit point from a ball centered at its start is uniform. Walk on spheres jumps repeatedly to a uniform point on the largest sphere around the current point inside $D$.
See: Exit times: Dirichlet and Poisson problems

Q: Define a regular boundary point of $D$ for Brownian motion. Why is the probability involved $0$ or $1$?
A: $z\in\partial D$ is regular if $P_z(\sigma_D = 0) = 1$, $\sigma_D = \inf\{t>0: W_t\notin D\}$: the path leaves $D$ immediately. The event lies in the germ $\sigma$-field $\mathcal F_{0+}$, so Blumenthal's 0–1 law applies.
See: Regular points and the cone condition

Q: Why does $u(x) = E_x\varphi(W_\tau)$ fail to solve the Dirichlet problem at the center of a punctured disk?
A: Brownian motion in $d\ge2$ a.s. never hits a given point, so $\tau$ is the exit time of the full disk and $u$ never sees $\varphi(0)$. The origin is an irregular point, and no exterior cone exists there.
See: Regular points and the cone condition

Q: For $dX = -V'(X)\,dt + \sqrt{2\varepsilon}\,dW$, which ODE does the mean exit time solve?
A: $\varepsilon u'' - V'u' = -1$, i.e. $Lu = -1$, with $u = 0$ at the absorbing point and a reflecting condition at the other end. Its explicit solution is a double integral of $e^{V/\varepsilon}$ and $e^{-V/\varepsilon}$.
See: Kramers' escape problem

Q: State the one-dimensional Eyring–Kramers formula.
A: $E_m\tau \simeq \dfrac{2\pi}{\sqrt{V''(m)|V''(s)|}}e^{(V(s) - V(m))/\varepsilon}$ for $dX = -V'dt + \sqrt{2\varepsilon}\,dW$ to pass the barrier top $s$ from the minimum $m$. It comes from Laplace's method on the explicit double integral.
See: Kramers' escape problem

## Quiz

Q: Brownian motion in $\mathbb R^d$ starts at $x$ inside the ball $B_R$. Then $E_x\tau_{B_R}$ equals…
- [ ] $(R^2 - |x|^2)/(2d)$
- [x] $(R^2 - |x|^2)/d$
- [ ] $R^2 - |x|^2$
- [ ] $(R - |x|)^2/d$
E: $u = (R^2 - |x|^2)/d$ satisfies $\Delta u = -2$, so $\tfrac12\Delta u = -1$, and it vanishes on the sphere. Using $\Delta$ as the generator gives the factor-2 error in the first option.
See: Exit times: Dirichlet and Poisson problems

Q: Which boundary point is irregular for Brownian motion?
- [ ] a corner of a square in $\mathbb R^2$
- [ ] a point on a flat face of a cube in $\mathbb R^3$
- [x] the center of a punctured disk $B_1\setminus\{0\}$ in $\mathbb R^2$
- [ ] any point of the unit sphere, for the unit ball
E: The first two and the last satisfy the exterior cone condition. Brownian motion never hits a single point in $d\ge2$.
See: Regular points and the cone condition

Q: For $dX = -V'(X)\,dt + \sqrt{2\varepsilon}\,dW$ with barrier height $\Delta V$, as $\varepsilon\to0$, $\varepsilon\log E\tau$ tends to…
- [x] $\Delta V$
- [ ] $2\Delta V$
- [ ] $\Delta V/2$
- [ ] $\sqrt{\Delta V}$
E: The exponent is $\Delta V/\varepsilon$ with this noise normalization. With noise $\sigma\,dW$ instead, $\varepsilon = \sigma^2/2$ and the exponent is $2\Delta V/\sigma^2$, which is where the factor 2 in the second option comes from.
See: Kramers' escape problem

Q: $v(t,x) = E_{t,x}\big[f(X_T)\,e^{-\int_t^Tc(s,X_s)ds}\big]$ is (under the usual hypotheses) the solution of…
- [x] $\partial_tv + Lv - cv = 0$, $v(T) = f$
- [ ] $\partial_tv + Lv + cv = 0$, $v(T) = f$
- [ ] $\partial_tv - Lv + cv = 0$, $v(0) = f$
- [ ] $\partial_tv + L^*v - cv = 0$, $v(T) = f$
E: The killing rate enters with a minus sign, as a nonnegative potential in $-L + c$. The backward equation uses $L$, not its adjoint $L^*$.
See: The Feynman–Kac formula
