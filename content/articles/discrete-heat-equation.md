---
title: The discrete heat equation
subtitle: A Markov chain is a PDE with nothing swept under the rug, and that is why its hypotheses are so visible
date: 2026-11-28
notes: [markov-chain-basics, hitting-times-and-harmonic-functions, moran-fixation-probability, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, random-walks-on-lattices-and-graphs, continuous-time-markov-chains, markov-chain-monte-carlo]
episode: discrete-heat-equation
---

Every PDE analyst has written this scheme at some point. Discretize $\partial_t u = \kappa\Delta u$ on a grid of spacing $h$ in $d$ dimensions with forward Euler in time:

$$
u_{n+1}(x) = u_n(x) + \frac{\kappa\,\Delta t}{h^2}\sum_{i=1}^d\big[u_n(x+he_i) + u_n(x-he_i) - 2u_n(x)\big].
$$

The stability condition is $\kappa\Delta t/h^2 \le 1/(2d)$. Now take the borderline case. The coefficient of $u_n(x)$ vanishes, each of the $2d$ neighbours gets weight $1/(2d)$, and the update reads

$$
u_{n+1}(x) = \frac{1}{2d}\sum_{y\sim x}u_n(y).
$$

That is the transition operator of the simple random walk. Iterating it gives $u_n(x) = E_x\,u_0(X_n)$. The scheme *is* the walk.

One could treat this as a coincidence of bookkeeping. I want to argue the opposite. A Markov chain is a complete miniature of the theory of linear parabolic and elliptic equations: generator, Kolmogorov equations, Dirichlet problem, maximum principle, Green's function, Fokker–Planck, self-adjointness, Poincaré inequality. In the discrete world each of these is a finite computation, so you can see exactly which hypothesis each theorem uses. The places where the discrete theory surprises a PDE reader (periodicity, minimal solutions, cutoff, schemes with the wrong equilibrium) are, I think, places where continuum intuition was carrying an assumption without saying so.

## The generator is the whole story

Let $P$ be a stochastic matrix on a countable set $S$. The object to keep in mind is not $P$ but

$$
L = P - I, \qquad Lf(x) = \sum_y P(x,y)\big(f(y) - f(x)\big),
$$

a nonlocal operator with kernel $P(x,\cdot)$. For the simple walk on $\mathbb Z$, $Lf(x) = \tfrac12\big(f(x+1) - 2f(x) + f(x-1)\big)$, which is $\tfrac12$ times the second difference, exactly as the generator of Brownian motion is $\tfrac12\,d^2/dx^2$.

Everything propagates through $L$. Functions are column vectors and laws are row vectors. Expectations $u_n = P^n f$ solve the **backward equation** $u_{n+1} - u_n = Lu_n$. Laws solve the **forward equation** $\mu_{n+1} - \mu_n = \mu_n L$, the discrete Fokker–Planck. The two are dual, $\langle\mu_n, f\rangle = \langle\mu_0, P^nf\rangle$. At a global maximum of $f$, $Lf \le 0$: the positive maximum principle. And for bounded $f$, Dynkin's formula says

$$
f(X_n) - f(X_0) - \sum_{k<n}Lf(X_k)
$$

is a martingale, which is Itô's formula with the stochastic integral replaced by a sum.

The observation about the heat scheme generalizes. **A monotone explicit scheme** (nonnegative coefficients summing to one) **is a Markov transition matrix.** This is the Kushner–Dupuis Markov chain approximation method for Hamilton–Jacobi–Bellman equations: the scheme is a controlled chain, and its value function is the numerical solution. Monotonicity, the property that convergence proofs for viscosity solutions lean on, is the same property that lets you read the scheme probabilistically.

Is the probabilistic reading doing any work, given that the equation is deterministic? Yes, because it brings arguments that the matrix does not suggest by itself. You can stop a path at a random time, cut it into independent excursions, or run two copies side by side until they meet. Several of the sharpest results below come from those moves.

