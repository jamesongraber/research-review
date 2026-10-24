---
title: Girsanov, Hopf–Cole and the Boué–Dupuis formula
tags: [girsanov, cameron-martin, change-of-measure, hopf-cole, stochastic-control, relative-entropy, schrodinger-bridge, mean-field-games]
created: 2026-10-24
related: [kolmogorov-equations-and-fokker-planck, feynman-kac-and-dirichlet-problem, ito-calculus-and-sdes, exponential-families-and-maximum-entropy, large-deviations-cramer-sanov, black-scholes-and-risk-neutral-pricing, kalman-filter, score-based-diffusion, mckean-vlasov-and-propagation-of-chaos, hj-wasserstein-applications, econ-vocabulary-for-mfg]
source: "Probability review section (2026-10)"
---

## Article

Changing the drift of a diffusion changes its path law by an explicit density, and that density's logarithm is a control cost. This one observation links linear parabolic equations, HJB equations with quadratic Hamiltonian, relative entropy on path space, large deviations, and Schrödinger bridges. Throughout, $W$ is a $d$-dimensional Brownian motion on $[0,T]$ with its natural filtration, and $P$ is Wiener measure.

### Cameron–Martin

Let $H = \{h: h(0) = 0,\ h \text{ absolutely continuous},\ \dot h\in L^2(0,T;\mathbb R^d)\}$, the **Cameron–Martin space**. For $h\in H$ the law of $W + h$ is equivalent to $P$, with
$$
\frac{dP_{W+h}}{dP}(\omega) = \exp\Big(\int_0^T\dot h\cdot d\omega - \tfrac12\int_0^T|\dot h|^2\,dt\Big),
$$
where the first integral is a Wiener (Paley–Wiener) integral. For $h\notin H$ the two laws are **mutually singular**. For example, $h(t) = \sqrt t$ has $\int|\dot h|^2 = \int dt/(4t) = \infty$. $H$ itself has $P$-measure zero, since Brownian paths are nowhere differentiable. This is the infinite-dimensional version of the fact that $\mathcal N(h, I)$ and $\mathcal N(0, I)$ on $\mathbb R^n$ have density ratio $e^{h\cdot x - |h|^2/2}$.

### Girsanov's theorem

Let $\theta$ be progressively measurable with $\int_0^T|\theta_t|^2dt < \infty$ a.s., and let
$$
Z_t = \mathcal E\Big(\int\theta\cdot dW\Big)_t = \exp\Big(\int_0^t\theta\cdot dW - \tfrac12\int_0^t|\theta|^2ds\Big).
$$
**If $E Z_T = 1$**, then under $dQ = Z_T\,dP$ the process $\tilde W_t = W_t - \int_0^t\theta_s\,ds$ is a Brownian motion on $[0,T]$. So under $Q$, $W$ is a Brownian motion with drift $\theta$.

The hypothesis is not automatic. $Z$ is a positive local martingale, hence a supermartingale with $EZ_T\le1$, and it can be a strict local martingale. For instance, $1/|B_t|$ for 3D Brownian motion started at $x\ne0$ is a positive local martingale of this form whose mean decreases.

- **Novikov:** $E\exp\big(\tfrac12\int_0^T|\theta_t|^2dt\big) < \infty$ implies $EZ_T = 1$. Bounded $\theta$ is the usual case.
- **Beneš:** if $\theta_t = b(t, W)$ with $|b(t,\omega)|\le K(1 + \sup_{s\le t}|\omega_s|)$, then $Z$ is a martingale, even though Novikov may fail.

**Weak solutions.** For $b$ bounded measurable, $dX = b(t,X)\,dt + dW$ has a weak solution, unique in law. Start with $X$ a Brownian motion and reweight by $\mathcal E(\int b(t,X)\cdot dX)_T$. No continuity of $b$ is needed.

**Relative entropy of path laws.** If $X = x + \int_0^\cdot u_t\,dt + W$ with $u$ adapted to the filtration of $X$ (e.g. a feedback $u = b(t, X_t)$) and $E\int|u|^2 < \infty$, then
$$
H\big(\operatorname{Law}(X)\,\big|\,\operatorname{Law}(x + W)\big) = \tfrac12\,E\int_0^T|u_t|^2\,dt .
$$
The log-density is $\int u\cdot dX - \tfrac12\int|u|^2 = \tfrac12\int|u|^2 + \int u\cdot dW$, whose mean is $\tfrac12 E\int|u|^2$. **Relative entropy is kinetic energy of the drift.**

