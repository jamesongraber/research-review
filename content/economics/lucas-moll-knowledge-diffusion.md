---
title: "Lucas–Moll: knowledge growth as a mean field game"
tags: [mean-field-games, growth, knowledge-diffusion, kinetic-equations, traveling-waves, fisher-kpp, externalities]
created: 2026-11-29
related: [idea-search-and-growth, econ-vocabulary-for-mfg, infinite-horizon-vs-steady-state, master-equation-and-rational-expectations, bewley-huggett-aiyagari, kolmogorov-equations-and-fokker-planck, glioma-reaction-diffusion-personalisation, heavy-tailed-and-stable-laws, poisson-process]
source: "Background for the Lucas–Moll research thread and the Mean Field episode on growth (2026-11). Checked against the NBER working paper (w17495, 2011), Porretta–Rossi (arXiv 2010.10828) and Papanicolaou–Ryzhik–Velcheva (arXiv 2002.06287)."
---

## Article

Lucas and Moll, "Knowledge Growth and the Allocation of Time", *J. Political Economy* 122(1):1–51 (2014), is an endogenous growth model with no capital, no prices and no markets. Growth comes only from people learning from each other. They write it explicitly as a mean field game in the sense of Lasry–Lions.

### The model

A continuum of agents, each with productivity $z > 0$; $F(z,t)$ is the CDF and $f$ its density. An agent spends a fraction $s \in [0,1]$ of time searching and produces $(1-s)z$. Searching produces meetings at Poisson rate $\alpha(s)$; a meeting is an observation of a random other agent's productivity $y$, drawn from $f(\cdot,t)$, and the searcher leaves with $\max(z, y)$. Meetings are one-sided: the person observed learns nothing. Knowledge is never lost, and nobody ever invents anything: your productivity is the best one you have ever seen. Assumptions: $\alpha$ increasing and strictly concave, $\alpha(0)=0$, $\alpha'(0) = \infty$, $\alpha'(1) > 0$; the working calibration is $\alpha(s) = k s^{\eta}$ with $\eta \in (0,1)$.

### The forward equation is a Boltzmann equation

The fraction below $z$ falls when an agent below $z$ meets someone above it:

$$
\partial_t F(z,t) = -\big(1-F(z,t)\big)\int_0^z \alpha(s(y,t))\,f(y,t)\,dy,
$$

or for the density, gain minus loss,

$$
\partial_t f(z) = f(z)\int_0^z \alpha(s(y))f(y)\,dy \;-\; \alpha(s(z))\,f(z)\,\big(1-F(z)\big).
$$

There is no drift and no diffusion: every change is a jump caused by a binary encounter, and the operator is quadratic in $f$. Lucas and Moll call it a Boltzmann equation; Burger, Lorz and Wolfram (SIAM J. Appl. Math. 2016; Kinet. Relat. Models 2017) treat the system as a Boltzmann mean field game. Mass is conserved.

### The Bellman equation and the search policy

Taking $f$ as given, the agent's value solves

$$
\rho V - \partial_t V = \max_{s\in[0,1]}\Big\{(1-s)z + \alpha(s)\int_z^\infty \big(V(y,t)-V(z,t)\big)f(y,t)\,dy\Big\}.
$$

The Hamiltonian is nonlocal in $V$ and depends on $f$ in a non-separable way. Since $\alpha'(0)=\infty$, everyone searches a little; agents below a threshold search full time. An equilibrium is a triple $(f, s, V)$ solving both equations with $s$ the maximizer, given $f(\cdot,0)$.

### Balanced growth paths and the Pareto tail

A **balanced growth path** (BGP) is a traveling wave in $\log z$: $F(z,t) = \Phi(ze^{-\gamma t})$, $V = e^{\gamma t}v(ze^{-\gamma t})$, $s = \sigma(ze^{-\gamma t})$. Every quantile grows at rate $\gamma$.