## Boundary value problems with exact answers

Fix a target $A$ and let $D = S\setminus A$. Conditioning on the first step gives the **discrete Dirichlet problem** for the hitting probability $h(x) = P_x(H_A < \infty)$ and the **discrete Poisson problem** for the expected hitting time $k(x) = E_xH_A$:

$$
h = 1 \text{ on } A,\quad (I-P)h = 0 \text{ on } D; \qquad k = 0 \text{ on } A,\quad (I-P)k = 1 \text{ on } D.
$$

If $D$ is finite and $A$ is reachable from every point of $D$, the maximum principle holds with the usual one-line proof: at an interior maximum of a subharmonic $u$ ($u \le Pu$), every neighbour is also a maximum, so follow a path to $A$. Uniqueness follows.

The fair gambler's ruin on $\{0,\dots,N\}$ shows how literal the analogy is. Harmonic means a vanishing second difference, and $(I-P)k = 1$ reads $k(x+1) - 2k(x) + k(x-1) = -2$. So

$$
P_x(H_N < H_0) = \frac{x}{N}, \qquad E_xT = x(N-x),
$$

which are the Brownian formulas on $(0,N)$, exactly, because second differences are exact on quadratics. From \$50 with a target of \$100, a fair \$1 game lasts $2500$ bets on average. Even the fundamental matrix $(I - P_D)^{-1}$, which counts expected visits before absorption, is the Dirichlet Green's function of $-\tfrac12\,d^2/dx^2$ sampled at the lattice points: $G_D(x,y) = 2x(N-y)/N$ for $x \le y$.

Make the game unfair, with $r = q/p$, and the harmonic functions are spanned by $1$ and $r^x$, the discrete scale function:

$$
P_x(H_N < H_0) = \frac{1 - r^x}{1 - r^N}.
$$

At even-money roulette ($p = 18/38$), from \$50 aiming for \$100:

| Stake | Chance of reaching \$100 |
|---|---|
| \$1 | about $0.005$ (and about $940$ bets on average) |
| \$10 | about $0.371$ |
| \$50, once | $18/38 \approx 0.474$ |

Every bet has the same expected loss per dollar, but the hitting probabilities are wildly different. Small stakes give the drift many steps to act: over $n$ steps the drift costs order $n$ and the fluctuations buy only order $\sqrt n$. In a subfair game, bold play beats timid play.

Now the first place where the discrete world makes a hidden hypothesis visible. Let $D$ be infinite: the walk on $\mathbb N$ with up-probability $p$, absorbed at $0$. The equation $h(x) = p\,h(x+1) + q\,h(x-1)$ with $h(0) = 1$ has the solutions $h = (1-B) + B\,(q/p)^x$. If $p > q$, both $h \equiv 1$ and $h = (q/p)^x$ are nonnegative solutions with the right boundary value. The theorem says the ruin probability is the **minimal nonnegative solution**, here $(q/p)^x$. For $p = 2/3$ starting at $2$, that is $1/4$. Minimality is a boundary condition at infinity in disguise. It is also what you get as the limit of finite boxes $\{0,\dots,N\}$ with an absorbing top as $N\to\infty$, much as one selects the physical solution of an exterior problem by exhausting the domain.

The same machinery is the basic tool of finite-population evolution. In the Moran process a single mutant's fixation probability is the hitting probability of the top state of a birth–death chain, and the general birth–death formula gives, with $\gamma_i = f_B(i)/f_A(i)$,

$$
\rho_A = \frac{1}{1 + \sum_{k=1}^{N-1}\prod_{i=1}^k\gamma_i}.
$$

With no selection, $\gamma_i \equiv 1$ and $\rho_A = 1/N$: the fair gambler's ruin from $1$. So in a finite population, "favoured by selection" means $\rho_A > 1/N$. And because $0$ and $N$ are absorbing, a population without mutation fixes on one type with probability $1$, even where the replicator ODE has a stable mixed equilibrium.

