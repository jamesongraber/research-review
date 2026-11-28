---
title: Optimal for what?
subtitle: Notes from the adaptive-therapy episode. The theorem is clean, the clinical evidence is thin, and the real argument is about the objective
date: 2026-11-28
notes: [adaptive-therapy-origins, adaptive-therapy-control, tumour-containment-theory, adaptive-therapy-dynamic-programming, extinction-therapy-two-strikes, multidrug-adaptive-scheduling, adaptive-therapy-trials-evidence, pre-existing-resistance, stackelberg-evolutionary-games]
episode: adaptive-therapy
---

Nora opened this week's episode with a farmer who sprays his field, kills nearly every pest, and hands the field to the few resistant ones. Swap the field for a tumour and the spray for a cancer drug, and you arrive at a sentence that sounds like malpractice: for some tumours, part of the doctor's job is to keep cancer cells alive. I came in expecting the usual shape of a story like that, a clever idea, a promising trial, a call for more research. What I didn't expect was the detail she saved for the cold open. The first trial built on the idea already used about half the standard amount of drug. When the same group later refitted their model to the trial's own patients, the model said they had *still* treated too hard.

That detail is why I wanted to do the episode. As mathematics it is a control problem in which the greedy policy is provably the worst one. You can kill one of two populations, at a bounded rate, and not the other; you lose when the total first exceeds a threshold. The greedy move is to kill as hard as you can, and in a broad class of models that is exactly the policy that loses first.

The population is a tumour, the type you can kill is the drug-sensitive cells, the one you can't is the resistant cells, and the greedy policy is the oncologist's default: the **maximum tolerated dose** (MTD), given until the disease progresses. **Adaptive therapy** deliberately leaves sensitive cells alive so that they keep competing with the resistant ones. Gatenby and colleagues named it in 2009 with a slogan: treatment for stability, not for cure.

By the end of the recording I had changed my mind about where the interesting part is. The dynamical half of the story is in good shape: there is a comparison theorem, its hypothesis is clear, and the counterintuitive conclusions follow from it honestly. The unsettled half is the *objective*. Change the functional and the ranking of policies changes, on the same model. Most of the live disputes about adaptive therapy, including the sharpest critique of its one well-known trial, turn out to be disputes about which functional to optimise. That's the argument of this post.

## One lever

On air we kept this chapter in words: two kinds of cells share one crowded space, the drug touches only the sensitive kind, and so the resistant cells' only brake is their sensitive neighbours. Here is the toy model behind that picture, from [adaptive therapy as optimal control](#/note/adaptive-therapy-control). Sensitive and resistant populations $n_S, n_R$, total burden $n = n_S + n_R$, dose $u(t)\in[0,1]$ with $u=1$ the MTD:
$$
\dot n_S = n_S\big(r_S - \delta u - \beta n\big), \qquad \dot n_R = n_R\big(r_R - \beta n\big).
$$
Competitive Lotka–Volterra in which both types feel the same crowding $\beta n$, and the drug adds a death rate only to the sensitive type. Alone, type $i$ has carrying capacity $K_i = r_i/\beta$; a **cost of resistance** would mean $r_R < r_S$.

Two identities say almost everything, and they are the precise form of "the only brake". Subtracting per-capita rates, the crowding cancels:
$$
\frac{d}{dt}\ln\frac{n_R}{n_S} = (r_R - r_S) + \delta u ,
\qquad
\frac{d}{dt}\ln n_R = r_R - \beta n .
$$
The composition is driven by the dose alone, and the resistant cells never see the drug. The only lever on $n_R$ is the total burden, which in practice means how many sensitive cells you leave alive. If $\beta = 0$ there is no lever and adaptive therapy has no rationale. That is the hypothesis you would most want to test, and it is about competition, not about a cost of resistance.

The greedy policy is now easy to read. If $r_S - \delta < 0$, MTD sends $n_S\to 0$, so $n$ drops and $n_R$ grows at nearly its full rate $r_R$. Ecologists call this **competitive release**: spray a field and the resistant pests inherit it.

