---
title: Random walks on lattices and graphs
tags: [markov-chains, random-walks, recurrence, electrical-networks, graph-laplacian, invariance-principle]
created: 2026-10-24
related: [markov-chain-basics, hitting-times-and-harmonic-functions, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, brownian-motion, laws-of-large-numbers-and-clt, feynman-kac-and-dirichlet-problem, black-scholes-and-risk-neutral-pricing]
source: "Probability review section (2026-10)"
---

## Article

Random walks are where Markov chains and potential theory meet most directly. The transition operator is an averaging operator, $I - P$ is a graph Laplacian, harmonic functions are voltages, and the Green's function decides recurrence.

### Random walk on a graph

Let $G = (V,E)$ be connected and locally finite. The **simple random walk** has $P(x,y) = 1/\deg(x)$ for $y \sim x$. More generally, a **network** has symmetric conductances $c(x,y) = c(y,x) \ge 0$; set $c(x) = \sum_y c(x,y)$ and $P(x,y) = c(x,y)/c(x)$. Since $c(x)P(x,y) = c(x,y)$ is symmetric, the walk is **reversible with respect to $\pi \propto c$**. Conversely, every reversible chain is a network walk, with $c(x,y) = \pi(x)P(x,y)$. On a finite graph the simple random walk has $\pi(x) = \deg(x)/2|E|$, so by Kac $E_xT_x^+ = 2|E|/\deg(x)$. It is periodic iff the graph is bipartite.

### The graph Laplacian and the discrete heat equation

$I - P = D^{-1}(D - A)$, where $D - A$ is the combinatorial Laplacian ($D$ the degree matrix, $A$ the adjacency matrix). The symmetric normalized Laplacian $D^{-1/2}(D-A)D^{-1/2}$ has the same spectrum as $I - P$. On $\mathbb Z^d$,
$$
(P - I)f(x) = \frac1{2d}\sum_{i=1}^d\big[f(x+e_i) + f(x-e_i) - 2f(x)\big] = \frac1{2d}\Delta_1 f(x),
$$
the standard $(2d+1)$-point stencil divided by $2d$. So $u_n(x) = E_xf(X_n)$ is exactly the **explicit finite-difference scheme** for $\partial_tu = \kappa\Delta u$ with $\kappa\,\Delta t/h^2 = 1/(2d)$. That is the stability limit, where the centre coefficient is $0$ and all coefficients are nonnegative. In general, **a monotone explicit scheme is the transition matrix of a Markov chain**. This is the idea behind the Kushner–Dupuis Markov chain approximation method for HJB equations. Under diffusive scaling ($x = \sqrt n\,y$, time $nt$) the walk's expectations converge to solutions of $\partial_tu = \frac1{2d}\Delta u$, because one step has covariance $I/d$.

### Local CLT and Green's function

The simple random walk on $\mathbb Z^d$ has period $2$, and the **local CLT** states that, uniformly over $x$ with $n + \sum_i x_i$ even,
$$
P^n(0,x) = 2\Big(\frac{d}{2\pi n}\Big)^{d/2}e^{-d|x|^2/(2n)} + o(n^{-d/2}),
$$
where the factor $2$ comes from the parity restriction. In particular $P^{2n}(0,0) \sim 2\,(d/4\pi n)^{d/2}$: $(\pi n)^{-1/2}$ in $d = 1$, $(\pi n)^{-1}$ in $d = 2$. Checked against exact values: in $d = 1, 2$ at $n = 1000$, and in $d = 3$ at $n = 3000$, the agreement is to $4$ digits.

The **Green's function** $G(x,y) = \sum_n P^n(x,y) = E_x[\#\text{visits to } y]$ is finite iff the walk is transient. It solves $(I-P)G(\cdot,y) = \delta_y$, so it is the fundamental solution of the discrete Laplacian. Since $I - P \approx -\frac1{2d}\Delta$, $G$ is approximately $2d$ times the Newtonian kernel: for $d \ge 3$,
$$
G(0,x) \sim \frac{d\,\Gamma(d/2 - 1)}{2\pi^{d/2}}\,|x|^{2-d}, \qquad \text{e.g. } G(0,x) \sim \frac{3}{2\pi|x|} \text{ in } d = 3.
$$

### Pólya's recurrence theorem

