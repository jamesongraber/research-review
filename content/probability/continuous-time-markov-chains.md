---
title: "Continuous-time Markov chains: Q-matrices, the master equation and queues"
tags: [markov-chains, continuous-time, master-equation, birth-death-processes, queueing, explosion]
created: 2026-10-24
related: [markov-chain-basics, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, poisson-process, exponential-gamma-chi-square, kolmogorov-equations-and-fokker-planck, levy-processes-and-jumps, branching-process-resistance, moran-fixation-probability]
source: "Probability review section (2026-10)"
---

## Article

A continuous-time chain is a discrete chain run on an exponential clock. Its generator is a matrix of jump rates, its forward equation is the **master equation** (a discrete Fokker–Planck equation in conservation form), and its simplest examples are the birth–death processes behind queues and populations.

### Q-matrices and the semigroup

A **Q-matrix** on a countable $S$ has $q(x,y) \ge 0$ for $x \ne y$ and $q(x) := -q(x,x) = \sum_{y\ne x}q(x,y) < \infty$. Rows sum to $0$, and $q(x,y)$ is the **rate** of jumping from $x$ to $y$. For finite $S$, $P(t) = e^{tQ}$ is a stochastic semigroup, $P(s+t) = P(s)P(t)$, with $P(t)(x,y) = q(x,y)\,t + o(t)$ for $y \ne x$. Conversely, every stochastic semigroup on a finite $S$ that is continuous at $t = 0$ is of this form.

