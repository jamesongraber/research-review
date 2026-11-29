---
title: A society of copiers
subtitle: Why idea-diffusion growth is a statement about tails, and how a little noise turns it into a Fisher–KPP front
date: 2026-11-29
notes: [lucas-moll-knowledge-diffusion, idea-search-and-growth]
episode: ideas-and-growth
---

I came into this episode expecting growth theory to be about savings rates and capital. What I got was a thought experiment that has stayed with me all week. Take a society in which nobody ever invents anything. People only look around, and when they see someone who does their job better, they copy them. Can it grow forever? Nora's answer was yes, and the condition turned out to be about the far right tail of the distribution of knowledge and almost nothing else. Then, about two-thirds of the way through, she added a little noise to the model and it became the Fisher–KPP equation, which I have known for years. This post puts the equations on the page and then argues for what I think is the real lesson: the famous Pareto-tail assumption is standing in for a missing source of new ideas.

## The model on one page

Lucas and Moll (*JPE* 2014) take a continuum of agents with productivity $z$, CDF $F(z,t)$ and density $f$. An agent spends a fraction $s$ of time searching, produces $(1-s)z$, and meets others at Poisson rate $\alpha(s)$, with $\alpha$ increasing, strictly concave, $\alpha(0) = 0$ and $\alpha'(0) = \infty$. A meeting reveals the productivity $y$ of a random agent, and the searcher leaves with $\max(z,y)$. Nothing is ever invented.

The forward equation counts who leaves the set $\{\text{productivity} \le z\}$: anyone below $z$ who meets someone above it.

$$
\partial_t F(z,t) = -\big(1-F(z,t)\big)\int_0^z \alpha\big(s(y,t)\big)\,f(y,t)\,dy .
$$

Differentiating in $z$ gives a gain–loss equation, quadratic in $f$:

$$
\partial_t f(z) = \underbrace{f(z)\int_0^z \alpha(s(y))f(y)\,dy}_{\text{those below who meet }z} \;-\; \underbrace{\alpha(s(z))\,f(z)\big(1-F(z)\big)}_{\text{those at }z\text{ who meet someone better}} .
$$

This is the "Boltzmann equation" from the episode: binary collisions in which the slower particle takes the faster one's velocity and the faster one doesn't notice. The backward equation is the agent's HJB, taking $f$ as given:

$$
\rho V - \partial_t V = \max_{s\in[0,1]}\Big\{(1-s)z + \alpha(s)\int_z^\infty \big(V(y,t) - V(z,t)\big)\,f(y,t)\,dy\Big\}.
$$

On air Nora said the Hamiltonian is not tidy. Here is what she meant. The Hamiltonian $H(z, V, f)$ is nonlocal in $V$, because it involves $V(y)$ for all $y > z$, and it couples to $f$ inside the same integral. There is no separate coupling cost $F(x,m)$ to check for monotonicity.

## Why growth is the meeting rate over the tail index

A **balanced growth path** is a traveling wave in $\log z$:

$$
F(z,t) = \Phi(ze^{-\gamma t}),\qquad V(z,t) = e^{\gamma t}v(ze^{-\gamma t}),\qquad s(z,t) = \sigma(ze^{-\gamma t}).
$$

Here is the heuristic behind the formula Nora gave. For very large $z$ almost everyone is below $z$, so the integral in the forward equation is close to the population-average meeting rate

$$
\bar\alpha = \int \alpha(s(y))\,f(y)\,dy .
$$

So the top tail just grows exponentially: $\partial_t(1-F) \approx \bar\alpha\,(1-F)$. If $1-F(z,0) \sim \lambda z^{-k}$, then

$$
1-F(z,t) \approx \lambda z^{-k}e^{\bar\alpha t} = \lambda\big(z e^{-\bar\alpha t/k}\big)^{-k}.
$$

For a power law, multiplying is shifting. So the tail moves at speed

$$
\gamma = \frac{\bar\alpha}{k}.
$$

Lucas–Moll obtain this as an exact identity on the BGP, written in their notation $\theta = 1/k$ as growth $= \theta\bar\alpha$. Their condition for $\gamma > 0$ is equivalent to the initial Pareto tail. Without a tail there is nothing to move: if the support of $f(\cdot,0)$ is bounded, nobody can ever exceed its top, and growth stops.

**Worked example: constant search.** If $\alpha$ is a constant, the forward equation decouples from the HJB and becomes a logistic ODE at each $z$:

$$
\partial_t F = -\alpha F(1-F) \quad\Longrightarrow\quad \frac{1-F(z,t)}{F(z,t)} = \frac{1-F(z,0)}{F(z,0)}\,e^{\alpha t}.
$$

