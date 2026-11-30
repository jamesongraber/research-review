---
title: "Commitment and verification in AI governance: dilemma or stag hunt?"
tags: [ai-governance, stag-hunt, prisoners-dilemma, commitment, verification, arms-control, compute-governance]
created: 2026-11-29
related: [ai-race-models, stag-hunt-risk-dominance, two-strategy-games, stochastic-stability, supermodular-games, bayesian-persuasion]
source: "Background for the Mean Field episode 'Racing to the precipice'. Checked against Askell, Brundage and Hadfield, arXiv 1907.04534 (2019, full text); Sastry, Heim et al., 'Computing Power and the Governance of AI', arXiv 2402.08797 (2024, full text); Karnofsky, 'If-Then Commitments for AI Risk Reduction' (Carnegie Endowment, Sept 2024); the abstract of Jervis, World Politics 30(2) (1978); Shavit, arXiv 2303.11341 (2023, abstract). The verification toy model is my own illustration."
---

## Article

A [race model](#/note/ai-race-models) says competition can erode safety. What can be done about it depends on which game the race is. In a Prisoner's Dilemma, racing is a dominant strategy and only changing the payoffs helps. In a Stag Hunt, mutual caution is already an equilibrium and the problem is trust. Commitment and verification act differently in the two.

### Dilemma or stag hunt

Two developers each choose Cautious or Race. Write $R$ for mutual caution, $P$ for mutual racing, $T$ for racing against a cautious rival, $S$ for being cautious against a racer.

- **Prisoner's Dilemma**: $T > R > P > S$. Racing is better whatever the rival does. This fits when leading pays a lot privately (a winner-take-all prize) and the cost of a disaster is shared or discounted.
- **Stag Hunt**: $R > T \ge P > S$. If the rival is cautious, you prefer caution too, but caution against a racer is the worst outcome. This fits when the shared downside of a reckless race is large and the gain from a unilateral lead is modest.

Which one describes AI development is an empirical question, not something the models settle. Jervis (1978) used exactly these two games for the security dilemma: cooperation is more likely when the gains from exploiting and the costs of being exploited are low, mutual cooperation pays well, mutual defection is costly, and each side expects the other to cooperate. Askell, Brundage and Hadfield (2019) list the same five levers for AI developers: **high trust, shared upside, low exposure, low advantage, shared downside**. They also note that repetition with reciprocity can make a Prisoner's Dilemma look like a Stag Hunt, and that a Stag Hunt is the easier problem.

### Risk dominance decides the long run

In the Stag Hunt both outcomes are strict equilibria. Caution is [payoff-dominant](#/note/stag-hunt-risk-dominance) ($R > P$), but it is **risk-dominant** only if $R - T > P - S$. Caution is a best reply iff you believe the rival is cautious with probability at least
$$
p^* = \frac{P - S}{(R - T) + (P - S)} .
$$
This matters beyond static analysis: under noisy best-response or rare-mutation dynamics the risk-dominant equilibrium is the [stochastically stable](#/note/stochastic-stability) one. A Stag Hunt where racing is risk-dominant drifts to racing in the long run even though everyone prefers caution. With a continuum of effort levels and strategic complements the game is [supermodular](#/note/supermodular-games), with a least and a greatest equilibrium; that is the many-action version of the same coordination problem.

### Commitment devices

Schelling's point (*The Strategy of Conflict*, 1960) is that the ability to bind yourself can be valuable. But an **unconditional** commitment to caution is simply exploited in a Prisoner's Dilemma. What helps is a **conditional** commitment: "I stay cautious as long as you do." That requires seeing what the other side does, which is why commitment and verification come as a pair. In a Stag Hunt a credible signal can be enough, because nobody wants to leave mutual caution once they trust it.

### How verification changes the game

A toy model (mine). Suppose a racer facing a cautious rival is detected with probability $q$, early enough that the rival switches to racing. Then
$$
T_q = (1-q)T + qP, \qquad S_q = (1-q)S + qP .
$$
Detection lowers the temptation and raises the floor. Two thresholds follow:
- a Prisoner's Dilemma becomes a Stag Hunt ($T_q < R$) iff $q > \dfrac{T - R}{T - P}$;
- caution becomes risk-dominant ($R - T_q > P - S_q$) iff $q > 1 - \dfrac{R - P}{T - S}$.

With $(R,T,P,S) = (4,5,1,0)$: $q > 1/4$ turns the dilemma into a stag hunt and $q > 2/5$ makes caution risk-dominant. The key assumption is "early enough": detection after the race is won is worth nothing. That is the role of **breakout time** in nuclear safeguards.

### Compute governance

Sastry, Heim et al. (2024) argue that compute is a good handle because it is **detectable, excludable, quantifiable**, and made by an **extremely concentrated supply chain**. It can support three governance capacities: **visibility** (knowing who trains what), **allocation** (steering resources) and **enforcement**. Proposed mechanisms include chip tracking and on-chip firmware that records training runs (Shavit 2023). The authors' caveats: risks to privacy, economic harms and centralisation of power; and algorithmic and hardware efficiency keep lowering the compute needed for a given capability, so compute rules may govern *when* capabilities spread rather than *whether*.

### Arms-control analogies and their limits

- **Test bans.** The 1963 Partial Test Ban Treaty banned tests in the atmosphere, outer space and under water. Underground tests were left out largely because the parties could not agree on on-site inspections and on detecting them. The scope of the agreement followed what could be verified. The 1996 Comprehensive Test Ban Treaty has not entered into force.
- **Safeguards.** Sastry et al. compare training to uranium enrichment: both turn a scarce, trackable input into a dangerous output, and IAEA-style accounting tracks the input.
- **Limits.** Their own caveats: a model has far more uses than enriched uranium, chips are where processing happens rather than the material processed, and weights are software that can be copied. Verification also trades against secrecy. "Information barriers", which reveal one bit (compliant or not) and nothing else, are a partial answer. In the language of [Bayesian persuasion](#/note/bayesian-persuasion), they are a signal designed in advance to reveal only what the agreement needs (my gloss).

### Conditional commitments: if-then policies

Karnofsky (2024) describes **if-then commitments**: if a model has capability X (a "tripwire"), then mitigations Y must be in place, or deployment and development pause. Karnofsky points to several frontier developers' published safety frameworks as examples of this form. Their appeal is that people who disagree about *when* a risk arrives can agree on *what* to do if it does. They depend on evaluations that may miss capabilities, and incomplete adoption can disadvantage those who comply in a race. Game-theoretically, a tripwire conditions on the *state* (a capability), not on rivals' *actions*. It only addresses the race if it is reciprocal or enforced.

## Cards

Q: In payoff letters $(R,T,P,S)$, what distinguishes a Prisoner's Dilemma race from a Stag Hunt race?
A: PD: $T > R$, so racing pays even against a cautious rival and racing dominates. Stag Hunt: $R > T$, so mutual caution is an equilibrium; the risk is $S$, being cautious against a racer.
See: Dilemma or stag hunt

Q: When does an AI race look more like a Stag Hunt than a Prisoner's Dilemma?
A: When the shared downside of a reckless race is large and a unilateral lead gains little, so each prefers caution if the other is cautious. A large private winner-take-all prize with an externalised disaster points to a PD.
See: Dilemma or stag hunt

Q: Askell, Brundage and Hadfield's five factors that favour cooperation on responsible AI development?
A: High trust, shared upside (mutual cooperation pays), low exposure (unreciprocated caution costs little), low advantage (defecting gains little), shared downside (mutual defection is costly).
See: Dilemma or stag hunt

Q: In a Stag Hunt race where caution is payoff-dominant but racing is risk-dominant, which outcome do noisy long-run dynamics select, and why?
A: Racing. Under rare mistakes or mutations the risk-dominant equilibrium is stochastically stable: leaving its basin needs more simultaneous deviations.
See: Risk dominance decides the long run

Q: Why is an unconditional commitment to caution not enough in a Prisoner's Dilemma, and what is needed instead?
A: Racing remains a best reply to a committed-cautious rival, so the commitment is exploited. A conditional commitment (cautious as long as you are) changes rivals' incentives, and it needs verification to observe compliance.
See: Commitment devices

Q: In the toy model where a racer is detected with probability $q$ and the rival then races too, how does verification act on the payoffs?
A: $T_q = (1-q)T + qP$ and $S_q = (1-q)S + qP$: it lowers the temptation and raises the sucker payoff. Large enough $q$ turns a PD into a Stag Hunt ($q > (T-R)/(T-P)$) and makes caution risk-dominant ($q > 1-(R-P)/(T-S)$).
See: How verification changes the game

Q: What four properties make compute a governance handle, according to Sastry, Heim et al. (2024)?
A: It is detectable, excludable and quantifiable, and it is produced by an extremely concentrated supply chain.
See: Compute governance

Q: What does the 1963 Partial Test Ban Treaty illustrate about verification?
A: It banned atmospheric, space and underwater tests but left out underground ones, largely because the parties could not agree on on-site inspections and detection. Agreements tend to cover what can be verified.
See: Arms-control analogies and their limits

## Quiz

Q: A race has payoffs $(R,T,P,S) = (4,5,1,0)$. Racers are detected with probability $q$, in time for the rival to respond. From which $q$ is caution risk-dominant?
- [x] $q > 2/5$
- [ ] $q > 1/4$
- [ ] $q > 3/5$
- [ ] Never, since $T > R$
E: Risk dominance needs $R - P > (1-q)(T - S)$, i.e. $3 > 5(1-q)$, so $q > 2/5$. The threshold $1/4$ is where the dilemma turns into a stag hunt ($T_q < R$), a weaker condition.
See: How verification changes the game

Q: Which is a limit of the compute–uranium analogy that Sastry, Heim et al. themselves note?
- [x] A capable model has far more possible uses than enriched uranium
- [ ] Compute cannot be quantified
- [ ] The chip supply chain is too dispersed to monitor
- [ ] Compute is not excludable
E: They argue compute *is* quantifiable, excludable and has a concentrated supply chain. The caveats are about breadth of use, chips being where processing happens rather than the material processed, and efficiency gains.
See: Arms-control analogies and their limits

Q: What is the main selling point of an if-then commitment, as Karnofsky presents it?
- [x] It can be agreed without consensus on when a dangerous capability will arrive
- [ ] It removes the need for capability evaluations
- [ ] It conditions on rivals' actions, so it solves the race by itself
- [ ] It guarantees that no developer gains from non-compliance
E: The trigger is a capability, so optimists and pessimists about timing can sign the same rule. It depends on evaluations and on adoption; it conditions on the state, not on rivals' behaviour.
See: Conditional commitments: if-then policies
