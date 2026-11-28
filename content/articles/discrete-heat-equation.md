---
title: The discrete heat equation
subtitle: The stencil I had written a hundred times was a random walk, and the walk keeps telling me which hypotheses I forgot
date: 2026-11-28
notes: [markov-chain-basics, hitting-times-and-harmonic-functions, moran-fixation-probability, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, random-walks-on-lattices-and-graphs, continuous-time-markov-chains, markov-chain-monte-carlo]
episode: discrete-heat-equation
---

I went into this week's episode expecting a dictionary. Markov chains on one side, linear PDE on the other, and Nora translating: generator, Kolmogorov equations, Dirichlet problem, Green's function. The dictionary was there. What I did not expect was the moment, a few minutes in, when she took a scheme I have written on a whiteboard more times than I can count and showed me that it was a random walk. I had never noticed because I had never set the time step to exactly the right value.

Here is the scheme. Discretize $\partial_t u = \kappa\Delta u$ on a grid of spacing $h$ in $d$ dimensions with forward Euler, and write $\lambda = \kappa\Delta t/h^2$:

$$
u_{n+1}(x) = u_n(x) + \lambda\sum_{i=1}^d\big[u_n(x+he_i) + u_n(x-he_i) - 2u_n(x)\big].
$$

The stability condition is $\lambda \le 1/(2d)$. At the borderline the coefficient of $u_n(x)$ vanishes, each of the $2d$ neighbours gets weight $1/(2d)$, and the update reads

$$
u_{n+1}(x) = \frac{1}{2d}\sum_{y\sim x}u_n(y).
$$

That is the transition operator of the simple random walk, and iterating it gives $u_n(x) = E_x\,u_0(X_n)$. The scheme *is* the walk.

On the show I summarized this as "the stability condition is the condition that the weights can be read as probabilities," and Nora agreed, adding that a smaller step gives a lazy walker and a larger one a negative weight. Here is that remark with the numbers in. For $\lambda < 1/(2d)$ the scheme is still a Markov chain, a *lazy* walk that stays put with probability $1 - 2d\lambda$ and moves to each neighbour with probability $\lambda$. For $\lambda > 1/(2d)$ the centre coefficient turns negative, the update is no longer an average, and the scheme stops being a chain. So for this scheme the stability condition and the positivity condition coincide, and the walk is the borderline member of a whole family of chains.

That is where the episode's real argument starts, and the one I want to push further here. A Markov chain is a complete miniature of linear parabolic and elliptic theory, with every computation finite, so you can see exactly which hypothesis each theorem uses. Every place where the discrete theory surprised me was a place where my continuum intuition had been carrying an assumption without saying so. I'll go through the episode in order, putting on the page what we could only describe out loud, and collect the hidden hypotheses at the end.

## The generator is the whole story

Let $P$ be a stochastic matrix on a countable set $S$. The object to keep in mind, the one behind every averaging step in the episode, is not $P$ but

$$
L = P - I, \qquad Lf(x) = \sum_y P(x,y)\big(f(y) - f(x)\big),
$$

a nonlocal operator with kernel $P(x,\cdot)$. For the simple walk on $\mathbb Z$, $Lf(x) = \tfrac12\big(f(x+1) - 2f(x) + f(x-1)\big)$, half the second difference, exactly as the generator of Brownian motion is $\tfrac12\,d^2/dx^2$.

Everything propagates through $L$. Functions are column vectors and laws are row vectors. Expectations $u_n = P^n f$ solve the **backward equation** $u_{n+1} - u_n = Lu_n$; laws solve the **forward equation** $\mu_{n+1} - \mu_n = \mu_n L$, the discrete Fokker–Planck; and the two are dual, $\langle\mu_n, f\rangle = \langle\mu_0, P^nf\rangle$. At a global maximum of $f$, $Lf \le 0$: the positive maximum principle. For bounded $f$, Dynkin's formula says that

$$
f(X_n) - f(X_0) - \sum_{k<n}Lf(X_k)
$$

is a martingale, which is Itô's formula with the stochastic integral replaced by a sum.