Without noise, the top of the support can never rise, since agents only copy. So if $f(\cdot, 0)$ has bounded support, growth must stop. To make a BGP with $\gamma > 0$ possible, Lucas–Moll assume a condition ("the stock of good ideas waiting to be discovered is inexhaustible") and prove it is equivalent to a **Pareto tail** of the initial distribution, $1-F(z,0) \sim \lambda z^{-k}$. Then

$$
\gamma = \frac{\bar\alpha}{k}, \qquad \bar\alpha = \int \alpha(\sigma(x))\,\Phi'(x)\,dx,
$$

growth = mean meeting rate / tail index. (They write $\theta = 1/k$, so the growth rate is $\theta\bar\alpha$.) Heuristic: for large $z$ the integral above tends to $\bar\alpha$, so $1-F(z,t) \approx \lambda z^{-k}e^{\bar\alpha t} = \lambda(ze^{-\bar\alpha t/k})^{-k}$. In their illustrative calibration ($k = 2$, growth 2%), the mean meeting rate is $0.04$ a year. With constant $\alpha$ the CDF solves a logistic ODE at each $z$. Lucas and Moll computed BGPs numerically but did not prove existence; Burger–Lorz–Wolfram did, for this noiseless case.

### Adding noise: a nonlocal KPP equation

Achdou, Buera, Lasry, Lions and Moll (*Phil. Trans. R. Soc. A* 2014) add Brownian experimentation in $x = \log z$. Then $W = 1-F$ satisfies

$$
\partial_t W = \kappa\,\partial_{xx}W + W\int_{-\infty}^x \alpha(s(y,t))\,f(y,t)\,dy,
$$

which for constant $\alpha$ is exactly **Fisher–KPP**, $\partial_t W = \kappa W_{xx} + \alpha W(1-W)$. They and Lucas–Moll conjectured that the long-run BGP is the analogue of the minimal-speed front, $c = 2\sqrt{\kappa\bar\alpha}$. Papanicolaou, Ryzhik and Velcheva (*Nonlinearity* 34, 2021; one power-law $\alpha$, with $\rho$ and the search efficiency large enough) and Porretta and Rossi (*Ann. IHP C* 39, 2022; general concave $\alpha$) proved that a **critical wave** with this identity exists. Porretta–Rossi also find a family of supercritical waves and show that every BGP has speed $2\kappa < c < \alpha(1)+\kappa$ and $c < \rho$. The upper bound is not a KPP feature; it comes from the coupling with $V$. The critical wave decays like $e^{-\lambda x}$ with $\lambda = c/(2\kappa)$: a Pareto tail of index $\lambda$, which must exceed 1 for output to be finite. As in KPP, noise lets a thin-tailed initial distribution reach a BGP; without noise the BGPs are analogues of supercritical waves whose speed is inherited from the initial tail. Whether the critical wave is unique, and whether solutions converge to it, is open (Porretta–Rossi).

### The planner and the knowledge externality

The planner maximizes discounted total output over $s(\cdot,\cdot)$: a control problem on densities (mean field control). Its marginal value $w = \delta W/\delta f$ solves the private Bellman equation plus one term,

$$
\int_0^z \alpha(s(y))\,\big(w(z)-w(y)\big)f(y)\,dy,
$$

the value of being met by agents below you. This is the **external benefit of search**: my learning enriches everyone else's sample, and I am not paid for it. The planner has every agent search more, and growth is higher. In the 2011 working paper's illustrative calibration (tail index 2, $\eta = 0.3$) growth is 2% in equilibrium and 2.7% for the planner, with lower initial output. A flat income tax financing a search subsidy implements the optimum.

## Cards

Q: In Lucas–Moll, what does an agent trade off in choosing the search fraction $s$?
A: Output $(1-s)z$ now against meetings at rate $\alpha(s)$, each of which may raise $z$ to the best productivity observed. With $\alpha'(0)=\infty$ everyone searches a little, and low-productivity agents search full time.
See: The model

