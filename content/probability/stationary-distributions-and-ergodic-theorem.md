---
title: Stationary distributions, convergence and the ergodic theorem
tags: [markov-chains, stationary-distribution, ergodic-theorem, reversibility, detailed-balance, pagerank]
created: 2026-10-24
related: [markov-chain-basics, hitting-times-and-harmonic-functions, mixing-times-and-spectral-gap, markov-chain-monte-carlo, continuous-time-markov-chains, random-walks-on-lattices-and-graphs, kolmogorov-equations-and-fokker-planck, laws-of-large-numbers-and-clt, stochastic-stability, moran-fixation-probability]
source: "Probability review section (2026-10)"
---

## Article

The long-run theory of a Markov chain rests on three theorems, and each has its own hypotheses: existence and uniqueness of $\pi$ (irreducible, positive recurrent), convergence of $P^n$ (add aperiodicity), and the ergodic theorem for time averages (aperiodicity not needed).

### Invariant measures and stationary distributions

An **invariant measure** is a $\lambda : S \to [0,\infty)$, not identically zero, with $\lambda P = \lambda$. A **stationary distribution** is an invariant probability measure $\pi$. If $X_0 \sim \pi$, then $X_n \sim \pi$ for every $n$, and $(X_n)$ is a stationary process. In PDE terms, $\pi P = \pi$ is the stationary forward equation $L^*\pi = 0$.

### Existence and uniqueness

**Theorem.** Let $P$ be irreducible on a countable $S$.
1. If $P$ is recurrent, then for any fixed $k$, $\gamma^k(x) = E_k\sum_{n=0}^{T_k^+-1}\mathbf 1\{X_n = x\}$ (the expected number of visits to $x$ during one excursion from $k$) is an invariant measure with $0 < \gamma^k < \infty$, and every invariant measure is a multiple of it.
2. The following are equivalent: some state is positive recurrent; every state is; a stationary distribution exists. In that case it is **unique** and $\pi(x) = 1/m_x$, with $m_x = E_xT_x^+$.
3. A null-recurrent chain has an invariant measure, unique up to scaling, with infinite mass (counting measure for the simple random walk on $\mathbb Z$). A transient chain has no stationary distribution but may have invariant measures, and they need not be unique. For the walk on $\mathbb Z$ with up-probability $p \ne \frac12$, both counting measure and $(p/q)^x$ are invariant.

A finite irreducible chain is positive recurrent, so it has a unique $\pi$, and $\pi > 0$. A finite reducible chain has one stationary distribution supported on each closed class, every stationary distribution is a convex combination of these, and transient states get mass $0$.

### Kac's formula

$\pi(x) = 1/E_xT_x^+$: the long-run fraction of time at $x$ is the reciprocal of the mean return time. It follows from part 1 of the theorem, because the total mass of $\gamma^x$ is $E_xT_x^+$. **Ehrenfest urn**: $N$ balls in two urns, and at each step a uniformly chosen ball changes urns. The stationary law of the number in urn 1 is $\mathrm{Bin}(N,\tfrac12)$, so starting from an empty urn,
$$
E_0T_0^+ = 2^N.
$$
The chain is recurrent, but for $N \sim 10^{23}$ molecules the return to the ordered state takes absurdly long. This is Kac's resolution of the Zermelo–Boltzmann recurrence paradox. Checked: $E_0T_0^+ = 16$ and $1024$ for $N = 4$ and $10$ by exact linear solves, and $1031$ in simulation for $N = 10$. Mean return times simulated on a random $4$-state chain agreed with $1/\pi$ to within $1\%$.

### Perron–Frobenius on a finite state space

Let $P$ be irreducible on a finite $S$. Then $1$ is a **simple** eigenvalue, with right eigenvector $\mathbf 1$ and a left eigenvector $\pi > 0$. Every eigenvalue has $|\lambda| \le 1$. If the period is $d$, the eigenvalues on the unit circle are exactly the $d$-th roots of unity, each simple, and the whole spectrum is invariant under rotation by $2\pi/d$. If $P$ is aperiodic, $1$ is the only eigenvalue of modulus $1$, and $P^n \to \mathbf 1\pi$ at the geometric rate set by the second-largest modulus (times polynomial factors if there are nontrivial Jordan blocks).

