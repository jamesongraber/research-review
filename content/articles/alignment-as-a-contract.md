---
title: Alignment as a contract problem
subtitle: Contract theory has two halves, insurance and measurement, and only one of them survives the trip to machine learning
date: 2026-11-29
notes: [principal-agent-moral-hazard, relative-performance-and-tournaments, continuous-time-and-mean-field-contracts, reward-incentives-and-agency, rlhf-and-rlaif]
episode: alignment-as-a-contract
---

I came into this week's episode suspicious of a sentence I hear a lot: "alignment is a principal–agent problem." It sounds like a theorem and works like a slogan. Economists have spent fifty years on how to get someone you cannot watch to do what you want, and it would be strange if none of that transferred to the systems we train. It would be just as strange if all of it did. So I asked Nora to walk me through the theory as economists actually built it, and then to tell me where the analogy breaks.

Where I ended up, and what I want to argue here: contract theory has two halves. One is about **insurance**: the agent dislikes risk, so incentives are expensive. The other is about **measurement**: what you can observe, what it tells you about what the agent did, and what happens when it misses things you care about. When the agent is a trained model, the first half mostly disappears and the second half is the whole problem. On air we could only describe the pieces. Here are the formulas.

## The program

The agent picks effort $e$, which induces a distribution $F(x\mid e)$ of an observable outcome. The principal offers a schedule $s(x)$. She is risk neutral; he gets $u(s(x)) - c(e)$ with $u$ concave. She solves

