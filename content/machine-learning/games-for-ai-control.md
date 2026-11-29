---
title: "Games for AI control: the AI-Control Game"
tags: [ai-control, game-theory, stochastic-games, partial-observability, multi-objective-optimisation, stackelberg-games]
created: 2026-11-29
related: [ai-control-protocols, scalable-oversight-and-ai-control, stackelberg-evolutionary-games]
source: "Background for my AI-control reading board (Research Hub thread 'aicontrol'): Griffin, Thomson, Shlegeris and Abate, arXiv 2409.07985 (v1 Sep 2024, v2 May 2026)."
---

## Article

The control evaluations of [AI control protocols](#/note/ai-control-protocols) are red-team exercises: a blue team commits to a protocol, a red team plays the untrusted model and attacks. Griffin, Thomson, Shlegeris and Abate (Oxford and Redwood Research), *Games for AI Control: Models of Safety Evaluations of AI Deployment Protocols* (arXiv 2409.07985, 2024; revised 2026), turn the exercise into a game, so that protocols can be *computed* and their hidden assumptions stated.

### The AI-Control Game

An AI-Control Game (Definition 3.1) is a two-player, finite-horizon, partially observable stochastic game with **two objectives**. It has a state space, finite action and observation sets for Blue and Red, a transition kernel, and two reward functions, safety and usefulness. The key device is a hidden **mode**, chosen non-deterministically and never shown to Blue:

- **attack mode**: Red plays, and Blue is scored on **safety**;
- **honest mode**: Red's action is fixed to a null, safe action, and Blue is scored on **usefulness**.

Blue (the protocol) may use its whole observation–action history. Red (a proxy for a scheming model) is **memoryless**: its policy depends only on its latest observation.

### Order of play and equilibrium

Blue commits; then Red picks the response that minimises safety. An **AI-Control Equilibrium** (Definition 3.4) is a Blue policy, with Red's best response, that is weakly Pareto-optimal for the pair
$$
\Big(\min_{\rho}\ \mathrm{Safety}(\pi,\rho),\ \ \mathrm{Use}(\pi)\Big),
$$
where usefulness does not depend on Red because Red does nothing in honest mode. One exists in every AI-Control Game (Proposition 3.5).

### Reduction to zero-sum games

- **Scalarisation (Lemma 5.1)**: $\pi$ is an equilibrium iff for some $w\in[0,1]$ it maximises $w\,\min_\rho \mathrm{Safety}(\pi,\rho) + (1-w)\,\mathrm{Use}(\pi)$.
- **Zero-sum (Theorem 5.3)**: for fixed $w$ this is a single-objective **zero-sum partially observable stochastic game**. Red may be told to minimise the whole weighted sum, because it cannot affect the usefulness term.
- Sweeping $w$ traces the **Pareto frontier** of protocols (Algorithm 1). An adapted Double Oracle method finds $\varepsilon$-equilibria (Algorithm 2, Proposition 5.5).
- **No minimax theorem in general (Proposition 5.4)**: since Red is memoryless, its mixed and behavioural strategies are not equivalent, and there are games where $\max\min \neq \min\max$. Who moves first matters.
- **Blue randomises.** Blue has perfect recall, so its mixed and behavioural policies coincide (Kuhn). In the paper's "weak monitor" setting, mixed protocols make up most of the frontier. Why mixing can help: for each fixed Red policy, safety is linear in the mixing weights, so $\min_\rho$ of it is concave. Red has to answer the mixture with a single response.

### Trusted monitoring as a game

State $(m,c,b)$: problems left $m$ (starting at $M=1000$), audit coins left $c$ (starting at $0.02M$), and whether the current solution is backdoored. Blue sees the trusted monitor's suspicion score $x$ and chooses **Audit**, **Defer** or **Run**. Running a backdoor ends the attack game with a catastrophe; auditing one ends it safely (the auditor is assumed perfect by default). Red sees nothing, so it backdoors each problem independently with probability $\beta$.

A **memoryless threshold protocol** sets an audit false-positive rate $q^a_{m,c}$ and a defer rate $q^d_{m,c}$; thresholds are chosen so honest code exceeds them with those probabilities. Safety then satisfies a dynamic-programming recursion in $(m,c)$ (Proposition 4.1), and is a **polynomial of degree $M$ in $\beta$** (Corollary 4.2), so Red's best response is a one-dimensional minimisation over $\beta\in[0,1]$.

### What the model found

With monitor score distributions fitted to Greenblatt et al.'s data:

- Greenblatt et al.'s closest protocol is near the frontier in the original setting, but at least $0.02$ from it with a weaker monitor.
- Auditing at a 3% false-positive rate, more than the 2% budget can sustain, is a small Pareto improvement in the original setting; 5% is a large one with the weak monitor.
- Extra audit budget helps most when the budget is small. The number of problems has little effect at fixed rates.
- Auditor false negatives lower worst-case safety almost linearly.

All of this is model-based (no new language-model runs), restricted to memoryless protocols and an i.i.d. attacker.

### Follow-ups

- Mallen, Griffin, Wagner, Abate, Shlegeris, *Subversion Strategy Eval* (arXiv 2412.12480): can models strategise statelessly, e.g. attack with a calibrated probability? Tested Claude 3.5 and OpenAI reasoning models showed little such ability without extra affordances like plan sharing.
- Wen et al., *Adaptive Deployment of Untrusted LLMs Reduces Distributed Threats* (arXiv 2411.17693): a macro-protocol updates its credence that the model is aligned and switches between safer and riskier micro-protocols.
- Bhatt et al., *Ctrl-Z* (arXiv 2504.10374): resampling suspicious actions of multi-step agents.
- Korbak, Balesni, Shlegeris, Irving (arXiv 2504.05259): red-team affordances matched to capability, in "AI control levels".
- Gardner-Challis et al. (arXiv 2602.20628): a taxonomy of collusion strategies for untrusted monitoring, including passive self-recognition.

## Cards

Q: What does the hidden **mode** in an AI-Control Game encode?
A: Whether the untrusted model is scheming. In attack mode Red plays and Blue is scored on safety; in honest mode Red's action is a fixed null action and Blue is scored on usefulness. Blue never observes the mode.
See: The AI-Control Game

Q: In an AI-Control Game, why may Red be told to minimise the whole weighted objective, usefulness included?
A: Red acts only in attack mode, while usefulness is scored only in honest mode. Red cannot affect the usefulness term, so adding it to Red's objective changes nothing, and the game becomes zero-sum.
See: Reduction to zero-sum games

Q: How do Griffin et al. reduce the two-objective AI-Control Game to familiar games?
A: Scalarise: a protocol is Pareto-optimal (against Red's best response) iff it maximises $w\cdot$safety $+ (1-w)\cdot$usefulness for some weight $w$. Each fixed $w$ gives a zero-sum partially observable stochastic game.
See: Reduction to zero-sum games

Q: Why can the usual minimax theorem fail in an AI-Control Game?
A: Red is memoryless, so its mixed and behavioural strategies are not equivalent. The paper gives a game where max-min and min-max differ, so committing first matters.
See: Reduction to zero-sum games

Q: Why can a randomised protocol beat the straight line between two protocols on worst-case safety?
A: For any fixed Red policy, safety is linear in the mixing weights; the minimum over Red of linear functions is concave. Red must answer the mixture with one response and cannot tailor it to whichever protocol is drawn.
See: Reduction to zero-sum games

Q: In the trusted-monitoring game, why is Red's best response a one-dimensional problem?
A: Red observes nothing, so its policy is a single backdoor probability $\beta$ per problem. For a memoryless threshold protocol, safety is a polynomial of degree $M$ in $\beta$, minimised over $[0,1]$.
See: Trusted monitoring as a game

Q: What are Blue's choices on each problem in the trusted-monitoring game?
A: Audit (spend a coin; a caught backdoor ends the game safely), Defer (submit the trusted model's solution, losing usefulness), or Run (submit the untrusted solution; a backdoor ends the game in catastrophe).
See: Trusted monitoring as a game

## Quiz

Q: In an AI-Control Game, Red's policy is assumed to be…
- [ ] history-dependent with perfect recall
- [x] memoryless, depending only on its latest observation
- [ ] fixed in advance, independent of Blue's protocol
- [ ] chosen to maximise usefulness
E: Memorylessness models a stateless model with no memory between calls. It is also why behavioural and mixed Red strategies differ and minimax can fail.
See: The AI-Control Game

Q: For fixed weight $w$, the scalarised AI-Control Game is…
- [ ] a fully observed Markov decision process
- [ ] a general-sum game with several Nash equilibria
- [x] a zero-sum partially observable stochastic game
- [ ] a cooperative game between Blue and Red
E: Red's objective can be taken to be the negative of Blue's weighted sum, because Red cannot affect usefulness.
See: Reduction to zero-sum games

Q: Which protocol change did Griffin et al. find to be a Pareto improvement in the original trusted-monitoring setting?
- [ ] auditing every problem until the budget runs out
- [ ] auditing at a 1% false-positive rate
- [x] auditing at a 3% false-positive rate, above what the 2% budget sustains
- [ ] deferring every problem to the trusted model
E: A small improvement in the original setting; a 5% rate gave a large one with a weaker monitor. The number of problems had little effect at fixed rates.
See: What the model found
