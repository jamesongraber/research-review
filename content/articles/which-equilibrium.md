---
title: Which equilibrium?
subtitle: Selection is a singular limit. Four literatures restore something the model left out, let it vanish, and keep what survives, and in the one game where everything is computable you can watch them agree and see why they need not
date: 2026-12-07
notes: [stag-hunt-risk-dominance, ess-refinements, stochastic-stability, adaptive-learning-e-stability, gradient-play-stability, nash-stability-across-literatures, entropy-solutions-physical-entropy, euler-shock-entropy-selection, discounted-stationary-mfg]
episode: which-equilibrium
---

I asked Nora this week for a tour of every way people have found to choose among equilibria, and I expected a list. What I got instead was one recipe, used four times by people who mostly did not read each other: put back something small that the idealized model threw away, send it to zero, and keep what survives. A PDE person knows this recipe as vanishing viscosity. Game theorists call it a trembling hand, evolutionary theorists call it stochastic stability, and macroeconomists run a version of it with learning.

The moment in the episode that stayed with me was the stag hunt. Two equilibria, both strict, both passing every static test ever proposed, and a population that makes rare mistakes spends essentially all of its time at the one nobody prefers. On the page I can show the calculation behind that, set it next to a Mach 2 shock, and then make an argument we only gestured at on air: that the various noisy selection rules are measuring two different things, a *width* and a *depth*, and that the $2\times2$ coordination game is special because there the two coincide.

## The game and the static refinements

A symmetric $2\times2$ coordination game has payoffs

$$
\begin{pmatrix} a & b \\ c & d \end{pmatrix}, \qquad a > c, \quad d > b,
$$

so both pure strategies are strict equilibria. If a fraction $x$ of the population plays strategy 1, the payoff advantage of strategy 1 is

$$
g(x) = \big(ax + b(1-x)\big) - \big(cx + d(1-x)\big) = (a-c)\,x - (d-b)(1-x),
$$

which vanishes at the mixed equilibrium

$$
x^* = \frac{d-b}{(a-c)+(d-b)}.
$$

Rousseau's stag hunt, with rows and columns (Stag, Hare), is $\begin{pmatrix} 3 & 0 \\ 2 & 2\end{pmatrix}$, so $g(x) = 3x - 2$ and $x^* = 2/3$.

The classical refinements perturb the *players*. For a symmetric profile $(x^*, x^*)$:

- **Trembling-hand perfect** (Selten): $x^*$ is a best reply to each element of *some* sequence of completely mixed strategies $x^\varepsilon \to x^*$.
- **Proper** (Myerson): $x^*$ is a limit, as $\varepsilon\to0$, of completely mixed profiles in which each worse reply is played with probability at most $\varepsilon$ times that of a better one.
- **ESS** (Maynard Smith–Price): for every $y \ne x^*$, either $u(x^*,x^*) > u(y,x^*)$, or equality holds and $u(x^*,y) > u(y,y)$.

They are nested (van Damme, 1987):

$$
\text{ESS} \implies \text{proper} \implies \text{perfect} \implies \text{Nash},
$$

and no arrow reverses. The zero matrix shows the gap at the top: every strategy is a best reply to every tremble, so everything is perfect and proper, but $u(x^*,y) = u(y,y) = 0$ always, so nothing is an ESS. An ESS is also isolated: it satisfies $u(x^*,y) > u(y,y)$ for all nearby $y \ne x^*$, and a nearby symmetric equilibrium $y$ would have $u(y,y)\ge u(x^*,y)$.

Now apply all of this to the stag hunt. Both pure equilibria are strict, so both are ESS, proper and perfect. On air Nora said the ladder "does what it was built for"; the precise statement is that these refinements remove equilibria with a defect and are silent when there are two without one.

## Counting mistakes

The deterministic replicator dynamics, $\dot x = x(1-x)\,g(x)$, only tell you that the answer depends on the start: all-1 attracts $(x^*, 1]$ and all-2 attracts $[0, x^*)$. Strategy 1 is **risk dominant** (Harsanyi–Selten) when $a - c > d - b$, equivalently $g(\tfrac12) > 0$, equivalently $x^* < \tfrac12$: it has the larger basin. It is **payoff dominant** when $a > d$. The two are independent; in the stag hunt, Stag is payoff dominant and Hare is risk dominant ($x^* = 2/3$).