The opening observation generalizes: **a monotone explicit scheme (nonnegative coefficients summing to one) is a Markov transition matrix.** That is the Kushner–Dupuis Markov chain approximation method for Hamilton–Jacobi–Bellman equations, where the scheme is a controlled chain and its value function is the numerical solution. Monotonicity, the property that convergence proofs for viscosity solutions lean on, is the same property that lets you read the scheme probabilistically.

I pushed Nora on whether the probabilistic reading does any work, since the equation is deterministic. Her answer is the line I've kept thinking about: the randomness isn't in the equation, it's in the proof. You can stop a path at a random time or run two copies side by side until they meet, and several results below come from exactly those moves.

## Boundary value problems with exact answers

Fix a target $A$ and let $D = S\setminus A$. Conditioning on the first step gives the **discrete Dirichlet problem** for the hitting probability $h(x) = P_x(H_A < \infty)$ and the **discrete Poisson problem** for the expected hitting time $k(x) = E_xH_A$:

$$
h = 1 \text{ on } A,\quad (I-P)h = 0 \text{ on } D; \qquad k = 0 \text{ on } A,\quad (I-P)k = 1 \text{ on } D.
$$

If $D$ is finite and $A$ is reachable from every point of $D$, the maximum principle holds with the usual one-line proof: at an interior maximum of a subharmonic $u$ ($u \le Pu$), every neighbour is also a maximum, so follow a path to $A$.

The fair gambler's ruin on $\{0,\dots,N\}$ shows how literal the analogy is. Harmonic means a vanishing second difference, and $(I-P)k = 1$ reads $k(x+1) - 2k(x) + k(x-1) = -2$. So

$$
P_x(H_N < H_0) = \frac{x}{N}, \qquad E_xT = x(N-x),
$$

the Brownian formulas on $(0,N)$, exactly, because second differences are exact on quadratics. From \$50 with a target of \$100, a fair \$1 game lasts $2500$ bets on average. Even the expected-visits matrix $(I - P_D)^{-1}$ is the Dirichlet Green's function of $-\tfrac12\,d^2/dx^2$ at the lattice points.

Make the game unfair, with $r = q/p$, and the harmonic functions are spanned by $1$ and $r^x$, the discrete scale function, so $P_x(H_N < H_0) = (1 - r^x)/(1 - r^N)$. The roulette numbers went by fast on air, so here they are. Even-money bets at American roulette ($p = 18/38$), from \$50 aiming for \$100:

| Stake | Chance of reaching \$100 |
|---|---|
| \$1 | about $0.005$ (and about $940$ bets on average) |
| \$10 | about $0.371$ |
| \$50, once | $18/38 \approx 0.474$ |

Every bet has the same expected loss per dollar, yet the hitting probabilities differ by a factor of about ninety. Nora's picture on air was a steady headwind against gusts. In numbers: with stake $s$ the problem becomes ruin on $\{0,\dots,N/s\}$ from $x/s$, and over $n$ steps the drift costs order $n$ while the fluctuations buy only order $\sqrt n$, so fewer, larger steps leave the drift less time to act. In a subfair game, bold play beats timid play.

Now the first hidden hypothesis. Let $D$ be infinite: the walk on $\mathbb N$ with up-probability $p$, absorbed at $0$. The equation $h(x) = p\,h(x+1) + q\,h(x-1)$ with $h(0) = 1$ has the solutions $h = (1-B) + B\,(q/p)^x$. If $p > q$, both $h \equiv 1$ and $h = (q/p)^x$ are nonnegative with the right boundary value. The theorem says the ruin probability is the **minimal nonnegative solution**, here $(q/p)^x$; for $p = 2/3$ starting at $2$, that is $1/4$. Minimality is a boundary condition at infinity in disguise: it is the limit of finite boxes with an absorbing top, as when one exhausts the domain of an exterior problem.

The same machinery runs finite-population evolution. In the Moran process a single mutant's fixation probability is a hitting probability of a birth–death chain; with $\gamma_i = f_B(i)/f_A(i)$,

$$
\rho_A = \frac{1}{1 + \sum_{k=1}^{N-1}\prod_{i=1}^k\gamma_i}.
$$