## Dimension two is the border

Let $f_x = P_x(T_x^+ < \infty)$ be the return probability. By the strong Markov property the number of visits $V_x$ is geometric, so $E_xV_x = 1/(1-f_x)$, and

$$
x \text{ is recurrent} \iff \sum_{n\ge0}P^n(x,x) = \infty.
$$

The sum is the Green's function at the diagonal. For the simple random walk on $\mathbb Z^d$ the local CLT gives $P^{2n}(0,0) \sim 2\,(d/4\pi n)^{d/2}$, so the series behaves like $\sum n^{-d/2}$. It diverges iff $d \le 2$. This is Pólya's theorem (1921): recurrent in $d = 1, 2$, transient in $d \ge 3$. The heat kernel at the origin, integrated in time, decides the question, just as $\int^\infty t^{-d/2}\,dt$ decides neighbourhood recurrence of Brownian motion.

The numbers are worth knowing. In $d = 3$, $G(0,0) \approx 1.5164$, so the walk returns with probability $1 - 1/G(0,0) \approx 0.3405$. In $d = 2$, $P^{2n}(0,0) \sim 1/(\pi n)$, so the expected number of returns by time $n$ grows only like $(\log n)/\pi$: recurrent, barely. In $d = 1$ the walk returns with probability one, but $E_0T_0^+ = \infty$, since the only invariant measures are multiples of counting measure: null recurrence. Probabilists summarize the picture with an old line: a drunk man will find his way home, but a drunk bird may not.

Why should dimension matter so sharply? The cleanest answer is electrical. Put conductances $c(x,y)$ on the edges. The voltage with $v(a) = 1$, $v(z) = 0$ is harmonic off $\{a,z\}$, so by the maximum principle it equals $P_x(T_a < T_z)$. The escape probability is $P_a(T_z < T_a^+) = C_{\mathrm{eff}}/c(a)$, and an infinite network is recurrent iff the effective resistance from a point to infinity is infinite.

That turns Pólya's theorem into a statement about how well space conducts.

- **$d = 2$.** The edges between the boundaries of the boxes of radius $k$ and $k+1$ form a cutset of $8k + 4$ edges. Shorting each box boundary can only lower the resistance (Rayleigh monotonicity), and then $R_{\mathrm{eff}} \ge \sum_k 1/(8k+4) = \infty$. This is the Nash-Williams criterion, and it proves recurrence without computing a single return probability.
- **$d = 3$.** Spread a unit flow radially: about $r^{-2}$ on each of about $r^2$ edges at radius $r$. Its energy is $\sum_r r^2\cdot r^{-4} < \infty$, so by Thomson's principle the resistance is finite and the walk is transient.
- **Continuum.** The resistance of $\mathbb R^d$ to infinity is $\int^\infty r^{1-d}\,dr$, finite iff $d \ge 3$.

Two features of this picture are worth stressing. First, recurrence is a large-scale property: any mean-zero, finite-variance, genuinely two-dimensional walk on $\mathbb Z^2$ is recurrent, and on bounded-degree graphs recurrence is invariant under rough isometries. Second, there is a Liouville form: an irreducible chain is recurrent iff every nonnegative superharmonic function is constant, which mirrors the fact that positive superharmonic functions on $\mathbb R^2$ are constant while $\min(1, |x|^{2-d})$ is a nonconstant one for $d \ge 3$.

## Equilibrium is a statement about currents

The long-run theory is cleanest in continuous time, with a rate matrix $Q$ (nonnegative off the diagonal, rows summing to zero). The law obeys the **master equation**

$$
\frac{d}{dt}p_t(y) = \sum_{x\ne y}\big[p_t(x)q(x,y) - p_t(y)q(y,x)\big],
$$

