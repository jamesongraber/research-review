---
title: Optimal for what?
subtitle: Adaptive therapy has a clean theorem about tumour dynamics and an unsettled argument about what to maximise
date: 2026-11-28
notes: [adaptive-therapy-origins, adaptive-therapy-control, tumour-containment-theory, adaptive-therapy-dynamic-programming, extinction-therapy-two-strikes, multidrug-adaptive-scheduling, adaptive-therapy-trials-evidence, pre-existing-resistance, stackelberg-evolutionary-games]
episode: adaptive-therapy
---

Here is a control problem in which the greedy policy is provably the worst one. You have a population of two types. You can kill one of them, at a bounded rate, and not the other. You lose when the total population first exceeds a threshold. The greedy move, which minimises the population right now, is to kill as hard as you can. In a broad class of models that is exactly the policy that loses first.

The population is a tumour, the type you can kill is the drug-sensitive cells, the one you can't is the resistant cells, and the greedy policy is the oncologist's default: the **maximum tolerated dose** (MTD), given until the disease progresses. The alternative, **adaptive therapy**, deliberately leaves sensitive cells alive so that they keep competing with the resistant ones. Gatenby and colleagues named it in 2009 with a slogan: treatment for stability, not for cure.

I want to argue that the dynamical half of this story is in good shape. There is a comparison theorem, its hypothesis is clear, and the counterintuitive conclusions follow from it honestly. The unsettled half, and the more interesting one for a mathematician, is the *objective*. Change the functional and the ranking of policies changes, on the same model. Most of the live disputes about adaptive therapy, including the sharpest critique of its one well-known trial, turn out to be disputes about which functional to optimise.

## One lever