Kandori–Mailath–Rob and Young (both 1993) add noise. In a population of $N$, everyone best-responds to the current state, except that each player independently errs with probability $\mu$. The chain is irreducible, with stationary distribution $\pi_\mu$, and a state is **stochastically stable** if it keeps positive weight as $\mu \to 0$. The calculation is a count:

$$
\mathbb P(\text{leave all-2}) \sim \mu^{\,x^* N}, \qquad \mathbb P(\text{leave all-1}) \sim \mu^{\,(1-x^*)N},
$$

because that is how many simultaneous mistakes it takes to cross the tipping point. In the stag hunt with $N = 30$, leaving all-Hare takes about $20$ simultaneous mistakes and leaving all-Stag about $10$, so the ratio of the two escape probabilities is of order $\mu^{10}$. As $\mu \to 0$ the stationary distribution concentrates on the state that is harder to leave, which is all-1 exactly when $x^* < \tfrac12$. **The risk-dominant equilibrium is the unique stochastically stable state**, even when the other one is payoff dominant.

The biologists' version is the Moran process with fitness $1 - w + w\cdot(\text{payoff})$ and weak selection, $w \to 0$. Write $\rho_1$ for the probability that a single 1-mutant takes over a population of 2s, and $\rho_2$ for the reverse. For large $N$ (Nowak, Sasaki, Taylor and Fudenberg, 2004):

$$
\rho_1 > \frac1N \iff x^* < \frac13, \qquad\qquad \rho_1 > \rho_2 \iff x^* < \frac12.
$$

The first is the **1/3 rule**; as a payoff inequality it reads $a + 2b > c + 2d$. It compares with a *neutral* mutant, whose fixation probability is $1/N$, and not with the rival strategy, which is the trap Nora mentioned. At finite $N$ the exact weak-selection conditions are

$$
(N-2)a + (2N-1)b > (N+1)c + (2N-4)d \quad\text{and}\quad (N-2)(a-d) + N(b-c) > 0
$$

respectively. Between $x^* = \tfrac13$ and $x^* = \tfrac12$ there is a strip where strategy 1 is favored over its rival and still does worse than neutral.

With a small mutation rate at fixed $N$, the population hops between the two monomorphic states at rates about $\mu N\rho_1$ and $\mu N\rho_2$, so

$$
\frac{\pi(\text{all-1})}{\pi(\text{all-2})} \longrightarrow \frac{\rho_1}{\rho_2}.
$$

Both states keep positive weight at fixed $N$. This is the order-of-limits point from the episode: it is only because $\ln(\rho_1/\rho_2)$ grows linearly in $N$ that one state takes everything in a large population.

## The same problem in a gas

For a conservation law $u_t + f(u)_x = 0$, weak solutions are not unique. The textbook case is Burgers' equation, $f(u) = u^2/2$, with $u_0 = \mathbf 1_{x > 0}$. Both of these are weak solutions:

$$
u = \begin{cases} 0 & x < 0 \\ x/t & 0 < x < t \\ 1 & x > t\end{cases}
\qquad\text{and}\qquad
u = \begin{cases} 0 & x < t/2 \\ 1 & x > t/2. \end{cases}
$$

The second satisfies the Rankine–Hugoniot condition, speed $= \frac{f(1) - f(0)}{1 - 0} = \tfrac12$, and that condition is symmetric in the two states: it cannot tell a jump from its reverse. An **entropy solution** (Kruzhkov, 1970) satisfies $\eta(u)_t + q(u)_x \le 0$ in distributions for every convex $\eta$ with $q' = \eta' f'$. Across a jump moving at speed $s$ this means $-s\,[\eta] + [q] \le 0$, with $[\cdot]$ the right value minus the left. Take $\eta = u^2/2$, $q = u^3/3$:

