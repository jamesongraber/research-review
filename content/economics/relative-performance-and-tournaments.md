---
title: "Relative performance evaluation, tournaments and moral hazard in teams"
tags: [contract-theory, principal-agent, tournaments, relative-performance-evaluation, common-shocks, free-riding, alignment]
created: 2026-11-29
related: [principal-agent-moral-hazard, continuous-time-and-mean-field-contracts, scalable-oversight-and-ai-control]
source: "Background for the alignment-as-economics research thread (Research Hub card alignecon): many agents, common shocks and pay on relative performance."
---

## Article

With several agents, the question becomes what one agent's pay should depend on: their own output, others' output, or rank. The answer comes from the [informativeness principle](#/note/principal-agent-moral-hazard/the-informativeness-principle): use whatever helps tell effort apart from luck.

### Common shocks and the value of peers

Let agent $i$ produce $x_i = e_i + \theta + \varepsilon_i$, with a **common shock** $\theta$ (the market, the weather) of variance $\sigma_\theta^2$ and independent noise $\varepsilon_i$ of variance $\sigma_\varepsilon^2$. Others' outputs carry no information about $e_i$ directly, but they do carry information about $\theta$, and so, paired with $x_i$, about $e_i$. That is **relative performance evaluation** (RPE; Baiman–Demski 1980, Holmström 1982). In the linear-normal model, pay on $x_i - k\,\bar x_{-i}$, where $\bar x_{-i}$ is the mean output of $N$ peers (their equilibrium effort is known and can be subtracted). The variance-minimizing weight is the regression coefficient
$$
k = \frac{\sigma_\theta^2}{\sigma_\theta^2 + \sigma_\varepsilon^2/N} \xrightarrow[N\to\infty]{} 1,
$$
and the residual variance falls from $\sigma_\theta^2 + \sigma_\varepsilon^2$ toward $\sigma_\varepsilon^2$. Less risk per unit of incentive means a stronger optimal commission $\beta^* = 1/(1 + rc\,\mathrm{Var})$.

Holmström (1982) drew the moral: **competition among agents has no value in itself**, only as a source of information. Peers' outputs enter only through a sufficient statistic for the common shock.

### Lazear–Rosen tournaments

**Lazear and Rosen (1981)**: pay depends only on **rank**. Two risk-neutral workers produce $q_j = \mu_j + \varepsilon_j$; the winner gets $W_1$, the loser $W_2 < W_1$. Worker $j$ maximizes $W_2 + P_j(W_1 - W_2) - C(\mu_j)$, with $P_j$ the probability of winning. In the symmetric equilibrium
$$
(W_1 - W_2)\,g(0) = C'(\mu),
$$
where $g$ is the density of $\varepsilon_k - \varepsilon_j$. Effort is set by the **prize spread**, not the level of pay; the level only has to meet participation. A noisier contest (smaller $g(0)$) needs a bigger spread for the same effort. With value $V$ per unit of output, the spread $V/g(0)$ gives the efficient $C'(\mu) = V$: with risk neutrality, a tournament does as well as a piece rate. Promotions and executive pay are the standard applications.

### Ranks ignore the weather

Add a common shock to every $q_j$ and no rank changes. A tournament insures workers against common risk automatically, without the principal observing it, but exposes them to rivals' idiosyncratic noise. **Green and Stokey (1983)**: without a common shock, optimal independent contracts beat the optimal tournament; if the common shock is sufficiently diffuse, the tournament wins; and with enough agents, a principal who cannot see the common shock but runs the optimal tournament does as well as one who sees it and writes independent contracts. Rank is not in general a sufficient statistic, so tournaments are generally not exactly optimal.

### The costs of comparison

Comparing agents changes what they do to each other. When agents who work together are paid against each other, cooperation suffers, and they may collude or sabotage; Lazear (1989) argues for compressed pay where cooperation matters. In a multitask setting, filtering out a shock can distort decisions that should respond to it: Holmström's example is that fully removing oil prices from oil executives' pay would distort investment. Empirically, Bertrand and Mullainathan (2001) found CEO pay responding to luck (performance changes beyond the CEO's control) about as much as to general performance, and less so in better-governed firms, which they read as executives capturing pay-setting.

### Moral hazard in teams

**Holmström (1982).** Suppose only joint output $x(a_1,\dots,a_n)$ is observed ($x$ increasing, concave, differentiable; costs $v_i$ convex). A **budget-balanced** sharing rule, $\sum_i s_i(x) = x$, cannot make the surplus-maximizing efforts a Nash equilibrium. The intuition from first-order conditions: efficiency needs $s_i' = 1$ for every $i$, so that each agent internalizes the whole marginal product, but budget balance forces $\sum_i s_i' = 1$. (The theorem covers non-differentiable rules too.) The fix is a **budget breaker**: a principal who keeps the residual and can impose group penalties when output falls short. Free riding gives the principal a role beyond monitoring.

### Many principal–agent pairs

The mirror image is many principals, each with an agent. **Ozdenoren and Yuan (2017)** study many principal–agent pairs whose contracts use absolute and relative performance; each principal ignores how their contract moves aggregate variables. These contractual externalities produce over-investment in effort and excess exposure to industry risk when expected productivity is high, and the reverse when it is low. DeMarzo and Kaniel (working paper, 2016, later "Contracting in Peer Networks") study agents who care about pay relative to peers. Those two papers are taken from abstracts only.

## Cards

Q: Why does paying on others' output help when agents face a common shock?
A: Others' outputs are informative about the common shock, so subtracting them filters luck out of the agent's measure. Lower risk per unit of incentive allows a stronger, cheaper incentive.
See: Common shocks and the value of peers

Q: In the linear model $x_i = e_i + \theta + \varepsilon_i$, what weight $k$ on the peer average is optimal, and what happens as the number of peers grows?
A: $k = \sigma_\theta^2/(\sigma_\theta^2 + \sigma_\varepsilon^2/N)$, the regression coefficient. As $N \to \infty$, $k \to 1$ and the common shock is filtered out completely.
See: Common shocks and the value of peers

Q: According to Holmström (1982), what value does competition among agents have in itself?
A: None. Others' performance matters only as information about common shocks, entering through a sufficient statistic.
See: Common shocks and the value of peers

Q: In a Lazear–Rosen tournament, what determines effort?
A: The prize spread $W_1 - W_2$, through $(W_1 - W_2)\,g(0) = C'(\mu)$, with $g$ the density of the noise difference. The level of pay only has to secure participation.
See: Lazear–Rosen tournaments

Q: Why does a noisier tournament need a bigger prize spread?
A: Noise lowers $g(0)$, the density of the noise difference at zero, so extra effort changes the chance of winning less. Holding effort fixed requires a larger spread.
See: Lazear–Rosen tournaments

Q: Why are rank-order tournaments robust to common shocks?
A: An additive shock common to all contestants changes no ranks, so pay is automatically insured against it, without the principal observing it.
See: Ranks ignore the weather

Q: When do tournaments beat independent contracts (Green–Stokey 1983)?
A: When the common shock is sufficiently diffuse. Without a common shock, independent contracts win; with many agents, the optimal tournament matches independent contracts written with the common shock observed.
See: Ranks ignore the weather

Q: Why can't a budget-balanced sharing of team output implement efficient effort (Holmström 1982)?
A: Efficiency needs each agent to receive the full marginal product ($s_i' = 1$ for all $i$), but budget balance forces the shares of a marginal unit to sum to $1$. A budget breaker (a principal keeping the residual) is needed.
See: Moral hazard in teams

## Quiz

Q: In a two-player Lazear–Rosen tournament with risk-neutral workers, adding the same amount to both prizes $W_1$ and $W_2$…
- [ ] raises effort, because expected pay is higher
- [x] leaves effort unchanged, because effort depends only on the spread
- [ ] lowers effort, because losing becomes less painful
- [ ] raises effort only if the noise is normal
E: The first-order condition is $(W_1 - W_2)g(0) = C'(\mu)$. A common increase in both prizes changes only the level of pay, which matters for participation, not for effort.
See: Lazear–Rosen tournaments

Q: Relative performance evaluation is most valuable when…
- [x] common shocks are large relative to idiosyncratic noise
- [ ] idiosyncratic noise is large relative to common shocks
- [ ] agents cooperate closely on joint tasks
- [ ] agents are risk neutral
E: Peers are informative about the common shock, so the gain is large when that shock is a big part of the risk. Close cooperation is exactly where comparison causes harm (sabotage, collusion), and risk-neutral agents need no insurance.
See: Common shocks and the value of peers

Q: In Holmström's moral hazard in teams, the role of the principal is to…
- [ ] observe individual efforts
- [ ] split output equally among agents
- [x] break the budget: keep the residual and impose penalties when output falls short
- [ ] run a tournament among team members
E: With only joint output observed, no budget-balanced rule supports efficient effort. A third party who can absorb or supply money restores incentives.
See: Moral hazard in teams
