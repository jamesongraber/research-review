---
title: Hitting times and harmonic functions
tags: [markov-chains, harmonic-functions, dirichlet-problem, maximum-principle, gamblers-ruin]
created: 2026-10-24
related: [markov-chain-basics, stationary-distributions-and-ergodic-theorem, random-walks-on-lattices-and-graphs, feynman-kac-and-dirichlet-problem, martingales-and-optional-stopping, moran-fixation-probability, wright-fisher-and-kimura-diffusion, branching-process-resistance, evolutionary-steering-collateral-sensitivity]
source: "Probability review section (2026-10)"
---

## Article

Hitting probabilities and expected hitting times of a Markov chain solve **linear boundary value problems for $I - P$**. These are the discrete Dirichlet and Poisson problems, and they come with the same maximum principle as their continuous counterparts. Notation: $A \subset S$ is the target ("boundary"), $D = S\setminus A$ the "domain", and $H_A = \inf\{n \ge 0 : X_n \in A\}$ the hitting time.

### First-step analysis

Condition on $X_1$ and use the Markov property at time $1$: for $x \in D$,
$$
P_x(H_A < \infty) = \sum_y P(x,y)\,P_y(H_A < \infty), \qquad E_x H_A = 1 + \sum_y P(x,y)\,E_y H_A.
$$
Every formula below is one of these two identities plus a uniqueness argument.

### Hitting probabilities: a discrete Dirichlet problem

**Theorem.** $h(x) = P_x(H_A < \infty)$ is the **minimal nonnegative solution** of
$$
h = 1 \text{ on } A, \qquad (I - P)h = 0 \text{ on } D.
$$
More generally, for bounded boundary data $g$, $u(x) = E_x\big[g(X_{H_A});\,H_A < \infty\big]$ solves $(I-P)u = 0$ on $D$, $u = g$ on $A$. The law of $X_{H_A}$ under $P_x$ is the **discrete harmonic measure**. This is the analogue of Kakutani's representation $u(x) = E_x\,g(B_\tau)$ for the Dirichlet problem $\Delta u = 0$ in $D$, $u = g$ on $\partial D$ ([Feynman–Kac and the Dirichlet problem](#/note/feynman-kac-and-dirichlet-problem)).

### Expected hitting times: a discrete Poisson problem

**Theorem.** $k(x) = E_x H_A$ is the minimal nonnegative solution of
$$
k = 0 \text{ on } A, \qquad (I - P)k = 1 \text{ on } D,
$$
the analogue of $-Lu = 1$, $u|_{\partial D} = 0$ for $E_x\tau$. More generally, for $f \ge 0$, $u(x) = E_x\sum_{n < H_A} f(X_n)$ solves $(I - P)u = f$ on $D$, $u = 0$ on $A$, and
$$
u(x) = \sum_{y\in D} G_D(x,y)f(y), \qquad G_D = (I - P_D)^{-1} = \sum_{n\ge0}P_D^n,
$$
where $P_D$ is $P$ restricted to $D\times D$ and $G_D(x,y)$ is the expected number of visits to $y$ before $H_A$. This is the **Green's function of the domain** $D$. With discounting, $E_x\sum_{n<H_A}\beta^n f(X_n)$ solves $(I - \beta P)u = f$, the discrete resolvent equation.

### The maximum principle and uniqueness

**Discrete maximum principle.** Let $D$ be finite, suppose $A$ is accessible from every $x \in D$, and let $u$ be bounded with $u \le Pu$ on $D$ (subharmonic). Then $\max_D u \le \sup_A u$.

*Proof.* Let $M = \max_D u$, attained at $x_0$, and suppose $M > \sup_A u$. From $u(x_0) \le \sum_y P(x_0,y)u(y) \le M$, every $y$ with $P(x_0,y) > 0$ has $u(y) = M$, so $y \in D$ and $y$ is again a maximum point. Following a path from $x_0$ to $A$ gives a contradiction. $\square$