$$
\text{jump } 0 \to 1:\ \ -\tfrac12\cdot\tfrac12 + \tfrac13 = +\tfrac1{12} > 0 \ \ (\text{rejected}), \qquad
\text{jump } 1 \to 0:\ \ +\tfrac14 - \tfrac13 = -\tfrac1{12} \le 0 \ \ (\text{admissible}).
$$

So the fan is selected. Where the sign comes from is the recipe itself: if $u^\varepsilon_t + f(u^\varepsilon)_x = \varepsilon u^\varepsilon_{xx}$, multiply by $\eta'(u^\varepsilon)$ to get

$$
\eta_t + q_x = \varepsilon\,\eta_{xx} - \varepsilon\,\eta''(u^\varepsilon)\,|u^\varepsilon_x|^2 \le \varepsilon\,\eta_{xx} \longrightarrow 0 .
$$

The entropy solution is the vanishing-viscosity limit, and Kruzhkov's theorem gives existence, uniqueness and the $L^1$ contraction $\|u(t) - v(t)\|_{L^1} \le \|u_0 - v_0\|_{L^1}$ (the "never drift apart" of the episode).

Only in gas dynamics is the entropy literal. For the 1D Euler equations with an ideal gas, the jump conditions for a stationary shock are again symmetric in the two states. With $\gamma = 1.4$ and upstream Mach number $M_1 = 2$:

$$
\frac{\rho_2}{\rho_1} = \frac{(\gamma+1)M_1^2}{(\gamma-1)M_1^2 + 2} = \frac83, \qquad
\frac{p_2}{p_1} = \frac{2\gamma M_1^2 - (\gamma-1)}{\gamma+1} = 4.5, \qquad M_2 = \frac1{\sqrt3}\approx 0.577 .
$$

With $s = c_v\ln(p/\rho^\gamma)$,

$$
\frac{s_2 - s_1}{c_v} = \ln 4.5 - 1.4\,\ln\tfrac83 \approx 1.504 - 1.373 = +0.131 .
$$

The reverse jump, from the subsonic state up to Mach 2, satisfies every conservation law and changes the entropy by $-0.131\,c_v$. The second law forbids it. The mathematical entropy is minus the physical one: $\eta = -\rho s$ is convex in $(\rho, \rho u, E)$ and $\eta_t + q_x \le 0$ is the second law.

Two caveats that we said quickly on air. First, the dictionary between viscosity solutions and entropy solutions ($\varphi$ solves $\varphi_t + H(\varphi_x) = 0$ in the viscosity sense iff $u = \varphi_x$ is the entropy solution of $u_t + H(u)_x = 0$) is a statement in **one** space dimension; for convex $H$ it is visible from the Hopf–Lax and Lax–Oleinik formulas. Second, "regularize and take the limit" is not one recipe but a family. Vanishing *dispersion*, $\varepsilon u_{xxx}$, generally gives a different, oscillatory weak limit. And Selten's definition asks only for *some* sequence of trembles, so different trembles can support different equilibria; that is what properness tries to discipline. My line that the trembling hand is vanishing viscosity for games is a slogan, and Nora was right to call it one.

## Learnability and a fixed-point count

In adaptive learning (Marcet–Sargent; Evans–Honkapohja), agents hold a perceived law of motion with parameter $\phi$, act on it, and thereby generate an actual law of motion with parameter $T(\phi)$. A rational expectations equilibrium is a fixed point $T(\phi^*) = \phi^*$, and it is **E-stable** if it is a locally asymptotically stable rest point of

$$
\frac{d\phi}{d\tau} = T(\phi) - \phi, \qquad\text{i.e.}\qquad \operatorname{spec} DT(\phi^*) \subset \{\operatorname{Re}\lambda < 1\}.
$$

Here is the count Nora described. Let $T$ map a closed ball $B \subset \mathbb R^\ell$ into itself with no fixed points on $\partial B$. The homotopy $x - sT(x)$, $s\in[0,1]$, has no zeros on the boundary, so

$$
\deg(I - T, B, 0) = \deg(I, B, 0) = 1 .
$$

