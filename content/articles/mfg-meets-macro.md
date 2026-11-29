---
title: The economists got there first
subtitle: Heterogeneous-agent macro is a mean field game with its own words, and rational expectations is the forward-backward coupling I never thought to name
date: 2026-11-29
notes: [econ-vocabulary-for-mfg, bewley-huggett-aiyagari, master-equation-and-rational-expectations, infinite-horizon-vs-steady-state]
episode: mfg-meets-macro
---

I came into this week's episode with a picture I suspect many people in mean field games share: Lasry and Lions built a theory, and economists, eventually, started borrowing it. Nora took that picture apart in the first five minutes. Bewley (1986), Huggett (1993) and Aiyagari (1994) were solving stationary mean field games more than a decade before Lasry–Lions (2006–07). The loan went the other way, and when the mathematicians finally did hand something back, the master equation, one of the economists who had done the most to bring the machinery over called it the "monster equation".

The moment I keep replaying came later, in the section on aggregate shocks. Nora said, more or less, that the forward-backward structure I have worked with for years *is* rational expectations. I had always thought of the coupling as a mathematical feature of the system. Economists think of it as a behavioural assumption, and some of them now think it is the wrong one. This post puts on the page the equations we kept out of the episode, and then develops that one idea.

## One equation, two dialects

The household's problem, as an economist writes it:

