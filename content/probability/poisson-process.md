---
title: The Poisson process
tags: [poisson-process, point-processes, counting-processes, queues, compound-poisson]
created: 2026-10-24
related: [bernoulli-binomial-poisson, exponential-gamma-chi-square, beta-dirichlet-uniform, continuous-time-markov-chains, levy-processes-and-jumps, martingales-and-optional-stopping, branching-process-resistance]
source: "Probability review section (2026-10)"
---

## Article

The Poisson process is the canonical model of events that occur "at random times, independently, at a constant rate". It is the simplest continuous-time Markov chain, the simplest Lévy process, and the building block of every jump process (see [Lévy processes](#/note/levy-processes-and-jumps)).

### Three equivalent definitions

A **Poisson process of rate $\lambda > 0$** is a counting process $(N_t)_{t\ge0}$ (integer-valued, nondecreasing, right-continuous, $N_0 = 0$) satisfying any one of the following. They are equivalent.

1. **Increments.** $N$ has independent increments and $N_t - N_s \sim \mathrm{Poisson}(\lambda(t-s))$ for $s < t$.
2. **Interarrival times.** $N_t = \max\{n : S_n \le t\}$, where $S_n = E_1 + \dots + E_n$ and the $E_i$ are i.i.d. $\mathrm{Exp}(\lambda)$.
3. **Infinitesimal.** $N$ has stationary independent increments, $P(N_h = 1) = \lambda h + o(h)$ and $P(N_h \ge 2) = o(h)$.

So the arrival times satisfy $S_n \sim \mathrm{Gamma}(n,\lambda)$ (Erlang). Definition 3 is the [law of rare events](#/note/bernoulli-binomial-poisson) in continuous time: split $[0,t]$ into $n$ cells, each with one event with probability $\approx\lambda t/n$, and $\mathrm{Bin}(n,\lambda t/n)\to\mathrm{Poisson}(\lambda t)$. Memorylessness of the exponential (see [exponential and gamma](#/note/exponential-gamma-chi-square)) is what makes definition 2 Markov. A stronger characterization (Watanabe) says that a simple counting process for which $N_t - \lambda t$ is a martingale is already a Poisson process.

### Superposition, thinning, conditional uniformity

- **Superposition.** Independent Poisson processes of rates $\lambda$ and $\mu$ add to a Poisson process of rate $\lambda+\mu$. The next event comes from the first with probability $\lambda/(\lambda+\mu)$ (competing exponentials).
- **Thinning.** Keep each point independently with probability $p$. The kept and discarded points are **independent** Poisson processes of rates $p\lambda$ and $(1-p)\lambda$. Independence is the surprising part; it is the process version of "a Poisson number of Bernoulli trials gives independent Poisson counts".
- **Conditional uniformity.** Given $N_t = n$, the arrival times $(S_1,\dots,S_n)$ have the law of the **order statistics of $n$ i.i.d. $U[0,t]$** variables, with density $n!/t^n$ on $\{0<s_1<\dots<s_n<t\}$. For example $E[S_1\mid N_t=n] = t/(n+1)$ (see [order statistics](#/note/beta-dirichlet-uniform)). This is the standard tool for computing anything of the form $E\sum_i f(S_i)$, and it lets you simulate the process on $[0,t]$ by drawing $N_t$ and then sorting uniforms.

### Generator and martingales

$N$ is a continuous-time Markov chain on $\mathbb Z_{\ge0}$ that jumps $n\to n+1$ at rate $\lambda$. Its generator is a **difference operator**,
$$
Lf(n) = \lambda\,[f(n+1) - f(n)],
$$
so $P_t = e^{tL} = e^{\lambda t(S - I)}$ with $S$ the shift. The forward (master) equation for $p_n(t) = P(N_t = n)$ is $p_n' = \lambda(p_{n-1} - p_n)$, solved by the Poisson pmf. This is the discrete analogue of the heat equation, with a one-sided difference in place of $\tfrac12\Delta$ (see [continuous-time Markov chains](#/note/continuous-time-markov-chains)). The usual consequence of the generator is that $f(N_t) - \int_0^t Lf(N_s)\,ds$ is a martingale. In particular the following are martingales:
$$
N_t - \lambda t, \qquad (N_t - \lambda t)^2 - \lambda t, \qquad \exp\big(\theta N_t - \lambda t(e^\theta - 1)\big).
$$
The **compensated** process $N_t - \lambda t$ plays the role that Brownian motion plays for continuous martingales.

### Compound, inhomogeneous and random measures

- **Compound Poisson.** $X_t = \sum_{i=1}^{N_t} Y_i$ with $Y_i$ i.i.d. $\sim\mu$, independent of $N$. Then $E e^{i\xi X_t} = \exp\big(\lambda t(\hat\mu(\xi) - 1)\big)$, $E X_t = \lambda t\,E Y$ and $\mathrm{Var}\,X_t = \lambda t\,E[Y^2]$ (second moment, not variance). Generator: $Lf(x) = \lambda\int [f(x+y) - f(x)]\,\mu(dy)$, a bounded nonlocal operator.
- **Inhomogeneous.** With a locally integrable intensity $\lambda(t)$, $N_t - N_s \sim \mathrm{Poisson}\big(\int_s^t\lambda\big)$ with independent increments. Equivalently $N_t = \tilde N_{\Lambda(t)}$ for a rate-1 process $\tilde N$ and $\Lambda(t) = \int_0^t \lambda$.
- **Poisson random measure** on a measurable space $(E,m)$ with $m$ σ-finite: a random counting measure with $N(A)\sim\mathrm{Poisson}(m(A))$ and $N(A_1),\dots,N(A_k)$ independent for disjoint $A_i$. **Campbell's formulas**: for measurable $f\ge0$,
$$
E\sum_{x\in N} f(x) = \int f\,dm, \qquad E\,e^{-\sum_{x\in N} f(x)} = \exp\Big(-\int (1 - e^{-f})\,dm\Big),
$$
and $\mathrm{Var}\sum f(x) = \int f^2\,dm$ for $f\in L^1\cap L^2(m)$. The image of a Poisson random measure under a measurable map is again a Poisson random measure, with the image intensity, provided that intensity is σ-finite (mapping theorem). The jumps of a Lévy process form a Poisson random measure on $[0,\infty)\times\mathbb R^d$ with intensity $dt\otimes\nu$.

### Applications

- **Shot noise.** Electrons arriving at an anode at Poisson times $S_i$, each producing a pulse $h$: the current $I(t) = \sum_i h(t - S_i)$ has stationary mean $\lambda\int h$ and variance $\lambda\int h^2$ by Campbell. This is how Schottky's shot-noise formula arises.
- **Queues.** Poisson arrivals give the M in M/M/1 and M/G/∞. In M/G/∞ (Poisson($\lambda$) arrivals, i.i.d. service times $\sim G$, infinitely many servers) started empty, the number in service at time $t$ is exactly $\mathrm{Poisson}\big(\lambda\int_0^t P(\text{service} > s)\,ds\big)$ by thinning. It tends to $\mathrm{Poisson}(\lambda\,E[\text{service}])$ for any service law with finite mean. **PASTA**: Poisson arrivals see time averages (given that future arrivals are independent of the past of the system).
- **Biology.** Mutations along a lineage, neuron spike trains as a first model, and the Poisson random measure of mutation events behind [Luria–Delbrück](#/note/branching-process-resistance).

## Cards

Q: A counting process has i.i.d. $\mathrm{Exp}(\lambda)$ interarrival times. What are the laws of its increments?
A: Independent, with $N_t - N_s\sim\mathrm{Poisson}(\lambda(t-s))$: it is the rate-$\lambda$ Poisson process.
See: Three equivalent definitions

Q: What is the law of $(S_1,\dots,S_n)$ given $N_t = n$?
A: The order statistics of $n$ i.i.d. $U[0,t]$ variables: density $n!/t^n$ on $\{0<s_1<\dots<s_n<t\}$.
See: Superposition, thinning, conditional uniformity

Q: You thin a Poisson($\lambda$) process, keeping each point with probability $p$. What is the joint law of the kept and discarded processes?
A: Independent Poisson processes of rates $p\lambda$ and $(1-p)\lambda$.
See: Superposition, thinning, conditional uniformity

Q: What is the generator of the Poisson process, and what plays the role of the heat equation?
A: $Lf(n) = \lambda[f(n+1)-f(n)]$, a one-sided difference operator. The forward equation is $p_n' = \lambda(p_{n-1}-p_n)$, solved by the Poisson pmf.
See: Generator and martingales

Q: Which exponential martingale does the Poisson process have?
A: $\exp\big(\theta N_t - \lambda t(e^\theta-1)\big)$, from $E e^{\theta N_t} = e^{\lambda t(e^\theta - 1)}$ and independent increments.
See: Generator and martingales

Q: Mean and variance of a compound Poisson variable $X_t = \sum_{i\le N_t} Y_i$?
A: $E X_t = \lambda t\,E Y$, $\mathrm{Var}\,X_t = \lambda t\,E[Y^2]$ (the second moment of $Y$, not its variance).
See: Compound, inhomogeneous and random measures

Q: State Campbell's formula for the Laplace functional of a Poisson random measure with intensity $m$.
A: $E\exp\big(-\sum_{x\in N} f(x)\big) = \exp\big(-\int(1-e^{-f})\,dm\big)$ for measurable $f\ge0$.
See: Compound, inhomogeneous and random measures

Q: Shot noise $I(t) = \sum_i h(t - S_i)$ with Poisson($\lambda$) arrivals: stationary mean and variance?
A: Mean $\lambda\int h$, variance $\lambda\int h^2$, by Campbell's theorem.
See: Applications

Q: Why does the number of busy servers in an M/G/∞ queue have a Poisson law?
A: Each arrival at time $s$ is still in service at $t$ independently with probability $P(\text{service} > t-s)$, so the busy customers are a thinned (inhomogeneous) Poisson process. The count is $\mathrm{Poisson}(\lambda\int_0^t P(\text{service}>s)\,ds)$.
See: Applications

## Quiz

Q: Given that a rate-$\lambda$ Poisson process has exactly $n$ points in $[0,t]$, $E[S_1 \mid N_t = n]$ equals…
- [x] $t/(n+1)$
- [ ] $t/n$
- [ ] $1/\lambda$
- [ ] $\min(1/\lambda,\, t/n)$
E: Conditionally, $S_1$ is the minimum of $n$ i.i.d. uniforms on $[0,t]$, whose mean is $t/(n+1)$. The rate $\lambda$ drops out completely.
See: Superposition, thinning, conditional uniformity

Q: $X_t = \sum_{i\le N_t}Y_i$ with $N$ Poisson($\lambda$) and $Y_i$ i.i.d. with mean $m$ and variance $s^2$. Then $\mathrm{Var}\,X_t$ is…
- [ ] $\lambda t\, s^2$
- [x] $\lambda t\,(s^2 + m^2)$
- [ ] $\lambda t\, s^2 + (\lambda t)^2 m^2$
- [ ] $\lambda t\, m^2$
E: By the law of total variance, $E[N_t]\mathrm{Var}\,Y + \mathrm{Var}(N_t)(EY)^2 = \lambda t(s^2 + m^2) = \lambda t\,E[Y^2]$.
See: Compound, inhomogeneous and random measures

Q: Which of these is a martingale for a rate-$\lambda$ Poisson process?
- [ ] $N_t^2 - \lambda t$
- [x] $(N_t - \lambda t)^2 - \lambda t$
- [ ] $(N_t - \lambda t)^2 - \lambda^2 t$
- [ ] $e^{N_t - \lambda t}$
E: The compensated process $M_t = N_t - \lambda t$ has $\langle M\rangle_t = \lambda t$ (each jump has size 1). The exponential martingale is $e^{\theta N_t - \lambda t(e^\theta - 1)}$, not $e^{N_t - \lambda t}$.
See: Generator and martingales