gain minus loss. Define the edge current $J_t(x,y) = p_t(x)q(x,y) - p_t(y)q(y,x)$. Then the master equation is $\partial_t p = -\operatorname{div} J$, Fokker–Planck in conservation form. With nearest-neighbour rates $r_\pm = \frac{\sigma^2}{2h^2} \pm \frac{b}{2h}$ on $h\mathbb Z$, it becomes $\partial_t\rho = -\partial_x(b\rho) + \tfrac12\sigma^2\partial_x^2\rho$ as $h \to 0$.

This vocabulary separates three notions that "equilibrium" tends to blur.

1. **Stationary**: $\pi Q = 0$, i.e. the current is divergence-free.
2. **Detailed balance**: $\pi(x)q(x,y) = \pi(y)q(y,x)$, i.e. the current vanishes on every edge.
3. In between, **nonequilibrium steady states**: stationary, with currents circulating around cycles. The walk on a directed cycle that always steps clockwise has the uniform law as its stationary distribution, and its time reversal goes counterclockwise.

Detailed balance is equivalent to $P$ (or $Q$) being **self-adjoint on $L^2(\pi)$**, to the stationary chain having the same law run backwards, and, for irreducible chains, to Kolmogorov's criterion that products of transition probabilities agree around every cycle in both directions. The last is a curl-free condition. Under detailed balance $\log\big(P(x,y)/P(y,x)\big) = \log\pi(y) - \log\pi(x)$: the "drift" is a gradient. The diffusion analogue is exact. For $dX = b\,dt + \sqrt2\,dW$ with invariant density $\pi$, reversibility holds iff $b = \nabla\log\pi$. A drift $b = \nabla\log\pi + c$ with $\nabla\cdot(c\pi) = 0$ preserves $\pi$ but not reversibility.

Being at rest is a property of the law, not of the path, and the gap between the two can be enormous. The Ehrenfest urn ($N$ balls, a uniformly chosen ball switches urns) is a birth–death chain, hence reversible, with stationary law $\mathrm{Bin}(N, \tfrac12)$. Kac's formula $\pi(x) = 1/E_xT_x^+$ then gives

$$
E_0T_0^+ = 2^N,
$$

$1024$ steps for $N = 10$, while the balanced state returns in about $4$. For a macroscopic $N$, the return to the ordered state is certain and absurdly far off. That is Kac's resolution of the Zermelo–Boltzmann recurrence paradox: a time-symmetric, recurrent dynamics can look irreversible on any time scale anyone will observe.

Convergence to $\pi$ needs one more hypothesis than PDE intuition suggests. The theorem requires $P$ to be **irreducible, aperiodic and positive recurrent**. The two-state chain that always flips has the unique stationary law $(\tfrac12, \tfrac12)$, yet $P^n$ oscillates forever. In Doeblin's coupling proof, where one copy starts from $\mu$ and an independent copy from $\pi$, aperiodicity is exactly what makes the product chain irreducible, so that the copies meet. For the flip chain started at different states they never do. The ergodic theorem for time averages, by contrast, needs no aperiodicity, and in continuous time periodicity cannot occur at all. Intuition trained on heat flows is continuous-time intuition, so it never learns to ask about the flip chain.

## The gap sees one mode

How fast does $\mu P^t$ approach $\pi$? For reversible $P$ the analytic answer is a Poincaré inequality. The Dirichlet form

$$
\mathcal E(f,f) = \tfrac12\sum_{x,y}\pi(x)P(x,y)\big(f(x)-f(y)\big)^2
$$

is the discrete $\int|\nabla f|^2\,d\pi$, and the spectral gap $\gamma = 1 - \lambda_2$ is the best constant in

$$
\operatorname{Var}_\pi(f) \le \frac1\gamma\,\mathcal E(f,f).
$$

For $H_t = e^{-t(I-P)}$ the familiar computation gives $\operatorname{Var}_\pi(H_tf) \le e^{-2\gamma t}\operatorname{Var}_\pi(f)$. In total variation, with $t_{\mathrm{rel}} = 1/\gamma_*$,

