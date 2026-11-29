---
title: "Idea search and growth: Fréchet frontiers and Pareto tails"
tags: [growth, extreme-value-theory, frechet, pareto, knowledge-diffusion, imitation, traveling-waves]
created: 2026-11-29
related: [lucas-moll-knowledge-diffusion, heavy-tailed-and-stable-laws, pareto-tails-of-wealth, exponential-gamma-chi-square, poisson-process, econ-vocabulary-for-mfg]
source: "Background for the Lucas–Moll research thread and the Mean Field episode on growth (2026-11). Checked against Kortum (1997), Perla–Tonetti (2014) and König–Lorenz–Zilibotti (2016)."
---

## Article

One family of growth models treats ideas as random draws and productivity as the best draw so far. Then the growth rate is set by how fast draws accumulate and by the shape of the right tail of the draw distribution, and extreme value theory decides which tails can sustain growth. The kinetic, MFG version is [Lucas–Moll](#/note/lucas-moll-knowledge-diffusion).

### Ideas as draws: Kortum's frontier

Kortum, "Research, Patenting, and Technological Change", *Econometrica* 65(6):1389–1419 (1997). Ideas arrive as a Poisson process whose cumulative intensity is the stock of past research $K$. Each idea is a technique for a random good, with efficiency drawn from a search distribution; the **technological frontier** of a good is its best technique, and productivity is the mean of the frontier. Kortum's puzzle: US research employment grew by nearly five percent a year from the early 1950s, while patenting and productivity growth stayed roughly flat.

### Why Fréchet: the best of many Pareto draws

If draws are Pareto, $P(Q > q) = q^{-k}$ for $q\ge 1$, the best of a Poisson($K$) number of draws satisfies, for $q \ge 1$,

$$
P(M \le q) = \exp\!\big(-K\,P(Q>q)\big) = \exp(-K q^{-k}),
$$

a **Fréchet** law with scale $K^{1/k}$. So productivity is proportional to $K^{1/k}$ and productivity growth is $(1/k)\,\dot K/K$, proportional to the growth of the research stock, not to its level. Kortum's Proposition 3.2 is the extreme-value trichotomy: Pareto draws give a Fréchet frontier and productivity a power of $K$; exponential draws give Gumbel and productivity growing like $\log K$; bounded (uniform) draws give Weibull and bounded productivity. Only search distributions in the Fréchet domain of attraction (regularly varying tails) produce the observed constant growth with exponentially growing research. Sustaining that research needs a growing labour force, so in equilibrium long-run growth is tied to population growth (semi-endogenous growth). A Fréchet law has a Pareto right tail, $1 - e^{-Tz^{-\theta}} \sim Tz^{-\theta}$, which is why "Fréchet frontier" and "Pareto tail" are two views of one fact.

### Eaton–Kortum: Fréchet as a workhorse

Eaton and Kortum (*Econometrica* 2002) give each country $i$ efficiencies distributed as $F_i(z) = \exp(-T_iz^{-\theta})$: $T_i$ is the state of technology, $\theta$ (larger means less dispersion) governs comparative advantage. The Fréchet family is **max-stable**: the maximum of independent Fréchet variables with the same $\theta$ is Fréchet with the $T$'s added. Hence the probability that $i$ is the cheapest supplier to $n$ has a closed form, $\pi_{ni} = T_i(c_id_{ni})^{-\theta}/\sum_k T_k(c_kd_{nk})^{-\theta}$. Eaton–Kortum (*Int. Econ. Rev.* 1999) model international technology diffusion the same way.

### Diffusion instead of discovery

Alvarez, Buera and Lucas (NBER 2008) and Lucas (*Economica* 2009) replace the exogenous search distribution by the population itself: you draw from the people around you. Now nothing new is ever discovered and growth comes only from diffusion, so the population's own right tail must do the work Kortum's search distribution did.

### Perla–Tonetti: the laggards drive growth

Perla and Tonetti, "Equilibrium Imitation and Growth", *J. Political Economy* 122(1):52–76 (2014). Discrete time; each period a firm either produces $z$ or forgoes production to copy a random producing firm. The optimal rule is a reservation productivity, so firms below a threshold $m_{t+1}$ search, and under rational expectations the distribution is truncated from below each period. If the initial distribution is Pareto with index $a>1$ (and parameter restrictions), there is a BGP on which the distribution stays Pareto, the threshold grows by a factor $g$, a constant fraction $1-g^{-a}$ searches, and, with CRRA utility of curvature $\gamma$ and discount factor $\beta$,

$$
g_{\text{eq}} = \Big(\beta\tfrac{a}{a-1}\Big)^{1/(\gamma-1+a)}, \qquad g_{\text{planner}} = \Big(\beta\tfrac{a}{a-1}\Big)^{1/(\gamma-1)}.
$$

Growth falls with $a$: thicker tails, more growth. The extra $a$ in the equilibrium exponent is the externality: firms do not internalize that their adoption moves the distribution others draw from, and they gain by waiting for others to push it forward. Pareto is the only initial distribution admitting a BGP, a constrained planner with search subsidies and linear taxes can reach the first best, and with a far-off upper bound on technology, growth declines only slowly.

### Why only thick tails sustain growth

For Pareto, $E[z \mid z > m] = m\,a/(a-1)$: the expected gain from searching stays proportional to the threshold, so incentives are scale-invariant and growth is constant. Perla–Tonetti's Proposition 2: for initial distributions with $E[z\mid z>m]/m \to 1$ (finite support, normal, lognormal, exponential), growth converges to zero; conversely, if growth stays bounded away from zero, the initial distribution is a power law and growth converges to the rate of the Pareto BGP with the same tail index (some power laws still give no asymptotic growth). The same logic gives growth = mean meeting rate / tail index in [Lucas–Moll](#/note/lucas-moll-knowledge-diffusion/balanced-growth-paths-and-the-pareto-tail). (Random multiplicative growth with a barrier is the other route to Pareto tails; see [heavy tails](#/note/heavy-tailed-and-stable-laws/how-power-laws-arise) and [Pareto tails of wealth](#/note/pareto-tails-of-wealth).)

### Beyond an inherited tail

Taking the tail from the initial condition is unsatisfying. Three fixes:
- **Innovation plus imitation.** König, Lorenz and Zilibotti (*Theoretical Economics* 11:1053–1102, 2016): firms near the frontier choose in-house R&D, laggards imitate. Even from identical firms, the long-run distribution is a traveling wave with Pareto tails. If some firms always innovate and others always imitate, there is no wave and the variance grows. Benhabib, Perla and Tonetti (*Econometrica* 2021): innovation stretches the distribution, adoption compresses it, and the frontier is endogenous.
- **Noise.** Brownian experimentation turns Lucas–Moll into a nonlocal KPP equation, and thin-tailed data reach a critical wave (Luttmer, working paper 2012; Porretta–Rossi; Papanicolaou–Ryzhik–Velcheva).
- **Global frontiers.** Buera and Oberfield (*Econometrica* 2020) give conditions under which each country's knowledge frontier converges to a Fréchet distribution.

## Cards

Q: What is the law of the best of a Poisson($K$) number of Pareto($k$) draws, and how does its scale depend on $K$?
A: Fréchet: $P(M\le q) = \exp(-Kq^{-k})$ for $q \ge 1$, with scale $K^{1/k}$.
See: Why Fréchet: the best of many Pareto draws

Q: In Kortum (1997), what does assuming Pareto search distributions buy?
A: Productivity becomes a power of the research stock, so productivity growth is proportional to the growth rate of research, not its level. Constant growth needs research to grow, which in equilibrium is tied to population growth.
See: Why Fréchet: the best of many Pareto draws

Q: In Kortum's model, what happens to productivity with exponential or bounded search distributions?
A: Exponential draws give a Gumbel frontier and productivity growing like $\log K$; bounded draws give a Weibull frontier and bounded productivity. Only the Fréchet domain of attraction gives constant growth.
See: Why Fréchet: the best of many Pareto draws

Q: Why is the Fréchet law so convenient in Eaton–Kortum (2002)?
A: It is max-stable: the maximum of independent Fréchet variables with the same $\theta$ is Fréchet with the $T_i$ added, which gives closed-form probabilities of being the cheapest supplier (trade shares).
See: Eaton–Kortum: Fréchet as a workhorse

Q: Why does a Pareto tail make search incentives scale-invariant?
A: $E[z\mid z>m] = m\,a/(a-1)$: the expected gain from a draw above the threshold is proportional to the threshold, so the same search rule works at every scale and growth is constant.
See: Why only thick tails sustain growth

Q: In Perla–Tonetti, which firms generate growth, and how does the distribution evolve?
A: The least productive: firms below a reservation productivity stop producing and copy random producers, so each period the distribution is truncated from below and its minimum grows by the factor $g$.
See: Perla–Tonetti: the laggards drive growth

Q: In Perla–Tonetti, why does the competitive equilibrium grow more slowly than the planner?
A: Firms ignore that their adoption improves the distribution others draw from, and they gain by waiting for others to push it forward. The equilibrium growth factor has exponent $1/(\gamma-1+a)$ instead of $1/(\gamma-1)$.
See: Perla–Tonetti: the laggards drive growth

Q: How do König–Lorenz–Zilibotti get a traveling wave with Pareto tails without assuming one initially?
A: Firms near the frontier do in-house R&D (new ideas) while laggards imitate. Mixing of the two strategies across firms over time keeps everyone tied to the moving frontier.
See: Beyond an inherited tail

## Quiz

Q: In Perla–Tonetti, the initial productivity distribution is lognormal. What is the long-run growth rate?
- [ ] The Pareto BGP rate with the same variance
- [x] Zero: growth eventually stops
- [ ] Positive, set by the discount factor alone
- [ ] Infinite, because the lognormal has all moments
E: For non-power-law distributions $E[z\mid z>m]/m\to1$, so the return to search vanishes relative to forgone output. Only power-law tails give positive asymptotic growth.
See: Why only thick tails sustain growth

Q: Productivity is Fréchet, $F(z) = \exp(-Tz^{-\theta})$. What is its right tail?
- [x] Pareto with index $\theta$: $1-F(z)\sim Tz^{-\theta}$
- [ ] Exponential with rate $\theta$
- [ ] Pareto with index $1/\theta$
- [ ] Gaussian after taking logs
E: $1-e^{-u}\sim u$ as $u\to0$. This is why Fréchet frontiers and Pareto tails go together.
See: Why Fréchet: the best of many Pareto draws

Q: In Kortum's model the search distribution is uniform on a bounded interval. As research accumulates, productivity…
- [ ] grows at a constant rate
- [ ] grows like the logarithm of the research stock
- [x] approaches an upper bound
- [ ] grows like a power of the research stock
E: Bounded draws give a Weibull frontier that piles up at the top of the support. The logarithm is the exponential (Gumbel) case, the power the Pareto (Fréchet) case.
See: Why Fréchet: the best of many Pareto draws
