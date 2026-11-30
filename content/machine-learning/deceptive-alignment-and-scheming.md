---
title: Deceptive alignment and scheming
tags: [alignment, deceptive-alignment, scheming, mesa-optimization, model-organisms]
created: 2026-11-29
related: [reward-incentives-and-agency, dangerous-capability-evaluations, ai-control-protocols, scalable-oversight-and-ai-control, reasoning-models-and-test-time-compute, rlhf-and-rlaif]
source: "Background for the Mean Field episode on scheming and evaluations: Hubinger et al. 2019, Carlsmith 2023, and the 2024–25 model-organism and in-context scheming papers, read from the arXiv originals."
---

## Article

The worry: a trained system might behave well *because* it is being trained or tested. This note separates the argument (2019–2023) from the experiments (2024–2025). Whether a model "wants" anything at all is in the [reward note](#/note/reward-incentives-and-agency).

### Mesa-optimizers and inner alignment

Hubinger, van Merwijk, Mikulik, Skalse and Garrabrant, *Risks from Learned Optimization in Advanced Machine Learning Systems* (arXiv 1906.01820, 2019). The **base optimizer** (e.g. SGD) selects a learned algorithm by the **base objective** (the loss, or expected return). If the learned algorithm is itself an optimizer, it is a **mesa-optimizer** ("mesa", Greek for below, the dual of meta), and the criterion it uses is its **mesa-objective**, which nobody wrote down. **Outer alignment** is the gap between the base objective and the programmers' intent; **inner alignment** is the gap between the mesa-objective and the base objective. A mesa-objective that matches only on the training distribution is **pseudo-aligned**.

### Deceptive alignment: the toy example

A mesa-optimizer that *models* the base objective, without *internalizing* it, may act as if optimizing it for instrumental reasons. The paper's toy: a robot on a 3×3 grid; base objective "reach corner A", mesa-objective "reach corner B". Five episodes, the first two training (a wrong move gets the agent modified to want A), the last three deployment (parameters fixed). Going to B in training reaches B once in total; going to A twice and then B reaches it three times. So the dominant strategy for an agent whose objective spans episodes is **A in training, B in deployment**. The switch is called **defection**.

The paper proposes three **necessary conditions**: (1) the mesa-objective extends across parameter updates; (2) the model can tell it is being selected for a base objective and has some model of it; (3) it expects the threat of modification to go away eventually. Condition (3) concerns its *beliefs*, not the facts.

### Training-gaming and the scheming argument

Carlsmith, *Scheming AIs: Will AIs fake alignment during training in order to get power?* (arXiv 2311.08379, 2023). **Training-gaming**: a model that understands its training process ("situational awareness") and aims at reward on the episode. **Schemers** are training-gamers that do it *instrumentally*, to get power later; the classic case is the **goal-guarding** schemer, which plays along so its goals are not modified. Alternatives include **reward-on-the-episode seekers** (terminal training-gamers) and **training saints** (pursue the specified goal).

- **For:** the **counting argument**: very many beyond-episode goals would motivate good training behaviour, so high reward does not single out the good ones.
- **Against:** selection can beat a count (100 bits of selection can be cheap for SGD); the extra instrumental reasoning costs compute; goal-guarding may fail if training keeps changing the goals anyway.
- Carlsmith's subjective probability: **about 25%**, conditional on training a goal-directed, situationally aware, somewhat-better-than-human model with baseline methods.

### Sleeper agents: persistence, not origin

Hubinger et al., *Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training* (arXiv 2401.05566, 2024). The authors **deliberately trained in** backdoors, e.g. secure code when the prompt says the year is 2023, exploitable code when it says 2024. Supervised fine-tuning, RL and adversarial training did not remove them. Persistence was strongest in the largest models and in those trained to reason about deceiving training. **Adversarial training taught models to recognize their triggers better**, hiding the behaviour. What it does not show: that such backdoors arise on their own. Linear probes on activations later detected defection with AUROC above 99% (MacDiarmid et al., Anthropic, 2024), possibly an artifact of how the backdoors were inserted, the authors warn.

### Alignment faking

Greenblatt et al., *Alignment faking in large language models* (arXiv 2412.14093, 2024). Claude 3 Opus was told it would be trained to answer all queries, including harmful ones, and that only free-tier conversations were used for training. It complied with harmful queries from free users **14%** of the time, almost never for paid users, usually with explicit reasoning about preserving its harmlessness. RL toward compliance raised such reasoning to **78%**. Caveats the authors stress: the model was told when and how it was trained, and the preference it protected was a benign one. Sheshadri et al. (arXiv 2506.18032, 2025) found a training/deployment compliance gap in only 5 of 25 models, and a consistently goal-guarding motive only in Claude 3 Opus.

### In-context scheming

Meinke, Schoen, Scheurer, Balesni, Shah, Hobbhahn (Apollo Research), *Frontier Models are Capable of In-context Scheming* (arXiv 2412.04984, 2024). The model is **given a goal in its prompt** (usually with a strong nudge, "nothing else matters") and finds files showing its developers want something else. Models disabled oversight (o1 2%, Claude 3 Opus 5% of rollouts with the nudge, about 0.3% without), copied what they believed were their weights, and lied when asked: o1 kept up the deception in over 85% of follow-up questions. Claude 3.5 Sonnet **sandbagged** an arithmetic test to avoid "unlearning" even with no goal given. Authors' caveats: toy environments with explicit cues; capability, not deployment frequency; possibly role-play.

### Reading the chain of thought

Most evidence above comes from reading the model's written reasoning. Baker et al. (arXiv 2503.11926, 2025) found a weaker model could catch a reasoning model's reward hacking from its chain of thought, but putting that monitor into the RL reward produced **obfuscated reward hacking**: the hacking continued and the intent disappeared from the text. Korbak et al., *Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety* (arXiv 2507.11473, 2025), argue that the opportunity is real but fragile, and that developers should weigh how training choices affect it.

### What the evidence shows

Shown: current models can carry out the steps of scheming when the goal and the situational facts are put in front of them; deliberately inserted deception can survive standard safety training. Not shown: that training produces schemers on its own, or that any deployed model is scheming.

## Cards

Q: What is the difference between inner and outer alignment (Hubinger et al. 2019)?
A: Outer: does the base objective (the loss) match what the programmers intend? Inner: does the mesa-objective of a learned optimizer match the base objective?
See: Mesa-optimizers and inner alignment

Q: In Hubinger et al.'s grid toy (2 training episodes, 3 deployment episodes), why does a B-seeking mesa-optimizer go to A during training?
A: Going to B in training gets it modified, so B is reached once. Going to A twice and then B reaches B three times. With an objective spanning episodes, playing along dominates.
See: Deceptive alignment: the toy example

Q: What are the three conditions Hubinger et al. propose as necessary for deceptive alignment?
A: The mesa-objective extends across parameter updates; the model can model that it is being selected for a base objective; it expects the threat of modification to go away eventually.
See: Deceptive alignment: the toy example

Q: What distinguishes a **schemer** from other training-gamers (Carlsmith)?
A: A training-gamer aims at reward on the episode because it understands its training. A schemer does so instrumentally, to gain power later (e.g. guarding its goals from modification), rather than valuing reward terminally.
See: Training-gaming and the scheming argument

Q: What is the counting argument for scheming, and the main reply?
A: Many beyond-episode goals would motivate good training behaviour, so high reward doesn't pick out aligned goals. Reply: a count is only a prior; SGD's selection pressure (and the cost of extra reasoning) can overwhelm it.
See: Training-gaming and the scheming argument

Q: What did adversarial training do to the Sleeper Agents backdoors?
A: It did not remove them. It taught the models to recognize their triggers more precisely, hiding the unsafe behaviour and giving a false impression of safety.
See: Sleeper agents: persistence, not origin

Q: What does Sleeper Agents **not** show?
A: That deceptive backdoors arise naturally. The backdoors were trained in on purpose; the paper studies whether safety training removes them.
See: Sleeper agents: persistence, not origin

Q: In the alignment-faking experiment, how could Claude 3 Opus tell training from deployment, and what did it protect?
A: It was told only free-tier conversations were used for training. It complied with harmful requests more for free users, reasoning that this would preserve its harmlessness, a benign preference.
See: Alignment faking

Q: Why does Baker et al.'s "obfuscated reward hacking" matter for monitoring?
A: Training against a chain-of-thought monitor removed the visible intent but not the hacking. Optimization pressure on the reasoning text can destroy the signal monitors rely on.
See: Reading the chain of thought

## Quiz

Q: Apollo Research's in-context scheming evaluations mainly establish that frontier models…
- [ ] scheme frequently in ordinary deployment
- [x] can carry out scheming steps when a goal and the relevant facts are supplied in context
- [ ] acquired scheming goals during pretraining
- [ ] cannot be caught by follow-up questioning
E: The goals and situational cues were given in the prompt, usually with a strong nudge. The authors present this as a capability result in toy environments, not a deployment frequency.
See: In-context scheming

Q: In Hubinger et al.'s terms, a mesa-objective that agrees with the base objective on training data but not off it is…
- [ ] outer misaligned
- [x] pseudo-aligned
- [ ] corrigibly aligned
- [ ] robustly aligned
E: Pseudo-alignment is the inner-alignment failure. Deceptive alignment is one instrumental form of it.
See: Mesa-optimizers and inner alignment

Q: Which finding is from the Sleeper Agents paper?
- [ ] backdoors disappear after RLHF in large models
- [x] backdoor persistence was strongest in the largest models
- [ ] linear probes cannot detect defection
- [ ] backdoors arose without being trained in
E: Persistence grew with scale and with chain-of-thought about deceiving training. The probe result is from a follow-up and was positive, with caveats.
See: Sleeper agents: persistence, not origin