With no selection $\rho_A = 1/N$, the fair gambler's ruin from $1$. And because both ends absorb, a population without mutation fixes on one type with probability $1$, even where the replicator ODE has a stable mixed equilibrium. The episode's four-player Stag Hunt, with payoffs $(a,b,c,d) = (3,0,2,2)$, has $f_A(i) = i-1$ and $f_B \equiv 2$: a lone Stag hunter has fitness $0$, so $\rho_{\text{Stag}} = 0$ exactly, while a lone Hare mutant fixes with probability $1/(1 + 1 + \tfrac12 + 0) = 0.4$, against the neutral $1/4$.

## Dimension two is the border

This is the cold open, and the place where I most want to be precise about what we said loosely. Let $f_x = P_x(T_x^+ < \infty)$ be the return probability. By the strong Markov property the number of visits $V_x$ is geometric, $E_xV_x = 1/(1-f_x)$, and

$$
x \text{ is recurrent} \iff \sum_{n\ge0}P^n(x,x) = \infty.
$$

The sum is the Green's function on the diagonal. On air Nora gave the picture in words: the walker's cloud spreads diffusively, the chance of being home is about one share among the sites the cloud covers, and in the plane those chances fade like the terms of the harmonic series. Written out: after $n$ steps the walk is spread over a ball of radius $\sqrt n$, about $n^{d/2}$ sites, so the chance of being at the origin is about $n^{-d/2}$. The precise local limit theorem has two corrections that don't change the conclusion. The walk is periodic, so it can only be at the origin at even times, and the constant matters:

$$
P^{2n}(0,0) \sim 2\Big(\frac{d}{4\pi n}\Big)^{d/2},
$$

where the factor $2$ is the parity correction. The series behaves like $\sum n^{-d/2}$ and diverges iff $d \le 2$: Pólya's theorem (1921). The heat kernel at the origin, integrated in time, decides the question, just as $\int^\infty t^{-d/2}\,dt$ does for Brownian motion. (Periodicity comes back later, as the hypothesis heat-equation intuition never learns to check.)

The numbers: in $d = 3$, $G(0,0) \approx 1.5164$, so the walk returns with probability $1 - 1/G(0,0) \approx 0.3405$: the bird's "about a third", from Nora's "about one and a half" expected visits. In $d = 2$, $P^{2n}(0,0) \sim 1/(\pi n)$ and the expected number of returns by time $n$ grows like $(\log n)/\pi$: recurrent, barely. In $d = 1$ the walk returns with probability one but $E_0T_0^+ = \infty$: null recurrence.

The resistor picture was my favourite segment. Put conductances on the edges and hold $v(a) = 1$, $v(z) = 0$. The voltage is harmonic off $\{a,z\}$, so by the maximum principle it equals $P_x(T_a < T_z)$. The escape probability is $P_a(T_z < T_a^+) = C_{\mathrm{eff}}/c(a)$, and an infinite network is recurrent iff the effective resistance from a point to infinity is infinite. Pólya becomes a statement about how well space conducts:

- **$d = 2$.** Between the boundaries of the boxes of radius $k$ and $k+1$ there are $8k + 4$ edges. Shorting each box boundary can only lower resistance (Rayleigh monotonicity), and then $R_{\mathrm{eff}} \ge \sum_k 1/(8k+4) = \infty$. That is the Nash-Williams criterion: recurrence without computing a single return probability.
- **$d = 3$.** A unit flow spread radially puts about $r^{-2}$ on each of about $r^2$ edges at radius $r$. Its energy is $\sum_r r^2\cdot r^{-4} < \infty$, so by Thomson's principle the resistance is finite and the walk is transient.
- **Continuum.** The resistance of $\mathbb R^d$ to infinity is $\int^\infty r^{1-d}\,dr$, finite iff $d \ge 3$.

Nora's "hidden geometry" line has a precise form too, the **commute time identity**: $E_aT_z + E_zT_a = c_G\,R_{\mathrm{eff}}(a\leftrightarrow z)$ with $c_G = \sum_x c(x)$, which is $2|E|\,R_{\mathrm{eff}}$ for the simple random walk. On a path with $n$ edges, $R_{\mathrm{eff}} = n$ and the round trip takes $2n^2$ steps on average.

Recurrence is a large-scale property: any mean-zero, finite-variance, genuinely two-dimensional walk on $\mathbb Z^2$ is recurrent. It also has a Liouville form: an irreducible chain is recurrent iff every nonnegative superharmonic function is constant.