**Theorem (Pólya 1921).** The simple random walk on $\mathbb Z^d$ is recurrent for $d = 1, 2$ and transient for $d \ge 3$.

*Proof.* $\sum_nP^{2n}(0,0) \asymp \sum_n n^{-d/2}$, which diverges iff $d \le 2$. $\square$

In $d = 3$, $G(0,0) \approx 1.5164$, so the walk returns with probability $1 - 1/G(0,0) \approx 0.3405$. This was computed here by summing the exact $P^{2n}(0,0)$ up to $n = 3000$ plus the asymptotic tail. The PDE mirror: Brownian motion in $\mathbb R^d$ is neighbourhood-recurrent iff $\int^\infty t^{-d/2}\,dt = \infty$, iff $d \le 2$. Equivalently, the Newtonian potential $|x|^{2-d}$ decays at infinity only for $d \ge 3$. Recurrence is a large-scale property: every mean-zero, finite-variance, genuinely $2$-dimensional walk on $\mathbb Z^2$ is recurrent, and for bounded-degree graphs recurrence is invariant under rough isometries.

### Electrical networks

Fix $a \ne z$. The **voltage** $v$ with $v(a) = 1$, $v(z) = 0$ and $\sum_yc(x,y)(v(y) - v(x)) = 0$ for $x \ne a,z$ is
$$
v(x) = P_x(T_a < T_z),
$$
since both sides are harmonic off $\{a,z\}$ with the same boundary values, and the [maximum principle](#/note/hitting-times-and-harmonic-functions) gives uniqueness. The current is $i(x,y) = c(x,y)(v(x) - v(y))$ (Ohm's law), and the total current out of $a$ is the **effective conductance** $C_{\mathrm{eff}} = 1/R_{\mathrm{eff}}$. Then:
- **Escape probability**: $P_a(T_z < T_a^+) = C_{\mathrm{eff}}/c(a)$.
- **Dirichlet principle**: $C_{\mathrm{eff}} = \min\big\{\tfrac12\sum_{x,y}c(x,y)(f(x)-f(y))^2 : f(a) = 1,\ f(z) = 0\big\}$, minimized by the voltage (its Euler–Lagrange equation is harmonicity). This is the **capacity** of a condenser.
- **Thomson's principle**: $R_{\mathrm{eff}} = \min\{\sum_e r(e)\theta(e)^2 : \theta \text{ a unit flow from } a \text{ to } z\}$.
- **Rayleigh monotonicity**: raising any conductance can only lower $R_{\mathrm{eff}}$, because each variational formula is a minimum of functionals that are monotone in the conductances.

### Commute times and effective resistance

**Commute time identity**: $E_aT_z + E_zT_a = c_G\,R_{\mathrm{eff}}(a\leftrightarrow z)$ with $c_G = \sum_xc(x)$. For the simple random walk this is $2|E|\,R_{\mathrm{eff}}$. On a path with $n$ edges, $R = n$, so the commute time is $2n^2$ and $E_0T_n = n^2$. Both the identity and the escape-probability formula were checked in exact arithmetic on a $5$-vertex graph by solving the hitting-time and voltage systems. $R_{\mathrm{eff}}$ is a metric on $V$. In graph algorithms it is used for spectral sparsification (sampling edges by effective resistance) and as a commute-time distance.

### Recurrence via resistance

An infinite connected network is recurrent iff $R_{\mathrm{eff}}(a \leftrightarrow \infty) = \lim_n R_{\mathrm{eff}}(a \leftrightarrow B_n^c) = \infty$. This follows from the escape-probability formula, since the probability of escaping to $B_n^c$ before returning is $1/(c(a)R_{\mathrm{eff}}(a\leftrightarrow B_n^c))$.
- **Nash-Williams**: if $\Pi_1, \Pi_2, \dots$ are disjoint edge cutsets separating $a$ from $\infty$ and $\sum_k\big(\sum_{e\in\Pi_k}c(e)\big)^{-1} = \infty$, the network is recurrent. On $\mathbb Z^2$ the edges between the boundaries of the boxes of radius $k$ and $k+1$ form a cutset with $8k+4$ edges, and $\sum 1/(8k+4) = \infty$. This proves Pólya in $d = 2$ with no computation.
- **Transience of $\mathbb Z^3$**: spread a unit flow radially. Across the sphere of radius $r$ it puts about $r^{-2}$ on each of about $r^2$ edges, so the energy is $\sum_r r^2\cdot r^{-4} < \infty$. The continuum version: the resistance of $\mathbb R^d$ to infinity is $\int^\infty r^{1-d}\,dr$, finite iff $d \ge 3$.
- The binary tree is transient: the effective resistance from the root to infinity is $\sum_k 2^{-(k+1)} = 1$ with unit resistors.

### Donsker's invariance principle

**Theorem.** Let $\xi_i$ be i.i.d. with $E\xi = 0$ and $E\xi^2 = \sigma^2 \in (0,\infty)$, $S_n = \sum_{i\le n}\xi_i$, and let $W_n$ be the linear interpolation of $t \mapsto S_{\lfloor nt\rfloor}/(\sigma\sqrt n)$. Then $W_n \Rightarrow W$, standard Brownian motion, in $C[0,1]$ with the sup norm.

For the simple random walk on $\mathbb Z^d$, $S_{\lfloor nt\rfloor}/\sqrt n$ converges to a Brownian motion with covariance $tI/d$. By the continuous mapping theorem, functionals converge. For example $\max_{k\le n}S_k/(\sigma\sqrt n) \Rightarrow \max_{[0,1]}W \overset{d}{=} |N(0,1)|$ (reflection principle), and the fraction of time the walk is positive converges to the arcsine law. Discrete harmonic measures converge to Brownian ones on domains with regular boundary. This is the probabilistic proof that the 5-point scheme for the Dirichlet problem converges. The binomial tree of option pricing is a random walk, and Donsker's theorem is how it converges to Black–Scholes ([risk-neutral pricing](#/note/black-scholes-and-risk-neutral-pricing)).

### Applications

- **Biology**: random-walk models of cell, bacterial and animal movement give diffusion and drift–diffusion PDEs in the diffusive limit. Biased or reinforced walks give chemotaxis equations of Keller–Segel type.
- **Machine learning**: graph-based semi-supervised learning by harmonic extension (labels as boundary data, prediction $= P_x(\text{hit a 1-label before a 0-label})$), spectral clustering and diffusion maps through the eigenvectors of $I - P$, and resistance-based graph sparsification.
- **Physics and chemistry**: polymers and diffusion-limited reactions. The self-avoiding walk, though, is not a Markov chain.

## Cards

Q: Stationary law and mean return times for simple random walk on a finite connected graph?
A: $\pi(x) = \deg(x)/2|E|$, so $E_xT_x^+ = 2|E|/\deg(x)$ by Kac's formula.
See: Random walk on a graph

Q: Why is every reversible chain a random walk on a weighted graph?
A: Set $c(x,y) = \pi(x)P(x,y)$. It is symmetric by detailed balance, $c(x) = \pi(x)$, and $P(x,y) = c(x,y)/c(x)$.
See: Random walk on a graph

Q: What finite-difference scheme is simple random walk on $\mathbb Z^d$, and what does this say about monotone schemes?
A: $E_xf(X_n)$ is the explicit scheme for $\partial_tu = \kappa\Delta u$ at the stability limit $\kappa\Delta t/h^2 = 1/(2d)$. Any monotone (nonnegative-coefficient) explicit scheme is a Markov transition matrix, which is the Kushner–Dupuis approach to HJB.
See: The graph Laplacian and the discrete heat equation

Q: Local CLT: asymptotics of $P^{2n}(0,0)$ for simple random walk on $\mathbb Z^d$?
A: $P^{2n}(0,0) \sim 2(d/4\pi n)^{d/2}$: $(\pi n)^{-1/2}$ for $d = 1$ and $(\pi n)^{-1}$ for $d = 2$. The factor $2$ comes from periodicity.
See: Local CLT and Green's function

Q: Why is simple random walk recurrent in $d \le 2$ and transient in $d \ge 3$ (Pólya)?
A: $\sum_nP^{2n}(0,0) \asymp \sum n^{-d/2}$ is the expected number of returns, and it diverges iff $d \le 2$. The Brownian analogue is $\int^\infty t^{-d/2}\,dt$.
See: Pólya's recurrence theorem

Q: Probability that simple random walk on $\mathbb Z^3$ ever returns to the origin?
A: About $0.34$ ($1 - 1/G(0,0)$ with $G(0,0) \approx 1.516$ expected visits).
See: Pólya's recurrence theorem

Q: Asymptotics of the Green's function of simple random walk on $\mathbb Z^3$, and why?
A: $G(0,x) \sim 3/(2\pi|x|)$. Since $I - P \approx -\frac16\Delta$, $G \approx 6\times\frac1{4\pi|x|}$, six times the Newtonian kernel.
See: Local CLT and Green's function

Q: What does the voltage between $a$ (at $1$) and $z$ (at $0$) mean probabilistically, and what is the escape probability?
A: $v(x) = P_x(T_a < T_z)$, and $P_a(T_z < T_a^+) = C_{\mathrm{eff}}/c(a)$.
See: Electrical networks

Q: What is the Dirichlet principle for effective conductance, and its PDE name?
A: $C_{\mathrm{eff}} = \min\{\tfrac12\sum c(x,y)(f(x)-f(y))^2 : f(a)=1, f(z)=0\}$, attained at the voltage. It is the capacity of a condenser.
See: Electrical networks

Q: State the commute time identity.
A: $E_aT_z + E_zT_a = c_G R_{\mathrm{eff}}(a\leftrightarrow z)$ with $c_G = \sum_xc(x)$, i.e. $2|E|R_{\mathrm{eff}}$ for simple random walk. On a path of $n$ edges, the commute time is $2n^2$.
See: Commute times and effective resistance

Q: How does Nash-Williams' criterion prove recurrence of $\mathbb Z^2$?
A: The cutsets between boxes of radius $k$ and $k+1$ have $8k+4$ edges, and $\sum_k 1/(8k+4) = \infty$, so $R_{\mathrm{eff}}(0\leftrightarrow\infty) = \infty$.
See: Recurrence via resistance

Q: State Donsker's invariance principle with its hypotheses.
A: $\xi_i$ i.i.d. with mean $0$ and variance $\sigma^2 \in (0,\infty)$. The interpolated $S_{\lfloor nt\rfloor}/(\sigma\sqrt n)$ converges in law to Brownian motion in $C[0,1]$.
See: Donsker's invariance principle

## Quiz

Q: Simple random walk on a star graph with one centre and $5$ leaves. The expected return time to the centre is…
- [x] $2$
- [ ] $6$
- [ ] $10$
- [ ] $5$
E: $2|E|/\deg = 10/5$. Indeed, every excursion is centre → leaf → centre. The return time to a leaf is $10$.
See: Random walk on a graph

Q: Which of these walks is recurrent?
- [x] simple random walk on $\mathbb Z^2$
- [ ] simple random walk on $\mathbb Z^3$
- [ ] simple random walk on the infinite binary tree
- [ ] the walk on $\mathbb Z$ with up-probability $0.51$
E: $\mathbb Z^2$ is recurrent (Pólya, or Nash-Williams). $\mathbb Z^3$ and the tree have finite resistance to infinity, and the biased walk escapes by the law of large numbers.
See: Recurrence via resistance

Q: Expected commute time between the two ends of a path with $n$ edges, for simple random walk?
- [x] $2n^2$
- [ ] $n^2$
- [ ] $2n$
- [ ] $n(n+1)$
E: $2|E|R_{\mathrm{eff}} = 2n\cdot n$. Each one-way trip $E_0T_n$ is $n^2$.
See: Commute times and effective resistance

Q: Simple random walk on $\mathbb Z^d$ under diffusive scaling: $u(t,y) = \lim E_{\sqrt n y}\,f(X_{\lfloor nt\rfloor}/\sqrt n)$ solves…
- [x] $\partial_tu = \frac1{2d}\Delta u$
- [ ] $\partial_tu = \frac12\Delta u$
- [ ] $\partial_tu = \Delta u$
- [ ] $\partial_tu = \frac1d\Delta u$
E: One step has covariance $I/d$, so the generator of the limit is $\tfrac12\cdot\tfrac1d\Delta$. Equivalently, $P - I = \frac1{2d}\Delta_1$. In $d = 1$ this is $\tfrac12\Delta$.
See: The graph Laplacian and the discrete heat equation
