---
title: "Markov chains: transition matrices, classes and recurrence"
tags: [markov-chains, recurrence, transience, periodicity, discrete-generator]
created: 2026-10-24
related: [hitting-times-and-harmonic-functions, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, random-walks-on-lattices-and-graphs, continuous-time-markov-chains, markov-chain-monte-carlo, kolmogorov-equations-and-fokker-planck, martingales-and-optional-stopping, evolutionary-steering-collateral-sensitivity, moran-fixation-probability]
source: "Probability review section (2026-10)"
---

## Article

First note of the Markov chain chapter. Throughout, $S$ is a finite or countable state space and $P$ is a **stochastic matrix**: $P(x,y) \ge 0$ and $\sum_y P(x,y) = 1$.

### Definition and Chapman–Kolmogorov

$(X_n)_{n\ge0}$ is **Markov$(\mu, P)$** if $P(X_0 = x_0, \dots, X_n = x_n) = \mu(x_0)P(x_0,x_1)\cdots P(x_{n-1},x_n)$ for all $n$ and all paths. Equivalently, $X_0 \sim \mu$ and $P(X_{n+1} = y \mid X_0,\dots,X_n) = P(X_n, y)$: the future depends on the past only through the present, with time-homogeneous transition probabilities. Then $P(X_n = y \mid X_0 = x) = P^n(x,y)$, and

$$
P^{m+n}(x,y) = \sum_z P^m(x,z)\,P^n(z,y),
$$

the **Chapman–Kolmogorov equation**: $(P^n)$ is a discrete semigroup. The **Markov property**: conditional on $X_m = x$, the shifted chain $(X_{m+n})_{n\ge0}$ is Markov$(\delta_x, P)$ and independent of $X_0,\dots,X_m$.

### Forward and backward: the discrete generator

Measures are row vectors, multiplied by $P$ on the right. Functions are column vectors, multiplied by $P$ on the left.

- the law $\mu_n$ of $X_n$ satisfies $\mu_{n+1} = \mu_n P$, i.e. $\mu_{n+1} - \mu_n = \mu_n(P - I)$: the **forward** (discrete Fokker–Planck) equation;
- $u_n(x) = E_x f(X_n) = (P^n f)(x)$ satisfies $u_{n+1} = Pu_n$, i.e. $u_{n+1} - u_n = (P - I)u_n$ (since $P^{n+1} = P\,P^n$): the **backward** (Kolmogorov) equation;
- duality: $\langle \mu_n, f\rangle = \langle \mu_0, P^n f\rangle$.