## Equilibrium is a statement about currents

In continuous time, with a rate matrix $Q$, the law obeys the **master equation**, gain minus loss:

$$
\frac{d}{dt}p_t(y) = \sum_{x\ne y}\big[p_t(x)q(x,y) - p_t(y)q(y,x)\big].
$$

With the edge current $J_t(x,y) = p_t(x)q(x,y) - p_t(y)q(y,x)$, this is $\partial_t p = -\operatorname{div} J$, Fokker–Planck in conservation form.

That vocabulary separates the three things I had been calling "equilibrium": **stationary** ($\pi Q = 0$, divergence-free current), **detailed balance** (zero current on every edge), and in between, **nonequilibrium steady states** with currents circulating around cycles, like the walk on a directed cycle that always steps clockwise. Detailed balance is equivalent to $P$ being **self-adjoint on $L^2(\pi)$**, and for irreducible chains to Kolmogorov's criterion that transition products agree around every cycle in both directions. When I said that sounded like a curl-free condition, Nora's answer was that it is one: $\log\big(P(x,y)/P(y,x)\big) = \log\pi(y) - \log\pi(x)$.

My skeptical question was what is at rest in a chain that never stops moving. The law, not the path. The Ehrenfest urn is a reversible birth–death chain with stationary law $\mathrm{Bin}(N, \tfrac12)$, and Kac's formula $\pi(x) = 1/E_xT_x^+$ gives $E_0T_0^+ = 2^N$: $1024$ steps for $N = 10$, against about $4$ for the balanced state. Recurrence is a theorem; irreversibility is a statement about time scales.

Then the second hidden hypothesis. Convergence to $\pi$ needs $P$ **irreducible, aperiodic and positive recurrent**. The two-state chain that always flips has unique stationary law $(\tfrac12, \tfrac12)$, yet $P^n$ oscillates forever. In Doeblin's coupling proof, aperiodicity is exactly what makes the product chain irreducible, so that the two copies meet; started in different states, the flip chain's copies never do. Time averages need no aperiodicity, and in continuous time periodicity cannot occur at all. Intuition trained on heat flows is continuous-time intuition, so it never learns to ask.

## The gap sees one mode

How fast does $\mu P^t$ approach $\pi$? For reversible $P$ the Dirichlet form

$$
\mathcal E(f,f) = \tfrac12\sum_{x,y}\pi(x)P(x,y)\big(f(x)-f(y)\big)^2
$$

is the discrete $\int|\nabla f|^2\,d\pi$, and the spectral gap $\gamma = 1 - \lambda_2$ is the best constant in $\operatorname{Var}_\pi(f) \le \gamma^{-1}\mathcal E(f,f)$. In total variation, with $t_{\mathrm{rel}} = 1/\gamma_*$,

$$
(t_{\mathrm{rel}} - 1)\log\frac1{2\varepsilon} \;\le\; t_{\mathrm{mix}}(\varepsilon) \;\le\; t_{\mathrm{rel}}\log\frac1{\varepsilon\,\pi_{\min}}.
$$

The factor $\log(1/\pi_{\min})$ between the two sides is where dimension hides.

**The cycle.** The lazy walk on $\mathbb Z_n$ has $\gamma = \tfrac12(1 - \cos(2\pi/n)) \approx \pi^2/n^2$; it is the heat equation on a circle. Computed exactly, $t_{\mathrm{mix}} \approx 0.095\,n^2$, and the distance decays smoothly. The gap tells the whole story.

**The hypercube.** The lazy walk on $\{0,1\}^n$ (pick a coordinate, replace it with a fair bit) has $\gamma = 1/n$, so $t_{\mathrm{rel}} = n$. But $t_{\mathrm{mix}}(\varepsilon) = \tfrac12\,n\log n + O_\varepsilon(n)$. On air Nora explained the missing logarithm in words: there are $n$ modes at the slowest rate, one per coin, all of them excited from the all-heads start (all zeros, below), and all of them have to die down. In formulas, each contributes about $e^{-2t/n}$ to the $\chi^2$ distance, so you need $n e^{-2t/n}$ to be small. The precise statement from the all-zeros state is that the modes multiply rather than add:

