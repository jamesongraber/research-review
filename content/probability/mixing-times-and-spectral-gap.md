---
title: Mixing times, the spectral gap and the discrete Poincaré inequality
tags: [markov-chains, mixing-time, spectral-gap, poincare-inequality, coupling, cutoff]
created: 2026-10-24
related: [stationary-distributions-and-ergodic-theorem, markov-chain-basics, random-walks-on-lattices-and-graphs, markov-chain-monte-carlo, functional-inequalities-and-convergence-to-equilibrium, continuous-time-markov-chains, concentration-inequalities, polyak-lojasiewicz-inequality]
source: "Probability review section (2026-10)"
---

## Article

The convergence theorem says that $P^t \to \mathbf 1\pi$. This note asks **how fast**, quantitatively, for a finite irreducible chain. There are two kinds of tools: probabilistic ones (coupling) and analytic ones (the spectral gap, which is a discrete Poincaré constant, and Cheeger's inequality). Standard reference: Levin–Peres–Wilmer, *Markov Chains and Mixing Times*.

### Total variation distance

$$
\|\mu - \nu\|_{TV} = \max_{A\subset S}|\mu(A) - \nu(A)| = \tfrac12\sum_x|\mu(x) - \nu(x)| = \min_{\text{couplings}} P(X \ne Y).
$$
Mind the $\tfrac12$: with this convention TV lies in $[0,1]$, while some authors use the unnormalized $\ell^1$ norm, which lies in $[0,2]$. The coupling characterization is attained by the maximal coupling, which puts mass $\min(\mu,\nu)$ on the diagonal.

### Mixing time

$d(t) = \max_x\|P^t(x,\cdot) - \pi\|_{TV}$ and $\bar d(t) = \max_{x,y}\|P^t(x,\cdot) - P^t(y,\cdot)\|_{TV}$. Then $d \le \bar d \le 2d$, $d$ is nonincreasing, and $\bar d$ is **submultiplicative**, $\bar d(s+t) \le \bar d(s)\bar d(t)$. The mixing time is
$$
t_{\mathrm{mix}}(\varepsilon) = \min\{t : d(t) \le \varepsilon\}, \qquad t_{\mathrm{mix}} = t_{\mathrm{mix}}(1/4).
$$
Since $\bar d(t_{\mathrm{mix}}) \le \tfrac12$, we get $d(\ell\, t_{\mathrm{mix}}) \le 2^{-\ell}$ and $t_{\mathrm{mix}}(\varepsilon) \le \lceil\log_2\varepsilon^{-1}\rceil\,t_{\mathrm{mix}}$. So after $t_{\mathrm{mix}}$, the distance decays at least geometrically.

### Coupling

A **coupling** of the chain from $x$ and from $y$ is a process $(X_t, Y_t)$ with each coordinate a $P$-chain, $X_0 = x$, $Y_0 = y$, and $X_t = Y_t$ for $t \ge \tau$, the meeting time. Then
$$
\|P^t(x,\cdot) - P^t(y,\cdot)\|_{TV} \le P(\tau > t), \qquad d(t) \le \max_{x,y}P_{x,y}(\tau > t).
$$
Upper bounds on mixing therefore reduce to designing coordinates that make the two copies meet fast. Lower bounds come from a test set $A$ (or test function) that $P^t(x,\cdot)$ has not yet filled out.

### Spectral gap and relaxation time

Let $P$ be **reversible**, irreducible and finite, so that it is self-adjoint on $L^2(\pi)$ with eigenvalues $1 = \lambda_1 > \lambda_2 \ge \dots \ge \lambda_{|S|} \ge -1$, where $\lambda_{|S|} = -1$ iff the chain is periodic (bipartite).
- **Spectral gap**: $\gamma = 1 - \lambda_2$.
- **Absolute spectral gap**: $\gamma_* = 1 - \max_{j\ge2}|\lambda_j|$. A lazy chain has all $\lambda_j \ge 0$, so $\gamma_* = \gamma$.
- **Relaxation time**: $t_{\mathrm{rel}} = 1/\gamma_*$.

In $L^2(\pi)$, $\|P^tf - \pi(f)\|_{\pi} \le (1-\gamma_*)^t\|f - \pi(f)\|_{\pi}$. In total variation,
$$
(t_{\mathrm{rel}} - 1)\log\frac1{2\varepsilon} \;\le\; t_{\mathrm{mix}}(\varepsilon) \;\le\; t_{\mathrm{rel}}\log\frac{1}{\varepsilon\,\pi_{\min}}.
$$
The two sides can differ by the factor $\log(1/\pi_{\min})$, which is the dimension of the problem: $\pi_{\min} = 2^{-n}$ for the hypercube below.

### Dirichlet form and Poincaré inequality

For any $P$ with $\pi P = \pi$,
$$
\mathcal E(f,f) = \langle(I-P)f, f\rangle_\pi = \tfrac12\sum_{x,y}\pi(x)P(x,y)\big(f(x) - f(y)\big)^2,
$$
the discrete $\int|\nabla f|^2\,d\pi$, with $Q(x,y) = \pi(x)P(x,y)$ as the edge measure. For reversible $P$, the Rayleigh–Ritz formula gives
$$
\gamma = \min_{f\ \text{nonconstant}}\frac{\mathcal E(f,f)}{\operatorname{Var}_\pi(f)},
$$
i.e. the **Poincaré inequality** $\operatorname{Var}_\pi(f) \le \gamma^{-1}\mathcal E(f,f)$, with optimal constant $1/\gamma$. For Lebesgue measure on a domain, the analogous constant is the inverse of the first nonzero Neumann eigenvalue. The continuous-time semigroup $H_t = e^{-t(I-P)}$ obeys the same argument as the heat or Fokker–Planck flow:
$$
\frac{d}{dt}\operatorname{Var}_\pi(H_tf) = -2\,\mathcal E(H_tf, H_tf) \le -2\gamma\operatorname{Var}_\pi(H_tf) \quad\Longrightarrow\quad \operatorname{Var}_\pi(H_tf) \le e^{-2\gamma t}\operatorname{Var}_\pi(f).
$$
This needs no reversibility if $\gamma$ is defined as the best Poincaré constant of $\mathcal E$. Because $\|\mu - \pi\|_{TV} \le \tfrac12\sqrt{\chi^2(\mu\,|\,\pi)}$ with $\chi^2(\mu\,|\,\pi) = \operatorname{Var}_\pi(d\mu/d\pi)$, Poincaré controls total variation. Poincaré inequalities transfer between chains whose Dirichlet forms are comparable (the comparison method of Diaconis and Saloff-Coste). A **log-Sobolev inequality**, $\mathrm{Ent}_\pi(f^2) \le C\,\mathcal E(f,f)$, gives entropy decay and, for continuous-time chains, an upper bound on mixing in terms of $C$ with $\log\log(1/\pi_{\min})$ in place of $\log(1/\pi_{\min})$ ([functional inequalities](#/note/functional-inequalities-and-convergence-to-equilibrium)).

### Conductance and Cheeger's inequality

Write $Q(A,A^c) = \sum_{x\in A,\,y\notin A}\pi(x)P(x,y)$ for the stationary probability flow out of $A$ per step. The **bottleneck ratio** (conductance) is
$$
\Phi_* = \min_{0 < \pi(A) \le 1/2}\frac{Q(A,A^c)}{\pi(A)}.
$$
**Cheeger's inequality** (reversible $P$): $\;\Phi_*^2/2 \le \gamma \le 2\Phi_*$. Also $t_{\mathrm{mix}} \ge 1/(4\Phi_*)$. The upper bound is one line: put $f = \mathbf 1_A$ in the Rayleigh quotient, which gives $\mathcal E = Q(A,A^c)$ and $\operatorname{Var} = \pi(A)\pi(A^c) \ge \pi(A)/2$. The lower bound is the hard direction, as for Cheeger's $\lambda_1 \ge h^2/4$ on manifolds. **Bottlenecks mean slow mixing**: a double-well target, a low-temperature Ising model, or a metastable population model mixes on the time scale of escaping the bottleneck (compare Kramers' law).

### Example: the two-state chain

The eigenvalues are $1$ and $1 - a - b$. So $\gamma = a + b$, $\gamma_* = 1 - |1-a-b|$, and exactly
$$
d(t) = \frac{\max(a,b)}{a+b}\,|1 - a - b|^t.
$$

### Example: the cycle

Take the lazy walk on $\mathbb Z_n$: stay with probability $\tfrac12$, move $\pm1$ with probability $\tfrac14$ each. The eigenfunctions are the Fourier modes $e^{2\pi ijx/n}$, with eigenvalues $\tfrac12 + \tfrac12\cos(2\pi j/n)$, so
$$
\gamma = \tfrac12\big(1 - \cos(2\pi/n)\big) \approx \pi^2/n^2, \qquad t_{\mathrm{mix}} \asymp n^2.
$$
This is the heat equation $\partial_tu = \tfrac14\partial_x^2u$ on a circle of length $n$, whose first mode decays at rate $\tfrac14(2\pi/n)^2 = \pi^2/n^2$: **diffusive mixing**. Computed exactly: $t_{\mathrm{mix}} \approx 0.095\,n^2$ for $n = 21, \dots, 161$, and $\gamma n^2 \to 9.87 \approx \pi^2$. For a half-circle $A$, $Q(A,A^c) = 2\cdot\frac1n\cdot\frac14$ and $\pi(A) = \frac12$, so $\Phi_* = 1/n$. Cheeger's lower bound $1/(2n^2)$ has the right order here.

### Example: the hypercube and cutoff

Take the lazy walk on $\{0,1\}^n$: pick a coordinate uniformly and replace it with a fair random bit. The characters $\chi_S(x) = (-1)^{\sum_{i\in S}x_i}$ are eigenfunctions with eigenvalue $1 - |S|/n$, so $\gamma = 1/n$ and $t_{\mathrm{rel}} = n$.
- **Coupling.** Use the same coordinate and the same bit in both copies. They agree once every coordinate has been chosen, a coupon-collector time, so $t_{\mathrm{mix}} \le n\log n + O(n)$.
- **Truth.** $t_{\mathrm{mix}}(\varepsilon) = \tfrac12 n\log n + O_\varepsilon(n)$: the distance falls from near $1$ to near $0$ in a window of order $n$ around $\tfrac12 n\log n$.
- **The spectral bounds are off.** The upper bound $t_{\mathrm{rel}}\log(1/(\varepsilon\pi_{\min})) \approx n^2\log2$ is too large by a factor of order $n/\log n$, and the lower bound of order $n$ is too small by a factor of order $\log n$. The gap only sees the slowest mode, and here there are $n$ modes at the slowest rate. From $x = 0$, the $\chi^2$ distance is $\sum_{k\ge1}\binom nk(1-k/n)^{2t} \approx \exp(n e^{-2t/n}) - 1$, which becomes small only once $t > \tfrac12 n\log n$.

Computed exactly through the Hamming weight, which is a lumped lazy Ehrenfest chain: for $n = 1024$, $t_{\mathrm{mix}}(0.9) = 2337$, $t_{\mathrm{mix}}(\tfrac14) = 4009$ and $t_{\mathrm{mix}}(0.1) = 4961$, against $\tfrac12n\log n = 3549$. The window $t(0.1) - t(0.9)$ stays near $2.5\,n$ for $n = 64$ to $1024$.

### Cutoff

A sequence of chains has **cutoff** if $t^{(n)}_{\mathrm{mix}}(\varepsilon)/t^{(n)}_{\mathrm{mix}}(1-\varepsilon) \to 1$ for every $\varepsilon \in (0,\tfrac12)$: the distance drops abruptly, in a window $o(t_{\mathrm{mix}})$. Examples:
- the hypercube, at $\tfrac12 n\log n$;
- random transpositions on $S_n$, at $\tfrac12 n\log n$ (Diaconis–Shahshahani 1981);
- the Gilbert–Shannon–Reeds **riffle shuffle**, at $\tfrac32\log_2 n$ shuffles (Bayer–Diaconis 1992). For $52$ cards the TV distance after $k = 5, 6, 7, 8, 9, 10$ shuffles is $0.924, 0.614, 0.334, 0.167, 0.085, 0.043$, which is the "seven shuffles" rule. These values were recomputed here from the Bayer–Diaconis rising-sequence formula.

For reversible chains a necessary condition is the **product condition** $t^{(n)}_{\mathrm{mix}}\gamma^{(n)} \to \infty$, i.e. $t_{\mathrm{rel}} = o(t_{\mathrm{mix}})$. It is not sufficient in general, but it is for birth–death chains (Ding–Lubetzky–Peres). The cycle has $t_{\mathrm{mix}}\gamma \asymp 1$, so **no cutoff**: its distance decays smoothly on the scale $n^2$, like a spreading heat kernel.

### Applications

- **MCMC**: $t_{\mathrm{mix}}$ controls the burn-in bias, and $t_{\mathrm{rel}}$ bounds the asymptotic variance of ergodic averages ([MCMC](#/note/markov-chain-monte-carlo)).
- **Statistical physics**: Glauber dynamics for the Ising model mixes fast at high temperature and exponentially slowly at low temperature, because of a bottleneck between the $+$ and $-$ phases.
- **Algorithms**: approximate counting and sampling (e.g. the permanent, Jerrum–Sinclair) rest on conductance bounds; card shuffling is the classic case study.

## Cards

Q: Give three equivalent formulas for $\|\mu - \nu\|_{TV}$.
A: $\max_A|\mu(A) - \nu(A)| = \tfrac12\sum_x|\mu(x) - \nu(x)| = \min_{\text{couplings}}P(X \ne Y)$. Mind the $\tfrac12$.
See: Total variation distance

Q: State the coupling inequality for mixing.
A: If $(X_t,Y_t)$ is a coupling of the chain from $x$ and from $y$ that stays together after the meeting time $\tau$, then $\|P^t(x,\cdot) - P^t(y,\cdot)\|_{TV} \le P(\tau > t)$.
See: Coupling

Q: Spectral gap vs absolute spectral gap: definitions, and why lazy chains are convenient.
A: $\gamma = 1 - \lambda_2$ and $\gamma_* = 1 - \max_{j\ge2}|\lambda_j|$. A lazy chain $\tfrac12(I+P)$ has all eigenvalues in $[0,1]$, so $\gamma_* = \gamma$ and the most negative eigenvalue (near $-1$ for nearly bipartite chains) causes no trouble.
See: Spectral gap and relaxation time

Q: How does $t_{\mathrm{rel}} = 1/\gamma_*$ bound $t_{\mathrm{mix}}(\varepsilon)$ for a reversible chain?
A: $(t_{\mathrm{rel}} - 1)\log\frac1{2\varepsilon} \le t_{\mathrm{mix}}(\varepsilon) \le t_{\mathrm{rel}}\log\frac1{\varepsilon\pi_{\min}}$. The gap between the bounds is the factor $\log(1/\pi_{\min})$.
See: Spectral gap and relaxation time

Q: Write the Dirichlet form of a chain with stationary $\pi$, and its continuous analogue.
A: $\mathcal E(f,f) = \langle(I-P)f,f\rangle_\pi = \tfrac12\sum_{x,y}\pi(x)P(x,y)(f(x)-f(y))^2$, the analogue of $\int|\nabla f|^2\,d\pi$.
See: Dirichlet form and Poincaré inequality

Q: In what sense is the spectral gap a Poincaré constant, and what decay does it give?
A: For reversible $P$, $\gamma = \min\mathcal E(f,f)/\operatorname{Var}_\pi f$, so $\operatorname{Var}_\pi f \le \gamma^{-1}\mathcal E(f,f)$ with optimal constant. For $H_t = e^{-t(I-P)}$, $\frac d{dt}\operatorname{Var}(H_tf) = -2\mathcal E \le -2\gamma\operatorname{Var}$, so $\operatorname{Var}_\pi(H_tf) \le e^{-2\gamma t}\operatorname{Var}_\pi f$, exactly as for Fokker–Planck.
See: Dirichlet form and Poincaré inequality

Q: State Cheeger's inequality for reversible chains, and say which side is easy.
A: $\Phi_*^2/2 \le \gamma \le 2\Phi_*$, with $\Phi_* = \min_{\pi(A)\le1/2}Q(A,A^c)/\pi(A)$. The upper bound is easy: put $f = \mathbf 1_A$ in the Rayleigh quotient.
See: Conductance and Cheeger's inequality

Q: Lazy walk on the cycle $\mathbb Z_n$: spectral gap and order of the mixing time? Why?
A: $\gamma = \frac12(1-\cos\frac{2\pi}n) \approx \pi^2/n^2$ and $t_{\mathrm{mix}} \asymp n^2$. It is the heat equation on a circle of length $n$, where the first Fourier mode decays at rate $\propto n^{-2}$: diffusive mixing.
See: Example: the cycle

Q: Lazy walk on the hypercube $\{0,1\}^n$: $t_{\mathrm{rel}}$ vs $t_{\mathrm{mix}}$?
A: $t_{\mathrm{rel}} = n$ (eigenvalues $1 - k/n$), but $t_{\mathrm{mix}} \sim \tfrac12 n\log n$, with cutoff. The gap sees only the slowest mode, and the $\log n$ comes from the $n$ slowest modes all having to decay.
See: Example: the hypercube and cutoff

Q: Define cutoff, and give the necessary product condition.
A: $t^{(n)}_{\mathrm{mix}}(\varepsilon)/t^{(n)}_{\mathrm{mix}}(1-\varepsilon) \to 1$ for all $\varepsilon$: the TV distance drops in a window $o(t_{\mathrm{mix}})$. For reversible chains, cutoff requires $t_{\mathrm{mix}}\cdot\gamma \to \infty$. The cycle fails this condition.
See: Cutoff

Q: Why "seven shuffles"?
A: For the Gilbert–Shannon–Reeds riffle shuffle, $n$ cards show cutoff at $\tfrac32\log_2 n$ shuffles (Bayer–Diaconis). For $52$ cards the TV distance is $0.61$ after $6$ shuffles, $0.33$ after $7$ and $0.17$ after $8$.
See: Cutoff

Q: Two-state chain with parameters $a, b$: spectral gap and exact $d(t)$?
A: $\gamma = a + b$, and $d(t) = \frac{\max(a,b)}{a+b}|1-a-b|^t$.
See: Example: the two-state chain

## Quiz

Q: For the lazy random walk on the hypercube $\{0,1\}^n$, $t_{\mathrm{mix}}$ is asymptotically…
- [x] $\tfrac12 n\log n$
- [ ] $n\log n$
- [ ] $n$
- [ ] $n^2\log 2$
E: $n\log n$ is the coupon-collector coupling bound, $n$ is $t_{\mathrm{rel}}$, and $n^2\log2$ is the spectral upper bound $t_{\mathrm{rel}}\log(1/\pi_{\min})$. The truth, with cutoff, is $\tfrac12 n\log n$.
See: Example: the hypercube and cutoff

Q: For a reversible chain with bottleneck ratio $\Phi_*$, which inequality holds?
- [x] $\Phi_*^2/2 \le \gamma \le 2\Phi_*$
- [ ] $\Phi_*/2 \le \gamma \le 2\Phi_*^2$
- [ ] $\gamma \le \Phi_*^2$
- [ ] $\gamma = \Phi_*$
E: Cheeger's inequality. The test function $\mathbf 1_A$ gives $\gamma \le 2\Phi_*$, and the quadratic loss in the lower bound is real: on the cycle, $\Phi_* = 1/n$ while $\gamma \approx \pi^2/n^2$.
See: Conductance and Cheeger's inequality

Q: Lazy random walk on the cycle $\mathbb Z_n$. Doubling $n$ multiplies $t_{\mathrm{mix}}$ by approximately…
- [x] $4$
- [ ] $2$
- [ ] $8$
- [ ] $2\log 2$
E: The mixing is diffusive, with $t_{\mathrm{mix}} \asymp n^2$ (about $0.095\,n^2$), because $\gamma \approx \pi^2/n^2$ and there is no cutoff.
See: Example: the cycle

Q: $\mu = \delta_0$ and $\nu$ uniform on $\{0, 1\}$. Then $\|\mu - \nu\|_{TV} = $
- [x] $1/2$
- [ ] $1$
- [ ] $1/4$
- [ ] $\sqrt2/2$
E: $\tfrac12(|1 - \tfrac12| + |0 - \tfrac12|) = \tfrac12$, which is also $\max_A|\mu(A)-\nu(A)|$ at $A = \{0\}$. The value $1$ is the unnormalized $\ell^1$ norm.
See: Total variation distance