At an E-stable fixed point every eigenvalue of $I - DT$ has positive real part, so $\det(I - DT) > 0$ (complex eigenvalues come in conjugate pairs) and the fixed point has index $+1$. If every fixed point were E-stable the indices would sum to their number, so there would be exactly one. **Multiplicity forces at least one equilibrium that is not E-stable.** The converse holds only when $\ell = 1$: there, $T'(\bar\phi) > 1$ forces another crossing of the diagonal, while in higher dimensions two eigenvalues with real part above $1$ still give index $+1$.

This is why learnability can be a genuine selection rule even for a monotone mean field game: the discounted stationary problem can have several solutions under Lasry–Lions monotonicity, and the count says they cannot all be learnable. But learnability does not always select what one hoped. Stationary sunspot equilibria can be stable under learning (Woodford, 1990). And E-stability inherits the lesson of the gradient-play episode, that stability belongs to the game *and* the learning rule together.

When agents use a constant gain $\kappa$, shocks of size $\sigma$ never die out, and for small $\kappa$ beliefs follow, in the slow time $\tau = \kappa t$,

$$
d\phi = \big(T(\phi) - \phi\big)\,d\tau + \sqrt\kappa\,\sigma\,dW_\tau .
$$

In the scalar case, with $U'(\phi) = \phi - T(\phi)$, the invariant density and the mean escape time from a well are

$$
\rho_\infty(\phi) \propto \exp\!\Big(-\frac{2U(\phi)}{\kappa\sigma^2}\Big), \qquad \mathbb E[\text{exit time}] \approx \exp\!\Big(\frac{2\,\Delta U}{\kappa\sigma^2}\Big),
$$

with $\Delta U$ the barrier (Kramers; Freidlin–Wentzell in general). "Escaping Nash inflation" (Cho, Williams and Sargent, 2002) is the standard example of beliefs that leave a learnable equilibrium along a predictable path and are then pulled back.

## The argument: width and depth

Here is the thread I want to pull further than we could on air. It is my own synthesis, built from the formulas above; treat it as an argument, not as a theorem from the notes.

Look at what each noisy selection rule actually compares.

**Width.** In Kandori–Mailath–Rob, the cost of leaving an equilibrium is the number of simultaneous mistakes, which is the distance to the tipping point: $x^*N$ on one side and $(1-x^*)N$ on the other. The rule compares the *widths* of the two basins. It never asks how strongly the dynamics push inside a basin, because a best-responder switches as soon as the sign of $g$ changes.

**Depth.** In the diffusion picture, the two wells are weighted by $e^{-2U/(\kappa\sigma^2)}$, so as the noise vanishes the mass goes to the *deeper* well. Depth is an integral of the drift. The Moran process is of this kind. Its fixation probabilities satisfy

$$
\ln\frac{\rho_1}{\rho_2} = \sum_{i=1}^{N-1} \ln\frac{f_1(i)}{f_2(i)},
$$

where $f_1(i), f_2(i)$ are the fitnesses of the two types when $i$ players use strategy 1. Under weak selection $\ln(f_1/f_2) \approx w\,(\text{payoff difference})$, and for large $N$ the sum is a Riemann sum:

$$
\ln\frac{\rho_1}{\rho_2} \approx wN\int_0^1 g(x)\,dx .
$$

So mutual takeover compares the two sides of the tipping point by the *integral* of the payoff advantage, which is exactly the difference in depth of the wells of the potential $-\int g$.

Now compute in the $2\times2$ game, where $g$ is linear:

$$
\int_0^1 g(x)\,dx = \frac{(a-c) - (d-b)}{2} = g\big(\tfrac12\big).
$$

The integral of a linear function over $[0,1]$ is its value at the midpoint. So the depth criterion, $\int_0^1 g > 0$, and the width criterion, $x^* < \tfrac12$, are the same inequality, $a - c > d - b$. (It also matches the large-$N$ form of the exact condition above, $a + b > c + d$.) That is why Nora could say "three criteria, one answer" for the stag hunt: with $a-c = 1$ and $d-b = 2$, $\int_0^1 g = -\tfrac12$ and $x^* = \tfrac23$, and every rule points to Hare.