### The convergence theorem

**Theorem.** If $P$ is **irreducible, aperiodic and positive recurrent** with stationary $\pi$, then for every initial law $\mu$, $\|\mu P^n - \pi\|_{TV} \to 0$. In particular $P^n(x,y) \to \pi(y)$.

*Proof (Doeblin's coupling).* Run $X$ from $\mu$ and an independent $Y$ from $\pi$. The product chain $P\otimes P$ is irreducible, and this is **where aperiodicity is used**, through $P^n(x,y) > 0$ for all large $n$. It has the stationary law $\pi\otimes\pi$, so it is recurrent and hits the diagonal at an a.s. finite time $\tau$. From $\tau$ on, let $X$ follow $Y$. Then $\|\mu P^n - \pi\|_{TV} \le P(\tau > n) \to 0$. $\square$

Without the hypotheses:
- Periodic: the two-state flip has $P^n$ oscillating, although the Cesàro averages $\frac1n\sum_{k<n}P^k \to \mathbf 1\pi$.
- Null recurrent or transient (irreducible): $P^n(x,y) \to 0$ for all $x, y$.
- Finite, irreducible, aperiodic: the convergence is **geometric**, $\max_x\|P^n(x,\cdot) - \pi\|_{TV} \le C\alpha^n$ with $\alpha < 1$. Some power satisfies the Doeblin minorization $P^r(x,y) \ge \delta\,\pi(y)$, and each block of $r$ steps couples with probability $\delta$. Rates are the subject of [the next note](#/note/mixing-times-and-spectral-gap).

### The ergodic theorem

**Theorem.** If $P$ is **irreducible and positive recurrent** with stationary $\pi$ (aperiodicity is *not* needed) and $f \in L^1(\pi)$, then for every initial law
$$
\frac1n\sum_{k=0}^{n-1} f(X_k) \to \sum_x \pi(x)f(x) \quad\text{a.s.}
$$
*Proof idea.* By the strong Markov property, the excursions between successive visits to a fixed state are i.i.d., so the theorem is the strong law of large numbers for the excursion sums (a renewal–reward argument). With $f = \mathbf 1_x$: the fraction of time spent at $x$ tends to $1/m_x$. For irreducible null-recurrent or transient chains, that fraction tends to $0$.

### The Poisson equation and the Markov chain CLT

Let $S$ be finite, $P$ irreducible, and $\bar f = f - \pi(f)$. By the Fredholm alternative, $\ker(I - P)$ is the constants and $\operatorname{ran}(I-P) = \{h : \pi(h) = 0\}$, so the **Poisson equation**
$$
(I - P)g = \bar f
$$
has a solution, unique up to an additive constant. Then $M_n = \sum_{k=1}^n\big[g(X_k) - Pg(X_{k-1})\big]$ is a martingale and $\sum_{k=0}^{n-1}\bar f(X_k) = M_n + g(X_0) - g(X_n)$. The martingale CLT gives $n^{-1/2}\sum_{k<n}\bar f(X_k) \Rightarrow N(0,\sigma_f^2)$ with
$$
\sigma_f^2 = \|g\|_{\pi}^2 - \|Pg\|_{\pi}^2 = 2\langle\bar f, g\rangle_\pi - \langle\bar f,\bar f\rangle_\pi = \operatorname{Var}_\pi(f) + 2\sum_{k\ge1}\operatorname{Cov}_\pi\big(f(X_0), f(X_k)\big),
$$
where the series form requires aperiodicity. This is the **corrector (cell) problem of homogenization**: the diffusive limit of an additive functional comes from solving $-Lg = \bar f$. For the two-state chain with $f = \mathbf 1_{\{2\}}$, $\sigma^2 = \pi_1\pi_2\,(2-a-b)/(a+b)$. That is $0.75$ for $a = 0.3$, $b = 0.1$, against $0.747$ from batch means in simulation. It is four times $\operatorname{Var}_\pi f = 0.1875$, because positive autocorrelation inflates the variance.

### Detailed balance and reversibility

$P$ satisfies **detailed balance** with respect to $\pi > 0$ if $\pi(x)P(x,y) = \pi(y)P(y,x)$ for all $x,y$. Summing over $x$ shows that $\pi$ is stationary. The following are equivalent:
- (a) detailed balance;
- (b) $P$ is **self-adjoint on $L^2(\pi)$**: $\langle f, Pg\rangle_\pi = \langle Pf, g\rangle_\pi$;
- (c) **reversibility**: under $P_\pi$, $(X_0,\dots,X_n)$ and $(X_n,\dots,X_0)$ have the same law;
- (d) for irreducible $P$, **Kolmogorov's criterion**: around every cycle, $\prod_i P(x_i,x_{i+1}) = \prod_i P(x_{i+1},x_i)$.

The time reversal of a stationary chain has kernel $P^*(x,y) = \pi(y)P(y,x)/\pi(x)$, the $L^2(\pi)$-adjoint. Self-adjointness gives a real spectrum in $[-1,1]$, an orthonormal eigenbasis, and the variational formula for the spectral gap. The PDE picture: $dX = b\,dt + \sqrt2\,dW$ with invariant density $\pi$ is reversible iff $b = \nabla\log\pi$. The drift $b = \nabla\log\pi + c$ with $\nabla\cdot(c\,\pi) = 0$ also preserves $\pi$, but irreversibly. Kolmogorov's criterion is the discrete statement that the "drift" $\log\big(P(x,y)/P(y,x)\big)$ is a gradient: under detailed balance it equals $\log\pi(y) - \log\pi(x)$, so its sum around every cycle is $0$.

### Birth–death chains and the Ehrenfest urn

Let $P(x,x+1) = p_x$, $P(x,x-1) = q_x$ and $P(x,x) = r_x$ on $\{0,\dots,N\}$ or $\mathbb N$, with $p_x > 0$ below the top and $q_x > 0$ above $0$. In a stationary state the net flow across each edge $\{x,x+1\}$ must vanish (the state graph is a path), so **every stationary birth–death chain is reversible**, and
$$
\pi(x)p_x = \pi(x+1)q_{x+1} \quad\Longrightarrow\quad \pi(x) = \pi(0)\prod_{k=1}^{x}\frac{p_{k-1}}{q_k}.
$$
On $\mathbb N$ the chain is positive recurrent iff $\sum_x\prod_{k=1}^x p_{k-1}/q_k < \infty$.
- **Reflected walk.** $p_x = p$, $q_x = q$ for $x \ge 1$ and $r_0 = q$: $\pi(x) = (1 - p/q)(p/q)^x$ iff $p < q$, the discrete-time cousin of the [M/M/1 queue](#/note/continuous-time-markov-chains).
- **Ehrenfest.** $p_x = (N-x)/N$ and $q_x = x/N$, so $\pi(x) = \binom Nx 2^{-N}$, using $\binom Nx (N-x) = \binom N{x+1}(x+1)$. The chain has period $2$, so $P^n$ does not converge, although the ergodic theorem holds. Compare $E_0T_0^+ = 2^N$ with $E_{N/2}T^+ = 1/\pi(N/2) \approx \sqrt{\pi N/2}$. For $N = 10$ these are $1024$ and $256/63 \approx 4.06$.

### PageRank

Model the web as a graph with $P(i,j) = 1/\mathrm{outdeg}(i)$ for each link $i \to j$, and give dangling pages (no out-links) uniform rows. The **Google matrix** is
$$
G = \alpha P + (1-\alpha)\mathbf 1 v, \qquad \alpha \in (0,1)\ (\text{originally } 0.85),
$$
with $v$ a teleportation distribution, e.g. uniform. If $v > 0$, then $G > 0$ entrywise, so it is irreducible and aperiodic and has a unique stationary $\pi$: the **PageRank** vector. For any two probability vectors, $(\mu - \pi)\mathbf 1 = 0$, so $(\mu - \pi)G = \alpha(\mu - \pi)P$ and
$$
\|\mu G^n - \pi\|_1 \le \alpha^n\|\mu - \pi\|_1.
$$
Power iteration converges at rate $\alpha$ **whatever the web graph**, and every eigenvalue $\lambda \ne 1$ of $G$ has $|\lambda| \le \alpha$. In closed form $\pi = (1-\alpha)\,v\,(I - \alpha P)^{-1} = (1-\alpha)\sum_n\alpha^n vP^n$: PageRank is the discounted occupation measure of a surfer who restarts from $v$ after a geometric time, a resolvent. On a $5$-page example with a dangling node, the ratio of successive $\ell^1$ errors never exceeded $0.85$.

### Applications

- **Statistical physics**: Ehrenfest and Kac; Gibbs measures as stationary laws of Glauber dynamics.
- **Population genetics**: with mutation, the [Moran chain](#/note/moran-fixation-probability) is irreducible, and its stationary law in the rare-mutation limit gives [stochastic stability](#/note/stochastic-stability).
- **MCMC** runs the theory backwards: given $\pi$, build a $P$ with detailed balance and use the ergodic theorem ([MCMC](#/note/markov-chain-monte-carlo)).
- **Economics and finance**: credit-rating and income-mobility transition matrices, where $\pi$ is the long-run distribution across classes.

## Cards

Q: For an irreducible chain, when does a stationary distribution exist, and what is it?
A: Iff the chain is positive recurrent. It is then unique, and $\pi(x) = 1/E_xT_x^+$ (Kac).
See: Existence and uniqueness

Q: Ehrenfest urn with $N$ balls, started with urn 1 empty: what is the expected return time to that state, and why?
A: $2^N$. The stationary law is $\mathrm{Bin}(N,\tfrac12)$, so $\pi(0) = 2^{-N}$, and $E_0T_0^+ = 1/\pi(0)$ by Kac's formula.
See: Kac's formula

Q: State the convergence theorem for Markov chains with all its hypotheses.
A: If $P$ is irreducible, aperiodic and positive recurrent with stationary $\pi$, then $\|\mu P^n - \pi\|_{TV} \to 0$ for every initial law $\mu$.
See: The convergence theorem

Q: Where does aperiodicity enter Doeblin's coupling proof of the convergence theorem?
A: It makes the product chain $P\otimes P$ irreducible, since $P^n(x,y) > 0$ for all large $n$. Then two independent copies meet a.s. For the two-state flip started at different states, they never meet.
See: The convergence theorem

Q: State the ergodic theorem for Markov chains with its hypotheses. Is aperiodicity needed?
A: If $P$ is irreducible and positive recurrent and $f\in L^1(\pi)$, then $\frac1n\sum_{k<n}f(X_k) \to \pi(f)$ a.s. from any initial law. Aperiodicity is not needed: the proof applies the SLLN to i.i.d. excursions.
See: The ergodic theorem

Q: Perron–Frobenius for an irreducible finite stochastic matrix of period $d$: what are the eigenvalues of modulus $1$?
A: Exactly the $d$-th roots of unity, each simple. So $1$ is the only one iff the chain is aperiodic.
See: Perron–Frobenius on a finite state space

Q: Detailed balance is equivalent to which operator property, and what is the diffusion analogue?
A: Self-adjointness of $P$ on $L^2(\pi)$. For $dX = b\,dt + \sqrt2\,dW$ with invariant density $\pi$, reversibility holds iff the drift is a gradient, $b = \nabla\log\pi$.
See: Detailed balance and reversibility

Q: State Kolmogorov's criterion for reversibility.
A: An irreducible $P$ is reversible iff, around every cycle, the product of the transition probabilities equals the product in the reverse direction. Equivalently, $\log(P(x,y)/P(y,x))$ is a gradient $\log\pi(y) - \log\pi(x)$.
See: Detailed balance and reversibility

Q: Stationary law of a birth–death chain, and why it is always reversible?
A: $\pi(x) = \pi(0)\prod_{k=1}^x p_{k-1}/q_k$. The state graph is a path, so stationarity forces zero net flow across each edge, which is detailed balance.
See: Birth–death chains and the Ehrenfest urn

Q: How does the Poisson equation give the asymptotic variance in the Markov chain CLT?
A: Solve $(I-P)g = f - \pi(f)$. Then $\sum\bar f(X_k)$ is a martingale plus a bounded boundary term, and $\sigma_f^2 = 2\langle\bar f, g\rangle_\pi - \|\bar f\|_\pi^2$. This is the corrector equation of homogenization.
See: The Poisson equation and the Markov chain CLT

Q: Why does PageRank power iteration converge at rate $\alpha$ for every web graph?
A: For probability vectors $\mu$, $(\mu-\pi)\mathbf 1 = 0$ kills the teleportation term, so $(\mu - \pi)G = \alpha(\mu-\pi)P$, and $\|\cdot\|_1$ contracts by $\alpha$ each step.
See: PageRank

Q: Write PageRank in closed form, and interpret it.
A: $\pi = (1-\alpha)v(I - \alpha P)^{-1} = (1-\alpha)\sum_n\alpha^n vP^n$: the occupation measure of a surfer started from $v$ and killed (restarted) after a geometric time, i.e. a resolvent.
See: PageRank

Q: Can a transient chain have an invariant measure? Give an example.
A: Yes. The walk on $\mathbb Z$ with up-probability $p \ne \frac12$ has two non-proportional invariant measures, counting measure and $(p/q)^x$, but no stationary distribution.
See: Existence and uniqueness

## Quiz

Q: Ehrenfest urn with $10$ balls, started with urn 1 empty. The expected number of steps to return to that state is…
- [x] $1024$
- [ ] $252$
- [ ] $11$
- [ ] $10$
E: Kac's formula: $1/\pi(0) = 2^{10}$. $252 = \binom{10}{5}$ belongs to the middle state, and $11$ is the number of states.
See: Kac's formula

Q: An irreducible chain on a finite set has period $2$. Then…
- [x] it has a unique stationary $\pi$ and the Cesàro averages of $P^n$ converge, but $P^n$ need not
- [ ] it has no stationary distribution
- [ ] it has two stationary distributions, one per parity class
- [ ] $P^n \to \mathbf 1\pi$ anyway, since the state space is finite
E: Finite irreducible implies positive recurrent, so $\pi$ exists and is unique, and the ergodic theorem holds. Convergence of $P^n$ fails because $-1$ is an eigenvalue. The parity classes are not closed, so they don't carry stationary laws.
See: The convergence theorem

Q: PageRank with $\alpha = 0.85$: after $50$ power iterations the $\ell^1$ error has shrunk by at least a factor of…
- [x] $0.85^{50} \approx 3\times10^{-4}$
- [ ] $0.15^{50}$
- [ ] $0.85^{25}$
- [ ] nothing can be said without the second eigenvalue of $P$
E: $(\mu - \pi)G = \alpha(\mu-\pi)P$ and $P$ is an $\ell^1$ contraction on row vectors, so the error contracts by $\alpha$ per step for any graph.
See: PageRank

Q: Which chains always satisfy detailed balance with respect to their stationary distribution?
- [x] stationary birth–death chains
- [ ] doubly stochastic chains
- [ ] irreducible aperiodic chains
- [ ] the walk on a directed cycle that always steps clockwise
E: On a path, zero net flow across each edge is forced. Doubly stochastic chains have uniform $\pi$ but need not be symmetric, and the clockwise walk is the extreme non-reversible case: its reversal goes counterclockwise.
See: Birth–death chains and the Ehrenfest urn
