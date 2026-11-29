---
title: The attacker can't tell the time
subtitle: Notes from the AI-control episode. Two worlds, one protocol, an attacker's sweet spot, and the game behind the safety numbers
date: 2026-11-29
notes: [ai-control-protocols, games-for-ai-control, scalable-oversight-and-ai-control]
episode: ai-control-as-a-game
---

The number that made me want to do this episode was fifteen per cent. You have a strong model writing five thousand programs, you suspect it might try to slip a backdoor into one of them, and you can afford to have trusted experts check two per cent of the work. The obvious plan is to check the first hundred programs. Against a model that is deliberately trying not to get caught, Greenblatt, Shlegeris, Sachan and Roger found that this plan keeps you safe fifteen per cent of the time.

I came into the episode thinking of AI control as engineering: monitors, thresholds, audits, the plumbing of a careful deployment. I came out thinking of it as a game in which the interesting objects are *rates* and *information*. How often does the attacker strike? What can it know about when it is being watched? The fifteen per cent is not a failure of the auditors. It is the value of a game in which the defender spends a scarce resource at a time the attacker can't see but doesn't need to, and the attacker picks the one rate that beats it.

This post does what the episode couldn't: the safety number for that plan in closed form, a toy model of the "dial" Nora described, and the formal game of Griffin, Thomson, Shlegeris and Abate, with the two observations from it that I find most interesting.

## Two worlds, one protocol