$L = P - I$ is the **discrete generator**: $Lf(x) = \sum_y P(x,y)\big(f(y) - f(x)\big)$, a nonlocal operator with kernel $P(x,\cdot)$. It satisfies the positive maximum principle: at a global maximum of $f$, $Lf(x) \le 0$. For the simple random walk on $\mathbb Z$, $Lf(x) = \tfrac12\big(f(x+1) - 2f(x) + f(x-1)\big)$, half the second difference. For bounded $f$, the discrete Dynkin formula says
$$
M_n = f(X_n) - f(X_0) - \sum_{k=0}^{n-1} Lf(X_k)
$$
is a martingale. This is the discrete Itô formula behind every first-step computation in [the next note](#/note/hitting-times-and-harmonic-functions).

### The two-state chain

$S = \{1,2\}$, $P = \begin{pmatrix} 1-a & a \\ b & 1-b\end{pmatrix}$ with $a, b \in [0,1]$, $a + b > 0$. The eigenvalues are $1$ and $\lambda = 1 - a - b$, and
$$
P^n = \frac{1}{a+b}\begin{pmatrix} b & a \\ b & a\end{pmatrix} + \frac{\lambda^n}{a+b}\begin{pmatrix} a & -a \\ -b & b\end{pmatrix}.
$$
So $\pi = \big(\tfrac{b}{a+b}, \tfrac{a}{a+b}\big)$ is stationary, and if $0 < a+b < 2$ then $P^n \to \mathbf 1\pi$ geometrically, with $\|P^n(1,\cdot) - \pi\|_{TV} = \frac{a}{a+b}|\lambda|^n$. The **spectral gap** is $1 - \lambda = a + b$. If $a = b = 1$ (deterministic flipping), $\lambda = -1$ and $P^n$ oscillates forever: the chain is periodic. (The formula for $P^n$ and the TV distance were checked in exact rational arithmetic for $a = 0.3$, $b = 0.1$.)

### Strong Markov property

A **stopping time** $T$ is a random time with $\{T = n\} \in \sigma(X_0,\dots,X_n)$ for all $n$. **Strong Markov property**: conditional on $T < \infty$ and $X_T = x$, the chain $(X_{T+n})_{n\ge0}$ is Markov$(\delta_x,P)$ and independent of $X_0,\dots,X_T$. It fails for random times that look ahead. Take the last visit to $0$ before time $10$: after it the chain avoids $0$ until time $10$, which a fresh chain started at $0$ would not. The strong Markov property is what cuts a path into **i.i.d. excursions** between successive visits to a state, and recurrence theory and the ergodic theorem are built on that decomposition.

### Communicating classes and periodicity

- $x \to y$ ($y$ is accessible from $x$) if $P^n(x,y) > 0$ for some $n \ge 0$. $x \leftrightarrow y$ if both $x \to y$ and $y \to x$. The equivalence classes of $\leftrightarrow$ are the **communicating classes**.
- A class $C$ is **closed** if $x \in C$ and $x \to y$ imply $y \in C$. A state with $P(x,x) = 1$ is **absorbing**. $P$ is **irreducible** if there is a single class.
- The **period** of $x$ is $d(x) = \gcd\{n \ge 1 : P^n(x,x) > 0\}$. It is constant on classes. **Aperiodic** means $d = 1$.
- An irreducible chain with $P(x,x) > 0$ for some $x$ is aperiodic. The **lazy chain** $\tfrac12(I + P)$ is always aperiodic and has the same stationary distributions.
- If $P$ is irreducible and aperiodic on a **finite** $S$, there is $N$ with $P^n(x,y) > 0$ for all $x, y$ and all $n \ge N$ ($P$ is *primitive*). The reason is number-theoretic: a set of positive integers closed under addition with gcd $1$ contains all large integers.

### Recurrence and transience

Let $T_x^+ = \inf\{n \ge 1 : X_n = x\}$, $f_x = P_x(T_x^+ < \infty)$, and $V_x = \sum_{n\ge0}\mathbf 1\{X_n = x\}$ the number of visits. A state $x$ is **recurrent** if $f_x = 1$ and **transient** if $f_x < 1$. By the strong Markov property $P_x(V_x > k) = f_x^k$. So $V_x = \infty$ a.s. if $x$ is recurrent, and $V_x$ is geometric with $E_xV_x = 1/(1 - f_x)$ if it is transient. Since $E_x V_x = \sum_n P^n(x,x)$:

> **Theorem.** $x$ is recurrent iff $\sum_{n\ge0} P^n(x,x) = \infty$.

Facts that follow:
- Recurrence and transience are **class properties**. Every recurrent class is closed.
- Every **finite closed class is recurrent**: infinitely many steps fall in finitely many states, so some state $y$ is visited infinitely often with positive probability, which is impossible if $V_y$ is a.s. finite. In particular a finite irreducible chain is recurrent.
- On an infinite $S$ a closed class can be transient.
- A recurrent $x$ is **positive recurrent** if $m_x = E_x T_x^+ < \infty$ and **null recurrent** otherwise. This is also a class property, and a finite irreducible chain is positive recurrent.

Examples on $\mathbb Z$. For the simple random walk, $P^{2n}(0,0) = \binom{2n}{n}4^{-n} \sim (\pi n)^{-1/2}$, whose sum diverges: the walk is **recurrent**, but **null** recurrent, since its only invariant measures are multiples of counting measure, which has infinite mass. For the walk with up-probability $p \ne \tfrac12$, $P^{2n}(0,0) = \binom{2n}{n}(pq)^n \sim (4pq)^n/\sqrt{\pi n}$ with $4pq < 1$, which is summable: **transient**. For $\mathbb Z^d$ see [Pólya's theorem](#/note/random-walks-on-lattices-and-graphs).

### Lyapunov and Liouville criteria

These are discrete versions of the Lyapunov functions used for ODE and SDE stability. Let $P$ be irreducible.

- **Foster's criterion.** If there are $V : S \to [0,\infty)$, a finite set $F$ and $\varepsilon > 0$ with $PV(x) \le V(x) - \varepsilon$ for $x \notin F$ and $PV(x) < \infty$ for $x \in F$, then the chain is **positive recurrent**. In fact $E_x T_F \le V(x)/\varepsilon$, the analogue of $LV \le -\varepsilon$ outside a compact set. Example: the walk on $\mathbb N$ reflected at $0$ with $p < q$ and $V(x) = x$ has $PV - V = p - q < 0$ off $\{0\}$.
- **Recurrence.** If $V \ge 0$ has finite sublevel sets $\{V \le r\}$ and $PV \le V$ off a finite set, the chain is recurrent.
- **Liouville-type criterion.** An irreducible chain is recurrent **iff every nonnegative superharmonic function ($Pf \le f$) is constant**. If the chain is recurrent, $f(X_n)$ is a nonnegative supermartingale, so it converges, while $X_n$ visits every state infinitely often, which forces $f$ to be constant. If it is transient, $f(x) = P_x(T_y < \infty)$ is a nonconstant example. The PDE analogue: positive superharmonic functions on $\mathbb R^2$ are constant, but $\min(1,|x|^{2-d})$ is a nonconstant one on $\mathbb R^d$ for $d \ge 3$.

### The PDE dictionary

The chapter keeps returning to these correspondences:

| Markov chain | Diffusion / PDE |
|---|---|
| generator $L = P - I$ | $L = b\cdot\nabla + \tfrac12 a : \nabla^2$ |
| $\mu_{n+1} = \mu_n P$ | Fokker–Planck $\partial_t\rho = L^*\rho$ |
| $u_n = P^n f$ | backward equation $\partial_t u = Lu$ |
| harmonic: $Pu = u$ on $D$ | $Lu = 0$ in $D$ |
| $E_x H_A$ solves $(I-P)k = 1$ | $E_x\tau$ solves $-Lu = 1$ |
| Green's function $\sum_n P^n(x,y)$ | Green's function of $-L$ |
| $\pi P = \pi$ | $L^*\pi = 0$ |
| detailed balance | self-adjointness in $L^2(\pi)$, gradient drift |
| $\tfrac12\sum \pi(x)P(x,y)(f(x)-f(y))^2$ | $\int \lvert\nabla f\rvert^2\,d\pi$ |
| spectral gap | Poincaré constant |

## Cards

Q: State the Chapman–Kolmogorov equation for a discrete-time chain, and what structure it expresses.
A: $P^{m+n}(x,y) = \sum_z P^m(x,z)P^n(z,y)$, i.e. $P^{m+n} = P^mP^n$. The $n$-step transition matrices form a discrete semigroup.
See: Definition and Chapman–Kolmogorov

Q: In a Markov chain, which way do distributions and expectations propagate, and what are the discrete forward and backward equations?
A: Laws are row vectors, $\mu_{n+1} = \mu_nP$ (forward, discrete Fokker–Planck). Expectations $u_n = P^nf$ satisfy $u_{n+1} = Pu_n$ (backward). Duality: $\langle\mu P, f\rangle = \langle\mu, Pf\rangle$. Both are driven by the generator $L = P - I$.
See: Forward and backward: the discrete generator

Q: Two-state chain $P = \begin{pmatrix}1-a&a\\b&1-b\end{pmatrix}$: stationary law and second eigenvalue?
A: $\pi = (b, a)/(a+b)$ and $\lambda_2 = 1 - a - b$, so $P^n = \mathbf 1\pi + \lambda_2^n(\cdots)$ and the spectral gap is $a + b$.
See: The two-state chain

Q: Why is $x$ recurrent iff $\sum_n P^n(x,x) = \infty$?
A: $\sum_n P^n(x,x) = E_x V_x$, the expected number of visits. By the strong Markov property, $V_x$ under $P_x$ is a.s. infinite if $f_x = P_x(T_x^+<\infty) = 1$, and geometric with mean $1/(1-f_x)$ if $f_x < 1$.
See: Recurrence and transience

Q: Why is every finite closed communicating class recurrent?
A: Infinitely many steps fall in finitely many states, so some state is visited infinitely often with positive probability. That is impossible for a transient state, whose visit count is a.s. finite, and recurrence is a class property.
See: Recurrence and transience

Q: Simple random walk on $\mathbb Z$: recurrent or transient, positive or null? Why?
A: Null recurrent. $P^{2n}(0,0) \sim (\pi n)^{-1/2}$ is not summable, so it is recurrent. But its invariant measures are multiples of counting measure, which has infinite mass, so $E_0T_0^+ = \infty$.
See: Recurrence and transience

Q: What is the hypothesis in the strong Markov property, and what is a random time for which the conclusion fails?
A: $T$ must be a stopping time ($\{T = n\} \in \sigma(X_0,\dots,X_n)$). It fails for the last visit to $0$ before time $10$: after that time the path is conditioned to avoid $0$.
See: Strong Markov property

Q: How do you make an irreducible chain aperiodic without changing its stationary distribution?
A: Pass to the lazy chain $\tfrac12(I + P)$. More generally, an irreducible chain with a single state where $P(x,x) > 0$ is aperiodic.
See: Communicating classes and periodicity

Q: State Foster's criterion for positive recurrence.
A: $P$ irreducible, $V \ge 0$, $F$ finite, $\varepsilon > 0$ with $PV \le V - \varepsilon$ off $F$ and $PV < \infty$ on $F$. Then the chain is positive recurrent, with $E_xT_F \le V(x)/\varepsilon$. It is the discrete version of a Lyapunov function with $LV \le -\varepsilon$ outside a compact set.
See: Lyapunov and Liouville criteria

Q: Characterize recurrence of an irreducible chain by superharmonic functions, and give the PDE analogue.
A: Recurrent iff every nonnegative $f$ with $Pf \le f$ is constant (a nonnegative supermartingale converges, but a recurrent chain visits every state). In $\mathbb R^2$ positive superharmonic functions are constant, but in $\mathbb R^d$, $d\ge3$, $\min(1,|x|^{2-d})$ is not.
See: Lyapunov and Liouville criteria

## Quiz

Q: $P$ is irreducible on a countably infinite state space. Which statement is guaranteed?
- [ ] the chain is recurrent
- [ ] a stationary distribution exists
- [x] there is at most one stationary distribution
- [ ] the chain is aperiodic
E: A stationary distribution exists iff the chain is positive recurrent, and it is then unique. Transient and null-recurrent irreducible chains (biased and simple walks on $\mathbb Z$) have none. Periodicity is unconstrained.
See: Recurrence and transience

Q: Random walk on $\mathbb Z$ stepping $+1$ with probability $0.6$ and $-1$ with probability $0.4$. It is…
- [ ] recurrent, because it is irreducible
- [x] transient, because $\sum_n\binom{2n}{n}(0.24)^n < \infty$
- [ ] null recurrent
- [ ] positive recurrent, with $\pi$ geometric
E: $P^{2n}(0,0) = \binom{2n}{n}(pq)^n \sim (4pq)^n/\sqrt{\pi n}$ and $4pq = 0.96 < 1$. Irreducibility alone gives nothing on an infinite space. The geometric law belongs to the walk *reflected* at $0$ with downward drift.
See: Recurrence and transience

Q: Two-state chain with $a = b = 1$ (it always switches). Which is true?
- [ ] $P^n$ converges to the matrix with rows $(\tfrac12,\tfrac12)$
- [x] $P^n$ does not converge, but $(\tfrac12,\tfrac12)$ is the unique stationary distribution
- [ ] there is no stationary distribution
- [ ] every distribution is stationary
E: $\lambda_2 = 1 - a - b = -1$, so the $\lambda_2^n$ term oscillates. The chain is irreducible with period $2$, so a unique stationary law exists, but the convergence theorem needs aperiodicity.
See: The two-state chain

Q: For an irreducible $P$, which condition guarantees aperiodicity?
- [x] $P(x,x) > 0$ for at least one state $x$
- [ ] $P^2$ is irreducible
- [ ] $P$ is symmetric
- [ ] every state has a return path of even length
E: A self-loop puts $1$ in the set of return times. $P^2$ is still irreducible for a chain of period $3$ (it has $\gcd(3,2) = 1$ class). The symmetric walk on an even cycle has period $2$, and even return lengths are exactly what period $2$ looks like.
See: Communicating classes and periodicity
