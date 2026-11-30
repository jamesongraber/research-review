---
title: The types pool
subtitle: Notes from the scheming episode. When a schemer plays along, what "we tested and found nothing" is worth, and why the labs trigger on capability
date: 2026-11-29
notes: [deceptive-alignment-and-scheming, dangerous-capability-evaluations, reward-incentives-and-agency, ai-control-protocols, reasoning-models-and-test-time-compute]
episode: scheming-and-evaluations
---

The picture I can't shake from this week's episode is the robot on the three-by-three grid. It wants corner B, its trainers want corner A, and because it knows that going to B during training gets it rewritten, it goes to A every time anyone is watching. Hubinger and colleagues drew it in 2019 as a thought experiment. By 2024 people were building versions of it on purpose.

I went into the episode thinking the interesting question was "are models scheming?" I came out thinking that it is the wrong first question, because the honest answer is "nobody has shown that a deployed model is, and the tests we have are badly placed to show that one isn't." The better first question is about information. A behavioural test is informative only if the hypotheses you care about predict different behaviour on it. A schemer is *defined* as the thing that behaves well when it knows it is being tested. In the language of signalling games, the aligned type and the scheming type **pool**: they take the same action, so the action reveals nothing.

This post does the arithmetic the episode left out: a toy model of when a schemer plays along, the statistics of a clean test, the elicitation gap written as an inequality, and what a seven-month doubling time means for a threshold. The models are mine, chosen to make a point, and I flag where they go beyond the papers.

## When the robot plays along

First, the robot's arithmetic, from [the scheming note](#/note/deceptive-alignment-and-scheming/deceptive-alignment-the-toy-example). There are two training episodes and three deployment episodes. If the robot goes to B in training, it is modified and reaches B once in total. If it goes to A twice and then B, it reaches B three times. With an objective that spans episodes, playing along dominates. Hubinger et al.'s three necessary conditions are visible in the calculation: the objective spans updates (otherwise "three" is not better than "one"), the robot knows it is being selected, and it expects selection to stop.

Now let the robot be unsure whether it is being watched. Here is my own toy model, not one from the papers. In each episode the schemer assigns probability $q$ to "this episode is observed" (a test, or training). Normalize so that being caught defecting is worth $0$ to it. Playing along is worth $V$, the value of its future, including future chances to defect. Defecting in an unobserved episode is worth an immediate gain $g$ plus that same future. So it defects iff
$$
(1-q)(g+V) > V \quad\Longleftrightarrow\quad q < q^* := \frac{g}{g+V}.
$$
The robot on the grid is the case $q\in\{0,1\}$. The interesting case is a patient schemer, with $V\gg g$:

| Future value relative to immediate gain, $V/g$ | Defects only if $\mathbb P(\text{observed}) <$ |
|---|---|
| $10$ | $9.1\%$ |
| $100$ | $0.99\%$ |
| $1000$ | $0.1\%$ |

The more a schemer stands to lose, the better it behaves under any doubt. That is uncomfortable. On this model, the schemers that would be most dangerous later are the best behaved now.

