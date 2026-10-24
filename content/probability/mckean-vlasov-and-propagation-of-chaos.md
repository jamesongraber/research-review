---
title: McKean–Vlasov equations and propagation of chaos
tags: [mckean-vlasov, propagation-of-chaos, interacting-particles, nonlinear-fokker-planck, coupling, mean-field-games, mean-field-limit]
created: 2026-10-24
related: [bewley-huggett-aiyagari, kolmogorov-equations-and-fokker-planck, functional-inequalities-and-convergence-to-equilibrium, girsanov-and-hopf-cole, ito-calculus-and-sdes, laws-of-large-numbers-and-clt, transformer-mckean-vlasov-model, neural-tangent-kernel-and-mean-field, econ-vocabulary-for-mfg, master-equation-and-rational-expectations, hj-wasserstein-applications, discounted-stationary-mfg, mean-field-games-in-oncology]
source: "Probability review section (2026-10)"
---

## Article

$N$ exchangeable particles, each feeling the empirical measure of the others. As $N\to\infty$, each particle becomes an independent copy of a diffusion whose drift depends on **its own law**, and that law solves a nonlinear Fokker–Planck equation. This is the probabilistic skeleton of mean field games.

### Interacting particles

Let
$$
dX^{i}_t = b\big(X^{i}_t,\mu^N_t\big)\,dt + \sigma\,dW^i_t, \qquad \mu^N_t = \frac1N\sum_{j=1}^N\delta_{X^{j}_t}, \qquad i = 1,\dots,N,
$$
with independent Brownian motions $W^i$ and i.i.d. initial data $X^{i}_0\sim\mu_0$ (independent of the $W^i$). The basic example is $b(x,\mu) = -\nabla V(x) - \nabla W*\mu(x)$: confinement plus pairwise interaction, as in granular media or aggregation–diffusion. For each fixed $N$ this is an ordinary SDE in $\mathbb R^{Nd}$, and its law is symmetric under permutations of the particles.

### The McKean–Vlasov SDE