$$
\max_{s,\,e}\ E[x - s(x)\mid e]
\quad\text{s.t.}\quad
e \in \arg\max_{e'} E[u(s(x))\mid e'] - c(e'),
\qquad
E[u(s(x))\mid e] - c(e) \ge \bar U.
$$

The first constraint is incentive compatibility (IC), the second participation (IR). When I said on air that this is a Stackelberg game, that's this program: the leader optimizes over schedules, with the follower's argmax inside the constraint set.

## The likelihood-ratio rule

With two efforts, $L$ and $H$, and the principal implementing $H$, the constraint set is simple enough to do by hand. Attach $\mu \ge 0$ to IC and $\lambda \ge 0$ to IR and maximize pointwise in $s(x)$:

$$
-f_H(x) + \mu\,u'(s(x))\big(f_H(x) - f_L(x)\big) + \lambda\,u'(s(x))\,f_H(x) = 0,
$$

which rearranges to

$$
\frac{1}{u'(s_H(x))} = \lambda + \mu\Big[1 - \frac{f_L(x)}{f_H(x)}\Big].
$$

Both multipliers are positive at the optimum. Since $1/u'$ is increasing in pay, pay is a monotone function of the likelihood ratio and of nothing else. That's the precise form of Nora's "the contract thinks like a statistician". It also shows why pay is increasing in output only when $f_H/f_L$ is increasing (the monotone likelihood ratio property). With a two-humped noise density the ratio can fall, and so can pay.

**The informativeness principle** falls out of the same equation. Replace $x$ by a pair $(x,y)$. If the likelihood ratio $f_H(x,y)/f_L(x,y)$ depends on $y$, the optimal schedule does too. It fails to depend on $y$ exactly when the density factors as

$$
f(x,y\mid e) = g(x\mid e)\,h(y\mid x),
$$

that is, when $x$ is a sufficient statistic for $(x,y)$ with respect to $e$ (Holmström 1979; Shavell 1979). The noise level of $y$ never enters, only whether it carries information. Nora's burglary example is this factorization: given that a break-in happened, the size of the loss has the same distribution whatever your precautions were. So the contract has a deductible on the event and full cover on the amount.

**Mirrlees's paradox** is the same equation failing. Take $x = e + \varepsilon$ with $\varepsilon \sim N(0,\sigma^2)$ and $e_H > e_L$. Then

$$
\frac{f_L(x)}{f_H(x)} = \exp\Big(\frac{(e_H - e_L)(e_H + e_L - 2x)}{2\sigma^2}\Big) \xrightarrow[x\to-\infty]{} \infty,
$$

so the right-hand side of the rule turns negative far enough out in the lower tail, while the left-hand side is always positive. No schedule satisfies it. What happens instead is a sequence: a fixed wage above a cutoff, a penalty below it, the cutoff pushed further out and the penalty made harsher. With $u$ unbounded below, the principal's payoff approaches the first best. The bell curve looks gentle, but in likelihood terms its tail is almost as decisive as a box with an edge.

## The straight line, derived

Holmström and Milgrom (1987) let the agent control the drift of a Brownian output on $[0,1]$, watch the path, and adjust. With CARA utility and a monetary effort cost, the optimal contract is linear in the final output and effort is constant. That reduces the problem to choosing $s = \alpha + \beta x$ with $x = e + \varepsilon$. The agent's certainty equivalent is

$$
CE_A = \alpha + \beta e - \tfrac c2 e^2 - \tfrac r2\beta^2\sigma^2,
$$

so he picks $e = \beta/c$. Because utility is transferable through $\alpha$, the principal maximizes total surplus:

$$
TS(\beta) = \frac{\beta}{c} - \frac{\beta^2}{2c} - \frac r2\beta^2\sigma^2,
\qquad
TS'(\beta) = 0 \iff \beta^* = \frac{1}{1 + rc\sigma^2}.
$$

A worked case. With $r = 2$, $c = 1$, $\sigma^2 = 0.5$ we get $\beta^* = 1/2$, effort $1/2$ against a first-best effort of $1$, and total surplus $\tfrac12 - \tfrac18 - \tfrac18 = \tfrac14$ against a first best of $\tfrac12$. Half the value is lost to the risk–incentive trade-off. On air Nora said the commission "always lands between zero and full ownership". In this model that's literal: $0 < \beta^* < 1$ whenever $r, c, \sigma^2 > 0$, and $\beta = 1$ is selling the firm.

## Multitasking in two lines of algebra

Baker's misalignment case is the one I'd put on a poster for anyone who designs rewards. Suppose value is $B = e_1$, but the measure is $x = e_1 + g\,e_2$, where $e_2$ is manipulation and $g$ is how well it moves the number. Assume no noise and cost $\tfrac12(e_1^2 + e_2^2)$. Under $s = \alpha + \beta x$ the agent chooses $e_1 = \beta$ and $e_2 = g\beta$, so

$$
TS(\beta) = \beta - \frac{1 + g^2}{2}\,\beta^2,
\qquad
\beta^* = \frac{1}{1 + g^2},
\qquad
TS^* = \frac{1}{2(1 + g^2)}.
$$

There is no risk here at all, and still the optimal incentive is weak, and weaker the more gameable the measure. With $g = 1$, manipulation as easy as real work, the principal deliberately buys half the first-best effort and loses half the surplus. That's Goodhart's law with a price tag.

The other multitask result is the one that made "teaching to the test" respectable as theory. Let cost depend only on total effort, $C(e_1 + e_2)$, let $e_1$ be perfectly measured, $e_2$ unmeasured and essential. Any positive commission on $e_1$ makes task 1 strictly more rewarding at the same cost, so the agent moves all his effort there and $e_2 = 0$. The only way to keep $e_2$ is to make the tasks equally rewarding, and with no measure of task 2 that means paying nothing for either. If $C'(0) < 0$ (some effort is costless), the agent still supplies the effort level where $C' = 0$, and being indifferent between tasks he can allocate it as the principal wishes. The flat salary is the optimum, not a failure to find one.

## Peers, prizes and the weather

**Filtering a common shock.** Let $x_i = e_i + \theta + \varepsilon_i$ with $\operatorname{Var}\theta = \sigma_\theta^2$, $\operatorname{Var}\varepsilon_i = \sigma_\varepsilon^2$, and let $\bar x$ be the average of $N$ peers. Paying on $x_i - k\bar x$ (peer efforts are known in equilibrium and drop out) gives residual variance

$$
\operatorname{Var}(x_i - k\bar x) = \sigma_\theta^2 + \sigma_\varepsilon^2 - 2k\sigma_\theta^2 + k^2\Big(\sigma_\theta^2 + \frac{\sigma_\varepsilon^2}{N}\Big),
\qquad
k^* = \frac{\sigma_\theta^2}{\sigma_\theta^2 + \sigma_\varepsilon^2/N}.
$$

Feed the residual variance into $\beta^* = 1/(1 + rc\operatorname{Var})$. Keeping $r = 2$, $c = 1$ and splitting the earlier variance of $0.5$ into $\sigma_\theta^2 = 0.4$ common and $\sigma_\varepsilon^2 = 0.1$ idiosyncratic:

| Peers $N$ | Weight $k^*$ | Residual variance | Commission $\beta^*$ |
|---|---|---|---|
| none | 0 | 0.500 | 0.500 |
| 1 | 0.800 | 0.180 | 0.735 |
| 4 | 0.941 | 0.124 | 0.802 |
| 9 | 0.973 | 0.111 | 0.819 |
| $\infty$ | 1 | 0.100 | 0.833 |

One neighbour already gets most of the gain. "Filter the weather out entirely" on the show means the limit row: the common shock is gone, the agent's own noise is not.

**Lazear–Rosen.** Two risk-neutral workers, $q_j = \mu_j + \varepsilon_j$, prizes $W_1 > W_2$. Worker $j$ wins with probability $G(\mu_j - \mu_k)$, where $G$ is the distribution function of $\varepsilon_k - \varepsilon_j$, and maximizes $W_2 + (W_1 - W_2)G(\mu_j - \mu_k) - C(\mu_j)$. At a symmetric equilibrium,

$$
(W_1 - W_2)\,g(0) = C'(\mu).
$$

The level of the prizes is absent, which is why only the spread drives effort. With i.i.d. normal noise of standard deviation $s$, $\varepsilon_k - \varepsilon_j \sim N(0, 2s^2)$ and $g(0) = 1/(2s\sqrt\pi)$. To get efficient effort $C'(\mu) = V$, the spread must be

$$
W_1 - W_2 = 2\sqrt\pi\,s\,V \approx 3.54\,s\,V,
$$

proportional to the noise: double the luck and you double the prize gap. Add a common shock to both outputs and $\varepsilon_k - \varepsilon_j$ doesn't change, which is the whole of "ranks ignore the weather".

**Teams.** With only joint output $x(a_1,\dots,a_n)$ observed and a differentiable budget-balanced rule $\sum_i s_i(x) = x$, Nash first-order conditions read $s_i'(x)\,\partial_i x = v_i'(a_i)$, while efficiency needs $\partial_i x = v_i'(a_i)$. Both hold only if $s_i' = 1$ for every $i$, but budget balance gives $\sum_i s_i' = 1$, impossible for $n > 1$. Holmström's theorem also rules out non-differentiable rules; the argument above is just the version that fits on a napkin.

## Sannikov's equation

Here is what Nora described as "bookkeeping in promises". Output is $dX_t = A_t\,dt + \sigma\,dZ_t$, both parties discount at $r$, the agent's payoff is $r\,E\int_0^\infty e^{-rt}(u(C_t) - h(A_t))\,dt$. His continuation value $W_t$ satisfies, by martingale representation,

$$
dW_t = r\big(W_t - u(C_t) + h(A_t)\big)dt + rY_t\,(dX_t - A_t\,dt),
$$

and incentive compatibility is $A_t \in \arg\max_a\{Y_t a - h(a)\}$, so $Y_t = h'(A_t)$ at an interior optimum. The principal's value $F(W)$ solves

$$
F(W) = \max_{a > 0,\ c}\Big\{a - c + F'(W)\big(W - u(c) + h(a)\big) + \frac r2\,F''(W)\,h'(a)^2\sigma^2\Big\},
$$

with $F(0) = 0$ and, in Sannikov's solution, smooth pasting onto the retirement profit $F_0(W) = -u^{-1}(W)$ at a high point $W_{gp}$. The incentive cost lives in the diffusion coefficient $h'(a)^2\sigma^2$. One caveat I want on the record, because I asked about it on air: Possamaï and Touzi (2020) argue that parts of Sannikov's proof, including the smoothness of $F$, have gaps, and that the golden parachute exists only under extra conditions.

My mean-field-games reflex on this was that the agent's value is a backward object being run forward by the principal. Cvitanić, Possamaï and Touzi (2018) make that the general method: restrict, without loss, to contracts of the form "terminal value of the agent's value process", and the principal's problem is standard control in $(X, Y)$ with the sensitivities as controls.

With a continuum of agents (Élie, Mastrolia and Possamaï 2019) the same move gives a bilevel problem whose lower level is an MFG. Schematically: for each contract $\xi$, a flow $\mu^\xi$ and an effort $\alpha^\xi$ such that $\alpha^\xi$ is optimal for a representative agent facing $(\xi, \mu^\xi)$ and $\mu^\xi_t = \mathrm{Law}(X_t^{\alpha^\xi})$; the principal maximizes her payoff over $\xi$, given that equilibrium and participation. Written that way, the principal is choosing the terminal and running costs of somebody else's mean field game. That's a mechanism-design problem for MFG, and the paper turns it into McKean–Vlasov control.

## What survives the translation

Now the argument. Go back to the three cases where moral hazard is costless: no noise, a risk-neutral agent, moving support. The middle one is the instructive one. If the agent doesn't mind risk, you sell him the firm: he becomes residual claimant on the true objective and does exactly what you would.

A trained model has no income to insure and no outside option to protect. So the insurance half of the theory, the $\tfrac r2\beta^2\sigma^2$ term and the participation constraint, has nothing to attach to. By the logic of the theory we should sell it the firm: make it residual claimant on what we actually value. The reason we can't is not risk. We can't write down what we actually value. Selling the firm would mean training on the true objective.

What remains is the measurement half, and it carries over with almost no translation:

- **Informativeness**: which signals deserve weight in a reward is a sufficiency question, not a noise question.
- **Multitasking**: a reward that sees some features and not others pulls effort toward the seen ones. Zhuang and Hadfield-Menell (2020) give conditions under which optimizing such a proxy without limit drives true utility arbitrarily low, which is the multitask model with an agent of unbounded capability.
- **Misalignment**: the formula $\beta^* = 1/(1 + g^2)$ is a toy, but its message (when the measure is gameable, push less hard on it) is the message of KL penalties and early stopping in [RLHF](#/note/rlhf-and-rlaif/the-proxy-problem).
- **Incompleteness**: Hadfield-Menell and Hadfield (2019) take the next step, from optimal contracts to incomplete ones, and note that human contracts work because law and norms fill the gaps.

And here is where I think the analogy honestly breaks. In contract theory the IC constraint is $e \in \arg\max$ of a utility that exists before the contract. In training there is no prior utility: the reward builds the agent. The [reward-is-not-the-optimization-target](#/note/reward-incentives-and-agency/reward-is-not-the-optimization-target) argument says that what training installs is whatever computation got reinforced, not a desire for reward. So the object that replaces IC is generalization: how the trained system behaves on situations the reward never scored. Contract theory has no theorem about that, because in its world the agent's response to every contract is already fixed by his preferences.

That suggests the question Nora closed with, which I'll restate as precisely as I can. The informativeness principle characterizes which signals have value when the map from contracts to behaviour is a best response to fixed preferences. What is the analogue when that map is a training process, so the "preferences" are part of the output? I don't know of a result. It's the question I'd most like an economist and a learning theorist to work on together.

Two other episodes this season take up what I left aside: reward hacking and oversight in "Alignment for mathematicians", and the adversarial view in "AI control as a game".

## In this episode

- **Cold open.** Wells Fargo's phony accounts, and the blunt title Holmström gave them in his Nobel lecture: you get what you pay for.
- **Insurance or incentives.** Principal and agent, moral hazard, the three cases where it is costless, and the Stackelberg structure.
- **The contract that thinks like a statistician.** The likelihood-ratio rule, the informativeness principle and the burglary deductible, and Mirrlees's contract that does not exist.
- **Why real contracts are straight lines.** Month-end gaming, Holmström–Milgrom linearity, Carroll's robustness, then multitasking, the optimal flat salary, Baker's manipulation, Kerr and Goodhart.
- **Tournaments and the weather.** Filtering common shocks, Lazear–Rosen prizes, Green–Stokey, sabotage and pay for luck, and the budget breaker in teams.
- **The contract as a control problem.** Sannikov's promised value as a state, the HJB and the golden parachute (with Possamaï–Touzi's caveat), the general method, and a principal who designs a mean field game.
- **Is a reward function a contract?** RLHF as multitasking, incomplete proxies and incomplete contracts, and three places the analogy breaks; delegation games and many principals.
- **Wrap-up.** Contract theory as a theory of measurement, and the informativeness principle for agents whose preferences the contract creates.

## Further reading

- [Moral hazard: insurance versus incentives, informativeness, linear contracts and multitasking](#/note/principal-agent-moral-hazard): the static theory, with Holmström (1979), Holmström–Milgrom (1987, 1991) and the AI-alignment papers.
- [Relative performance evaluation, tournaments and moral hazard in teams](#/note/relative-performance-and-tournaments): common shocks, Lazear–Rosen (1981), Green–Stokey (1983), Holmström (1982), and many principal–agent pairs.
- [Contracts in continuous time and with a mean field of agents](#/note/continuous-time-and-mean-field-contracts): Sannikov (2008), Cvitanić–Possamaï–Touzi (2018), Élie–Mastrolia–Possamaï (2019), Carmona–Wang (2021), delegation games.
- [Does a trained model "want" its reward?](#/note/reward-incentives-and-agency): why the agent's preferences are the weak point of the analogy.
- [RLHF and RLAIF](#/note/rlhf-and-rlaif): the reward model as a proxy, and overoptimization.