$$
\chi^2(t) \approx \exp\big(n e^{-2t/n}\big) - 1,
$$

which is small only once $t > \tfrac12 n\log n$. Same threshold, and it shows why the drop is so sharp: the exponent passes through order one in a window of order $n$. The spectral bounds are loose on both sides, and the coupling (same coordinate, same bit) gives $n\log n$, the coupon collector's time, off by two but with the right logarithm. For $n = 1024$, the episode's "thousand coins", the distance first drops below $0.9$ at $t = 2337$, below $\tfrac14$ at $4009$ and below $0.1$ at $4961$, against $\tfrac12 n\log n \approx 3549$.

That abrupt fall is **cutoff**: $t_{\mathrm{mix}}(\varepsilon)/t_{\mathrm{mix}}(1-\varepsilon) \to 1$. For reversible chains it requires the product condition $t_{\mathrm{mix}}\gamma \to \infty$, which the cycle fails. Then the riffle shuffle. For the Gilbert–Shannon–Reeds model Bayer and Diaconis (1992) computed the distance exactly. For $52$ cards:

| Shuffles | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|
| TV distance to uniform | 0.924 | 0.614 | 0.334 | 0.167 | 0.085 | 0.043 |

I want to underline the point Nora made when I pushed her on it. "Seven shuffles" is not a theorem that seven shuffles randomize a deck: a distance of one third is large. Seven is the knee of the curve, where the steep fall ends and each further shuffle roughly halves the distance. And the asymptotic cutoff location, $\tfrac32\log_2 n$, is about $8.5$ for $52$ cards, not $7$. The asymptotics locate the window; only the exact table tells you what it looks like at $n = 52$.

## Running it backwards

Markov chain Monte Carlo starts from $\pi$, typically a posterior known only up to its normalizing constant, and builds $P$. Metropolis–Hastings proposes $y \sim q(x,\cdot)$ and accepts with probability

$$
\alpha(x,y) = \min\Big\{1,\ \frac{\pi(y)\,q(y,x)}{\pi(x)\,q(x,y)}\Big\}.
$$

The constant cancels, and detailed balance is one line: $\pi(x)q(x,y)\alpha(x,y) = \min\{\pi(x)q(x,y), \pi(y)q(y,x)\}$ is symmetric. The trap Nora mentioned is the Hastings factor $q(y,x)/q(x,y)$: drop it with an asymmetric proposal and the chain, if irreducible and aperiodic, still converges, to a law that is in general not $\pi$. Every hypothesis above reappears as a design requirement: irreducibility (the proposal must reach all of $\{\pi > 0\}$), aperiodicity (free if rejections occur), the mixing time for the bias, and the gap for the variance, $\sigma_f^2 \le (2/\gamma - 1)\operatorname{Var}_\pi(f)$. Nora's sampler "inching along a long, thin diagonal ridge" is systematic-scan Gibbs on a bivariate Gaussian with correlation $\rho = 0.99$. The $x$-chain is an AR(1) with coefficient $\rho^2$ and integrated autocorrelation time $(1+\rho^2)/(1-\rho^2) \approx 100$, so the effective sample size is $n/\tau_{\mathrm{int}}$: a million steps buy about ten thousand independent samples. And a chain stuck in one mode of a bimodal target looks perfectly stationary, with an escape time of order $e^{\Delta U/\varepsilon}$ for a barrier of height $\Delta U$ (Arrhenius–Kramers), which is why no diagnostic can prove convergence.

The continuum version is overdamped Langevin, $dX = -\nabla U\,dt + \sqrt2\,dW$ with $\pi \propto e^{-U}$, whose Fokker–Planck equation is the Wasserstein gradient flow of $\mathrm{KL}(\cdot\,\|\,\pi)$. Discretize it and the opening theme returns. The Euler–Maruyama scheme (ULA) is a Markov chain with its own stationary law: for $U = x^2/2$ and step $h$, $X_{k+1} = (1-h)X_k + \sqrt{2h}\,\xi$ has stationary law $N\big(0, 1/(1 - h/2)\big)$, variance $4/3$ at $h = 0.5$. MALA uses the same step as a Metropolis–Hastings proposal, and the accept/reject step restores exact $\pi$-invariance.

## What the discrete world is for