With $1-F(z,0)\sim\lambda z^{-k}$, at fixed $x = ze^{-\alpha t/k}$ this tends to $\lambda x^{-k}$. So $F(z,t)\to\Phi(ze^{-\alpha t/k})$ with

$$
\Phi(x) = \frac{1}{1+\lambda x^{-k}},
$$

a log-logistic profile with a Pareto tail of index $k$, moving at speed $\alpha/k$. With the numbers from the episode, $k=2$ and $\bar\alpha = 0.04$ per year, growth is $2\%$. That is one observation of another person's productivity every twenty-five years, on average, which says something about how much work a fat tail is doing.

## The best of $K$ draws

Kortum (*Econometrica* 1997) is where the tail comes from. Ideas arrive as a Poisson process with cumulative intensity equal to the research stock $K$, and each idea's efficiency is an independent draw $Q$. The frontier is the best draw $M$. By Poisson thinning, the number of draws exceeding $q$ is Poisson with mean $K\,P(Q>q)$, so

$$
P(M \le q) = \exp\big(-K\,P(Q > q)\big).
$$

For Pareto draws, $P(Q > q) = q^{-k}$ on $q \ge 1$:

$$
P(M\le q) = \exp(-Kq^{-k}),\qquad M \overset{d}{=} K^{1/k}\,\mathcal F_k,
$$

with $\mathcal F_k$ a standard Fréchet variable (exactly on $q \ge 1$; the rest has probability $e^{-K}$, negligible for large $K$). Mean productivity is $K^{1/k}\,\Gamma(1-1/k)$ for $k > 1$, up to that negligible correction, so

$$
\frac{\dot A}{A} = \frac1k\,\frac{\dot K}{K}.
$$

Productivity growth is proportional to the *growth rate* of research, not its level. That is how Kortum reconciles research employment growing by nearly five percent a year with flat patenting and flat productivity growth. It also means steady growth needs exponentially growing research, which in equilibrium is tied to population growth.

The trichotomy Nora mentioned is Kortum's Proposition 3.2, the classical extreme-value one:

| draws | frontier | productivity as $K\to\infty$ |
|---|---|---|
| Pareto (Fréchet domain) | Fréchet | $\propto K^{1/k}$, constant growth if $K$ grows exponentially |
| exponential | Gumbel | $\sim$ const $+ \;c\log K$ |
| bounded (uniform) | Weibull | tends to an upper bound |

Only regularly varying tails give the power law. And a Fréchet law has a Pareto tail, $1-e^{-Tz^{-\theta}}\sim Tz^{-\theta}$, which is why the two names travel together.

Eaton and Kortum (*Econometrica* 2002) turned this into the workhorse of trade theory: country $i$'s efficiency in a good is $\exp(-T_iz^{-\theta})$. **Max-stability** does the work. If $Z_1, \dots, Z_n$ are independent and $P(Z_i \le z) = \exp(-T_iz^{-\theta})$, then

$$
P\big(\max_i Z_i \le z\big) = \exp\Big(-\big(\textstyle\sum_i T_i\big)z^{-\theta}\Big),
$$

and the probability that country $i$ is the cheapest supplier to $n$, with input cost $c_i$ and trade cost $d_{ni}$, is

$$
\pi_{ni} = \frac{T_i(c_id_{ni})^{-\theta}}{\sum_k T_k(c_kd_{nk})^{-\theta}}.
$$

## Perla–Tonetti in two formulas

Perla and Tonetti (*JPE* 2014) make the search decision binary. Each period a firm either produces $z$ or forgoes output to copy a random producer. The optimal policy is a reservation productivity $m_{t+1}$, so the distribution is truncated from below every period. Pareto is what makes this self-similar:

$$
z \sim \text{Pareto}(m, a) \implies \big(z \mid z > m'\big) \sim \text{Pareto}(m', a),\qquad E[z\mid z>m] = \frac{a}{a-1}\,m .
$$

The expected payoff from searching is always the same multiple of where you stand. With a Pareto initial distribution (index $a>1$, discount factor $\beta$, CRRA curvature $\gamma$, and parameter restrictions), the BGP has $m_{t+1} = g\,m_t$, a constant searching fraction $1 - g^{-a}$, and

$$
g_{\text{eq}} = \Big(\beta\frac{a}{a-1}\Big)^{\frac{1}{\gamma-1+a}},\qquad g_{\text{planner}} = \Big(\beta\frac{a}{a-1}\Big)^{\frac{1}{\gamma-1}} .
$$

Both fall as $a$ rises: thinner tails, less growth. The extra $a$ in the equilibrium exponent is the externality. Firms ignore that their adoption lifts the distribution others draw from, and they gain by waiting for others to move first. Perla and Tonetti say the wedge between planner and equilibrium grows with inequality. A caution on reading levels: a period is the time a search takes, so $g$ is not an annual growth factor without recalibration.