$$
(t_{\mathrm{rel}} - 1)\log\frac1{2\varepsilon} \;\le\; t_{\mathrm{mix}}(\varepsilon) \;\le\; t_{\mathrm{rel}}\log\frac1{\varepsilon\,\pi_{\min}}.
$$

The factor $\log(1/\pi_{\min})$ between the two sides is where the dimension of the problem hides. Two examples show why it matters.

**The cycle.** The lazy walk on $\mathbb Z_n$ has Fourier eigenfunctions and $\gamma = \tfrac12(1 - \cos(2\pi/n)) \approx \pi^2/n^2$: it is the heat equation on a circle of length $n$. Computed exactly, $t_{\mathrm{mix}} \approx 0.095\,n^2$, and the distance decays smoothly, like a spreading heat kernel. The gap tells the whole story.

**The hypercube.** The lazy walk on $\{0,1\}^n$ (pick a coordinate, replace it with a fair bit) has eigenvalues $1 - |S|/n$, so $\gamma = 1/n$ and $t_{\mathrm{rel}} = n$. But

$$
t_{\mathrm{mix}}(\varepsilon) = \tfrac12\,n\log n + O_\varepsilon(n).
$$

The gap misses the $\log n$ because $n$ modes all sit at the slowest rate, and from the all-zeros state all of them are excited: the $\chi^2$ distance is about $\exp(n e^{-2t/n}) - 1$, small only once $t > \tfrac12 n\log n$. The spectral upper bound, about $n^2\log 2$, is too large, and the lower bound, of order $n$, too small. A coupling (same coordinate, same bit) gives $n\log n$, the coupon collector's time: off by a factor of two, but with the right logarithm. For $n = 1024$, the distance first drops below $0.9$ at $t = 2337$, below $\tfrac14$ at $4009$ and below $0.1$ at $4961$, against $\tfrac12 n\log n \approx 3549$.

That abrupt fall is **cutoff**: $t_{\mathrm{mix}}(\varepsilon)/t_{\mathrm{mix}}(1-\varepsilon) \to 1$ for every $\varepsilon \in (0,\tfrac12)$. For reversible chains it requires the product condition $t_{\mathrm{mix}}\gamma \to \infty$. The cycle fails it ($t_{\mathrm{mix}}\gamma \asymp 1$) and has no cutoff. The condition is sufficient for birth–death chains but not in general.

The famous instance is card shuffling. For the Gilbert–Shannon–Reeds riffle shuffle, Bayer and Diaconis (1992) found cutoff at $\tfrac32\log_2 n$ shuffles and computed the distance exactly. For $52$ cards:

| Shuffles | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|
| TV distance to uniform | 0.924 | 0.614 | 0.334 | 0.167 | 0.085 | 0.043 |

"Seven shuffles" does not mean that seven shuffles give a random deck. A distance of one third is large. Seven is the knee of the curve: the steep fall is over, and from then on each extra shuffle roughly halves the distance.

## Running it backwards

Everything so far starts from $P$ and asks for $\pi$. Markov chain Monte Carlo starts from $\pi$, typically a posterior known only up to its normalizing constant, and constructs $P$. Metropolis–Hastings proposes $y \sim q(x,\cdot)$ and accepts with probability

$$
\alpha(x,y) = \min\Big\{1,\ \frac{\pi(y)\,q(y,x)}{\pi(x)\,q(x,y)}\Big\}.
$$

The constant cancels in the ratio, and detailed balance is one line: $\pi(x)q(x,y)\alpha(x,y) = \min\{\pi(x)q(x,y), \pi(y)q(y,x)\}$ is symmetric. Each hypothesis from the previous sections reappears as a design requirement. Detailed balance gives only invariance. Convergence also needs irreducibility (the proposal must reach all of $\{\pi > 0\}$) and aperiodicity (automatic if rejections occur). The mixing time controls the bias after burn-in, and the gap controls the variance of ergodic averages: for reversible $P$, $\sigma_f^2 \le (2/\gamma - 1)\operatorname{Var}_\pi(f)$. Bottlenecks are the enemy. A chain stuck in one mode of a bimodal target looks perfectly stationary, which is why no diagnostic computed from the output can prove convergence.

