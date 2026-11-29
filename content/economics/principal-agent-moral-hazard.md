---
title: "Moral hazard: insurance versus incentives, informativeness, linear contracts and multitasking"
tags: [contract-theory, principal-agent, moral-hazard, informativeness-principle, multitasking, alignment]
created: 2026-11-29
related: [relative-performance-and-tournaments, continuous-time-and-mean-field-contracts, reward-incentives-and-agency, rlhf-and-rlaif, scalable-oversight-and-ai-control]
source: "Background for the alignment-as-economics research thread (Research Hub card alignecon) and the Mean Field episode 'Alignment as a contract problem'. Main checked source: Holmström's 2016 Nobel lecture, 'Pay for Performance and Beyond'."
---

## Article

A **principal** hires an **agent** whose action she cannot see. She sees only a noisy outcome, and pays on that. This is **moral hazard** (hidden action), as opposed to adverse selection (hidden information). The two parties know the same things when they sign; the problem is what happens after.

### The basic model

The agent picks effort $e$, which induces a distribution $F(x\mid e)$ of the observable outcome $x$. The principal offers a wage schedule $s(x)$ and is risk neutral, $V = x - s(x)$. The agent is risk averse, $U = u(s(x)) - c(e)$ with $u$ concave. The principal chooses $(s, e)$ to maximize $E[x - s(x)\mid e]$ subject to **incentive compatibility** (IC: $e$ is the agent's best response to $s$) and **participation** (IR: expected utility at least the outside option $\bar U$).

The tension is **insurance versus incentives**. Risk sharing alone says pay a constant wage; incentives say make pay depend on $x$. The first best (effort contractible) is reached in three cases: no noise; a **risk-neutral agent**, where the principal "sells the firm", $s(x) = x - \text{const}$; and **moving support**, where some outcomes are impossible under the desired effort and can be punished.

### Contracts as inference

With two actions $L$ and $H$ and the principal implementing $H$, the optimal schedule satisfies
$$
\frac{1}{u'(s_H(x))} = \lambda + \mu\Big[1 - \frac{f_L(x)}{f_H(x)}\Big],\qquad \lambda,\mu>0.
$$
Pay depends on $x$ **only through the likelihood ratio**. Outcomes that are evidence for $H$ earn a bonus, outcomes that are evidence for $L$ a penalty. The contract is built as if the principal were testing a hypothesis, although in equilibrium she knows the agent chose $H$. Pay is increasing in $x$ iff the likelihood ratio is monotone (MLRP); with a two-humped noise density it need not be. With a continuum of efforts the analogous condition has $f_e/f$ in place of the ratio and needs the **first-order approach** to be valid (Rogerson 1985 gives sufficient conditions).

### The informativeness principle

**Holmström (1979), Shavell (1979).** An additional signal $y$ has positive value for contracting iff it carries information about $e$ beyond $x$, that is, iff $x$ is *not* a sufficient statistic for $(x,y)$ with respect to $e$. Equivalently, the optimal contract ignores $y$ iff $f(x,y\mid e) = g(x\mid e)\,h(y\mid x)$.

Noise does not make a signal worthless; only redundancy does. Example (deductibles): if precaution changes the chance of a break-in but not the damage given a break-in, the insured should pay a deductible but be fully covered for the amount, since the amount says nothing about precaution. Relative performance evaluation is another consequence (see [relative performance](#/note/relative-performance-and-tournaments)). The principle as stated assumes the first-order approach; Chaigneau, Edmans and Gottlieb (2014) study how it changes under limited liability.

### Mirrlees's paradox

Mirrlees (circulated 1975, published 1999): $x = e + \varepsilon$ with normal $\varepsilon$. The ratio $f_L/f_H$ is unbounded as $x\to-\infty$, so the optimum does not exist: the first best can be approached, never reached, by a mild wage plus a harsh penalty for very low outcomes (if $u$ is unbounded below). Tail outcomes are overwhelming evidence of shirking. The "optimal" contract is wildly unrealistic.

### Why contracts are linear

**Holmström and Milgrom (1987).** Give the agent a richer action: over $[0,1]$ he controls the drift of a Brownian output, sees the path, and adjusts. With exponential (CARA) utility and a monetary effort cost, the optimal contract is **linear in final output**, and effort is constant. Nonlinear schemes get gamed: a salesperson on a monthly target shifts sales between months, a pattern documented empirically (Healy 1985, Oyer 1998). Linear schemes give the same marginal reward at every moment. This reduces Mirrlees's example to
$$
s = \alpha + \beta x,\qquad CE_A = \alpha + \beta e - c(e) - \tfrac{r}{2}\beta^2\sigma^2,
$$
and with $c(e) = \tfrac c2 e^2$, maximizing total surplus gives
$$
\beta^* = \frac{1}{1 + r c\,\sigma^2}.
$$
Incentives are weaker when the agent is more risk averse ($r$), the measure noisier ($\sigma^2$), or the agent less responsive ($c$ larger). Carroll (2015) gives a different justification: linear contracts are max-min optimal when the principal does not know all the agent's available actions.

### Multitasking: you get what you pay for

**Holmström and Milgrom (1991).** Real jobs have several tasks, some measurable and some not. If efforts are **substitutes** in cost, a commission on the measured task pulls effort away from the unmeasured one, so the optimal commission on even a perfectly measured task falls. In the extreme (cost depends only on total effort $C(e_1 + e_2)$, the unmeasured task essential, no measure of it at all), the optimum is a **fixed wage**; the agent still works if $C'(0) < 0$, i.e. some effort is costless. **Misalignment** (Baker 1992) is the companion case: the measure is $x = e_1 + e_2$ but only $e_1$ has value ("manipulation"), so the principal sets $\beta$ below the first-best level. Kerr's 1975 article "On the Folly of Rewarding A, While Hoping for B" is the management-literature version. Holmström's examples: teaching to the test, and Wells Fargo branch managers under tight daily cross-selling targets opening accounts customers had not asked for. The accounts earned the bank almost nothing; thousands of employees were fired or resigned, and the chief executive resigned.

**Goodhart's law** is the monetary-policy cousin: Goodhart (1975) observed that a statistical regularity tends to collapse once pressure is placed on it for control purposes. The familiar wording, "when a measure becomes a target, it ceases to be a good measure", is the anthropologist Marilyn Strathern's 1997 restatement.

### From contracts to reward design

The analogy with AI training is explicit in the alignment literature. Hadfield-Menell and Hadfield, "Incomplete Contracting and AI Alignment" (AIES 2019), argue that reward design is contract design with unavoidably incomplete contracts, and that human contracts work because external structure (law, culture, norms) fills the gaps. Zhuang and Hadfield-Menell, "Consequences of Misaligned AI" (NeurIPS 2020), model a proxy reward that sees only some of the features the principal cares about, under a resource constraint, and give conditions under which optimizing it without limit drives true utility arbitrarily low: the multitask problem with an unboundedly capable agent. See [reward hacking](#/note/rlhf-and-rlaif/the-proxy-problem). Where the analogy is weakest: contract theory takes the agent's preferences as given, while training shapes them ([reward is not the optimization target](#/note/reward-incentives-and-agency/reward-is-not-the-optimization-target)).

Mirrlees shared the 1996 Nobel prize; Holmström shared the 2016 prize with Oliver Hart, for contract theory.

## Cards

Q: In moral hazard with a risk-averse agent, what is the basic trade-off?
A: Insurance versus incentives. Optimal risk sharing says pay a constant wage, but effort requires pay that varies with the noisy outcome, which loads risk on the agent.
See: The basic model

Q: Why is the first best attainable when the agent is risk neutral?
A: The principal can "sell the firm": pay $s(x) = x - \text{const}$. The agent is residual claimant, chooses first-best effort, and bearing the risk costs nothing.
See: The basic model

Q: In the two-action moral hazard problem, through what does the optimal wage depend on the outcome $x$?
A: Only through the likelihood ratio $f_L(x)/f_H(x)$: $1/u'(s(x)) = \lambda + \mu[1 - f_L/f_H]$. Pay rises with evidence for high effort, as if the principal were testing a hypothesis.
See: Contracts as inference

Q: State the **informativeness principle**.
A: An extra signal $y$ has positive value in the contract iff it is informative about effort given $x$, i.e. iff $x$ is not a sufficient statistic for $(x,y)$ with respect to $e$. Noise alone never makes it worthless (Holmström 1979, Shavell 1979).
See: The informativeness principle

Q: Why does Mirrlees's example with $x = e + \varepsilon$, $\varepsilon$ normal, have no optimal contract?
A: The likelihood ratio $f_L/f_H$ is unbounded in the lower tail, so very low outcomes are near-proof of shirking. A harsh penalty there (with $u$ unbounded below) approaches the first best without reaching it.
See: Mirrlees's paradox

Q: Why are optimal contracts linear in Holmström–Milgrom (1987)?
A: The agent controls the drift of a Brownian output over time and adjusts to the path; with CARA utility and monetary effort cost, any nonlinearity can be gamed, and the optimum pays linearly in final output with constant effort.
See: Why contracts are linear

Q: In the linear-normal model, what is the optimal commission $\beta$, and what lowers it?
A: $\beta^* = 1/(1 + rc\sigma^2)$ for cost $\tfrac c2e^2$. It falls with risk aversion $r$, measurement noise $\sigma^2$, and cost curvature $c$ (lower responsiveness).
See: Why contracts are linear

Q: In the multitask model, why can a fixed wage be optimal even when one task is perfectly measured?
A: If tasks compete for the agent's effort and the other task is essential but unmeasurable, any commission on the measured task pulls effort away from it. With cost $C(e_1 + e_2)$ and no measure of the second task, the best incentive is none.
See: Multitasking: you get what you pay for

## Quiz

Q: Precaution affects the probability of a burglary but not the damage given a burglary. The optimal insurance contract…
- [ ] makes the insured bear a share of the damage, to give incentives
- [x] has a deductible, but covers the full amount of damage beyond it
- [ ] gives full insurance with no deductible
- [ ] makes the deductible increase with the damage
E: Whether a burglary happened is informative about precaution, so it carries an incentive. The amount of damage is not informative given that a burglary happened, so by the informativeness principle the contract ignores it.
See: The informativeness principle

Q: In the linear-normal model $\beta^* = 1/(1 + rc\sigma^2)$. Halving the variance of measurement noise…
- [ ] halves the optimal commission
- [x] raises the optimal commission, toward the first-best value $1$
- [ ] leaves the commission unchanged, since only the agent's effort cost matters
- [ ] lowers the commission, because the agent then needs less insurance
E: Less noise means each unit of commission costs less risk premium, so the principal buys more incentive. The commission rises but stays below $1$ while $r, c, \sigma^2 > 0$.
See: Why contracts are linear

Q: Measured performance is $x = e_1 + e_2$, but only $e_1$ creates value. Relative to $\beta = 1$, the optimal commission is…
- [x] lower, because a high commission also buys worthless effort $e_2$
- [ ] higher, to make sure enough $e_1$ is supplied
- [ ] exactly $1$, since there is no noise in the measure
- [ ] zero, since the measure is misaligned
E: This is Baker's misalignment case. With no noise there is still a trade-off: each increase in $\beta$ buys both useful and wasted effort, so the optimum is strictly below $1$ but positive.
See: Multitasking: you get what you pay for