As an operator on functions,
$$
Qf(x) = \sum_{y}q(x,y)\big(f(y) - f(x)\big),
$$
a **nonlocal jump operator** with kernel $q(x,\cdot)$. It is the discrete case of $Lf(x) = \int(f(y) - f(x))\,\nu(x,dy)$ for pure-jump processes ([Lévy processes](#/note/levy-processes-and-jumps)), and it satisfies the positive maximum principle.

### Holding times and the jump chain

The chain sits at $x$ for an $\mathrm{Exp}(q(x))$ time, then jumps to $y$ with probability $\Pi(x,y) = q(x,y)/q(x)$, independently of the holding time. A state with $q(x) = 0$ is absorbing. $\Pi$ is the **jump chain**. Equivalently, independent exponential clocks of rates $q(x,y)$ run for each $y \ne x$, and the first to ring wins: the minimum of independent exponentials is exponential with the summed rate, and the argmin is independent of it, with probabilities proportional to the rates. This is the **Gillespie algorithm**.

### Uniformization

If $\lambda := \sup_xq(x) < \infty$, let $\hat P = I + Q/\lambda$, a stochastic matrix. Then $X_t = Y_{N_t}$, with $Y$ a Markov$(\hat P)$ chain and $N$ an independent Poisson process of rate $\lambda$, and
$$
P(t) = \sum_{n\ge0}e^{-\lambda t}\frac{(\lambda t)^n}{n!}\hat P^n.
$$
This reduces continuous-time questions to discrete ones: $\pi Q = 0 \iff \pi\hat P = \pi$, $Q$ and $\hat P$ have the same detailed balance relations, and the spectra correspond by $\mathrm{spec}\,Q = \lambda(\mathrm{spec}\,\hat P - 1)$. It is also a stable way to compute $e^{tQ}$ numerically.

### Backward and forward equations

$$
P'(t) = QP(t) \ \ (\text{backward}), \qquad P'(t) = P(t)Q \ \ (\text{forward}).
$$
The backward equation comes from conditioning on the first jump, the forward equation from conditioning on the last. For bounded $f$, $u(t,x) = E_xf(X_t)$ solves $\partial_tu = Qu$, $u(0) = f$. Dynkin's formula holds: $f(X_t) - f(X_0) - \int_0^tQf(X_s)\,ds$ is a martingale, e.g. for bounded $f$ and bounded rates.

**Hypotheses on infinite $S$.** The transition function of the minimal chain (the one killed at explosion) is the **minimal nonnegative solution** of both equations. With bounded rates everything is as in the finite case, and $P(t) = e^{tQ}$ as an operator exponential on $\ell^\infty$. If the chain can explode, solutions need not be unique: the equations do not determine what happens after the explosion, much as a PDE on an unbounded domain needs a boundary condition at infinity.

### The master equation as a discrete Fokker–Planck equation

The law $p_t(y) = P(X_t = y)$ satisfies the forward equation $\dot p_t = p_tQ$, i.e.
$$
\frac{d}{dt}p_t(y) = \sum_{x\ne y}\big[p_t(x)q(x,y) - p_t(y)q(y,x)\big]
$$
(**gain minus loss**). With the edge current $J_t(x,y) = p_t(x)q(x,y) - p_t(y)q(y,x)$, this is the conservation law $\partial_tp(y) = \sum_xJ(x,y)$, the discrete $\partial_t\rho = -\nabla\cdot J$.
- **Stationarity** $\pi Q = 0$ says the current is divergence-free. **Detailed balance** $\pi(x)q(x,y) = \pi(y)q(y,x)$ says $J \equiv 0$. A stationary state with nonzero cyclic currents is a nonequilibrium steady state.
- **H-theorem**: for any finite irreducible $Q$ with stationary $\pi$, $t \mapsto \mathrm{KL}(p_t\,\|\,\pi)$ is nonincreasing.
- **Diffusion limit**: nearest-neighbour jumps on $h\mathbb Z$ with rates $r_\pm = \frac{\sigma^2}{2h^2} \pm \frac{b}{2h}$ give $Qf = b f' + \tfrac12\sigma^2f'' + O(h)$, and the master equation becomes $\partial_t\rho = -\partial_x(b\rho) + \tfrac12\sigma^2\partial_x^2\rho$ ([Fokker–Planck](#/note/kolmogorov-equations-and-fokker-planck)).

### Explosion

Let $J_1 < J_2 < \cdots$ be the jump times and $\zeta = \lim_n J_n$. The chain **explodes** if $\zeta < \infty$: infinitely many jumps in finite time. For a **pure birth** process with rates $\lambda_n$, $\zeta = \sum_n E_n$ with independent $E_n \sim \mathrm{Exp}(\lambda_n)$, so
$$
\zeta < \infty \text{ a.s.} \iff \sum_n 1/\lambda_n < \infty, \qquad\text{and otherwise } \zeta = \infty \text{ a.s.}
$$
With $\lambda_n = n^2$ starting from $1$, $E\zeta = \pi^2/6 \approx 1.645$ ($1.642$ in simulation). The ODE $\dot x = x^2$ also blows up in finite time. The **Yule process** $\lambda_n = \lambda n$ does not explode: from $1$, $N_t \sim \mathrm{Geometric}(e^{-\lambda t})$ on $\{1,2,\dots\}$, with mean $e^{\lambda t}$ (checked by simulation). Sufficient conditions for non-explosion: finite $S$, bounded rates, a recurrent jump chain, or a Lyapunov function $V \to \infty$ with $QV \le cV$ (the analogue of Khasminskii's test for SDEs).

### Stationary distributions and convergence

In continuous time there is **no periodicity**: for irreducible $Q$, $P_t(x,y)$ is either $> 0$ for all $t > 0$ or $= 0$ for all $t$. **Theorem.** Let $Q$ be irreducible and non-explosive. A stationary distribution exists iff the chain is positive recurrent, i.e. $m_x = E_x[\text{return time to } x] < \infty$, where the return time is the first hitting time of $x$ after the first jump. It is then unique,
$$
\pi(x) = \frac{1}{q(x)\,m_x},
$$
$P_t(x,y) \to \pi(y)$ for all $x,y$, and $\frac1t\int_0^tf(X_s)\,ds \to \pi(f)$ a.s. for $f\in L^1(\pi)$. For finite $S$, $\pi$ is characterized by $\pi Q = 0$. If the jump chain has invariant measure $\mu$, then $\pi(x) \propto \mu(x)/q(x)$, since each visit lasts $1/q(x)$ on average. So $X$ and $\Pi$ can differ in positive recurrence. The formula $\pi = 1/(q\,m)$ was checked by simulation on a $3$-state chain. For reversible $Q$ the spectral gap $\lambda_2$ of $-Q$ gives $\operatorname{Var}_\pi(P_tf) \le e^{-2\lambda_2t}\operatorname{Var}_\pi f$ ([mixing](#/note/mixing-times-and-spectral-gap)).

### Birth–death processes

On $\mathbb N$, $q(n,n+1) = \lambda_n$ (births) and $q(n,n-1) = \mu_n$ (deaths, $\mu_0 = 0$), with all $\lambda_n > 0$ and $\mu_n > 0$ for $n \ge 1$. Detailed balance across each edge gives
$$
\pi_n = \pi_0\prod_{k=1}^n\frac{\lambda_{k-1}}{\mu_k}.
$$
If the chain is non-explosive (automatic when the $\lambda_n$ are bounded, since then the up-jumps are dominated by a Poisson process), a stationary distribution exists iff $\sum_n\prod_{k=1}^n\lambda_{k-1}/\mu_k < \infty$.

**Linear birth–death** ($\lambda_n = \lambda n$, $\mu_n = \mu n$, absorbing at $0$): the jump chain is a biased walk, so by [gambler's ruin](#/note/hitting-times-and-harmonic-functions) a population started from one individual goes extinct with probability $\min(1, \mu/\lambda)$. This is the basic model behind [resistance in branching cell populations](#/note/branching-process-resistance).

### The M/M/1 queue

Customers arrive as a Poisson process of rate $\lambda$, a single server works at exponential rate $\mu$, and the buffer is unbounded. The queue length is birth–death with $\lambda_n = \lambda$ and $\mu_n = \mu$ for $n \ge 1$. With **traffic intensity** $\rho = \lambda/\mu$:
- $\rho < 1$: positive recurrent, with $\pi_n = (1-\rho)\rho^n$ (geometric). $\rho = 1$: null recurrent. $\rho > 1$: transient.
- In stationarity: $P(\text{server busy}) = \rho$, $E N = \rho/(1-\rho)$, $\operatorname{Var}N = \rho/(1-\rho)^2$, and the mean number waiting is $\rho^2/(1-\rho)$.
- **Little's law** $L = \lambda W$ (very general for stationary systems) gives the mean sojourn time $W = 1/(\mu - \lambda)$. Under FIFO the sojourn time is in fact $\mathrm{Exp}(\mu-\lambda)$.
- **Heavy traffic**: $EN = 9$ at $\rho = 0.9$ and $99$ at $\rho = 0.99$. The spectral gap is $(\sqrt\mu - \sqrt\lambda)^2$, which tends to $0$ as $\rho \to 1$, so relaxation slows as well. Checked: Sturm-sequence eigenvalues of truncations converge to it.
- **Burke's theorem**: for $\rho < 1$, the departure process of the stationary queue is Poisson($\lambda$). The proof is reversibility: the time-reversed queue is again an M/M/1 queue, and its arrivals are the original departures.

Simulated with $\lambda = 1$, $\mu = 2$: $L = 1.001$, $W = 1.003$ and $P(N = 0) = 0.499$, against $1$, $1$ and $\tfrac12$. Integrating the master equation of a truncated queue started at $n = 10$ converged to the geometric law.

### The M/M/∞ queue

Infinitely many servers: $\lambda_n = \lambda$ and $\mu_n = n\mu$. For all $\lambda, \mu > 0$ the stationary law is **Poisson$(\lambda/\mu)$**, so there is no stability condition. Started empty, $N_t \sim \mathrm{Poisson}\big(\tfrac\lambda\mu(1 - e^{-\mu t})\big)$, because an arrival at time $s$ is still present at $t$ with probability $e^{-\mu(t-s)}$ ([thinning](#/note/poisson-process)). Simulated with $\lambda = 3$, $\mu = \tfrac12$, $t = 2$: mean $3.80$ and variance $3.84$, against $3.79$. Uses: calls in progress, cells in a compartment, and the constitutive mRNA count with constant transcription and linear degradation, whose stationary law is Poisson.

### Applications

- **Chemical kinetics**: the chemical master equation for molecule counts with mass-action rates, simulated by Gillespie's algorithm. Kurtz's theorem: for density-dependent chains in volume $V$, $X^V/V$ converges to the reaction-rate ODE on compact time intervals, with $O(V^{-1/2})$ Gaussian fluctuations (the linear noise approximation).
- **Phylogenetics**: the Jukes–Cantor model has rate $\alpha$ between each pair of nucleotides, so $P_t(x,x) = \tfrac14 + \tfrac34e^{-4\alpha t}$ (checked by uniformization). Inverting this gives the distance correction $d = -\tfrac34\log(1 - \tfrac43p)$ for the observed fraction $p$ of differing sites.
- **Epidemics and ecology**: stochastic SIR models, birth–death–immigration, and extinction times of small populations.
- **Evolution**: the Moran process in continuous time ([fixation](#/note/moran-fixation-probability)).
- **Queueing networks**: Jackson networks have product-form stationary laws.

## Cards

Q: What are the defining properties of a Q-matrix, and how does it act on functions?
A: $q(x,y)\ge0$ off the diagonal and rows summing to $0$, with $q(x) = -q(x,x) < \infty$. $Qf(x) = \sum_yq(x,y)(f(y)-f(x))$, a nonlocal jump operator.
See: Q-matrices and the semigroup

Q: How is a continuous-time chain built from its Q-matrix?
A: Hold at $x$ for an $\mathrm{Exp}(q(x))$ time, then jump to $y$ with probability $q(x,y)/q(x)$, independently. Equivalently, run competing exponential clocks of rates $q(x,y)$ (Gillespie).
See: Holding times and the jump chain

Q: What is uniformization?
A: If $\sup_xq(x) \le \lambda < \infty$, then $X_t = Y_{N_t}$ with $Y$ a chain with transition matrix $\hat P = I + Q/\lambda$ and $N$ an independent Poisson($\lambda$) process, so $P(t) = \sum_n e^{-\lambda t}\frac{(\lambda t)^n}{n!}\hat P^n$.
See: Uniformization

Q: Backward vs forward Kolmogorov equations for a continuous-time chain: which acts on what?
A: Backward $P' = QP$: $u = E_xf(X_t)$ solves $\partial_tu = Qu$ (functions, conditioning on the first jump). Forward $P' = PQ$: the law solves $\dot p = pQ$ (measures, conditioning on the last jump).
See: Backward and forward equations

Q: Write the master equation in gain–loss form, and say why it is a discrete Fokker–Planck equation.
A: $\dot p(y) = \sum_{x\ne y}[p(x)q(x,y) - p(y)q(y,x)]$. It is a conservation law $\partial_tp = -\operatorname{div}J$ for the edge current $J(x,y) = p(x)q(x,y) - p(y)q(y,x)$. Detailed balance is $J \equiv 0$.
See: The master equation as a discrete Fokker–Planck equation

Q: Which nearest-neighbour jump rates on $h\mathbb Z$ give the Fokker–Planck equation with drift $b$ and variance $\sigma^2$?
A: $r_\pm = \frac{\sigma^2}{2h^2} \pm \frac{b}{2h}$. Then $Qf = bf' + \tfrac12\sigma^2f'' + O(h)$.
See: The master equation as a discrete Fokker–Planck equation

Q: When does a pure birth process explode, and why?
A: Iff $\sum_n1/\lambda_n < \infty$. The explosion time is $\sum_n\mathrm{Exp}(\lambda_n)$, which is a.s. finite iff its mean is finite. With $\lambda_n = n^2$ from $1$, $E\zeta = \pi^2/6$. Yule ($\lambda_n = \lambda n$) does not explode.
See: Explosion

Q: Relate the stationary law of a continuous-time chain to mean return times and to the jump chain.
A: $\pi(x) = 1/(q(x)m_x)$, where $m_x$ is the mean return time and $1/q(x)$ the mean holding time. If the jump chain has invariant $\mu$, then $\pi \propto \mu/q$.
See: Stationary distributions and convergence

Q: Why is there no periodicity issue in continuous time?
A: For irreducible $Q$, $P_t(x,y)$ is either positive for all $t > 0$ or zero for all $t$, because exponential holding times allow any number of jumps in any time interval. So $P_t \to \mathbf 1\pi$ needs only positive recurrence (and non-explosion).
See: Stationary distributions and convergence

Q: M/M/1 queue: stability condition, stationary law and mean queue length?
A: $\rho = \lambda/\mu < 1$, $\pi_n = (1-\rho)\rho^n$ (geometric), and $EN = \rho/(1-\rho)$.
See: The M/M/1 queue

Q: Mean time in system for a stationary M/M/1 queue, and how it follows from $EN$?
A: $W = 1/(\mu - \lambda)$, from Little's law $L = \lambda W$ with $L = \rho/(1-\rho)$.
See: The M/M/1 queue

Q: What is Burke's theorem, and why is it true?
A: The departures from a stationary M/M/1 queue ($\rho<1$) form a Poisson($\lambda$) process. The queue-length process is reversible, and its time reversal is again an M/M/1 queue whose arrivals are the original departures.
See: The M/M/1 queue

Q: M/M/∞ queue: stationary law, and law at time $t$ starting empty?
A: Poisson$(\lambda/\mu)$, with no stability condition. From empty, Poisson$\big(\frac\lambda\mu(1-e^{-\mu t})\big)$, by thinning the arrival process.
See: The M/M/∞ queue

Q: Jukes–Cantor model: what is $P_t(x,x)$?
A: $\tfrac14 + \tfrac34e^{-4\alpha t}$, where $\alpha$ is the rate to each of the three other nucleotides. The nonzero eigenvalue of $Q$ is $-4\alpha$, with multiplicity $3$.
See: Applications

## Quiz

Q: M/M/1 queue with $\lambda = 3$ and $\mu = 4$. The stationary mean number in the system is…
- [x] $3$
- [ ] $9/4$
- [ ] $3/4$
- [ ] $4$
E: $\rho = 3/4$, so $EN = \rho/(1-\rho) = 3$. $9/4 = \rho^2/(1-\rho)$ is the mean number *waiting*, and $3/4 = \rho$ is the probability that the server is busy.
See: The M/M/1 queue

Q: Which pure birth process explodes?
- [x] $\lambda_n = n^{3/2}$
- [ ] $\lambda_n = n$
- [ ] $\lambda_n = n\log(n+1)$
- [ ] $\lambda_n = 2n$
E: Explosion iff $\sum1/\lambda_n < \infty$. $\sum n^{-3/2}$ converges, while $\sum1/(n\log n)$ diverges (barely), and linear rates give Yule processes, which don't explode.
See: Explosion

Q: For the column vector $u(t) = (E_xf(X_t))_{x\in S}$ of a finite chain with generator $Q$…
- [x] $\dot u = Qu$
- [ ] $\dot u = Q^\top u$
- [ ] $\dot u = -Qu$
- [ ] $\dot u = uQ$
E: This is the backward equation $P'(t) = QP(t)$ applied to $f$. The law, a row vector, satisfies $\dot p = pQ$, which in column form is $Q^\top$: don't mix them up.
See: Backward and forward equations

Q: M/M/∞ queue with arrival rate $3$ and individual service rate $1/2$. Its stationary law is…
- [x] Poisson$(6)$
- [ ] Poisson$(3/2)$
- [ ] Geometric, if the system is stable
- [ ] there is none, since $\lambda > \mu$
E: Detailed balance gives $\pi_n \propto (\lambda/\mu)^n/n!$, so Poisson$(\lambda/\mu) = $ Poisson$(6)$. With infinitely many servers the total service rate $n\mu$ eventually exceeds $\lambda$, so there is no stability condition.
See: The M/M/∞ queue