The continuum version is overdamped Langevin, $dX = -\nabla U(X)\,dt + \sqrt2\,dW$ with $\pi \propto e^{-U}$. It is self-adjoint in $L^2(\pi)$, and its Fokker–Planck equation is the Wasserstein gradient flow of $\mathrm{KL}(\cdot\,\|\,\pi)$. Discretize it and you meet the opening theme again. The Euler–Maruyama scheme (ULA) is a Markov chain with its own stationary law. For $U = x^2/2$ and step $h$, $X_{k+1} = (1-h)X_k + \sqrt{2h}\,\xi$ has stationary law $N\big(0, 1/(1 - h/2)\big)$, variance $4/3$ at $h = 0.5$ instead of $1$. MALA uses the same step as a Metropolis–Hastings proposal, and the accept/reject step restores exact $\pi$-invariance. A scheme is a chain, and a chain has the equilibrium you build into it, not necessarily the one the PDE has.

## What the discrete world is for

Put the pieces side by side and a pattern appears. The discrete theory is not a degraded copy of the continuum theory. It has the same structure and fewer places to hide. Each surprise above was a hypothesis that continuum intuition carries without stating it:

- **Conditions at infinity.** On infinite state spaces the Dirichlet problem has several nonnegative solutions, and "minimal" selects the right one. PDE has the same issue, but we usually settle it by choosing a function space without comment.
- **Aperiodicity.** Discrete time can oscillate. Continuous-time chains cannot, and intuition from heat flows is continuous-time intuition, so we never learn to check.
- **Dimension inside the constants.** The gap of the hypercube is $1/n$, but the mixing time carries a $\log n$ that no single eigenvalue sees. In high dimension, "exponential decay at rate $\gamma$" is a statement about the slowest mode, not about the time to equilibrium.
- **Equilibria of schemes.** A monotone scheme is a Markov chain, and its invariant law is its own. ULA's $4/3$ is the cleanest example.

So when a continuum argument feels obvious, it is worth writing down the chain. The chain will tell you which hypothesis the argument was quietly using.

## Go deeper

- [Markov chains: transition matrices, classes and recurrence](#/note/markov-chain-basics): the generator, the chain–PDE dictionary, recurrence criteria and the Liouville characterization.
- [Hitting times and harmonic functions](#/note/hitting-times-and-harmonic-functions): Dirichlet and Poisson problems, the maximum principle, minimality, and gambler's ruin with the roulette numbers.
- [The Moran process and fixation probabilities](#/note/moran-fixation-probability): fixation as a hitting probability, the neutral $1/N$, and a Stag Hunt with four players.
- [Stationary distributions, convergence and the ergodic theorem](#/note/stationary-distributions-and-ergodic-theorem): existence, Kac's formula and the Ehrenfest urn, the convergence theorem with its hypotheses, and detailed balance as self-adjointness.
- [Mixing times, the spectral gap and the discrete Poincaré inequality](#/note/mixing-times-and-spectral-gap): coupling, Poincaré and Cheeger, the cycle, the hypercube, cutoff and the shuffle table.
- [Random walks on lattices and graphs](#/note/random-walks-on-lattices-and-graphs): graph Laplacians, Pólya's theorem, electrical networks and Donsker's invariance principle.
- [Continuous-time Markov chains: Q-matrices, the master equation and queues](#/note/continuous-time-markov-chains): the master equation as discrete Fokker–Planck, explosion, birth–death processes and queues.
- [Markov chain Monte Carlo: Metropolis–Hastings, Gibbs and Langevin](#/note/markov-chain-monte-carlo): running the theory backwards, ULA versus MALA, and why diagnostics cannot prove convergence.