But the coincidence is a property of linear $g$. Suppose the payoff advantage is nonlinear in the population state, as it is whenever payoffs come from interactions among more than two players or from a nonlinear coupling. Take $g(x) = x^3 - \tfrac15$. The tipping point is $x^* = 5^{-1/3} \approx 0.585 > \tfrac12$, so strategy 2 has the wider basin and a mistake-counting rule selects it. But

$$
\int_0^1 g(x)\,dx = \tfrac14 - \tfrac15 = \tfrac1{20} > 0,
$$

so the well at all-1 is deeper and a depth-based rule selects strategy 1. Narrow and deep against wide and shallow: the two families of noise disagree.

That is the precise sense in which "the answer depends on what you vanish". The static refinements see neither width nor depth, only whether an equilibrium has a local defect. Deterministic dynamics see width, but only as a statement about initial conditions. Best-reply dynamics with mistakes select by width. Diffusive noise, whether it comes from weak selection in a finite population or from shocks to constant-gain learners, selects by depth. In the gas, the second law tells you which regularization is the physical one. In a game, in a market, or in a mean field game with several equilibria, choosing the regularization is a modeling decision, and I came away thinking that it should be argued for as carefully as the payoffs. Which of these rules agree for a mean field game, and what the limit from finitely many players remembers, is the question we left open.

## In this episode

- **Cold open.** Rousseau's hunters: two strict equilibria, and a population with rare mistakes that almost always hunts hare.
- **The unfinished model.** Why multiplicity means something was left out, and the common recipe: restore it, let it vanish, keep what survives.
- **Trembling hands.** Perfect and proper equilibria, the ESS above both, the zero game, isolation, and why the whole ladder is silent on the stag hunt.
- **The long run belongs to the hare.** Basins, risk and payoff dominance, counting mistakes, stochastic stability, the 1/3 rule and the order of limits.
- **A jump and its reverse.** Rankine–Hugoniot as an equilibrium condition, the Mach 2 shock, the second law as a refinement, Kruzhkov, vanishing viscosity and where the analogy with trembles strains.
- **Can anyone learn it?** E-stability as selection, learnable sunspots, the fixed-point count, and escapes under constant gain.
- **Do the principles agree?** Where they coincide, where daylight shows, and the open question for mean field games.
- **Wrap-up.** One idea, three wrong turns, one calculation to try.

## Further reading

- [Stag Hunt and risk dominance](#/note/stag-hunt-risk-dominance): the game, the basins, and risk versus payoff dominance.
- [ESS and trembling-hand refinements](#/note/ess-refinements): perfect, proper, the van Damme chain and the zero-matrix example.
- [The 1/3 rule and stochastic stability](#/note/stochastic-stability): the Moran process, rare mutation, Kandori–Mailath–Rob and Young.
- [Entropy solutions and physical entropy](#/note/entropy-solutions-physical-entropy) and [Euler shocks: entropy picks compression over expansion](#/note/euler-shock-entropy-selection): Kruzhkov's theory and the Mach 2 example.
- [Adaptive learning and E-stability](#/note/adaptive-learning-e-stability): the T-map, constant gain, escapes and sunspots.
- [Discounted stationary MFG: monotonicity gives neither uniqueness nor E-stability](#/note/discounted-stationary-mfg): the degree lemma.
- [Gradient play: Nash equilibria vs. stable equilibria](#/note/gradient-play-stability) and [Nash vs. stability in evolutionary games, adaptive dynamics and MFG](#/note/nash-stability-across-literatures): why stability depends on the dynamic.
- Kandori, Mailath and Rob (1993) and Young (1993) on stochastic stability; Nowak, Sasaki, Taylor and Fudenberg (2004) on the 1/3 rule.
- Evans and Honkapohja, *Learning and Expectations in Macroeconomics* (Princeton, 2001); Cho, Williams and Sargent, "Escaping Nash inflation", *Review of Economic Studies* (2002).