Q: Why is the Lucas–Moll forward equation a Boltzmann (kinetic) equation rather than a Fokker–Planck equation?
A: Productivity changes only by jumps from binary encounters (meet $y > z$, jump to $y$), so the operator is a quadratic gain–loss term, $f(z)\int_0^z\alpha f - \alpha(s(z))f(z)(1-F(z))$, with no drift or diffusion.
See: The forward equation is a Boltzmann equation

Q: What is a balanced growth path of the Lucas–Moll system, in PDE language?
A: A traveling wave in $\log z$: $F = \Phi(ze^{-\gamma t})$, $V = e^{\gamma t}v(ze^{-\gamma t})$, $s = \sigma(ze^{-\gamma t})$, so every quantile grows at the same rate $\gamma$.
See: Balanced growth paths and the Pareto tail

Q: Without noise, why does sustained growth in Lucas–Moll need an initial Pareto tail?
A: Agents only copy, so the top of the support never rises; bounded support means growth stops. Lucas–Moll's condition for a BGP with $\gamma > 0$ is equivalent to a Pareto tail, $1-F(z,0)\sim\lambda z^{-k}$.
See: Balanced growth paths and the Pareto tail

Q: On a noiseless Lucas–Moll BGP, how is the growth rate tied to search and the tail?
A: $\gamma = \bar\alpha/k$: the population-average meeting rate divided by the Pareto tail index.
See: Balanced growth paths and the Pareto tail

Q: With constant meeting rate $\alpha$ and Brownian noise $\kappa$ in $\log z$, what equation does the fraction above $x$ solve?
A: Fisher–KPP, $W_t = \kappa W_{xx} + \alpha W(1-W)$, whose minimal front speed is $2\sqrt{\kappa\alpha}$.
See: Adding noise: a nonlocal KPP equation

Q: What critical identity for the growth rate did Porretta–Rossi and Papanicolaou–Ryzhik–Velcheva prove for the noisy Lucas–Moll system?
A: A BGP exists with $c = 2\sqrt{\kappa\bar\alpha}$, $\bar\alpha = \int\alpha(s)f$: the KPP minimal-speed formula with the mean meeting rate in place of the growth rate.
See: Adding noise: a nonlocal KPP equation

Q: Which term does the Lucas–Moll planner's Bellman equation (for $w = \delta W/\delta f$) have that the private one lacks?
A: The external benefit $\int_0^z \alpha(s(y))(w(z)-w(y))f(y)\,dy$: the value to agents below $z$ of possibly meeting you. The MFG equilibrium ignores it, so it under-searches relative to the mean field control optimum.
See: The planner and the knowledge externality

## Quiz

Q: In the noiseless Lucas–Moll model the initial productivity distribution has bounded support. What happens in the long run?
- [ ] Growth converges to a positive rate set by the discount rate
- [x] Growth stops: nobody can exceed the initial best productivity
- [ ] The distribution develops a Pareto tail and grows on a BGP
- [ ] Growth accelerates as more agents search
E: Agents only copy existing productivities, so the supremum is fixed. A positive growth rate needs an initial Pareto tail, or noise or innovation.
See: Balanced growth paths and the Pareto tail

Q: On a noiseless BGP the Pareto tail index is $k = 2$ and the average meeting rate is $\bar\alpha = 0.04$ per year. What is the growth rate?
- [ ] 8% per year
- [ ] 4% per year
- [x] 2% per year
- [ ] 1% per year
E: $\gamma = \bar\alpha/k = 0.04/2$. A thicker tail (smaller $k$) means faster growth for the same search.
See: Balanced growth paths and the Pareto tail

Q: Why does the Lucas–Moll planner choose more search than agents do in equilibrium?
- [ ] Agents discount the future more heavily than the planner
- [ ] Search is congested, and the planner accounts for congestion
- [x] An agent's knowledge improves the sample others learn from, a benefit the agent does not receive
- [ ] The planner can create new ideas, while agents can only copy
E: The planner's marginal value has an extra term for being met by agents below you. Both use the same learning technology and the same $\rho$.
See: The planner and the knowledge externality