### The log transform (Hopf–Cole)

Consider the control problem with control acting through the noise channel:
$$
dX = (b + \sigma u)\,dt + \sigma\,dW, \qquad V(t,x) = \inf_u E_{t,x}\Big[\int_t^T\big(\tfrac12|u_s|^2 + \ell(X_s)\big)ds + g(X_T)\Big].
$$
With $L = b\cdot\nabla + \tfrac12\sigma\sigma^\top:\nabla^2$, the HJB equation is
$$
\partial_tV + LV - \tfrac12|\sigma^\top\nabla V|^2 + \ell = 0, \qquad V(T) = g .
$$
Set $\varphi = e^{-V}$. Since $\nabla^2\varphi = \varphi(\nabla V\nabla V^\top - \nabla^2V)$, the quadratic terms cancel exactly, and $\partial_t\varphi + L\varphi - \ell\varphi = 0$, $\varphi(T) = e^{-g}$. This equation is **linear**. By [Feynman–Kac](#/note/feynman-kac-and-dirichlet-problem) with killing rate $\ell$,
$$
V(t,x) = -\log E_{t,x}\Big[\exp\Big(-\int_t^T\ell(X^0_s)\,ds - g(X^0_T)\Big)\Big], \qquad u^* = -\sigma^\top\nabla V = \sigma^\top\nabla\log\varphi,
$$
where $X^0$ is the **uncontrolled** diffusion. The structural condition is that control and noise enter through the same matrix $\sigma$, with matching scale. In Kappen's path-integral control this is the condition $\sigma\sigma^\top = \lambda R^{-1}$ for control cost $\tfrac12u^\top Ru$. With $dX = u\,dt + \sigma\,dW$ and cost $\tfrac12|u|^2$ instead, the transform is $\varphi = e^{-V/\sigma^2}$ and $V = -\sigma^2\log E\,e^{-g(x + \sigma W_{T-t})/\sigma^2}$. In the linear-quadratic case this was checked against the Riccati solution.

This is **Fleming's logarithmic transformation**. For $b = 0$, $\ell = 0$, the gradient $w = \nabla V$ solves the viscous Burgers equation $\partial_tw + \tfrac{\sigma^2}{2}\Delta w - (w\cdot\nabla)w = 0$ (backward in time), and $\varphi = e^{-V/\sigma^2}$ is exactly the Hopf–Cole linearization of Burgers. The optimally controlled process is a **Doob $h$-transform** of $X^0$ with $h = \varphi$: its path law is $dQ^*/dP^0 = e^{-\int\ell - g}/\varphi(t,x)$.

**Small noise.** With $\sigma = \sqrt\varepsilon$ and $dX = u\,dt + \sqrt\varepsilon\,dW$, $V_\varepsilon = -\varepsilon\log E\,e^{-g(x + \sqrt\varepsilon W_{T-t})/\varepsilon}$. By Schilder's theorem and Varadhan's lemma, this tends to $\inf_y\big[g(y) + \frac{|x - y|^2}{2(T - t)}\big]$, the Hopf–Lax solution of $\partial_tV - \tfrac12|\nabla V|^2 = 0$. Vanishing viscosity and large deviations are the same limit ([large deviations](#/note/large-deviations-cramer-sanov)).

### The Boué–Dupuis formula

The **Gibbs (Donsker–Varadhan) variational principle**: for any probability space and $F$ bounded measurable,
$$
-\log E_Pe^{-F} = \inf_{Q\ll P}\big\{E_QF + H(Q\,|\,P)\big\},
$$
with unique minimizer $dQ^*/dP = e^{-F}/E_Pe^{-F}$ ([exponential families](#/note/exponential-families-and-maximum-entropy)). On Wiener space, finite-entropy $Q$ correspond to drifts with $H = \tfrac12 E_Q\int|u|^2$, which gives the **Boué–Dupuis formula** (1998): for bounded measurable $F: C([0,T];\mathbb R^d)\to\mathbb R$,
$$
-\log E\,e^{-F(W)} = \inf_u E\Big[F\Big(W + \int_0^\cdot u_s\,ds\Big) + \tfrac12\int_0^T|u_s|^2\,ds\Big],
$$
where the infimum is over progressively measurable $u$ with $E\int|u|^2 < \infty$, on the original probability space. For $F = \int\ell(\omega_s)ds + g(\omega_T)$ this is the control problem above with $b = 0$, $\sigma = I$. Two quick checks:

- For $F(\omega) = c\cdot\omega_T$, both sides equal $-\tfrac12|c|^2T$, attained by $u\equiv -c$.
- For $F = \tfrac a2|\omega_1|^2$ in $d = 1$, the Riccati feedback $u = -\frac{a}{1 + a(1-t)}X_t$ gave Monte Carlo cost $0.551$ against $\tfrac12\log(1 + a) = 0.549$ for $a = 2$. The constant gain $u = -X_t$ gave $0.573$, and $u = 0$ gave $a/2 = 1$.

The formula is the standard route to Laplace principles: replace $F$ by $F/\varepsilon$ and $W$ by $\sqrt\varepsilon W$ and pass to the limit in the controls (the Budhiraja–Dupuis weak convergence method).

### MFG and Schrödinger bridges

**MFG with quadratic Hamiltonian.** Consider
$$
-\partial_tu - \nu\Delta u + \tfrac12|\nabla u|^2 = f(x,m), \qquad \partial_tm - \nu\Delta m - \nabla\cdot(m\nabla u) = 0,
$$
with $m(0) = m_0$ and $u(T) = g$. Set $\varphi = e^{-u/(2\nu)}$ and $\psi = m/\varphi$. A direct computation gives
$$
\partial_t\varphi + \nu\Delta\varphi = \tfrac{f}{2\nu}\varphi, \qquad \partial_t\psi - \nu\Delta\psi = -\tfrac{f}{2\nu}\psi, \qquad m = \varphi\psi .
$$
This is a backward and a forward linear equation, coupled only through $f(x,\varphi\psi)$ and the boundary data. Guéant used it to build constructive schemes.

**Schrödinger bridge.** With $f = 0$, and the terminal cost replaced by a prescribed terminal law, this is Schrödinger's problem: minimize $H(Q\,|\,R)$ over path laws with $Q_0 = \mu_0$, $Q_T = \mu_T$, where $R$ is the reference Brownian law with diffusivity $\nu$. Equivalently, minimize $E\int\tfrac12|u|^2$ over drifts steering $\mu_0$ to $\mu_T$. The solution has $Q_t = \varphi_t\psi_t$, with $\varphi$ solving the backward heat equation and $\psi$ the forward one (the Schrödinger system), and $\varphi_0\psi_0 = \mu_0$, $\varphi_T\psi_T = \mu_T$. As $\nu\to0$ it converges to $W_2$ optimal transport (entropic OT). Diffusion models can be seen as Schrödinger bridges between data and noise ([score-based diffusion](#/note/score-based-diffusion)).

### Applications

- **Finance.** The risk-neutral measure is a Girsanov change with $\theta = -(\mu - r)/\sigma$, minus the market price of risk, which turns the drift $\mu$ of a stock into $r$ ([Black–Scholes](#/note/black-scholes-and-risk-neutral-pricing)).
- **Statistics.** The likelihood of a drift parameter from a continuously observed path $dX = b_\vartheta(X)\,dt + dW$ is the Girsanov density $\exp\big(\int b_\vartheta\cdot dX - \tfrac12\int|b_\vartheta|^2dt\big)$. Nonlinear filtering starts from the same density (Kallianpur–Striebel), with the [Kalman filter](#/note/kalman-filter) as the linear-Gaussian case.
- **Rare-event simulation.** Simulating under the optimally controlled law $Q^*$ and weighting by $dP/dQ^*$ gives a zero-variance estimator of $Ee^{-F}$, since $e^{-F}dP/dQ^* = Ee^{-F}$ is constant. Approximate optimal controls give efficient importance sampling.
- **Generative models.** For two diffusions with the same noise $g$ and drifts differing by $g^2(s_\theta - \nabla\log p_t)$, the entropy formula gives a path-space KL of $\tfrac12\int g^2\,E|s_\theta - \nabla\log p_t|^2\,dt$, plus the KL of the initial laws. So weighted score matching bounds the KL between data and model ([score-based diffusion](#/note/score-based-diffusion)).

## Cards

Q: State the Cameron–Martin theorem. Which shifts $h$ are allowed?
A: For $h$ in $H = \{h(0) = 0,\ \dot h\in L^2\}$, the law of $W + h$ is equivalent to Wiener measure, with density $\exp(\int\dot h\cdot dW - \tfrac12\int|\dot h|^2)$. For $h\notin H$ the two laws are mutually singular.
See: Cameron–Martin

Q: State Girsanov's theorem, including the hypothesis people forget.
A: If $Z_T = \exp(\int_0^T\theta\cdot dW - \tfrac12\int_0^T|\theta|^2)$ has $EZ_T = 1$, then under $dQ = Z_T\,dP$, $W_t - \int_0^t\theta_s\,ds$ is a Brownian motion. The forgotten hypothesis is $EZ_T = 1$: $Z$ is a priori only a positive local martingale, hence a supermartingale.
See: Girsanov's theorem

Q: What is Novikov's condition, and why is some condition needed?
A: $E\exp\big(\tfrac12\int_0^T|\theta|^2dt\big) < \infty$ implies $EZ_T = 1$. Without it $Z$ can be a strict local martingale, e.g. $1/|B_t|$ for 3D Brownian motion started at $x \neq 0$, and then $Q$ is not a probability measure.
See: Girsanov's theorem

Q: If $dX = u_t\,dt + dW$ with $u$ adapted to $X$'s filtration, what is the relative entropy of $\operatorname{Law}(X)$ with respect to Wiener measure?
A: $\tfrac12E\int_0^T|u_t|^2dt$. The log-density is $\int u\cdot dX - \tfrac12\int|u|^2 = \tfrac12\int|u|^2 + \int u\cdot dW$.
See: Girsanov's theorem

Q: How does the log transform $\varphi = e^{-V}$ linearize the HJB equation for $dX = (b + \sigma u)\,dt + \sigma\,dW$ with running cost $\tfrac12|u|^2 + \ell$?
A: The HJB $\partial_tV + LV - \tfrac12|\sigma^\top\nabla V|^2 + \ell = 0$ becomes $\partial_t\varphi + L\varphi - \ell\varphi = 0$, because $\nabla^2\varphi = \varphi(\nabla V\nabla V^\top - \nabla^2 V)$ cancels the quadratic term. So $V = -\log E[e^{-\int\ell - g}]$ along the uncontrolled diffusion (Feynman–Kac).
See: The log transform (Hopf–Cole)

Q: In the linearizable control problem, what is the optimal feedback in terms of $\varphi = e^{-V}$, and what is the controlled process probabilistically?
A: $u^* = \sigma^\top\nabla\log\varphi$. The optimal process is the Doob $h$-transform of the uncontrolled diffusion with $h = \varphi$, i.e. its path law is the uncontrolled law reweighted by $e^{-\int\ell - g}$.
See: The log transform (Hopf–Cole)

Q: What does $-\varepsilon\log E\,e^{-g(x + \sqrt\varepsilon W_t)/\varepsilon}$ converge to as $\varepsilon\to0$, and why?
A: $\inf_y\big[g(y) + |x - y|^2/(2t)\big]$, the Hopf–Lax formula. By Schilder and Varadhan's lemma, the Laplace integral concentrates on the cheapest path. In PDE terms, this is vanishing viscosity in $\partial_tV + \tfrac\varepsilon2\Delta V - \tfrac12|\nabla V|^2 = 0$, written backward in time.
See: The log transform (Hopf–Cole)

Q: State the Gibbs (Donsker–Varadhan) variational principle and its minimizer.
A: $-\log E_Pe^{-F} = \inf_{Q\ll P}\{E_QF + H(Q\,|\,P)\}$ for bounded measurable $F$. The infimum is attained uniquely at $dQ^* = e^{-F}dP/E_Pe^{-F}$.
See: The Boué–Dupuis formula

Q: State the Boué–Dupuis formula.
A: For bounded measurable $F$ on path space, $-\log E\,e^{-F(W)} = \inf_u E\big[F(W + \int_0^\cdot u\,ds) + \tfrac12\int_0^T|u|^2ds\big]$, the infimum over progressively measurable $u$ with $E\int|u|^2 < \infty$. It is the Gibbs principle on Wiener space, with relative entropy written as kinetic energy of the drift.
See: The Boué–Dupuis formula

Q: What does the Hopf–Cole transform do to the MFG system with Hamiltonian $\tfrac12|p|^2$ and viscosity $\nu$?
A: With $\varphi = e^{-u/(2\nu)}$ and $\psi = m/\varphi$, it becomes a backward equation $\partial_t\varphi + \nu\Delta\varphi = \frac{f}{2\nu}\varphi$ and a forward one $\partial_t\psi - \nu\Delta\psi = -\frac{f}{2\nu}\psi$, coupled only through $f(\varphi\psi)$. With $f = 0$ and two marginal constraints, this is the Schrödinger system.
See: MFG and Schrödinger bridges

Q: State the Schrödinger bridge problem in its two equivalent forms.
A: Minimize $H(Q\,|\,R)$ over path laws with prescribed marginals $\mu_0$, $\mu_T$, where $R$ is a reference diffusion. Equivalently, minimize $E\int\tfrac12|u|^2$ over drifts steering $\mu_0$ to $\mu_T$. As the noise goes to zero it becomes $W_2$ optimal transport.
See: MFG and Schrödinger bridges

Q: Why does simulating under the optimally controlled law give a zero-variance estimator of $Ee^{-F(W)}$?
A: $dQ^*/dP = e^{-F}/Ee^{-F}$, so the weighted estimator $e^{-F}\,dP/dQ^* = Ee^{-F}$ is constant. Near-optimal controls give efficient importance sampling for rare events.
See: Applications

## Quiz

Q: Which condition guarantees that the stochastic exponential $Z_T = \exp\big(\int_0^T\theta\cdot dW - \tfrac12\int_0^T|\theta|^2dt\big)$ has $EZ_T = 1$?
- [ ] $E\int_0^T|\theta_t|^2dt < \infty$
- [ ] $\int_0^T|\theta_t|^2dt < \infty$ a.s.
- [x] $E\exp\big(\tfrac12\int_0^T|\theta_t|^2dt\big) < \infty$
- [ ] $Z_t > 0$ for all $t$
E: That is Novikov's condition. The first two only make $Z$ a local martingale, and positivity only makes it a supermartingale, so $EZ_T \le 1$.
See: Girsanov's theorem

Q: For $dX = u\,dt + \sigma\,dW$ with cost $E[\int_t^T\tfrac12|u|^2ds + g(X_T)]$, the value function is…
- [x] $V = -\sigma^2\log E\,e^{-g(x + \sigma W_{T-t})/\sigma^2}$
- [ ] $V = -\log E\,e^{-g(x + \sigma W_{T-t})}$
- [ ] $V = -\tfrac{\sigma^2}{2}\log E\,e^{-2g(x + \sigma W_{T-t})/\sigma^2}$
- [ ] $V = -2\sigma^2\log E\,e^{-g(x + \sigma W_{T-t})/(2\sigma^2)}$
E: The HJB is $\partial_tV + \tfrac{\sigma^2}{2}\Delta V - \tfrac12|\nabla V|^2 = 0$, and $\varphi = e^{-V/\sigma^2}$ solves the backward heat equation. The second option is right only when $\sigma = 1$. In the LQ case it was checked against the Riccati solution $\frac{ax^2}{2(1 + a(T - t))} + \frac{\sigma^2}{2}\log(1 + a(T - t))$ for $g = ax^2/2$.
See: The log transform (Hopf–Cole)

Q: Let $h(t) = \sqrt t$ on $[0,1]$. The law of $W + h$, compared with Wiener measure, is…
- [ ] equivalent, with density $\exp(\int\dot h\,dW - \tfrac12\int\dot h^2)$
- [x] mutually singular
- [ ] absolutely continuous but not equivalent
- [ ] equal, because $h(0) = 0$
E: $\int_0^1\dot h^2\,dt = \int_0^1\frac{dt}{4t} = \infty$, so $h$ is not in the Cameron–Martin space, and by the dichotomy the laws are singular.
See: Cameron–Martin

Q: By the Boué–Dupuis formula with $F(\omega) = c\,\omega_1$ ($d = 1$, $T = 1$), $-\log Ee^{-cW_1}$ equals…
- [x] $-c^2/2$, attained by $u\equiv -c$
- [ ] $-c^2$, attained by $u\equiv -c$
- [ ] $c^2/2$, attained by $u\equiv c$
- [ ] $0$, attained by $u\equiv 0$
E: $Ee^{-cW_1} = e^{c^2/2}$. On the control side, $E[c(W_1 + \int u)] + \tfrac12\int u^2 = cu + \tfrac12u^2$ for constant $u$, which is minimized at $u = -c$ with value $-c^2/2$. The answer $-c^2$ forgets the factor $\tfrac12$ in the energy.
See: The Boué–Dupuis formula