Their Proposition 2 is the sharp version of the thin-tails story. If $E[z\mid z>m]/m\to1$ (finite support, normal, lognormal, exponential), growth converges to zero. If growth stays bounded away from zero, the initial distribution must be a power law, and the asymptotic rate is the Pareto one with the same index. The lognormal is the instructive case: heavy-tailed by the moment definition, but its mean excess over $m$ is $o(m)$, and that is what matters here.

## Noise and the KPP front

Now add Brownian experimentation in $x = \log z$, with diffusivity $\kappa$ (Achdou, Buera, Lasry, Lions and Moll, *Phil. Trans. R. Soc. A* 2014). Write $W(t,x) = 1 - F$ for the fraction above $x$. The forward equation becomes

$$
\partial_t W = \kappa\,\partial_{xx}W + W\int_{-\infty}^x \alpha\big(s(t,y)\big)\,f(t,y)\,dy,
$$

and for constant $\alpha$ this is Fisher–KPP:

$$
\partial_t W = \kappa W_{xx} + \alpha W(1-W).
$$

The linearization ahead of the front, $W\approx e^{-\lambda(x-ct)}$, gives the dispersion relation

$$
c(\lambda) = \kappa\lambda + \frac{\alpha}{\lambda},\qquad c_* = \min_\lambda c(\lambda) = 2\sqrt{\kappa\alpha}\ \text{ at }\ \lambda_* = \sqrt{\alpha/\kappa}.
$$

Initial data decaying faster than $e^{-\lambda_* x}$, including compact support, select the minimal speed $c_*$. Data with an exact tail $e^{-\lambda x}$, $\lambda<\lambda_*$, travel at $c(\lambda) > c_*$. In productivity, $e^{-\lambda x} = z^{-\lambda}$, so the second case is the Pareto-tail economy and the first is the thin-tailed one. With $\kappa = 0$ we get $c_* = 0$. Only the inherited speeds survive, and that is the noiseless Lucas–Moll model.

With search effort, the reaction coefficient is the nonlocal $\int_{-\infty}^x \alpha(s)f$, and $s$ comes from the HJB. The conjecture, now theorems, replaces $\alpha$ by the mean meeting rate:

$$
c = 2\sqrt{\kappa\,\bar\alpha},\qquad \bar\alpha = \int \alpha(s(y))\,f(y)\,dy .
$$

Papanicolaou, Ryzhik and Velcheva (*Nonlinearity* 2021) prove existence of such a critical wave for one power-law search function, with the discount rate and search efficiency large enough. Porretta and Rossi (*Ann. IHP C* 2022) prove it under general concavity assumptions, and also construct supercritical waves. They show every BGP satisfies

$$
2\kappa < c < \alpha(1) + \kappa,\qquad c < \rho .
$$

The lower bound is about the tail. The critical wave decays like $e^{-\lambda x}$ with $\lambda = c/(2\kappa) = \sqrt{\bar\alpha/\kappa}$. That is a Pareto tail of index $\lambda$, and the expected benefit of search, like total output, is finite only if $\lambda > 1$. The upper bound $\alpha(1) + \kappa$ is not a KPP phenomenon; Porretta and Rossi attribute it to the coupling with $V$. And $c < \rho$ is the economist's familiar condition that the discount rate exceed the growth rate, here needed to build a finite value function.

A worked number. Keep $\bar\alpha = 0.04$ and ask for $2\%$ growth on the critical wave: $2\sqrt{0.04\,\kappa} = 0.02$ gives $\kappa = 0.0025$ per year, so log productivity has an annual standard deviation of $\sqrt{2\kappa} \approx 7\%$. The tail index comes out as $\lambda = \sqrt{0.04/0.0025} = 4$, and $c = 0.02 > 2\kappa = 0.005$ as required. The same meeting rate that needed an inherited tail of index 2 now produces its own tail of index 4.

## The argument: the tail is a placeholder for invention

The objection I raised on air was that assuming a Pareto tail is assuming the answer. After working through the KPP picture I'd put it more precisely. In the noiseless model, the long-run speed is a property of the initial data, exactly as for a supercritical KPP front, and the tail plays the role of an infinite stock of already-existing, not-yet-copied ideas. Give the model any source of genuinely new ideas at the frontier and the speed becomes intrinsic: Brownian experimentation (Luttmer's 2012 working paper; the theorems above), in-house R&D by firms near the frontier (König, Lorenz and Zilibotti, *Theoretical Economics* 2016, where identical firms produce a traveling wave with Pareto tails), or innovation stretching the distribution while adoption compresses it (Benhabib, Perla and Tonetti, *Econometrica* 2021). The tail is then an output, not an input. The thin-tailed economy grows at the minimal speed, and the critical wave even tells you the tail index it will produce.