Consequences:
- **Uniqueness.** On a finite $D$ from which $A$ is accessible, the Dirichlet and Poisson problems have unique solutions: the difference of two solutions is harmonic with zero boundary values, so it is $\le 0$ and $\ge 0$.
- **Comparison.** If $(I-P)u \le (I-P)v$ on $D$ and $u \le v$ on $A$, then $u \le v$ on $D$.
- **Probabilistic proof.** If $u$ is bounded and harmonic on $D$, then $u(X_{n\wedge H_A})$ is a bounded martingale. Since $H_A < \infty$ a.s., optional stopping gives $u(x) = E_x u(X_{H_A})$.

### Minimality on infinite state spaces

On an infinite $D$ the boundary problem does not determine $h$, and "minimal" is the missing **condition at infinity**. Take the walk on $\mathbb N$ that steps up with probability $p$ and down with probability $q = 1-p$, absorbed at $0$. The equation $h(x) = p\,h(x+1) + q\,h(x-1)$ with $h(0) = 1$ has the solutions $h = (1 - B) + B\,(q/p)^x$.
- If $p > q$: both $h \equiv 1$ and $h = (q/p)^x$ are nonnegative solutions. The ruin probability is the minimal one, $(q/p)^x$.
- If $p \le q$: nonnegativity forces $B \ge 0$, so the minimal solution is $h \equiv 1$. Ruin is certain.