$$
\rho V(a) = \max_c \{\, u(c) + V'(a)\,(y + ra - c) \,\}.
$$

The state $a$ is wealth (assets), the control $c$ is consumption, $y$ is income, $r$ the interest rate and $\rho$ the discount rate. To me this is a stationary discounted HJB with drift $y + ra - c$ and Hamiltonian $\max_c\{u(c) - cV'\} + (y + ra)V'$: the convex conjugate of $-u$, evaluated at $-V'$, plus a linear part. Where I would impose a growth condition at infinity, an economist imposes a **transversality condition**.

The deterministic ancestor is Ramsey–Cass–Koopmans: maximize $\int_0^\infty e^{-\rho t}u(c_t)\,dt$ subject to $\dot k = f(k) - \delta k - c$. With $u(c) = c^{1-\theta}/(1-\theta)$ its Euler equation, the Keynes–Ramsey rule, is

$$
\frac{\dot c}{c} = \frac{f'(k) - \delta - \rho}{\theta},
$$

and the steady state is a saddle in the $(k, c)$ plane. I'll use this rule below: consumption grows when the return on saving beats impatience and shrinks when it doesn't.

Nora's dictionary, condensed:

| Economics | MFG |
|---|---|
| Equilibrium | Fixed point of the best-response map (not a rest point) |
| Recursive competitive equilibrium | Solution of the MFG system |
| Policy function | Optimal feedback control |
| Law of motion of the distribution | Fokker–Planck (Kolmogorov forward) equation |
| Market clearing | Consistency condition on the mean field |
| Rational expectations | Beliefs about the flow of measures are correct |
| Idiosyncratic / aggregate shock | Individual / common noise |
| Representative agent | The distribution is a point mass |
| Borrowing limit | State constraint |
| Calibration | (no analogue; plays the role of well-posedness) |

The genealogy matters for how an economist will hear you. Aumann (1964) had markets with a continuum of traders, Schmeidler (1973) existence in nonatomic games, and Mas-Colell (1984) anonymous games, where payoffs depend on one's own action and the distribution of others' actions. In that lineage a mean field game is **the dynamic, stochastic-control version of nonatomic game theory**, and the competitive (Arrow–Debreu) equilibrium, a price vector clearing all markets given everyone's optimization, is its static, finite-agent ancestor.

## The Bewley–Huggett–Aiyagari system

The continuous-time formulation of Achdou, Han, Lasry, Lions and Moll (AHLLM, *Review of Economic Studies* 2022) takes income $z_j$, $j \in \{1, 2\}$, $z_1 < z_2$, switching at Poisson rates $\lambda_j$, and a borrowing limit $a \ge \underline a$. Writing $-j$ for the other state:

$$
\rho v_j(a) = \max_c \{u(c) + v_j'(a)(z_j + ra - c)\} + \lambda_j\,\big(v_{-j}(a) - v_j(a)\big),
$$
$$
0 = -\frac{d}{da}\big[s_j(a)\,g_j(a)\big] - \lambda_j g_j(a) + \lambda_{-j}\, g_{-j}(a),
$$

with $s_j(a) = z_j + ra - c_j(a)$ the optimal saving and $g_j$ the stationary wealth density of type $j$. The first line is the HJB, with the jump in income appearing as a nonlocal coupling between the two value functions. The second is the stationary Kolmogorov forward equation, a pure transport equation in $a$ with switching. Notice that there is **no diffusion in wealth**: all the randomness is in the income jumps. That fact produces the atom below.

Market clearing closes the fixed point, and it is the only place the two models differ.

- **Huggett** (endowment economy, a bond in zero net supply):
$$
\sum_j \int a\, g_j(a)\,da = 0.
$$
- **Aiyagari** (production economy, the asset is capital):
$$
K = \sum_j \int a\, g_j(a)\,da, \qquad r = F_K(K, L) - \delta, \qquad w = F_L(K, L).
$$

In both cases the coupling runs through a single number, the first moment of the wealth distribution. That is a low-dimensional coupling in the sense of the [Moll–Ryzhik note](#/note/moll-ryzhik-learning-mfg), and it will matter at the end.

## Why $r < \rho$

On the show Nora said the stationary interest rate sits strictly below the discount rate, and gave the reason in words: precautionary saving. Here is the shape of the argument.

Without risk the Keynes–Ramsey rule says $\dot c/c = (r - \rho)/\theta$. At $r = \rho$ consumption is flat and the household stands still; at $r > \rho$ it accumulates forever; at $r < \rho$ it decumulates to the borrowing limit. So in a world without risk, a stationary population needs $r = \rho$.

With uninsurable income risk, the textbook argument runs most cleanly in discrete time, with discount factor $\beta$ and gross return $1 + r$. Away from the constraint the Euler equation is $u'(c_t) = \beta(1+r)\,E_t\,u'(c_{t+1})$, and at the constraint it becomes an inequality, $u'(c_t) \ge \beta(1+r)\,E_t\,u'(c_{t+1})$. (With $\beta = e^{-\rho}$, the condition $\beta(1+r) \ge 1$ is the discrete-time version of $r \ge \rho$.) If $\beta(1 + r) \ge 1$, the process $u'(c_t)$ is a nonnegative supermartingale, so it converges almost surely. But as long as income keeps fluctuating, consumption has to keep responding to it, and marginal utility cannot settle at a positive finite value. The only way out is $u'(c_t) \to 0$, that is, $c_t \to \infty$ and wealth $a_t \to \infty$. I'm giving this as a sketch, not a proof: the "cannot settle" step needs conditions on the income process and on $u$.

The aggregate consequence is the one in the note: total asset supply diverges as $r \uparrow \rho$, so no stationary distribution exists at $r \ge \rho$, and the equilibrium must have $r < \rho$. On air I put it as a question about whether the Fokker–Planck equation has an invariant probability measure, and Nora called it loss of tightness. That is our gloss, not the economists' phrasing, but I think it is the right way for a PDE person to remember it: above the threshold, mass escapes to $a = +\infty$.

## The wall, precisely

The borrowing limit is a **state constraint**, not a Neumann or reflecting condition. The HJB holds in the constrained viscosity sense, which in this model reduces to

$$
v_j'(\underline a) \ge u'(z_j + r\underline a).
$$

Since optimal consumption satisfies $u'(c_j) = v_j'$, this says $c_j(\underline a) \le z_j + r\underline a$, i.e. $s_j(\underline a) \ge 0$: the drift never points out of the domain. Nora's reading on air, that at the wall a marginal dollar of wealth is worth at least the pleasure of spending that dollar now, is this inequality with $u'$ read as marginal pleasure.

Low-income households dissave, reach $\underline a$ in finite time, and stay until income switches. One honest caveat on the phrase "dissave at a positive rate". The time to reach the wall from $a$ is

$$
\tau(a) = \int_{\underline a}^{a} \frac{db}{|s_1(b)|},
$$

and what finite-time arrival actually requires is that this integral converge. If $|s_1|$ tended to zero fast enough at the wall, households would approach it forever without reaching it, and there would be no atom.

Given finite-time arrival, the atom is bookkeeping. Let $\mu$ be the mass of low-income households sitting exactly at $\underline a$. It is fed by the flux of low-income households arriving at the wall and drained at rate $\lambda_1$ as their income switches up (a high-income household at the wall saves, $s_2(\underline a) \ge 0$, and leaves). In a steady state inflow equals outflow:

$$
\lambda_1\,\mu = \lim_{a \downarrow \underline a}\big(-s_1(a)\,g_1(a)\big).
$$

The right side is positive whenever low-income households actually arrive, so $\mu > 0$. A nondegenerate diffusion in wealth would smear this out; a pure transport equation with an absorbing-until-switch boundary cannot. These are the hand-to-mouth households, the ones who spend an unexpected cheque at once.

## An infinite horizon is not a steady state

This was the section where Nora corrected a conjecture I would have made myself. The infinite-horizon discounted MFG is an **initial-value problem**: Fokker–Planck forward from a given $m_0$, and the HJB with boundedness at infinity instead of a terminal condition. The cleanest way to see why it is better behaved than the stationary problem is to run the Lasry–Lions computation both ways.

Take rewards maximized, $H$ convex in $\nabla u$, and $F$ monotone in the sense $\int (F(m_1) - F(m_2))\,d(m_1 - m_2) \le 0$. For two solutions of the stationary system

$$
\rho u_i = H(x, \nabla u_i) + F(x, m_i) + \nu\Delta u_i, \qquad 0 = -\operatorname{div}\big(H_p(x,\nabla u_i)\,m_i\big) + \nu\Delta m_i,
$$

subtract the HJBs, integrate against $m_1 - m_2$, and use the Fokker–Planck equations against $u_1 - u_2$. You get

$$
\rho\!\int (u_1 - u_2)\,d(m_1 - m_2) = -\!\int\! B_1\,dm_1 - \!\int\! B_2\,dm_2 + \!\int\!\big(F(m_1) - F(m_2)\big)\,d(m_1 - m_2),
$$

where $B_1 = H(\nabla u_2) - H(\nabla u_1) - H_p(\nabla u_1)\cdot(\nabla u_2 - \nabla u_1) \ge 0$ and symmetrically $B_2 \ge 0$. The right side is a sum of three nonpositive terms. In the ergodic case the left side is zero (the constant in $u$ pairs with $\int d(m_1 - m_2) = 0$), so all three vanish and you get uniqueness. With $\rho > 0$ the left side has no sign, and all you learn is $\int(u_1 - u_2)\,d(m_1 - m_2) \le 0$. The $\rho u$ term has no partner in the stationary Fokker–Planck equation. Monotone discounted stationary MFGs can indeed have several solutions.

Now the time-dependent problem $-\partial_t u + \rho u = H + F + \nu\Delta u$ with the same $m_0$. The weight $e^{-\rho t}$ absorbs the discount:

$$
\frac{d}{dt}\Big[e^{-\rho t}\!\int (u_1 - u_2)\,d(m_1 - m_2)\Big] = e^{-\rho t}\Big[\int B_1\,dm_1 + \int B_2\,dm_2 - \int (F(m_1) - F(m_2))\,d(m_1 - m_2)\Big] \ge 0.
$$

The bracket on the left is $0$ at $t = 0$, because the initial data agree, and tends to $0$ as $t \to \infty$, because $u$ is bounded. A nonnegative derivative between two zeros vanishes, so every term does, and the solution is unique. Two different steady states $\bar m_1 \neq \bar m_2$ have different initial data, so there is no contradiction: each is the unique trajectory that starts on it.

Economically, a unique IVP with several steady states means the long-run limit, when there is one, depends on $m_0$: basins of attraction, path dependence, hysteresis. That is the architecture of poverty and development traps (Azariadis–Drazen, Matsuyama), surviving the hypothesis that usually kills multiplicity. And it means the economist's habit of imposing stationarity is a choice of initial condition, which a growth or development modeler, of all people, has no reason to make.

## Aggregate shocks and the monster

With an aggregate shock $Z_t$, the distribution $m_t$ becomes random, prices are functionals of it, and under rational expectations the value function lives on

$$
(x, Z, m) \in \mathbb R^n \times \mathcal Z \times \mathcal P(\mathbb R^n).
$$

The resulting Bellman equation, with derivatives in the measure argument, is the master equation of Cardaliaguet–Delarue–Lasry–Lions. Moll, "The Trouble with Rational Expectations in Heterogeneous Agent Models: A Challenge for Macroeconomics" (*Economic Journal* 2026), calls it the monster equation and argues that real households cannot be solving it when frontier numerical methods struggle to.

Krusell–Smith (1998) had sidestepped it by letting households forecast with a few moments. In its simplest form, with aggregate capital $K$ and aggregate state $Z$,

$$
\log K_{t+1} = \beta_0(Z_t) + \beta_1(Z_t)\,\log K_t,
$$

with the coefficients iterated until the rule households believe is the rule the simulated economy produces. The fit was very good, "approximate aggregation". In MFG terms, it replaces $m$ by its first moment in the agents' state: a finite-dimensional closure of the master equation, found self-consistently. The other standard escapes, linearizing in the aggregate state or studying one unanticipated "MIT shock" after which the path is deterministic, avoid the monster by giving up exactly the aggregate nonlinearities that matter in, say, a financial crisis.

Moll's three criteria for a replacement are computational tractability, consistency with evidence (survey expectations, for instance), and some immunity to the Lucas critique, meaning beliefs must respond when the environment changes. His candidate directions are temporary equilibrium, survey expectations, least-squares learning and reinforcement learning.

## The argument: rational expectations is the backward equation

Here is the thread I want to pull further than we could on air.

In a mean field game the HJB runs backward in time and takes the entire future flow $(m_s)_{s \ge t}$ as given. The Fokker–Planck equation runs forward and generates that flow. The fixed point requires the flow the agents used to be the flow they produce. Strip away the PDE language and that is Muth's (1961) definition: beliefs coincide with the model's own predictions. Every standard MFG is a rational-expectations model, and the assumption sits in the backward equation's knowledge of the future measure.

Once I saw it that way, Moll's critique stopped looking like a complaint about numerics. The cost of rational expectations is the dimension of the object agents must forecast:

- **No aggregate risk.** The future is deterministic, so agents forecast a path of prices, $r(t)$, a function of time. In the stationary case they forecast a single number. Rational expectations is cheap, and this is the case economists absorbed.
- **Aggregate risk.** Agents must forecast a random measure, so their state includes $\mathcal P(\mathbb R^n)$. Rational expectations is now the monster.

But in the Huggett and Aiyagari models, prices depend on $m$ only through a few functionals, $p = P^*(m) \in \mathbb R^\ell$. Agents don't care about $m$; they care about $p$. That is what makes a Krusell–Smith rule natural in the first place (today's prices are exact functions of today's $K$; the approximation is only in forecasting tomorrow's $K$), and it is why the learning alternatives look tractable: a belief about $p$ lives in $\mathbb R^\ell$, and the infinite-dimensional part only has to be contracted, not forecast.

So the mathematical question an economist would actually thank us for is not "how do we solve the master equation faster". It is: replace the backward equation's correct knowledge of the future by a belief that is updated from what agents observe, and ask what the forward equation does. Given the IVP section above, the right version of that question has no steady state in it. Let $(u^*, m^*)$ be the unique rational-expectations trajectory from $m_0$ and $(m^L_t, \hat p_t)$ the learning trajectory from the same $m_0$. Does $\hat p_t - p^*_t \to 0$? That splits into a **turnpike** question (does $m^*_t$ converge at all?) and a **shadowing** question (does the learning path track the rational one?), and only the first is about the rational-expectations solution. Marcet and Sargent called the second "learning to be rational". That is next episode's territory, and I'm looking forward to it.

## In this episode

- **Cold open.** Three economists solving stationary mean field games before the name existed, and the master equation returned to sender as the "monster equation".
- **Two words for one fixed point.** Equilibrium as a fixed point rather than a rest point, Arrow–Debreu prices as the ancestor of the mean field, the nonatomic-games genealogy (Aumann, Schmeidler, Mas-Colell), the HJB in the economist's dialect, and calibration as the thing with no PDE analogue.
- **A continuum of worried savers.** From one representative agent to Bewley–Huggett–Aiyagari: identical at birth, different luck, no insurance, one safe asset; Huggett's bond versus Aiyagari's capital; and why precautionary saving pushes the interest rate below the discount rate.
- **The wall at the borrowing limit.** A state constraint, not a reflecting wall; the atom of hand-to-mouth households; AHLLM joining the literatures; and why the stationary case is no longer cited.
- **A steady state is a choice.** Individual mobility with aggregate constancy, why economists compute steady states, and why an infinite horizon is an initial-value problem: unique under monotonicity, while the steady states are not.
- **When the whole economy shakes.** Common noise makes the distribution a state variable; rational expectations hidden in every MFG; Krusell–Smith's approximate aggregation; linearization and MIT shocks.
- **The monster equation.** Moll's critique, the Lucas critique, three criteria for a replacement, and where MFG stands in economics as of 2026.
- **Wrap-up.** One idea to keep, three wrong turns, and the turnpike and shadowing questions.

## Further reading

- [Economics vocabulary for MFG researchers](#/note/econ-vocabulary-for-mfg): equilibrium as fixed point, welfare theorems, nonatomic games, and the translation table.
- [Bewley–Huggett–Aiyagari: stationary MFG in macroeconomics](#/note/bewley-huggett-aiyagari): the AHLLM system, market clearing, $r < \rho$, the state constraint and the atom.
- [Aggregate risk, the master equation, and Moll's critique of rational expectations](#/note/master-equation-and-rational-expectations): common noise, Krusell–Smith, and the monster equation.
- [Infinite horizon is not stationary: steady states, turnpikes and shadowing](#/note/infinite-horizon-vs-steady-state): the IVP, multiplicity, hysteresis, and the learning question restated.
- [Discounted stationary MFG](#/note/discounted-stationary-mfg): the Lasry–Lions computation with a discount, in full.
- [MFG without rational expectations](#/note/moll-ryzhik-learning-mfg): low-dimensional coupling and the simplest learning system.
- Achdou, Han, Lasry, Lions and Moll, "Income and wealth distribution in macroeconomics: a continuous-time approach", *Review of Economic Studies* (2022).
- Moll, "The Trouble with Rational Expectations in Heterogeneous Agent Models: A Challenge for Macroeconomics", *Economic Journal* (2026); arXiv 2508.20571.
- Krusell and Smith, "Income and wealth heterogeneity in the macroeconomy", *Journal of Political Economy* (1998).