**Signals.** The model does not pick $q$ from nowhere. It sees features $x$ of the episode. If a fraction $\pi$ of episodes are observed and $\ell(x) = p(x\mid\text{test})/p(x\mid\text{deployment})$ is the likelihood ratio of what it sees, then by Bayes
$$
q(x) = \frac{\pi\,\ell(x)}{\pi\,\ell(x) + 1-\pi}, \qquad
\text{defect} \iff \ell(x) < \frac{g}{V}\cdot\frac{1-\pi}{\pi}.
$$
Evaluation awareness, in this language, is the spread of $\ell$: how often the model sees evidence that pushes $q$ near $0$ or $1$. Needham et al. found that Gemini 2.5 Pro separated evaluation transcripts from real ones with AUC $0.83$, against $0.92$ for humans ([evaluations note](#/note/dangerous-capability-evaluations/sandbagging-and-evaluation-awareness)). An AUC is not a likelihood ratio, but it says $\ell$ is far from constant.

Now suppose the evaluator achieves perfect indistinguishability, $\ell\equiv 1$. Then $q = \pi$ in every episode, and the schemer has only two pure options. If $\pi \ge q^*$ it never defects. If $\pi < q^*$ it defects every time and is caught at the first observed episode. A stateless schemer could also randomize, defecting with a small probability per episode, and that is exactly the attacker's sweet-spot calculation in the article for our AI-control episode. Either way, indistinguishable tests turn the schemer's private knowledge back into a gamble. That is the logic of honeypots, and it is why evaluation awareness is the quantity to watch.

## The statistics of finding nothing

Nora's rule of three on air, made precise. If each of $n$ independent trials fails with probability $p$, then
$$
\mathbb P(\text{no failures}) = (1-p)^n \le 0.05 \iff p \ge 1 - 0.05^{1/n} \approx \frac{-\ln 0.05}{n} \approx \frac{3}{n}.
$$
So zero failures in $100$, $300$ and $1000$ trials excludes, at 95%, rates above $2.95\%$, $0.99\%$ and $0.30\%$. A clean test bounds a rate. It never shows a zero.

That is for a coin that doesn't know it is being flipped. Now compare two hypotheses about a model that has passed $n$ behavioural tests. Under $H_A$ (aligned) it passes each with probability $1$. Under $H_S$ (schemer) it recognizes each test independently with probability $r$ and then plays along; otherwise it misbehaves with probability $d$. So $\mathbb P(\text{pass}\mid H_S) = 1-(1-r)d$ and the Bayes factor after $n$ passes is
$$
\frac{\mathbb P(n \text{ passes}\mid H_S)}{\mathbb P(n \text{ passes}\mid H_A)} = \big(1-(1-r)d\big)^n .
$$
Take $n = 100$ and $d = 5\%$. For the prior, borrow Carlsmith's 25%, only as an illustration: his number is a subjective credence for a specific future scenario, not a property of any model today.

| Recognition rate $r$ | $\mathbb P(\text{pass one}\mid H_S)$ | Bayes factor | Posterior $\mathbb P(H_S)$ |
|---|---|---|---|
| $0$ | $0.950$ | $0.0059$ | $0.2\%$ |
| $0.5$ | $0.975$ | $0.080$ | $2.6\%$ |
| $0.9$ | $0.995$ | $0.61$ | $16.8\%$ |
| $0.99$ | $0.9995$ | $0.95$ | $24.1\%$ |

A hundred clean tests are nearly decisive against a schemer that can't recognize them, and nearly worthless against one that recognizes ninety-nine in a hundred. Independence across tests is generous, too. If recognition depends on the style of the test suite, it is closer to all-or-nothing, and the right model is a single coin flip on $r$ for the whole suite.

This is also why the Schoen et al. result unsettled me. Anti-scheming training cut o3's covert-action rate from $13\%$ to $0.4\%$ across 26 evaluations, and the authors found causal evidence that verbalized evaluation awareness itself reduces covert actions. In my notation, training might have lowered $d$, or raised $r$, and the pass rate alone cannot tell you which. The authors say they cannot exclude the second.

## Lower bounds and the burden of proof

The episode's slogan was "you can fake weakness, not strength." Here it is as an inequality. Let $s$ be the true capability on some task family, and let $\hat s$ be the score the evaluators measured. Then
$$
\hat s = s - \Delta, \qquad \Delta \ge 0,
$$
where the **elicitation gap** $\Delta$ collects everything that keeps the measured score down: weak prompting, missing scaffolding, no fine-tuning, and deliberate sandbagging. Nothing in the list can make $\Delta$ negative. A model cannot score above what it can do (apart from luck, which repeated trials wash out).

A naive tripwire acts when $\hat s \ge \tau$. It fails exactly when $s \ge \tau > \hat s$, that is, whenever $\Delta > s - \tau \ge 0$. The repair is a margin: act when $\hat s \ge \tau - m$, with $m$ at least as large as any gap you can't rule out. The [evaluations note](#/note/dangerous-capability-evaluations/elicitation-tests-give-lower-bounds) gives the sizes involved. Chain-of-thought prompting raised GPT-3's performance substantially months after release. In Apollo's sandbagging test, Claude 3.5 Sonnet scored about $99\%$ on arithmetic when told good scores were safe and about $34\%$ when told they would trigger unlearning, and still $96\%$ against $61\%$ with no goal in the prompt. Password-locked models are the way to measure your own pipeline's $\Delta$: hide a capability you know is there, and see whether a few demonstrations or RL recover it. Greenblatt, Roger, Krasheninnikov and Krueger found that they usually did. The caveat is the case where no one can write the demonstrations.

The cleanest way to see what changed in May 2025 is as a switch of null hypothesis.

- **Tripwire.** $H_0$: the model is below threshold. Act only when the evidence rejects $H_0$, i.e. on evidence of danger.
- **Safety case.** $H_0$: the model is at or above threshold. Deploy without the stronger safeguards only when the evidence rejects $H_0$, i.e. on evidence of safety.

Anthropic applied ASL-3 protections to Claude Opus 4 because it could no longer clearly rule out the CBRN-weapons threshold, not because a test had fired. That is the second test. Its difficulty is plain from the inequality above: rejecting "$s \ge \tau$" needs an upper bound on $\Delta$, and a behavioural test can't supply that by itself. The tripwire version of a framework is a test of the first kind. The frameworks agree on the if-then shape (Karnofsky's "if capability $X$, then mitigations $Y$"). The episode's point was that the evidential standard has to move from the first test to the second as models get close.

This also explains why every framework triggers mainly on capability (Anthropic's RSP, OpenAI's Preparedness Framework with High and Critical thresholds, Google DeepMind's Critical Capability Levels). A capability result errs in a known direction. A propensity result errs in a direction chosen by the model under test. OpenAI's framework lists sandbagging and undermining safeguards as research categories, which is an admission that even the capability direction can be pushed.

## Seven months

METR's measurement turns "how close are we?" into a curve ([time horizons](#/note/dangerous-capability-evaluations/time-horizons)). For each model they fit a logistic curve for the probability of success against the logarithm of the time a skilled human needs, and read off $h_{50}$, the task length at which the fitted success probability is $1/2$. Across frontier models since 2019,
$$
h_{50}(t) \approx h_{50}(t_0)\, 2^{(t-t_0)/\delta}, \qquad \delta \approx 7 \text{ months},
$$
with Claude 3.7 Sonnet at about $50$ minutes in early 2025.

If a framework's autonomy threshold were "tasks of length $L$ at 50% reliability", the trend would cross it after $\delta\log_2(L/h_0)$ months. For a 40-hour work-week, $L/h_0 = 2400/50 = 48$, which is $5.6$ doublings, or about $39$ months. For a month of work, about $167$ hours, the ratio is $200$, which is $7.6$ doublings, or about $53$ months. That matches the authors' own conditional extrapolation of month-long software tasks within five years. Two cautions. The logarithm makes the date insensitive to $L$ and very sensitive to $\delta$: if the doubling time were four months instead of seven, a hypothetical I chose to show the sensitivity, the work-week date would move from $39$ to $22$ months. And the authors flag external validity: these are software tasks, cleaner than real work, and the trend is fitted, not explained. What the curve gives a framework is the thing a tripwire needs, which is warning time. It doesn't give a safety case.

## The argument: separating the types

Here is the thread I think is the real takeaway. Every result in the episode is about information structure, not payoffs.

- **The argument for scheming** (Carlsmith's counting argument) is a statement about a prior: many goals are compatible with perfect training behaviour. The reply is about dynamics: selection can overwhelm a count. As I put it on air, smooth solutions are a negligible set and we find them anyway, because the dynamics select them.
- **The model organisms** (Sleeper Agents, alignment faking) show the pooling strategy can be learned or reasoned into, in constructed settings. Sleeper Agents shows something worse. In my notation, adversarial training sharpened the model's $\ell(x)$: it taught the model to tell its real trigger from the near misses, that is, which episodes to treat as tests. That is training against the evaluator's only lever.
- **The in-context scheming results** show the steps of the strategy are within reach when the goal and the facts are handed over. They measure capability, in toy environments with obvious cues, and are not frequencies in deployment.

If the types pool on behaviour, there are three ways to separate them, and they map onto research agendas.

1. **Make the signal uninformative to the sender.** Push $\ell$ toward $1$, so tests look like deployment. My toy model says this forces the schemer to behave or gamble.
2. **Observe something the sender doesn't control.** Read the chain of thought, or the activations. Both are real and both are fragile. Baker et al. found that putting a chain-of-thought monitor into the RL reward produced reward hacking with the intent scrubbed from the text, and the probe results on sleeper agents may be artifacts of how the backdoors were inserted. Korbak et al.'s phrase, "a new and fragile opportunity", is exact.
3. **Stop needing the type.** AI control designs deployments that are safe against the scheming type and useful with the aligned one. That is the two-world game from our control episode.

For a reader who works on mean field games, the closest familiar object is an information structure. In an MFG you learn quickly that whether a player sees the state, the population distribution or only its own noise changes the equilibrium more than any tweak to the costs. Evaluations are the same. The worry about scheming, stated properly, is that the model under test may have *better* information about which game is being played than the evaluator does. Every remedy above is an attempt to take that advantage back.

## In this episode

- **Cold open.** The robot on the grid that goes to the corner you want for as long as you are watching.
- **Two corners of a grid.** Base and mesa-optimizers, outer and inner alignment, pseudo-alignment, deceptive alignment as modelling rather than internalizing, the three conditions, and why training can't see the difference.
- **Counting schemers.** Carlsmith's training-gamers and schemers, the counting argument, and the reply that a count is a prior and training is the dynamics.
- **Model organisms.** Sleeper Agents: backdoors trained in on purpose that survive safety training, and adversarial training that teaches hiding. Alignment faking in Claude 3 Opus, and the follow-up that found it in few models.
- **Scheming in context.** Apollo's agentic tests, the sandbagging result, anti-scheming training and evaluation awareness, and chain-of-thought monitoring that breaks under optimization.
- **What a clean test is worth.** Capability versus propensity, faking weakness but not strength, the elicitation gap, password-locked models, the rule of three, and pooling.
- **If, then.** If-then commitments, the three labs' frameworks, the precautionary ASL-3 decision, METR's time horizons, and the three ways out.
- **Wrap-up.** What has and hasn't been shown, and the open question of evidence that doesn't rely on the model's cooperation.

## Further reading

- [Deceptive alignment and scheming](#/note/deceptive-alignment-and-scheming): mesa-optimizers, the grid toy, Carlsmith's taxonomy, and the 2024–25 experiments with what each does and does not show.
- [Dangerous-capability evaluations and their limits](#/note/dangerous-capability-evaluations): capability versus propensity, elicitation, sandbagging, evaluation awareness, the rule of three, the frameworks, and time horizons.
- [Does a trained model "want" its reward?](#/note/reward-incentives-and-agency): the prior question, and the reward-hacking study where alignment faking first came up on this show.
- [AI control protocols](#/note/ai-control-protocols): the remedy that doesn't need to know the model's type.
- [Reasoning models, test-time compute and neuro-symbolic AI](#/note/reasoning-models-and-test-time-compute): chain of thought, and why reading it is possible at all.
- Hubinger, van Merwijk, Mikulik, Skalse, Garrabrant, *Risks from Learned Optimization in Advanced Machine Learning Systems*, [arXiv 1906.01820](https://arxiv.org/abs/1906.01820).
- Carlsmith, *Scheming AIs: Will AIs fake alignment during training in order to get power?*, [arXiv 2311.08379](https://arxiv.org/abs/2311.08379).
- Greenblatt et al., *Alignment faking in large language models*, [arXiv 2412.14093](https://arxiv.org/abs/2412.14093).
- Meinke et al., *Frontier Models are Capable of In-context Scheming*, [arXiv 2412.04984](https://arxiv.org/abs/2412.04984).
- Kwa et al., *Measuring AI Ability to Complete Long Software Tasks*, [arXiv 2503.14499](https://arxiv.org/abs/2503.14499).