Nora listed the hidden assumptions in the wrap-up. Here is the argument behind that list, developed further than we had time for on air. The discrete theory is not a degraded copy of the continuum one. It has the same structure and fewer places to hide, and each surprise in the episode was a hypothesis my continuum intuition carries without stating:

- **Conditions at infinity.** On an infinite state space the Dirichlet problem has several nonnegative solutions, and "minimal" selects the right one. PDE has the same issue, but we usually settle it by choosing a function space without comment.
- **Aperiodicity.** Discrete time can oscillate; continuous time cannot. The heat equation never forces you to check.
- **Dimension inside the constants.** The hypercube's gap is $1/n$, but its mixing time carries a $\log n$ that no single eigenvalue sees. In high dimension, "exponential decay at rate $\gamma$" describes the slowest mode, not the time to equilibrium.
- **Equilibria of schemes.** A monotone scheme is a Markov chain, and its invariant law is its own. ULA's $4/3$ is the cleanest example, and a warning for anyone who computes long-time behaviour with an explicit scheme: it converges to the chain's equilibrium, which need not be the PDE's.

The habit I've taken from this is simple. When a continuum argument feels obvious, write down the chain, and it will tell you which hypothesis the argument was quietly using.

The chain does not settle everything. Nora's closing question is the one I keep turning over. For reversible chains the product condition is necessary for cutoff, and for birth–death chains it is also sufficient, but not in general. What structure forces a chain to forget all at once? The hypercube suggests many independent directions forgetting together, but no single criterion covers the known examples.

## In this episode

- **Cold open.** The drunk man who always gets home on a city grid and the drunk bird who returns only about a third of the time: a saying of uncertain origin, and Pólya's theorem of 1921 behind it.
- **The random walk hiding in the heat equation.** What a Markov chain is, the explicit scheme at its stability limit that turns out to be a random walk, monotone schemes and Kushner–Dupuis, and why the randomness lives in the proof rather than the equation.
- **The gambler's luck is a temperature.** Ruin chances as a steady temperature in a rod, first-step analysis, why bold play beats timid play at roulette, the maximum principle, "smallest" as a condition at infinity, and the Moran process as a gambler.
- **Why the bird gets lost.** Counting visits home, the diffusing cloud and the harmonic series, where the one third comes from, and the same answer from a circuit of resistors.
- **What equilibrium means.** The master equation as a ledger of currents, stationary versus detailed balance versus a roundabout of circulating probability, the Ehrenfest urn and Kac, the flipping switch, and Doeblin's two walkers.
- **Seven shuffles.** The spectral gap as how fast heat spreads, the ring versus a row of a thousand coins, the coupon collector, cutoff, and what "seven shuffles" does and does not mean.
- **Running the theory backwards.** Metropolis's recipe and why the unknown constant cancels, why no diagnostic proves convergence, and Langevin sampling, whose naive discretization has the wrong equilibrium.
- **Wrap-up.** One idea to keep, the hidden assumptions, and an open question about what forces cutoff.

## Further reading

- [Markov chains: transition matrices, classes and recurrence](#/note/markov-chain-basics): the generator and the chain–PDE dictionary.
- [Hitting times and harmonic functions](#/note/hitting-times-and-harmonic-functions): Dirichlet problems, minimality, and the roulette numbers.
- [The Moran process and fixation probabilities](#/note/moran-fixation-probability): fixation as a hitting probability, and a four-player Stag Hunt.
- [Stationary distributions, convergence and the ergodic theorem](#/note/stationary-distributions-and-ergodic-theorem): Kac's formula, the convergence hypotheses, detailed balance.
- [Mixing times, the spectral gap and the discrete Poincaré inequality](#/note/mixing-times-and-spectral-gap): the cycle, the hypercube, cutoff and the shuffle table.
- [Random walks on lattices and graphs](#/note/random-walks-on-lattices-and-graphs): Pólya's theorem and electrical networks.
- [Continuous-time Markov chains: Q-matrices, the master equation and queues](#/note/continuous-time-markov-chains): the master equation as discrete Fokker–Planck.
- [Markov chain Monte Carlo: Metropolis–Hastings, Gibbs and Langevin](#/note/markov-chain-monte-carlo): running the theory backwards, ULA versus MALA.