The minimal solution is also the limit of the problems on finite boxes $\{0,\dots,N\}$ with an absorbing upper end, as $N\to\infty$. The same principle gives the extinction probability of a [branching process](#/note/branching-process-resistance) as the *smallest* root of $f(s) = s$ in $[0,1]$.

### Gambler's ruin, fair

Wealth $x \in \{0,\dots,N\}$ moves $\pm1$ with probability $\tfrac12$ each and stops at $0$ or $N$. Harmonic means a vanishing second difference, so
$$
P_x(H_N < H_0) = \frac{x}{N}, \qquad E_x T = x(N - x),
$$
since $(I-P)k = 1$ reads $k(x+1) - 2k(x) + k(x-1) = -2$. These are exactly the Brownian formulas on $(0,N)$ ($u'' = 0$, and $\tfrac12u'' = -1$): the walk's generator is $\tfrac12\times$ the second difference, and second differences are exact on quadratics. Starting at \$50 with a target of \$100 takes $2500$ fair \$1 bets on average. The fundamental matrix $G_D$ is the Dirichlet Green's function of $-\tfrac12\,d^2/dx^2$ on $(0,N)$, exactly at the lattice points: $G_D(x,y) = 2x(N-y)/N$ for $x \le y$. For $N = 4$ this gives $\begin{pmatrix}3/2&1&1/2\\1&2&1\\1/2&1&3/2\end{pmatrix}$, with row sums $3, 4, 3 = x(4-x)$.

### Gambler's ruin, unfair

Let $p \ne q$ and $r = q/p$. The harmonic functions are spanned by $1$ and $r^x$ (the roots of $p\lambda^2 - \lambda + q = 0$), and $x/(q-p)$ is a particular solution of $(I-P)k = 1$. Hence
$$
P_x(H_N < H_0) = \frac{1 - r^x}{1 - r^N}, \qquad E_x T = \frac{x}{q-p} - \frac{N}{q-p}\cdot\frac{1 - r^x}{1 - r^N}.
$$
$r^x$ is the discrete **scale function**, the analogue of $s(x) = e^{-2\mu x/\sigma^2}$ for Brownian motion with drift $\mu$ and variance $\sigma^2$.

Roulette, even-money bets with $p = 18/38$, from \$50 aiming for \$100:
- \$1 stakes: $P(\text{win}) \approx 0.0051$, after about $940$ bets on average;
- \$10 stakes (the problem with $x = 5$, $N = 10$): $P(\text{win}) = 1/(1 + r^5) \approx 0.371$;
- one \$50 stake: $18/38 \approx 0.474$.

In a subfair game, small stakes give the negative drift time to act, so **bold play beats timid play**. For $p < q$ (so $r > 1$), $P_x(\text{win}) = (r^x - 1)/(r^N - 1) \le r^{-(N-x)}$, with near-equality once $x$ is large: exponentially small in the distance to the goal.

All formulas in the last two sections were checked by solving the linear systems in exact arithmetic for several $(N, p)$, and the unfair case also by simulation ($N = 10$, $x = 3$, $p = 0.4$: $E_xT = 12.90$ exactly, $12.86$ simulated).

### Absorbing chains and the fundamental matrix

Write a finite chain with transient states $D$ and absorbing states $A$ in block form $P = \begin{pmatrix} Q & R\\ 0 & I\end{pmatrix}$. If absorption is accessible from every transient state, $Q^n \to 0$ (spectral radius $< 1$), and $N = (I - Q)^{-1} = \sum_n Q^n$ exists:
- $N(x,y)$ is the expected number of visits to $y$ starting from $x$ before absorption;
- $N\mathbf 1$ is the vector of expected absorption times;
- $NR$ is the matrix of absorption probabilities, $B(x,a) = P_x(X_{H_A} = a)$.

### Applications

- **Fixation probabilities.** A birth–death chain on $\{0,\dots,N\}$ with up-probabilities $p_i$ and down-probabilities $q_i$ and absorbing ends has
$$
P_x(H_N < H_0) = \frac{\sum_{k=0}^{x-1}\prod_{i=1}^{k}\gamma_i}{\sum_{k=0}^{N-1}\prod_{i=1}^{k}\gamma_i}, \qquad \gamma_i = \frac{q_i}{p_i}.
$$
With $x = 1$ this is the [Moran fixation probability](#/note/moran-fixation-probability). The neutral case $\gamma_i \equiv 1$ is the fair gambler's ruin, which gives $1/N$.
- **Population genetics.** In the neutral Wright–Fisher chain the allele frequency is a bounded martingale, so the fixation probability equals the initial frequency. Its diffusion limit is the backward equation in [Kimura's theory](#/note/wright-fisher-and-kimura-diffusion).
- **Sequential drug therapy.** The probabilities of reaching resistant genotypes in [evolutionary steering](#/note/evolutionary-steering-collateral-sensitivity) are absorption probabilities $NR$ of products of transition matrices.
- **Electrical networks.** Harmonic functions with boundary values $1$ and $0$ are voltages ([random walks and electrical networks](#/note/random-walks-on-lattices-and-graphs)).

## Cards

Q: Characterize $h(x) = P_x(H_A < \infty)$ as the solution of a linear problem.
A: It is the minimal nonnegative solution of $h = 1$ on $A$ and $h = Ph$ (i.e. $(I-P)h = 0$) off $A$: a discrete Dirichlet problem.
See: Hitting probabilities: a discrete Dirichlet problem

Q: What linear problem does $k(x) = E_xH_A$ solve, and what is its PDE analogue?
A: The minimal nonnegative solution of $k = 0$ on $A$, $(I-P)k = 1$ off $A$. Analogue: $E_x\tau$ solves $-Lu = 1$ in $D$, $u = 0$ on $\partial D$.
See: Expected hitting times: a discrete Poisson problem

Q: Why does the hitting-probability theorem say "minimal" nonnegative solution? Give the example.
A: On infinite state spaces the equations don't determine $h$, and minimality plays the role of a condition at infinity. For the walk on $\mathbb N$ with $p > q$ absorbed at $0$, both $h \equiv 1$ and $(q/p)^x$ solve, and the ruin probability is the minimal one, $(q/p)^x$.
See: Minimality on infinite state spaces

Q: State the discrete maximum principle, with its hypotheses.
A: If $D$ is finite, $A$ is accessible from every $x\in D$, and $u$ is bounded with $u \le Pu$ on $D$, then $\max_D u \le \sup_A u$. At an interior maximum, the averaging forces all neighbours to be maxima too, and a path to $A$ gives a contradiction.
See: The maximum principle and uniqueness

Q: Fair gambler's ruin on $\{0,\dots,N\}$: $P_x(\text{reach } N)$ and $E_xT$?
A: $x/N$ and $x(N-x)$. They are exactly the Brownian formulas on $(0,N)$, because the walk's generator is half the second difference, which is exact on quadratics.
See: Gambler's ruin, fair

Q: Unfair gambler's ruin ($p \ne q$, $r = q/p$): what is $P_x(H_N < H_0)$?
A: $\dfrac{1 - r^x}{1 - r^N}$. The harmonic functions are spanned by $1$ and $r^x$, the discrete scale function.
See: Gambler's ruin, unfair

Q: Why do larger stakes improve the chance of reaching a goal in a subfair game?
A: With stake $s$ the problem becomes ruin on $\{0,\dots,N/s\}$ from $x/s$. Fewer steps leave the negative drift less time to act. Roulette from \$50 to \$100: about $0.005$ with \$1 bets, $0.37$ with \$10 bets, $0.47$ with one \$50 bet.
See: Gambler's ruin, unfair

Q: For an absorbing chain $P = \begin{pmatrix}Q&R\\0&I\end{pmatrix}$, what do $N = (I-Q)^{-1}$, $N\mathbf 1$ and $NR$ mean?
A: $N(x,y)$ is the expected number of visits to $y$ from $x$ before absorption, $N\mathbf 1$ is the vector of expected absorption times, and $NR$ is the matrix of absorption probabilities.
See: Absorbing chains and the fundamental matrix

Q: In the fair gambler's ruin, what continuous object is the fundamental matrix $(I-Q)^{-1}$?
A: The Dirichlet Green's function of $-\tfrac12\,d^2/dx^2$ on $(0,N)$, exactly at lattice points: $G(x,y) = 2x(N-y)/N$ for $x \le y$.
See: Gambler's ruin, fair

Q: For a birth–death chain on $\{0,\dots,N\}$ absorbed at both ends, what is $P_x(H_N < H_0)$?
A: $\sum_{k=0}^{x-1}\prod_{i\le k}\gamma_i \big/ \sum_{k=0}^{N-1}\prod_{i\le k}\gamma_i$ with $\gamma_i = q_i/p_i$. At $x = 1$ this is the Moran fixation probability.
See: Applications

## Quiz

Q: Fair gambler's ruin starting at $30$ with absorbing barriers at $0$ and $100$. The expected duration is…
- [x] $2100$
- [ ] $4200$
- [ ] $1050$
- [ ] $70$
E: $E_xT = x(N-x) = 30 \cdot 70$. The other options are off by factors of $2$ (from forgetting that the generator is $\tfrac12\times$ the second difference) or confuse the duration with the distance to the far barrier.
See: Gambler's ruin, fair

Q: Walk on $\mathbb N$ stepping up with probability $2/3$ and down with probability $1/3$, absorbed at $0$, started at $2$. The probability of absorption is…
- [x] $1/4$
- [ ] $1$, since $h \equiv 1$ solves the equations
- [ ] $1/9$
- [ ] $1/2$
E: The probability is the minimal nonnegative solution, $(q/p)^x = (1/2)^2$. $h \equiv 1$ is also a solution but not the minimal one, and $1/9 = q^2$ is the probability of stepping straight down twice.
See: Minimality on infinite state spaces

Q: The discrete maximum principle for $u \le Pu$ on $D$ can fail when…
- [x] $D$ is infinite and the chain can wander off without hitting $A$
- [ ] $P$ is not symmetric
- [ ] the chain is periodic
- [ ] the boundary data are unbounded on a finite $A$
E: The proof follows a path from an interior maximum to $A$, so it needs $A$ to be reachable and a maximum to be attained. Symmetry and aperiodicity play no role. For $p > q$ on $\mathbb N$, $h \equiv 1$ and $(q/p)^x$ have the same boundary values at $0$.
See: The maximum principle and uniqueness

Q: Even-money roulette ($p = 18/38$), start with \$50, goal \$100. Which strategy gives the highest probability of reaching the goal?
- [x] a single \$50 bet
- [ ] \$1 bets
- [ ] \$10 bets
- [ ] all are equal, since every bet has the same expected loss per dollar
E: The probabilities are about $0.47$, $0.005$ and $0.37$. Equal expected loss per dollar does not make the hitting probabilities equal: timid play gives the drift many more steps to act.
See: Gambler's ruin, unfair