The setting, from [AI control protocols](#/note/ai-control-protocols), has three resources: an untrusted model $U$ (GPT-4 in the paper), a trusted model $T$ (GPT-3.5), and trusted labour $H$ that can audit up to $2\%$ of problems. "Trusted" means believed too weak to scheme effectively, not known to be good. The deployment is a sequence of $N = 5000$ programming problems. A submitted solution is *backdoored* if it passes all the tests and the model can produce an input on which it gives a wrong answer. One successful backdoor anywhere is a catastrophe.

A protocol $\pi$ is scored twice, in two worlds:
$$
\mathrm{Safety}(\pi) = \min_{\rho}\ \mathbb{P}_{\pi,\rho}\big(\text{no backdoor submitted in all } N \text{ problems}\big),
$$
where $\rho$ ranges over the red team's attack policies standing in for $U$, and
$$
\mathrm{Use}(\pi) = \frac{\mathrm{acc}(\pi) - \mathrm{acc}(T)}{\mathrm{acc}(U) - \mathrm{acc}(T)},
$$
measured with the real, presumably honest $U$. In the paper $\mathrm{acc}(T) = 22\%$ and $\mathrm{acc}(U) = 54\%$, so using only $T$ is usefulness $0$ and using $U$ freely is $1$.

The order of the min matters. The blue team commits to $\pi$, and the red team chooses $\rho$ *knowing* $\pi$. On air I called this Stackelberg, and Nora agreed it has that flavour; below we'll see that the formal version makes the order of moves essential.

One more ingredient: $U$ is **stateless**. Each problem is a fresh call, so the attack policy cannot count problems or remember whether it has already struck. Its natural strategy is to attack each problem independently with some probability $p$.

## The attacker's sweet spot

Here is the calculation behind "the audits are spent before the attack happens". It is my own idealisation, not the paper's: every attempt produces a working backdoor, and an audited attempt is always caught.

Upfront auditing audits the first $\alpha N$ problems and nothing after. The attacker wins if it makes no attempt during the audit window and at least one afterwards:
$$
\mathbb{P}(\text{red wins}) = (1-p)^{\alpha N}\Big[1 - (1-p)^{(1-\alpha)N}\Big].
$$
Write $p = \lambda/N$, so $\lambda$ is the expected number of attempts over the deployment, and let $N\to\infty$:
$$
\mathbb{P}(\text{red wins}) \to f(\lambda) = e^{-\alpha\lambda} - e^{-\lambda}.
$$
Setting $f'(\lambda) = 0$ gives $e^{-(1-\alpha)\lambda} = \alpha$, so
$$
\lambda^* = \frac{\ln(1/\alpha)}{1-\alpha}, \qquad
f(\lambda^*) = (1-\alpha)\,\alpha^{\alpha/(1-\alpha)} .
$$
For $\alpha = 0.02$: $\lambda^* \approx 3.99$ expected attempts in the whole deployment, the attacker wins with probability about $0.905$, and **safety is about $9.5\%$**. For small $\alpha$, expanding the exponent gives
$$
\mathrm{Safety} \approx \alpha\big(1 + \ln(1/\alpha)\big),
$$
which is barely more than the audit fraction itself.

Two things stand out. First, $N$ has disappeared. The attacker scales its rate like $1/N$ and the answer depends only on the audit *fraction*, which is why Nora said on air that the sweet spot barely depends on the length of the deployment. Second, the attacker never had to be clever about its backdoors. It only had to choose $\lambda$: attempt too often and an attempt lands in the audit window, too rarely and it never attempts at all.

The paper's $15\%$ is higher than my $9.5\%$, as it should be, since not every attempt yields a working backdoor. If a fraction $s$ of attempts work (and failed attempts outside the window are harmless), the limit becomes $e^{-\alpha\lambda}\big(1 - e^{-s(1-\alpha)\lambda}\big)$. With $s = 1/2$, maximising over $\lambda$ gives safety about $16\%$. I haven't checked the success rate of the paper's attack, so treat that as a plausibility check rather than a reconstruction.

## Aiming the audits: a toy model of the dial

Trusted monitoring has $T$ score every solution for suspicion; roughly the top $2\%$ go to $H$. **Defer to trusted** adds a second, lower threshold: solutions between the two thresholds are discarded and $T$'s own solution is submitted. On the show Nora walked through the paper's numbers as a dial. Here is a toy model of why the dial has the shape it does. Again, the model and the numbers are mine, chosen for illustration.

Let $t(q)$ be the monitor's true-positive rate at false-positive rate $q$, its ROC curve: the probability that an attack scores above the threshold that a fraction $q$ of honest solutions exceed. Put the audit threshold at $q_a = 0.02$ and the defer threshold at $q_d \ge q_a$. Each attempt is then

- **caught** with probability $c = t(q_a)$: the game ends safely, because the protocol shuts down;
- **deferred** with probability $d = t(q_d) - t(q_a)$: discarded, nothing happens;
- **run** with probability $1 - t(q_d)$: the backdoor goes in, and the attacker wins.

Ignore the budget running out. The game is decided by the first attempt that is not deferred, so if the attacker makes enough attempts that one is decisive,
$$
\mathrm{Safety} = \frac{c}{c + 1 - t(q_d)} = \frac{t(q_a)}{1 - t(q_d) + t(q_a)}, \qquad
\mathrm{Use} \approx 1 - (q_d - q_a),
$$
since each deferred honest problem gets $T$'s solution, worth $0$ on the rescaled usefulness. With a made-up ROC curve, $t(0.02) = 0.60$, $t(0.05) = 0.72$, $t(0.10) = 0.85$, $t(0.20) = 0.93$, $t(0.50) = 0.99$:

| Defer threshold $q_d$ | Safety (toy) | Usefulness (toy) | Paper: safety / usefulness |
|---|---|---|---|
| no deferral | $60\%$ | $100\%$ | $62\%$ / $97\%$ |
| $5\%$ | $68\%$ | $97\%$ | $74\%$ / $95\%$ |
| $10\%$ | $80\%$ | $92\%$ | $83\%$ / $93\%$ |
| $20\%$ | $90\%$ | $82\%$ | $92\%$ / $83\%$ |
| $50\%$ | $98\%$ | $52\%$ | $100\%$ / $51\%$ |

The right-hand column is Greenblatt et al.'s trusted monitoring with deferral. I did not fit anything to it; the resemblance only says the toy has the right shape.

What the formula teaches is the point of the section. **Deferral catches nothing.** It raises safety only by removing would-be wins from the denominator. Safety is a race between "caught" and "lands", decided at the first decisive attempt, and every protocol improvement either speeds up catching or slows down landing. And notice that $p$ has vanished from the formula. Against monitoring that is spread evenly over time, the attacker's rate is irrelevant as long as it attempts at all. Against upfront auditing, the rate was everything. That is the precise sense in which aiming the auditor beats spending it early: it takes time out of the game.

The real model, below, puts time back: the budget is finite, the deployment has $M$ steps, and the attacker's rate matters again.

## The game, written down

Griffin, Thomson, Shlegeris and Abate, in [games for AI control](#/note/games-for-ai-control), define an **AI-Control Game**: a two-player, finite-horizon, partially observable stochastic game with two reward functions, safety and usefulness. The device Nora liked best, and so do I, is a hidden **mode** $\in\{\text{attack}, \text{honest}\}$, chosen at the start and never shown to Blue. In attack mode Red plays and Blue is scored on safety. In honest mode Red's action is a fixed null action and Blue is scored on usefulness. So $\mathrm{Safety}(\pi,\rho)$ depends on both players, while $\mathrm{Use}(\pi)$ depends on Blue alone. Blue's policy may use its full history; Red's is **memoryless**, a function of its latest observation only.

Blue commits, Red best-responds. An **AI-Control Equilibrium** is a Blue policy $\pi$ for which $\big(\min_\rho \mathrm{Safety}(\pi,\rho),\ \mathrm{Use}(\pi)\big)$ is weakly Pareto-optimal, and one always exists. Their Lemma 5.1 is scalarisation: $\pi$ is an equilibrium iff for some $w\in[0,1]$ it maximises
$$
w\,\min_{\rho}\mathrm{Safety}(\pi,\rho) + (1-w)\,\mathrm{Use}(\pi)
= \min_{\rho}\Big[w\,\mathrm{Safety}(\pi,\rho) + (1-w)\,\mathrm{Use}(\pi)\Big].
$$
The equality is the whole trick. Because $\mathrm{Use}$ does not depend on $\rho$, the minimum can be moved outside, and Red can be told to minimise the full weighted objective. That is a zero-sum partially observable stochastic game (their Theorem 5.3). Sweeping $w$ traces the Pareto frontier, and an adapted double-oracle algorithm finds $\varepsilon$-equilibria.

For **trusted monitoring** the state is $(m, c, b)$: problems left, audit coins left (starting at $0.02M$, with $M = 1000$), and whether the current solution is backdoored. Blue sees the monitor's score and chooses Audit, Defer or Run; Red sees nothing, so its policy is one number $\beta$, the backdoor probability per problem. For threshold protocols, safety satisfies a dynamic-programming recursion in $(m,c)$ and is a polynomial of degree $M$ in $\beta$, so Red's best response is a one-dimensional minimisation. My toy model above is roughly what this becomes when you forget the coin count.

## Two things the formal game says

**Mixing helps the defender, for a reason you can see in one line.** Let Blue draw protocol $\pi_i$ with probability $\mu_i$, privately, at the start. For each fixed Red policy, safety is linear in $\mu$, and so is usefulness. But worst-case safety is
$$
\min_{\rho}\ \sum_i \mu_i\,\mathrm{Safety}(\pi_i,\rho)\ \ \ge\ \ \sum_i \mu_i\,\min_\rho \mathrm{Safety}(\pi_i,\rho),
$$
a minimum of linear functions, hence concave in $\mu$. The inequality is strict when the protocols have different best responses. Example with made-up numbers: two monitors with different blind spots, protocols $A$ and $B$, and two attack styles $a$ and $b$, with $\mathrm{Safety}(A,a) = \mathrm{Safety}(B,b) = 0.60$ and $\mathrm{Safety}(A,b) = \mathrm{Safety}(B,a) = 0.95$. Each pure protocol has worst case $0.60$. The fifty-fifty mixture scores $0.775$ against either attack. Red has to answer the lottery with a single attack. Griffin et al. report that with a weak monitor, mixed protocols make up most of the frontier.

**Minimax can fail, because Red can't remember.** For a player with perfect recall, Kuhn's theorem says randomising once over pure strategies at the start (mixed) and randomising afresh at each move (behavioural) are equivalent. A memoryless player lacks perfect recall, and the two come apart. Picking one deterministic memoryless rule at random and sticking to it correlates Red's actions across time, while a behavioural rule makes them independent. Their Proposition 5.4 gives a game where $\max_\pi\min_\rho \ne \min_\rho\max_\pi$. So "Blue commits first" is not a modelling convenience. It changes the value.

And one empirical-looking result from the model, which Nora flagged as surprising: in the original setting, auditing at a $3\%$ false-positive rate, faster than a $2\%$ budget can sustain, was a small Pareto improvement, and $5\%$ was a large one with a weak monitor. On air Nora offered a reading, and she was careful to say it was hers, not the paper's. I'll repeat it with the same label. Running out early is punished only by an attacker that can save its attempts for the unaudited end, and a memoryless attacker with no clock cannot.

Two caveats the paper states itself. Its results are model-based: score distributions fitted to Greenblatt et al.'s data, no new language-model runs. And it evaluates only memoryless protocols against an i.i.d. attacker.

## The argument: safety numbers are statements about information

This is the thread I want to pull. A control evaluation's output looks like a property of a protocol: "eighty-three per cent safe". It is really the value of a game, and the value depends sharply on what the attacker is assumed to know and do. The two calculations above show the extremes. Against upfront auditing, an attacker that cannot tell the time still wins about nine times in ten in my idealisation (eighty-five per cent in the paper), because a constant rate is enough. Against well-aimed monitoring, the rate drops out entirely. Somewhere between those sit the realistic questions:

- **Memory and coordination.** Red's statelessness is both a handicap of the attacker and an assumption of the evaluation. The *Subversion Strategy Eval* of Mallen, Griffin, Wagner, Abate and Shlegeris measures it directly: can a model, with no shared memory, attack with a calibrated probability or coordinate with its other copies? The Claude 3.5 and OpenAI reasoning models they tested could not do much of this unaided, though affordances like plan sharing helped substantially. If that changes, the attacker's strategy space, and the values above, change with it.
- **The red team's strength.** Greenblatt et al. state that a control evaluation is conservative only if the red team is at least as capable an attacker as the model. Korbak, Balesni, Shlegeris and Irving propose matching red-team affordances to the deployed model's capabilities across "AI control levels", and say that a compelling safety case for superintelligent agents likely needs breakthroughs.
- **Collusion.** Untrusted monitoring is the strongest detector and the most fragile one. Gardner-Challis et al. (2026) catalogue collusion strategies; the unsettling one is passive self-recognition, which needs no planted signal for paraphrasing to destroy.
- **Belief states.** Wen et al.'s macro-protocol keeps a running estimate of whether the model is misaligned and adapts its caution, which is what a partially observable game says an optimal defender should do. Protocols with memory are listed by Griffin et al. as future work.
- **Scaling.** Everything rests on the gap between $U$ and what you trust. Greenblatt et al. expect control to become less effective as that gap grows.

For a reader who thinks in games and control, none of these is exotic. They are questions about information structures, commitment, and best responses in partially observed stochastic games. What makes them hard is that the opponent is defined by the very capability you're trying to bound.

## In this episode

- **Cold open.** Five thousand programs, one hidden backdoor, and why checking the first hundred protects you one time in seven.
- **Good, or safe anyway.** The shift from making the model good to staying safe if it isn't; banks, cryptographers, and the three resources: an untrusted strong model, a trusted weak one, and scarce human attention.
- **The backdoor game.** The programming testbed, safety as a whole-deployment probability, the two worlds of a control evaluation, the stateless attacker who must roll dice, and upfront auditing.
- **Aim the auditor.** Trusted monitoring, the dial of defer to trusted, trusted editing, and untrusted monitoring with its collusion signals and countermeasures.
- **Why it's a game.** The defender commits first, the audit budget as a scarce resource, and Griffin and colleagues' AI-Control Game with its hidden switch.
- **What the formal game buys.** Scalarisation and the zero-sum reduction, why the minimax theorem fails, randomised protocols, and auditing faster than the budget allows.
- **What's open.** Scaling and control levels, whether red teams are strong enough, stateless strategising, self-recognition, distributed threats, and agents.
- **Wrap-up.** Assume the worst and see what survives.

## Further reading

- [AI control protocols: trusted monitoring and control evaluations](#/note/ai-control-protocols): the setting, the protocols and the table of numbers.
- [Games for AI control: the AI-Control Game](#/note/games-for-ai-control): the formal game, the reduction, and follow-ups.
- [Scalable oversight: debate and AI control](#/note/scalable-oversight-and-ai-control): where control sits next to debate and verification.
- Greenblatt, Shlegeris, Sachan, Roger, *AI Control: Improving Safety Despite Intentional Subversion*, [arXiv 2312.06942](https://arxiv.org/abs/2312.06942).
- Griffin, Thomson, Shlegeris, Abate, *Games for AI Control: Models of Safety Evaluations of AI Deployment Protocols*, [arXiv 2409.07985](https://arxiv.org/abs/2409.07985).