Start with the toy model from [adaptive therapy as optimal control](#/note/adaptive-therapy-control). Sensitive and resistant populations $n_S, n_R$, total burden $n = n_S + n_R$, dose $u(t)\in[0,1]$ with $u=1$ the MTD:
$$
\dot n_S = n_S\big(r_S - \delta u - \beta n\big), \qquad \dot n_R = n_R\big(r_R - \beta n\big).
$$
This is competitive Lotka–Volterra in which both types feel the same crowding $\beta n$, and the drug adds a death rate only to the sensitive type. Alone, type $i$ has carrying capacity $K_i = r_i/\beta$; a **cost of resistance** would mean $r_R < r_S$.

Two identities say almost everything. Subtracting per-capita rates, the crowding cancels:
$$
\frac{d}{dt}\ln\frac{n_R}{n_S} = (r_R - r_S) + \delta u .
$$
The *composition* is driven by the dose alone: drug pushes toward resistance, and holidays push back only if resistance is costly. And the resistant cells never see the drug:
$$
\frac{d}{dt}\ln n_R = r_R - \beta n .
$$
The only lever on $n_R$ is the total burden, which in practice means how many sensitive cells you leave alive. If $\beta = 0$ there is no lever and adaptive therapy has no rationale. That is the one hypothesis you would most want to test, and it is about competition, not about a cost of resistance.

Now the greedy policy is easy to read. If $r_S - \delta < 0$, MTD sends $n_S\to 0$, so $n$ drops and $n_R$ grows at nearly its full rate $r_R$. Killing the sensitive cells frees their share of the carrying capacity for the resistant clone. Ecologists call this **competitive release**; it is the pesticide story, where spraying a field hands it to the resistant pests.

Why are resistant cells there at all? Because for large tumours they almost certainly pre-exist treatment. In the Luria–Delbrück picture of [pre-existing resistance](#/note/pre-existing-resistance), a tumour of $N$ cells has made about $N$ divisions, so with per-division mutation probability $\mu$ the chance of having no resistant cell is about $e^{-\mu N}$. A cubic centimetre of tumour is about $10^9$ cells. Treatment does not cause resistance; it reveals it.

## A bound every schedule obeys

Take the objective to be **time to failure**, $T(u) = \inf\{t : n(t) > n_{\mathrm{crit}}\}$, and suppose $n_{\mathrm{crit}} < K_R$. While the constraint holds, $\dot n_R \ge n_R(r_R - \beta n_{\mathrm{crit}})$ with a positive rate, and failure is certain once $n_R$ alone reaches $n_{\mathrm{crit}}$. So for every dosing policy,
$$
T \;\le\; \frac{1}{r_R - \beta n_{\mathrm{crit}}}\,\ln\frac{n_{\mathrm{crit}}}{n_R(0)} .
$$
The policy that nearly attains the bound is **containment**: let the tumour grow to $n_{\mathrm{crit}}$, then dose to hold $n\equiv n_{\mathrm{crit}}$, which requires
$$
u = \frac{n_S(r_S - \beta n_{\mathrm{crit}}) + n_R(r_R - \beta n_{\mathrm{crit}})}{\delta\, n_S}.
$$
This keeps the resistant cells growing at their slowest admissible rate, and it fails only when $n_S$ is so depleted that the required $u$ exceeds $1$. With made-up parameters ($r_S=0.3$, $r_R=0.2$, $\beta=10^{-3}$, $\delta=1$, $n_{\mathrm{crit}}=100$, starting from $(90,1)$), MTD fails at about $27$, a stop-at-half/resume-at-start on/off rule at about $34.5$, containment at about $45$, against a bound of about $46.1$.

Two things to notice. In this regime containment *slows* resistance but cannot stop it; holding the model tumour forever needs $n_{\mathrm{crit}} \ge K_R$ and $0 \le r_S - r_R \le \delta$, which means tolerating a large tumour. And in Pontryagin language, the Hamiltonian is linear in $u$, so optimal arcs are bang-bang or singular, and the state constraint adds boundary arcs $n\equiv n_{\mathrm{crit}}$. Containment is a boundary arc.

## From toy model to theorem

A bound for one model is not a theorem about tumours. The general statement is the comparison theorem of Viossat and Noble (2021), collected in [containment theorems](#/note/tumour-containment-theory). Their model is
$$
\dot S = g_s(S,R,C)\,S, \qquad \dot R = g_r(S,R)\,R,
$$
with the dose $C\le C_{\max}$, $g_s$ non-increasing in $C$, $g_r$ independent of $C$, and one hypothesis carrying everything:
$$
\partial_S g_r \le 0 .
$$
More sensitive cells, slower resistant growth. Ideal containment holds $N = S+R$ at its initial value $N_0$ as long as $S > 0$, and it maximises the time until $N$ exceeds any level $N^*\ge N_0$; ideal MTD is the *worst* policy for that criterion.

The proof is a first-touching argument that anyone who has proved a comparison principle will recognise. Take any dose path, with progression time $t_{\mathrm{alt}}$, so $N \le N_0$ before it. At a first time where $R_{\mathrm{cont}} = R$, containment has $S_{\mathrm{cont}} = N_0 - R \ge N - R = S$, hence $g_r(S_{\mathrm{cont}},R) \le g_r(S,R)$ and $\dot R_{\mathrm{cont}} \le \dot R$. So $R_{\mathrm{cont}}$ never crosses above $R$, and containment cannot progress before $R_{\mathrm{cont}}$ itself reaches $N_0$. No Hamiltonian appears anywhere.

Their Gompertz model makes the size of the gain explicit. With
$$
x = \frac{\ln(N_0/R_0)}{\ln(K/N_0)}, \qquad
\frac{t_{\mathrm{prog}}(\text{containment})}{t_{\mathrm{prog}}(\text{MTD})} = \frac{x}{\ln(1+x)},
$$
the growth constant cancels. The ratio is about $1.44$ at $x=1$, $1.82$ at $x=2$ and $2.79$ at $x=5$. Since $x$ grows with $N_0/K$ and with the rarity of resistance, containment pays most for a *large* tumour with *rare* resistance: crowding is exactly what suppresses the resistant clone. That is the opposite of clinical instinct, and it is a consequence of the theorem, not a slogan layered on top.

The theorem also corrects a common misconception. The original 2009 story leaned on a proliferative cost of resistance. The comparison argument needs none, and neither does the Hansen–Woods–Read analysis (2017, written for infections but mathematically the same). Strobl et al. (2021) find that a cost is dispensable near carrying capacity with rare resistance and that high turnover amplifies the benefit. What *does* limit containment is that sensitive cells also manufacture resistance by mutation. Hansen, Woods and Read balance suppression against mutational input and get a threshold resistant density, which with no fitness cost is
$$
R_{\mathrm{balance}} = \frac{\varepsilon\,(1-\delta P_{\max})}{\delta},
$$
where $\varepsilon$ is the fraction of sensitive progeny that become resistant, $\delta$ is here a competition coefficient, and $P_{\max}$ is the tolerated burden. Above it, keep the sensitive cells; below it, they are a net liability. Neither policy is a universal default.

## The feedback picture

For a reader who thinks in Hamilton–Jacobi equations, the most satisfying paper in this literature is Gluzman, Scott and Vladimirsky (2020), in [HJB on the simplex](#/note/adaptive-therapy-dynamic-programming). The state is a reduced simplex of a three-strategy tumour game, coordinates $(q,p)$ with $p$ the fraction of glycolytic cells that the drug $d\in[0,d_{\max}]$ targets. The process stops at recovery ($p$ small) or failure ($p$ near $1$), and the value function $V$ solves an exit-time equation
$$
\min_{d\in[0,d_{\max}]}\Big\{\nabla V\cdot\big(\dot q,\dot p\big) + d + \sigma\Big\} = 0,
\qquad V = 0 \text{ on recovery},\quad V = +\infty \text{ on failure}.
$$
The time penalty $\sigma>0$ is there because minimising drug alone has an infimum that is not attained. Since $d$ enters affinely, the minimiser is bang-bang: $d^* = d_{\max}$ exactly when $1 - V_p\,p(1-p) < 0$. From one starting state, MTD recovers in time $1.81$ at cost $5.45$; the optimal feedback takes $11.56$ at cost $2.25$.

The cautionary part is familiar. $V$ is not smooth; it has shocklines, and from a point on one of them two optimal trajectories have the same cost. Nearby, the Pontryagin system returns either of two locally optimal extremals depending on the initial guess, one strictly worse. Non-uniqueness of extremals is the shock structure of the value function. And a rigorous existence and uniqueness theory for this state-constrained exit-time problem with $+\infty$ data has not been written down.

Already here the objective starts to move. Wang, Scott and Vladimirsky (2024) make the dynamics stochastic and maximise $\mathbb P(J\le \bar s)$, the probability of success within a budget, instead of expected cost. The answer changes materially: from one state, success within budget rises from about 50 per cent under the deterministic optimum to 63.7 per cent. And Cunningham et al. (2020), minimising squared distance to a target equilibrium under a burden cap on the clinical prostate model, find a monotone increasing titration rather than any on/off cycle.

## What the clinic adds

The clinical anchor is Zhang et al. (2017), in metastatic castration-resistant prostate cancer with abiraterone, described in [adaptive-therapy origins](#/note/adaptive-therapy-origins). The rule was a thermostat on the biomarker PSA: stop when PSA falls below 50 per cent of baseline, restart when it returns to baseline. In the interim report median time to progression was not reached (stated as at least 27 months) at an average cumulative dose of 47 per cent of standard of care. The 2022 update compared 17 adaptive patients with 16 contemporaneous standard-of-care patients: median time to progression 33.5 versus 14.3 months, median overall survival 58.5 versus 31.3 months.

Those numbers need their caveats attached, as [the trial evidence note](#/note/adaptive-therapy-trials-evidence) insists. The comparison is not randomised. Entry required a prior PSA decline of at least 50 per cent, so the cohort was selected for responders. Baseline prognostic covariates were not reported, and a historical comparison with a treatment-naive phase III cohort is invalid. The first randomised test, ANZadapt (phase II, 84 patients, adaptive versus continuous abiraterone or enzalutamide), has not yet reported a result.

The model-side findings are more interesting and more fragile. A retrospective fit gave strongly asymmetric competition, sensitive cells suppressing resistant ones about six times more strongly than the reverse, against two to one assumed before the trial. Simulations then said the deployed trigger treated too deeply: stopping after a 20 per cent PSA decline would have done better, and waiting for an 80 per cent decline worse. Phan et al. (2024/2026), optimising the two thresholds by Bayesian optimisation on 32 fitted patients, put the optimum at "high-level tight control." Both point the same way as the theorem: less depletion of sensitive cells.

The trouble is that the coefficient carrying the conclusion was estimated globally, across patients, from the outcomes it is invoked to explain, using one scalar observable roughly proportional to total cell count. Which combinations of growth rates, competition coefficients and capacities are identifiable from a single PSA trajectory under on/off control is open. So is control under partial observation: every HJB policy above assumes the composition is known.

## Four functionals, one model

Now the critique that a control theorist should take most seriously. Mistry (2020) adds a survival layer: a hazard $h$ increasing in burden, and
$$
S(T) = \exp\Big(-\int_0^T h\big(N(t)\big)\,dt\Big).
$$
Containment holds $N$ high *on purpose*, to keep suppression strong. Time to threshold rewards exactly that; the cumulative hazard charges for every day of it. In the same two-type toy model, with $h(N) = 0.01\,N/N_0$ and illustrative parameters, an adaptive rule delays a $1.2N_0$ threshold from 29 to 42 time units, yet its cumulative hazard at $t=12$ is about five times larger ($0.10$ against $0.018$), because maximum dosing first drives the burden far below $N_0$.

This does not refute containment. It shows that the ranking of policies is a functional of the objective, and that time to progression is not obviously the patient's objective. Line up the literature and the pattern is stark:

| Objective | Who | What the optimum looks like |
|---|---|---|
| Time to progression | Viossat–Noble; Phan et al. | Containment; high, tight thresholds |
| Squared distance to an equilibrium, burden cap | Cunningham et al. | Monotone titration |
| Probability of success within a budget | Wang–Scott–Vladimirsky | Threshold-dependent feedback |
| Cumulative hazard | Mistry | Can favour continuous dosing |

Essentially one model class, four functionals, different optima. What is missing is comparative statics: no theorem says, for example, that containment is optimal for hazards convex in burden and not for concave ones.

The Stackelberg framing of [physician-as-leader games](#/note/stackelberg-evolutionary-games) sharpens the same point from another side. With a constant dose $m$ and the tumour at an eco-evolutionary equilibrium $\big(u^*(m), x^*(m,u^*(m))\big)$, the leader's first-order condition splits as
$$
\frac{d}{dm}Q = \underbrace{\Big[Q_m+Q_x\,\partial_m x^*\Big]}_{=0\text{ at Nash}}+\Big[Q_u+Q_x\,\partial_u x^*\Big]\frac{du^*}{dm}.
$$
The whole difference between an "ecologically enlightened" and an "evolutionarily enlightened" therapy is the second bracket: how much resistance the dose breeds, weighted by how much the objective cares. If the objective ignores the trait and the trait does not feed back on the burden, the two coincide. Again, the objective decides. (For a time-varying dose the follower is just a known ODE, so the "game" is optimal control; the game language earns its keep in the static setting.)

## The other end: extinction

There is a programme that pulls the other way. **Extinction therapy**, in [two strikes](#/note/extinction-therapy-two-strikes), tries to cure a small, damaged population: a first strike shrinks it, a second finishes it while demographic accident can bite. The objective changes type entirely, because an ODE never reaches zero; extinction is an event with a probability, and the natural object is a branching process. Patil, Ahmed, Viossat and Noble (2026) compute it with rescue theory, $P_E = \exp[-\pi_e\cdot(\text{expected rescue lineages})]$, and find that the best switch time is near the nadir, with erring late safer than erring early, and no cost of resistance required.

Containment wants the burden high; extinction wants it low. Nobody has written a single controlled stochastic problem, a density-dependent branching process or a large-deviations analysis of the controlled ODE, in which these are two regimes with a computed boundary in population size, turnover and Allee strength. Clinically that boundary is the decision that has to be made first, since a failed curative attempt can leave a resistant population too large to contain. The same is true with several drugs, where [multidrug scheduling](#/note/multidrug-adaptive-scheduling) has geometry (cycles, absorbing regions on the replicator simplex) but no solved feedback law over the $2^n$ choices with volume included.

## Where this leaves a mathematician

The slogan "kill less" is right for a reason you can state as a theorem: under $\partial_S g_r \le 0$, holding the burden maximises time to progression and MTD minimises it. That part is done, and it is honest about its hypothesis.

What is not done is everything that sits around the dynamics. Which functional? A comparative-statics theory across time to progression, survival, quality of life and probability of success. What do we observe? A partially observed control problem driven by one scalar biomarker, with an identifiability analysis for the parameters that carry the conclusions. What exists? Viscosity theory for exit-time HJB equations with infinite data, and controllable sets beyond two dimensions. And when is containment a boundary arc rather than a singular arc, low steady dosing, in the language of geometric control?

Each of these is a question about value functions, constraints and objectives, which is to say a question for the people who already think in Hamilton–Jacobi equations. The biology has supplied the dynamics. It has not yet decided what "optimal" means, and that is where the mathematics is still open.

## Go deeper

- [Adaptive therapy: competitive release and the first trial](#/note/adaptive-therapy-origins)
- [Adaptive therapy as optimal control](#/note/adaptive-therapy-control)
- [Containment theorems: when keeping sensitive cells alive wins](#/note/tumour-containment-theory)
- [Adaptive therapy by dynamic programming: HJB on the simplex](#/note/adaptive-therapy-dynamic-programming)
- [Extinction therapy and evolutionary rescue](#/note/extinction-therapy-two-strikes)
- [Multidrug adaptive therapy: cycles and entropy](#/note/multidrug-adaptive-scheduling)
- [Adaptive-therapy trial evidence and its critiques](#/note/adaptive-therapy-trials-evidence)
- [Pre-existing drug resistance (Luria–Delbrück)](#/note/pre-existing-resistance)
- [Stackelberg evolutionary games: physician as leader](#/note/stackelberg-evolutionary-games)