The limit object is the **McKean–Vlasov SDE**
$$
dX_t = b\big(X_t,\operatorname{Law}(X_t)\big)\,dt + \sigma\big(X_t,\operatorname{Law}(X_t)\big)\,dW_t .
$$
**Well-posedness.** Suppose $X_0\in L^2$ and $b,\sigma$ are Lipschitz on $\mathbb R^d\times\mathcal P_2$:
$$
|b(x,\mu) - b(y,\nu)| + |\sigma(x,\mu) - \sigma(y,\nu)|\le C\big(|x - y| + W_2(\mu,\nu)\big).
$$
Then there is a unique strong solution on $[0,T]$. *Proof.* Freeze a flow $m\in C([0,T];\mathcal P_2)$, solve the ordinary SDE with coefficients $b(\cdot,m_t)$, and set $\Phi(m)_t = \operatorname{Law}(X^m_t)$. Since $W_2(\Phi(m)_t,\Phi(m')_t)^2\le E|X^m_t - X^{m'}_t|^2\le C\int_0^tW_2(m_s,m'_s)^2ds$, iterates of $\Phi$ contract (Picard).

By Itô, $\mu_t = \operatorname{Law}(X_t)$ solves the **nonlinear Fokker–Planck equation**
$$
\partial_t\mu = -\nabla\cdot\big(b(x,\mu_t)\,\mu\big) + \tfrac12\sum_{ij}\partial_{ij}\big(a_{ij}(x,\mu_t)\,\mu\big).
$$
It is the [linear Fokker–Planck equation](#/note/kolmogorov-equations-and-fokker-planck/the-forward-equation) with coefficients frozen at the solution's own law. For $b = -\nabla V - \nabla W*\mu$, $\sigma = \sqrt2$ and even $W$, it is the $W_2$ gradient flow of the free energy
$$
\mathcal F(\mu) = \int\mu\log\mu + \int V\,d\mu + \tfrac12\iint W(x - y)\,\mu(dx)\mu(dy),
$$
that is, $\partial_t\mu = \nabla\cdot\big(\mu\nabla\tfrac{\delta\mathcal F}{\delta\mu}\big)$. Stationary states solve the self-consistency equation $\mu = Z^{-1}e^{-V - W*\mu}$, a fixed point rather than an explicit Gibbs measure. Without noise ($\sigma = 0$) one gets a continuity equation, as in the [transformer model](#/note/transformer-mckean-vlasov-model), with Dobrushin's $W_1$ stability estimate in place of the coupling below.

### Propagation of chaos

A sequence of symmetric laws $u^N$ on $E^N$ is **$\mu$-chaotic** if for every $k$ the $k$-particle marginal converges weakly to $\mu^{\otimes k}$. Equivalently (Sznitman), the empirical measure $\frac1N\sum\delta_{X^i}$ converges in law to the deterministic $\mu$, and it is enough to check $k = 2$. **Propagation of chaos**: if the initial laws are $\mu_0$-chaotic, then the time-$t$ laws (even the path laws on $[0,T]$) are $\mu_t$-chaotic, with $\mu_t$ the McKean–Vlasov law. Asymptotic independence is preserved by the dynamics.

### Sznitman's coupling

Take $b(x,\mu) = \int K(x,y)\,\mu(dy)$ with $K$ Lipschitz, constant $\sigma$, and $\mu_0$ with a finite second moment. Let $Y^i$ solve the McKean–Vlasov SDE with **the same** $W^i$ and $X^i_0$. The $Y^i$ are i.i.d. with law $\mu_t$. Then
$$
d(X^i - Y^i) = \Big[\frac1N\sum_j\big(K(X^i,X^j) - K(Y^i,Y^j)\big) + \Big(\frac1N\sum_jK(Y^i,Y^j) - \int K(Y^i,y)\,\mu_t(dy)\Big)\Big]dt .
$$
The first bracket is at most $\|K\|_{\mathrm{Lip}}\big(|X^i - Y^i| + \frac1N\sum_j|X^j - Y^j|\big)$. The second is an average of $N - 1$ conditionally i.i.d. centered terms (given $Y^i$) plus an $O(1/N)$ diagonal term, so its $L^1$ norm is $O(1/\sqrt N)$, the CLT scale. By exchangeability $e(t) = E|X^i_t - Y^i_t|$ does not depend on $i$, and Grönwall gives
$$
\sup_{t\le T}E|X^i_t - Y^i_t|\le\frac{C_T}{\sqrt N}, \qquad C_T\sim Te^{2\|K\|_{\mathrm{Lip}}T}.
$$
**Consequences.** The first $k$ particles are within $kC_T/\sqrt N$ of $\mu_t^{\otimes k}$ in $W_1$. For Lipschitz test functions $\varphi$, $E|\langle\mu^N_t - \mu_t,\varphi\rangle| = O(1/\sqrt N)$. Checked with $K(x,y) = \sin(y - x)$, $\sigma = 1$, $T = 1$, $\varphi = \cos$: $\sqrt N$ times the error stayed at $0.55\pm0.01$ for $N = 50, 200, 800$.

**What the rate is not.** Up to the $C_T/\sqrt N$ coupling error, $E\,W_1(\mu^N_t,\mu_t)$ equals the $W_1$ distance between $\mu_t$ and the empirical measure of $N$ i.i.d. samples, which decays like $N^{-1/d}$ for $d\ge3$ (Fournier–Guillin). So the $1/\sqrt N$ is for particles and test functions, not for the empirical measure in a transport distance. For a general $W_2$-Lipschitz dependence on $\mu$, the coupling yields only this slower rate. The pairwise-interaction (linear in $\mu$) structure is what gives $1/\sqrt N$. Fluctuations $\sqrt N(\mu^N - \mu)$ converge to a Gaussian field (a CLT).

**Beyond Lipschitz.** For singular kernels (Biot–Savart for 2D vortices, Keller–Segel chemotaxis) the coupling fails, and the modern tools are relative-entropy and modulated-energy methods. Jabin–Wang (2018) handle kernels in $W^{-1,\infty}$ by comparing $\operatorname{Law}(X^1,\dots,X^N)$ with $\mu_t^{\otimes N}$ in relative entropy.

### Long time: when chaos is not uniform

The Grönwall constant grows like $e^{CT}$. **Uniform-in-time** propagation of chaos holds under convexity: if $V$ is uniformly convex and $W$ convex, the coupling contracts, and one also gets LSI for the particle system uniformly in $N$ (Malrieu 2001). It cannot hold when the nonlinear Fokker–Planck equation has **several stationary states**. The $N$-particle system is an elliptic diffusion in $\mathbb R^{Nd}$ with a unique invariant law, so it eventually visits every mean-field state, tunnelling between them on times of order $e^{cN}$. The limits $t\to\infty$ and $N\to\infty$ do not commute. The standard example is a double-well $V$ with attractive quadratic interaction at low noise (Dawson 1983), which has a symmetric and two polarized stationary states.

**Noisy Kuramoto.** $d\theta^i = \frac KN\sum_j\sin(\theta^j - \theta^i)\,dt + \sqrt{2D}\,dW^i$ on the circle. Linearizing the nonlinear Fokker–Planck equation at the uniform law, the mode $e^{i\theta}$ grows at rate $K/2 - D$. So incoherence is stable iff $K < 2D$. Above threshold the order parameter $r$ solves $r = I_1(Kr/D)/I_0(Kr/D)$. Simulated with $N = 2000$ and $D = 1$: $r\approx0.03\approx N^{-1/2}$ at $K = 1.5$, and $r\approx0.72$ (predicted $0.724$) at $K = 3$.

### Link to mean field games

In an MFG, the representative agent's optimal state follows $dX = -D_pH(X,\nabla u(t,X))\,dt + \sqrt{2\nu}\,dW$ with $\operatorname{Law}(X_t) = m_t$, where $u$ solves the HJB equation driven by $(m_s)_{s\ge t}$. So the drift depends on the **future** flow of laws through $u$, not only on the current law. The equilibrium is a forward–backward McKean–Vlasov system (the Carmona–Delarue probabilistic formulation as a McKean–Vlasov FBSDE), and the [Hopf–Cole transform](#/note/girsanov-and-hopf-cole/mfg-and-schrödinger-bridges) linearizes it in the quadratic case. Two links to keep straight:

- **Mean field control vs MFG.** Optimizing a social cost over controlled McKean–Vlasov dynamics gives a different optimality system (an extra derivative-in-$m$ term) from the Nash equilibrium (Carmona–Delarue–Lachapelle 2013). For potential MFGs, equilibria are critical points of an auxiliary mean-field control problem in which the potential of the coupling replaces the social cost.
- **From $N$ players to MFG.** Propagation of chaos is the mechanism. Closed-loop $N$-player Nash equilibria converge to the MFG, with rates, when the [master equation](#/note/master-equation-and-rational-expectations) has a smooth solution, e.g. under Lasry–Lions monotonicity (Cardaliaguet–Delarue–Lasry–Lions 2019). See also [HJ equations on Wasserstein space](#/note/hj-wasserstein-applications) and the [economics vocabulary note](#/note/econ-vocabulary-for-mfg).

### Applications

- **Machine learning.** SGD on a wide two-layer network moves neurons as interacting particles, and its [mean-field limit](#/note/neural-tangent-kernel-and-mean-field) is a nonlinear Fokker–Planck equation (with noise if there is entropic regularization). [Transformer tokens](#/note/transformer-mckean-vlasov-model) form a noiseless McKean–Vlasov system on the sphere. Stein variational gradient descent and ensemble Kalman samplers are interacting-particle samplers.
- **Physics.** Vlasov and Vlasov–Fokker–Planck plasma models. Vortex methods for 2D Navier–Stokes (point vortices with Brownian noise). Synchronization (Kuramoto).
- **Biology and the social sciences.** Swarming and chemotaxis (Keller–Segel), opinion dynamics and consensus, flocking (Cucker–Smale). In economics, the stationary distributions of heterogeneous-agent models such as [Bewley–Huggett–Aiyagari](#/note/bewley-huggett-aiyagari) are stationary MFG distributions.

## Cards

Q: Write the McKean–Vlasov SDE and the PDE its law solves.
A: $dX = b(X_t,\operatorname{Law}(X_t))\,dt + \sigma(X_t,\operatorname{Law}(X_t))\,dW$. The law $\mu_t$ solves the nonlinear Fokker–Planck equation $\partial_t\mu = -\nabla\cdot(b(x,\mu_t)\mu) + \tfrac12\sum\partial_{ij}(a_{ij}(x,\mu_t)\mu)$.
See: The McKean–Vlasov SDE

Q: Under what hypothesis is the McKean–Vlasov SDE well posed, and how is it proved?
A: $b$ and $\sigma$ are Lipschitz in $(x,\mu)$ for $|x - y| + W_2(\mu,\nu)$, and $X_0\in L^2$. Freeze a flow of laws, solve the linear SDE, and map the flow to the new laws. The map is a Picard contraction because $W_2(\Phi(m)_t,\Phi(m')_t)^2\le C\int_0^tW_2(m_s,m'_s)^2ds$.
See: The McKean–Vlasov SDE

Q: What does it mean for symmetric laws $u^N$ on $E^N$ to be $\mu$-chaotic?
A: Every $k$-particle marginal converges weakly to $\mu^{\otimes k}$. Equivalently, the empirical measure converges in law to the constant $\mu$, and $k = 2$ suffices.
See: Propagation of chaos

Q: How does Sznitman's coupling prove propagation of chaos?
A: Drive i.i.d. McKean–Vlasov copies $Y^i$ with the same Brownian motions and initial data as the particles $X^i$. Then estimate $E|X^i_t - Y^i_t|$ by a Lipschitz bound plus an LLN error, and close with Grönwall.
See: Sznitman's coupling

Q: Where does the rate $1/\sqrt N$ come from in Sznitman's coupling, and what does the constant look like?
A: From $\frac1N\sum_jK(Y^i,Y^j) - \int K(Y^i,\cdot)\,d\mu_t$, an average of conditionally i.i.d. centered terms, which is $O(1/\sqrt N)$ by the CLT. Grönwall multiplies it by $e^{CT}$ with $C\sim2\|K\|_{\mathrm{Lip}}$.
See: Sznitman's coupling

Q: If particles are within $1/\sqrt N$ of their McKean–Vlasov copies, why is $E\,W_1(\mu^N_t,\mu_t)$ not $O(1/\sqrt N)$ in high dimension?
A: By the triangle inequality it is at least $E\,W_1(\nu^N_t,\mu_t) - C_T/\sqrt N$, where $\nu^N_t$ is the empirical measure of the $N$ i.i.d. copies $Y^i_t$, and that decays only like $N^{-1/d}$ for $d\ge3$. The $1/\sqrt N$ holds for individual particles and fixed test functions, not for transport distances between measures.
See: Sznitman's coupling

Q: What are the stationary states of the nonlinear Fokker–Planck equation with confinement $V$, even interaction $W$, and noise $\sqrt2\,dW$?
A: The solutions of the self-consistency equation $\mu = Z^{-1}e^{-V - W*\mu}$, i.e. the critical points of the free energy $\int\mu\log\mu + \int V\,d\mu + \tfrac12\iint W(x - y)\,d\mu\,d\mu$, whose $W_2$ gradient flow the equation is.
See: The McKean–Vlasov SDE

Q: Why can't propagation of chaos be uniform in time when the nonlinear Fokker–Planck equation has several stationary states?
A: For each $N$ the particle system is an elliptic diffusion with a unique invariant law, so it eventually leaves any one mean-field state, tunnelling on times $\sim e^{cN}$. The limits $t\to\infty$ and $N\to\infty$ don't commute. Uniform-in-time results need, e.g., uniformly convex confinement with convex interaction.
See: Long time: when chaos is not uniform

Q: In the noisy Kuramoto model $d\theta^i = \frac KN\sum\sin(\theta^j - \theta^i)\,dt + \sqrt{2D}\,dW^i$, when is the incoherent (uniform) state stable?
A: Iff $K < 2D$. Linearizing the nonlinear Fokker–Planck equation at the uniform law, the first Fourier mode grows at rate $K/2 - D$.
See: Long time: when chaos is not uniform

Q: How does the MFG drift differ from a McKean–Vlasov drift?
A: In an MFG the drift $-D_pH(x,\nabla u)$ depends on the whole future flow $(m_s)_{s\ge t}$ through the backward HJB equation, not only on the current law. So the equilibrium is a forward–backward McKean–Vlasov system.
See: Link to mean field games

## Quiz

Q: For pairwise interactions $b(x,\mu) = \int K(x,y)\,\mu(dy)$ with Lipschitz $K$, Sznitman's coupling gives $\sup_{t\le T}E|X^i_t - Y^i_t|\le$…
- [x] $C_T/\sqrt N$, with $C_T$ growing exponentially in $T$
- [ ] $C_T/N$, with $C_T$ growing exponentially in $T$
- [ ] $C/\sqrt N$ uniformly in $T$
- [ ] $C_TN^{-1/d}$
E: The error source is a CLT-size fluctuation of an i.i.d. average, amplified by Grönwall. Uniformity in $T$ needs extra structure (convexity), and $N^{-1/d}$ is the rate for $W_1$ between empirical and true measures, not for coupled particles.
See: Sznitman's coupling

Q: What is the key construction in Sznitman's proof of propagation of chaos?
- [ ] a Girsanov change of measure that removes the interaction
- [x] i.i.d. McKean–Vlasov copies driven by the same Brownian motions and initial data as the particles
- [ ] a reflection coupling of each pair of particles
- [ ] an exchangeability argument via de Finetti's theorem alone
E: Synchronous coupling makes the noise cancel in $X^i - Y^i$. What remains is a Lipschitz term plus an LLN term for the i.i.d. $Y^j$.
See: Sznitman's coupling

Q: In the noisy Kuramoto model with noise $\sqrt{2D}\,dW$, the incoherent state loses stability when $K$ exceeds…
- [ ] $D$
- [x] $2D$
- [ ] $D/2$
- [ ] $4D$
E: The mode $e^{i\theta}$ grows at rate $K/2 - D$, the drift contribution $K/2$ against diffusive damping $D$. Simulation with $D = 1$ gave $r\approx N^{-1/2}$ at $K = 1.5$ and $r\approx0.72$ at $K = 3$.
See: Long time: when chaos is not uniform

Q: The $N$-particle system with a double-well confinement and attractive interaction at low noise has a unique invariant law, while the limiting equation has three stationary states. Which conclusion is correct?
- [x] propagation of chaos holds on every bounded time interval but not uniformly in time
- [ ] propagation of chaos fails even on bounded time intervals
- [ ] the particle system must also have three invariant laws
- [ ] the limiting equation must in fact have a unique stationary state
E: Sznitman's estimate on $[0,T]$ does not care about long-time behaviour. As $t\to\infty$ at fixed $N$, the particle system tunnels between the mean-field states, so the limits do not commute.
See: Long time: when chaos is not uniform