The second half of the lesson is the externality, and it has a form I find very clean. The planner maximizes $\int_0^\infty e^{-\rho t}\int(1-s)z\,f\,dz\,dt$ over $s(\cdot,\cdot)$, a mean field control problem. Lucas and Moll work with the marginal value $w(z,t) = \delta\mathcal W/\delta f(z)$ along the optimum, the flat derivative of the planner's value. It solves the private HJB with one extra term:

$$
\rho w - \partial_t w = \max_s\Big\{(1-s)z + \alpha(s)\!\int_z^\infty\!(w(y) - w(z))f(y)\,dy\Big\} + \int_0^z \alpha(s(y))\big(w(z) - w(y)\big)f(y)\,dy .
$$

The last integral is the value of being met by everyone below you. Being a better teacher raises it, and nobody pays you for it. That one term is the whole difference between the mean field game and the mean field control problem. The planner searches more. In the working paper's illustration, growth rises from 2% to 2.7% and initial output falls from 0.37 to 0.31. Over fifty years that gap compounds to output about 2.7 times its starting level against nearly 3.8 times. A flat income tax funding a productivity-dependent search subsidy implements the optimum, and the resulting system is regressive, because the most productive have the most expensive time.

What I most want to know is the question Nora ended on. For KPP, convergence of the Cauchy problem to the selected front is classical. For the forward-backward system, existence of waves is now known, uniqueness of the critical wave is not (Porretta and Rossi say so), and whether an economy started from arbitrary data converges to a BGP, and to which one, is open. It is the turnpike question from the [infinite-horizon note](#/note/infinite-horizon-vs-steady-state), posed for a traveling wave instead of a steady state.

## In this episode

- **Cold open.** A society where nobody invents anything, and why it can still grow forever.
- **A society of copiers.** Why steady growth is a puzzle, ideas as non-rival, and the Lucas–Moll model: split your time, meet people, keep the best productivity you have seen.
- **A Boltzmann equation for knowledge.** The MFG structure, the forward equation as binary collisions, and the nonlocal, non-separable Hamiltonian.
- **The ceiling problem.** Bounded support stops growth, the Pareto-tail assumption, balanced growth as a traveling wave, and growth as meeting rate over tail index.
- **The best of many draws.** Kortum's patent puzzle, the Fréchet–Gumbel–Weibull trichotomy, Eaton–Kortum's max-stable trade model, and discovery becoming diffusion.
- **Laggards and thresholds.** Perla–Tonetti: the least productive drive growth, Pareto self-similarity, why thin tails (even lognormal) stop growth, and why the planner grows faster.
- **A front made of ideas.** Noise turns the model into Fisher–KPP, front selection by the initial tail, the critical-wave theorems, and the speed bounds.
- **The teacher you never paid.** The knowledge externality as the gap between MFG and mean field control, the Pigouvian subsidy, and innovation versus imitation.
- **Wrap-up.** Growth as a statement about tails, and the open convergence question.

## Further reading

- [Lucas–Moll: knowledge growth as a mean field game](#/note/lucas-moll-knowledge-diffusion): the model, the BGP, the KPP connection and the planner.
- [Idea search and growth: Fréchet frontiers and Pareto tails](#/note/idea-search-and-growth): Kortum, Eaton–Kortum, Perla–Tonetti, and models with an endogenous tail.
- [Heavy tails and stable laws](#/note/heavy-tailed-and-stable-laws): regular variation, and the other route to Pareto tails, multiplicative growth with a barrier.
- [Front speed: the Fisher–KPP dispersion relation](#/note/glioma-reaction-diffusion-personalisation/front-speed-the-fisher-kpp-dispersion-relation): the same calculation for a glioma front.
- [Infinite horizon is not stationary](#/note/infinite-horizon-vs-steady-state): turnpikes, and why the transition is the object.
- Lucas and Moll, "Knowledge Growth and the Allocation of Time", *Journal of Political Economy* 122(1):1–51 (2014).
- Perla and Tonetti, "Equilibrium Imitation and Growth", *Journal of Political Economy* 122(1):52–76 (2014).
- Kortum, "Research, Patenting, and Technological Change", *Econometrica* 65(6):1389–1419 (1997).
- Porretta and Rossi, "Traveling waves for a nonlocal KPP equation and mean-field game models of knowledge diffusion", *Ann. Inst. H. Poincaré C* 39(4):947–1007 (2022).
- Papanicolaou, Ryzhik and Velcheva, "Traveling waves in a mean field learning model", *Nonlinearity* 34 (2021).