Why are resistant cells there at all? In the Luria–Delbrück picture of [pre-existing resistance](#/note/pre-existing-resistance), a tumour of $N$ cells has made about $N$ divisions, so with per-division mutation probability $\mu$ the chance of having no resistant cell is about $e^{-\mu N}$, and a cubic centimetre of tumour is about $10^9$ cells. Treatment does not cause resistance; it reveals it.

## A bound every schedule obeys

Take the objective to be **time to failure**, $T(u) = \inf\{t : n(t) > n_{\mathrm{crit}}\}$, with $n_{\mathrm{crit}} < K_R$. While the constraint holds, $\dot n_R \ge n_R(r_R - \beta n_{\mathrm{crit}})$ with a positive rate, and failure is certain once $n_R$ alone reaches $n_{\mathrm{crit}}$. So for every dosing policy,
$$
T \;\le\; \frac{1}{r_R - \beta n_{\mathrm{crit}}}\,\ln\frac{n_{\mathrm{crit}}}{n_R(0)} .
$$
The policy that nearly attains it is **containment**: let the tumour grow to $n_{\mathrm{crit}}$, then dose to hold $n\equiv n_{\mathrm{crit}}$, which requires
$$
u = \frac{n_S(r_S - \beta n_{\mathrm{crit}}) + n_R(r_R - \beta n_{\mathrm{crit}})}{\delta\, n_S}.
$$
It fails only when $n_S$ is so depleted that the required $u$ exceeds $1$. On the show Nora summarised the illustrative example as "maximum dose gets a bit over half of the best possible time, containment gets within a whisker of the limit". Here it is, with made-up parameters ($r_S=0.3$, $r_R=0.2$, $\beta=10^{-3}$, $\delta=1$, $n_{\mathrm{crit}}=100$, starting from $(90,1)$):

| Policy | Time to failure |
|---|---|
| MTD | about $27$ |
| On/off (stop at half, resume at start) | about $34.5$ |
| Containment | about $45$ |
| Upper bound, any policy | about $46.1$ |

In this regime containment *slows* resistance but cannot stop it; holding the model tumour forever needs $n_{\mathrm{crit}} \ge K_R$ and $0 \le r_S - r_R \le \delta$, which means tolerating a large tumour. In Pontryagin language the Hamiltonian is linear in $u$, so optimal arcs are bang-bang or singular, and the state constraint adds boundary arcs $n\equiv n_{\mathrm{crit}}$. Containment is a boundary arc.

## What "every schedule" meant on air

On air Nora stated the theorem in words: under one hypothesis, that more sensitive cells never make resistant cells grow faster, holding the tumour at a steady size beats every other dosing schedule at delaying progression, and maximum dose is the worst. That's true, but the precise statement has more fine print than a conversation can carry, so here it is. The theorem is Viossat and Noble (2021), collected in [containment theorems](#/note/tumour-containment-theory). Their model is
$$
\dot S = g_s(S,R,C)\,S, \qquad \dot R = g_r(S,R)\,R,
$$
with dose $C\le C_{\max}$, $g_s$ non-increasing in $C$, and $g_r$ independent of $C$, so resistance is *complete*. One hypothesis carries everything:
$$
\partial_S g_r \le 0 .
$$
The policies compared are idealised. **Ideal containment** holds $N = S+R$ at its initial value $N_0$ as long as $S > 0$; **ideal MTD** sets $S = 0$ instantly. Progression is the first time $N$ exceeds $N_0$, or more generally a level $N^*\ge N_0$. The result: ideal containment maximises the time to progression, and ideal MTD is the worst policy *for that criterion*. Three caveats we skipped on air. The basic model has no mutation from sensitive to resistant; Alvarez and Viossat (2024) later allowed it, by comparing tumour sizes as functions of the resistant population rather than of time. In the Gompertz version the containment dose blows up as $S \to 0$, so ideal containment is infeasible near the end, exactly as in the boundary-arc picture. And "worst" and "best" are relative to time to progression, which is the hinge of everything below.

The proof is a first-touching argument that anyone who has proved a comparison principle will recognise, as I said on the show; Nora told it as a race between two copies of the same tumour. Take any dose path, with progression time $t_{\mathrm{alt}}$, so $N \le N_0$ before it. At a first time where $R_{\mathrm{cont}} = R$, containment has $S_{\mathrm{cont}} = N_0 - R \ge N - R = S$, hence $g_r(S_{\mathrm{cont}},R) \le g_r(S,R)$ and $\dot R_{\mathrm{cont}} \le \dot R$. So $R_{\mathrm{cont}}$ never crosses above $R$, and containment cannot progress before $R_{\mathrm{cont}}$ itself reaches $N_0$. No Hamiltonian appears anywhere.

The Gompertz model makes the gain explicit. With
$$
x = \frac{\ln(N_0/R_0)}{\ln(K/N_0)}, \qquad
\frac{t_{\mathrm{prog}}(\text{containment})}{t_{\mathrm{prog}}(\text{MTD})} = \frac{x}{\ln(1+x)},
$$
the growth constant cancels. The ratio is about $1.44$ at $x=1$, $1.82$ at $x=2$ and $2.79$ at $x=5$; those are the "nearly one and a half times" and "nearly three times" Nora quoted on air. Since $x$ grows with $N_0/K$ and with the rarity of resistance, containment pays most for a *large* tumour with *rare* resistance. That is backwards from clinical instinct, and it follows from the theorem: crowding is what suppresses the resistant clone.

The theorem also corrects a common misconception. The 2009 story leaned on a proliferative cost of resistance. The comparison argument needs none, and neither does the Hansen–Woods–Read analysis (2017, written for infections but mathematically the same). What *does* limit containment is that sensitive cells also manufacture resistance by mutation. Balancing suppression against mutational input gives, with no fitness cost, a threshold resistant density
$$
R_{\mathrm{balance}} = \frac{\varepsilon\,(1-\delta P_{\max})}{\delta},
$$
where $\varepsilon$ is the fraction of sensitive progeny that become resistant, $\delta$ is here a competition coefficient, and $P_{\max}$ the tolerated burden. Above it, keep the sensitive cells; below it, they are a net liability. Neither policy is a universal default.

## The feedback picture

This was the part of the conversation where I felt most at home. On air Nora described the value function as a map: each point is a state of the tumour, the height is the price of best play from there (drug plus a charge for time), recovery is sea level and failure is a cliff of infinite height. For the time-to-failure problem of the previous sections, the analogous map would read as the time you have left under best play. Here is the equation the map solves. Gluzman, Scott and Vladimirsky (2020), in [HJB on the simplex](#/note/adaptive-therapy-dynamic-programming), work on a reduced simplex of a three-strategy tumour game, with $p$ the fraction of glycolytic cells that the drug $d\in[0,d_{\max}]$ targets. The process stops at recovery ($p$ small) or failure ($p$ near $1$), and the value function solves
$$
\min_{d\in[0,d_{\max}]}\Big\{\nabla V\cdot\big(\dot q,\dot p\big) + d + \sigma\Big\} = 0,
\qquad V = 0 \text{ on recovery},\quad V = +\infty \text{ on failure}.
$$
The time penalty $\sigma>0$ is there because minimising drug alone has an infimum that is not attained. Since $d$ enters affinely, the feedback is bang-bang: $d^* = d_{\max}$ exactly when $1 - V_p\,p(1-p) < 0$. From one starting state, MTD recovers in time $1.81$ at cost $5.45$; the optimal feedback takes $11.56$ at cost $2.25$, which is the "about six times as long, at less than half the cost" of the episode.

$V$ has shocklines, and near them the Pontryagin system returns either of two locally optimal extremals depending on the initial guess, one strictly worse. Non-uniqueness of extremals is the shock structure of the value function, as any viscosity-solutions person would predict. And existence and uniqueness for this state-constrained exit-time problem with $+\infty$ data has not been written down.

Already here the objective starts to move. Wang, Scott and Vladimirsky (2024) make the dynamics stochastic and maximise the probability of success within a budget: from one state, that rises from about 50 per cent under the deterministic optimum to 63.7 per cent. Cunningham et al. (2020), minimising squared distance to a target equilibrium under a burden cap on the clinical prostate model, find a monotone increasing titration rather than any on/off cycle. On 10,000 virtual patients, MTD breached the cap in all of them, the trial's on/off rule in 88.61 per cent, and the best titration rule in 34.45 per cent.

## What the clinic adds, with its caveats attached

The clinical anchor is Zhang et al. (2017), in metastatic castration-resistant prostate cancer with abiraterone, described in [adaptive-therapy origins](#/note/adaptive-therapy-origins). The rule was a thermostat on the biomarker PSA: stop when PSA falls below 50 per cent of baseline, restart when it returns to baseline. In the interim report median time to progression was not reached (stated as at least 27 months) at an average cumulative dose of 47 per cent of standard of care. The 2022 update compared 17 adaptive patients with 16 contemporaneous patients who had also responded and then continued standard dosing: median time to progression 33.5 versus 14.3 months, median overall survival 58.5 versus 31.3 months.

On the show we tried not to quote those numbers alone. As [the trial evidence note](#/note/adaptive-therapy-trials-evidence) insists:

- The comparison is **not randomised**.
- Entry required a prior PSA decline of at least 50 per cent, so the cohort was **selected for responders**.
- Baseline prognostic covariates were **not reported** for either group, so no adjustment is possible, and a historical comparison with a treatment-naive phase III cohort is invalid. Mistry's conclusion is that evidence of superiority over continuous therapy does not yet exist.
- The first randomised test, **ANZadapt** (phase II, 84 patients, adaptive versus continuous abiraterone or enzalutamide, started November 2022), has **not reported a result**.
- An adaptive trial in metastatic thyroid cancer was **suspended**, partly because a patient became symptomatic and the biomarker proved unreliable at high burden, which is the regime containment deliberately puts you in.

One simplification of ours to flag. On air Nora said PSA "roughly tracks the number of tumour cells." In the models that is an assumption, $P \approx (\lambda/\Xi)\sum_i x_i$, and it is the *only* observable. Everything below that is fitted to patients is fitted through that one scalar.

The model-side findings are more interesting and more fragile. A retrospective fit gave strongly asymmetric competition, sensitive cells suppressing resistant ones about six times more strongly than the reverse, against two to one assumed before the trial. Simulations then said the deployed trigger treated too deeply: stopping after a 20 per cent PSA decline would have done better, waiting for an 80 per cent decline worse. Phan et al. (2024/2026), optimising the two thresholds by Bayesian optimisation on 32 fitted patients, put the optimum at the corner $(0.9, 0.9)$, "high-level tight control." Both point the same way as the theorem.

But the coefficient carrying the conclusion was estimated globally, across patients, from the outcomes it is invoked to explain. The *eLife* referees objected to exactly that, and the authors agreed the ratio probably varies between patients. Patient-level prediction exists (a prostate model calibrated on 70 patients reports about 89 per cent cross-validated accuracy predicting resistance), but prediction is not a randomised comparison. Which parameters are identifiable from one PSA trajectory under on/off control is open. So is control under partial observation: every HJB policy above assumes the composition is known.

## Four functionals, one model

This is the thread I think is the real takeaway. It got the episode's last chapter, "Optimal for whom", and I want to push it further here. Mistry (2020) adds a survival layer: a hazard $h$ increasing in burden, and
$$
S(T) = \exp\Big(-\int_0^T h\big(N(t)\big)\,dt\Big).
$$
Containment holds $N$ high *on purpose*. Time to threshold rewards that; the cumulative hazard charges for every day of it. In the same two-type toy model, with $h(N) = 0.01\,N/N_0$ and illustrative parameters, an adaptive rule delays a $1.2N_0$ threshold from 29 to 42 time units, yet its cumulative hazard at $t=12$ is about five times larger ($0.10$ against $0.018$), because maximum dosing first drives the burden far below $N_0$.

That doesn't refute containment. It shows that the ranking of policies is a functional of the objective, and that time to progression is not obviously the patient's objective. Line up the literature:

| Objective | Who | What the optimum looks like |
|---|---|---|
| Time to progression | Viossat–Noble; Phan et al. | Containment; high, tight thresholds |
| Squared distance to an equilibrium, burden cap | Cunningham et al. | Monotone titration |
| Probability of success within a budget | Wang–Scott–Vladimirsky | Threshold-dependent feedback |
| Cumulative hazard | Mistry | Can favour continuous dosing |

Essentially one model class, four functionals, different optima. What's missing is comparative statics: no theorem says, for instance, that containment is optimal for hazards convex in burden and not for concave ones. To me this is the most natural question in the whole area for someone who works with value functions, because it is a question about how the optimal policy depends on the running cost, with the dynamics held fixed.

The Stackelberg framing of [physician-as-leader games](#/note/stackelberg-evolutionary-games) arrives at the same point. I was suspicious of it on air: for a time-varying dose the follower is a known ODE, so the "game" is optimal control. The static version earns the language. With a constant dose $m$ and the tumour at an eco-evolutionary equilibrium $\big(u^*(m), x^*(m,u^*(m))\big)$, the leader's first-order condition splits as
$$
\frac{d}{dm}Q = \underbrace{\Big[Q_m+Q_x\,\partial_m x^*\Big]}_{=0\text{ at Nash}}+\Big[Q_u+Q_x\,\partial_u x^*\Big]\frac{du^*}{dm}.
$$
The whole difference between a Nash and a Stackelberg therapy is the second bracket: how much resistance the dose breeds, weighted by how much the objective cares. If the objective ignores the trait and the trait does not feed back on the burden, the two coincide. Again, the objective decides.

## The other end: extinction

**Extinction therapy**, in [two strikes](#/note/extinction-therapy-two-strikes), pulls the other way: a first strike shrinks the population, a second finishes it while demographic accident can bite. The objective changes type, because an ODE never reaches zero; extinction is an event with a probability. Patil, Ahmed, Viossat and Noble (2026) compute it with rescue theory, $P_E = \exp[-\pi_e\cdot(\text{expected rescue lineages})]$, and find that the best switch is near the nadir, with erring late safer than erring early, and no cost of resistance required.

Containment wants the burden high; extinction wants it low. Nobody has written the single controlled stochastic problem in which these are two regimes with a computed boundary in population size, turnover and Allee strength. Clinically that boundary is the decision that comes first, since a failed curative attempt can leave a resistant population too large to contain. With several drugs, [multidrug scheduling](#/note/multidrug-adaptive-scheduling) has geometry (cycles and absorbing regions on the replicator simplex) but no solved feedback law over the $2^n$ choices with volume included.

## Where this leaves me

"Kill less" is right for a reason you can state as a theorem: under $\partial_S g_r \le 0$, holding the burden maximises time to progression and MTD minimises it. That part is done, and it is honest about its hypothesis. Whether it helps patients is not settled: one small, non-randomised, responder-selected cohort, a key coefficient fitted after the fact, and a randomised trial that hasn't reported.

What's open is everything around the dynamics. Which functional, and how does the optimal policy move as it changes? What can one scalar biomarker identify? Is the exit-time HJB with infinite data well posed? When is containment a boundary arc rather than a singular arc of low steady dosing? These are questions about value functions, constraints and objectives. The biology has supplied the dynamics. It has not yet decided what "optimal" means.

## In this episode

- **Cold open.** A farmer sprays a field and hands it to the resistant pests, and the trial that gave half the usual drug and, by its own model, still treated too hard.
- **The field after the spraying.** Tumours as evolving populations, Luria and Delbrück's jackpots and why resistance is there before treatment, competitive release, and how Gatenby and colleagues brought the idea into oncology in 2009.
- **The only brake.** The drug can't touch resistant cells, so their only brake is their sensitive neighbours; the limit every schedule obeys, the Viossat–Noble theorem told as a race, why big tumours with rare resistance gain most, and the catch that sensitive cells also make resistant ones.
- **The doctor moves first.** The physician as a Stackelberg leader against an evolving opponent, the value function as a map of what is left to play for, its creases, and the rising-dose schedule computed for the trial's own model.
- **Two strikes.** Extinction therapy by analogy with how species die out, why extinction is a probability, switching near the low point and erring late, and the open problem of contain versus extinguish.
- **What the trials show.** The prostate pilot and its update, read with the non-randomised, responder-selected design, the after-the-fact fit, the unreported randomised trial and the suspended thyroid trial kept in view.
- **Optimal for whom.** Accumulated risk versus time to progression, four goals with four different answers, and control when all you see is one number in the blood.
- **Wrap-up.** The one idea to keep, and the open question of what "optimal" should mean.

## Further reading

- [Adaptive therapy: competitive release and the first trial](#/note/adaptive-therapy-origins): the 2009 idea and the prostate pilot.
- [Adaptive therapy as optimal control](#/note/adaptive-therapy-control): the toy model, the bound, Pontryagin.
- [Containment theorems: when keeping sensitive cells alive wins](#/note/tumour-containment-theory): Viossat–Noble and Hansen–Woods–Read.
- [Adaptive therapy by dynamic programming: HJB on the simplex](#/note/adaptive-therapy-dynamic-programming): the exit-time HJB and its shocklines.
- [Extinction therapy and evolutionary rescue](#/note/extinction-therapy-two-strikes): two strikes and when to switch.
- [Multidrug adaptive therapy: cycles and entropy](#/note/multidrug-adaptive-scheduling): schedules with several drugs.
- [Adaptive-therapy trial evidence and its critiques](#/note/adaptive-therapy-trials-evidence): what the trials report and what is not yet established.
- [Pre-existing drug resistance (Luria–Delbrück)](#/note/pre-existing-resistance): why resistance predates treatment.
- [Stackelberg evolutionary games: physician as leader](#/note/stackelberg-evolutionary-games): what the leader–follower game adds over Nash.
