---
title: "Racing to the precipice: race models of AI development"
tags: [ai-governance, races, contests, nash-equilibrium, information, ai-safety]
created: 2026-11-29
related: [commitment-and-verification-in-ai-governance, relative-performance-and-tournaments, two-strategy-games, stochastic-stability, stag-hunt-risk-dominance]
source: "Background for the Mean Field episode 'Racing to the precipice'. Checked against Armstrong, Bostrom and Shulman, FHI Technical Report 2013-1 (full text; published in AI & Society 31(2):201–206, 2016, doi 10.1007/s00146-015-0590-y), the abstracts of Emery-Xu, Park and Trager (J. Conflict Resolution 68(10):2019–2047, 2024) and Stafford, Trager and Dafoe (GovAI draft, Nov 2022), and the arXiv text of Han, Pereira, Santos and Lenaerts (JAIR 69:881–921, 2020)."
---

## Article

If the first team to build a transformative AI wins a large prize, and safety precautions slow you down, how much safety survives the competition? Armstrong, Bostrom and Shulman wrote the simplest model that answers this, and its most quoted result goes against intuition: **more information about capabilities can make the race more dangerous.**

### The model

There are $n$ teams. Team $i$ has capability $c_i$, drawn i.i.d. uniform on $[0,\mu]$, and chooses safety $s_i \in [0,1]$. Its **score** is $c_i - s_i$, and the highest score wins. Safety is a handicap: it costs speed, nothing else. The winner's AI is fine with probability $s$ (its own safety) and a disaster with probability $1-s$. Only the winner's safety matters.

Utilities: $1$ if you build a safe AI, $0$ for a disaster, and $1-e$ if someone else builds a safe AI. The **enmity** $e\in[0,1]$ measures how much you mind a rival winning. So the gain from winning, rather than letting a rival win at the same safety, is $s e$.

The parameter $\mu$ is the **relative importance of capability**. Large $\mu$: skill decides the race and skimping buys little. Small $\mu$: cutting corners is what wins.

### Three information regimes

The paper computes symmetric Nash equilibria from first-order conditions (a team lowers $s$ by $\varepsilon$ and compares the gain in win probability with the extra risk).

- **No information** (nobody knows any capability, including their own; the authors argue this is close to reality, since teams know their resources but not how hard the problem is). Lowering safety by $\varepsilon$ raises the win probability by $\varepsilon/\mu$ for every $n$, worth $\varepsilon s e/\mu$, and adds risk $\varepsilon/n$ (the chance you win). Balancing,
$$
s = \min\Big(1,\ \frac{\mu}{e n}\Big), \qquad \mathbb P(\text{disaster}) = \Big(1 - \frac{\mu}{en}\Big)_+ .
$$
- **Private information** (each knows only its own $c$). The equilibrium is $s(x) = \min\big(1, x/(en-e+1)\big)$, so low-capability teams take the risks, and $\mathbb P(\text{disaster}) = 1 - \dfrac{n\mu}{(n+1)(en-e+1)}$ for $\mu < en-e+1$.
- **Public information** (all capabilities known). Only the gap $\Delta$ between the top two matters. The leader can afford safety $s_{\text{top}} = \min(1, \Delta/e)$: at that level the runner-up gains nothing by cutting its own safety to overtake. Then $\mathbb P(\text{disaster}) = 1 - \mu/(e(n+1))$ for $\mu < e$, since $E\Delta = \mu/(n+1)$.

### What drives the risk

The paper's conclusions:
- Risk falls as $\mu$ rises (skill matters more than risk-taking), in every regime. Near $\mu = 0$ the only equilibrium has no safety at all. The authors' suggested lever: favour research paths with little return to risk-taking.
- Risk falls as enmity $e$ falls.
- More teams: risk strictly rises in the no-information and public-information cases. With private information, more teams hurt at low $\mu$ but help at higher $\mu$ (only low-capability teams skimp, and with more teams the winner is less likely to be one of them).
- **The curse of information.** No information is always safest. Private versus public depends on enmity: at $e = 1$ private is safer, but at low $\mu$ and low $e$ public can be safer. Asymptotically in $\mu$, private-information risk is $O(\mu^{-n})$ (you need *every* team to be weak) while public-information risk is $O(\mu^{-1})$ (you only need the top two to be close). The authors call this an information hazard.

Worked numbers ($e = 1$, $\mu = 1$, no information): two teams choose $s = 1/2$, a 50% disaster risk; five teams choose $s = 1/5$, an 80% risk. Halve the enmity and two teams are fully safe.

### Many teams

Letting $n\to\infty$ with $\mu$ and $e>0$ fixed, the disaster probability tends to $1$ in all three regimes (from the formulas above; my computation, not a statement in the paper). So the naive many-player limit of a winner-take-all race is degenerate. A meaningful continuum version, a mean field game of developers, would need a rescaling, such as rank-dependent rewards or a risk depending on the whole population's safety. Mean field contests with rank-based rewards exist (Nutz and Zhang, *Math. Oper. Res.* 44(4), 2019: agents ranked by completion time), but a mean field version of the ABS model is, as far as these notes go, an open question.

### What the model leaves out

It is one-shot, with exogenous capability and no cost to safety except speed; the loser's safety does not matter; teams jump to Nash equilibrium (the paper motivates this with a "ratchet" of small mutual cuts). The published abstract hedges: the results point to policy *if* they survive in richer models.

### Follow-ups

- **Emery-Xu, Park and Trager (2024)** revisit information in a richer model of international races: revealing capabilities either shows states they are far apart (they relax) or close (they cut safety). They find public information generally *less* risky than private, except when races are highly decisive, and that races are more dangerous the larger the eventual loser's safety impact relative to the winner's. So the ABS ranking of public versus private is model-dependent.
- **Stafford, Trager and Dafoe** (GovAI draft, 2022): a dynamic race in which a laggard decides when to deploy a risky technology. Moderately adversarial competitors, or a weak laggard, lead it to wait until it catches up; under high enmity and a close race it may cut corners. Safety improvements can be offset by **risk compensation**.
- **Han, Pereira, Santos and Lenaerts (JAIR 2020)**: an evolutionary game (finite population, Fermi imitation, rare mutations) with SAFE, UNSAFE and a reciprocal strategy, where UNSAFE is $s>1$ times faster but suffers a setback with probability $p_r$. In the early, winner-take-all regime, all-SAFE is collectively better iff $p_r > 1-1/s$, but SAFE is [risk-dominant](#/note/stag-hunt-risk-dominance) only iff $p_r > 1 - 1/(3s)$. In between lies a **dilemma zone** where selection favours unsafe play. For $s = 1.5$: $1/3 < p_r < 7/9$. Below $1/3$, unsafe play is socially better too, so blanket regulation would hurt. They report the dilemma zone grows with more players. A follow-up (Han, Lenaerts, Santos and Pereira, *Technology in Society* 2022) lets developers sign binding safety pledges with sanctions for breaking them, and finds this escapes the costs of blanket regulation in the scenarios modelled.

### Older races, as background

- **Tullock contests** (1980): win probability $x_i/\sum_j x_j$. With $n$ symmetric players and prize $V$, each spends $(n-1)V/n^2$, so a fraction $(n-1)/n$ of the prize is dissipated.
- **Patent races** (Loury 1979; Lee and Wilde 1980): memoryless (Poisson) races to an innovation. Whether more rivals raise each firm's R&D depends on whether costs are lump-sum or flow; Lee and Wilde showed Loury's conclusions are sensitive to this.
- **War of attrition** (Maynard Smith 1974): whoever persists longer wins; the ESS is a random persistence time.
- **Richardson's arms race** (1939, *Arms and Insecurity* 1960): linear ODEs $\dot x = ay - mx + g$, $\dot y = bx - ny + h$, mutual stimulus against fatigue.

ABS differs from all of these: the contested variable is *safety*, and the externality is a shared catastrophe rather than wasted effort.

## Cards

Q: In Armstrong–Bostrom–Shulman, how does a team's choice of safety affect who wins and what happens next?
A: Score is capability minus safety, highest score wins, and the winner's AI is a disaster with probability one minus *its* safety. Safety is purely a speed handicap, and only the winner's safety matters.
See: The model

Q: ABS no-information equilibrium: what is the safety level, and how does it depend on the number of teams $n$, enmity $e$ and the importance of capability $\mu$?
A: $s = \min(1, \mu/(en))$. Safety falls like $1/n$ and $1/e$ and rises with $\mu$. Disaster probability is $(1-\mu/(en))_+$.
See: Three information regimes

Q: Why, in the ABS no-information case, does the marginal benefit of cutting safety not depend on $n$, while the marginal cost does?
A: Lowering safety by $\varepsilon$ raises the win probability by $\varepsilon/\mu$ for every $n$ (density of the best rival at your score, averaged), but the extra risk is only borne if you win, which has probability $1/n$. More rivals dilute the cost of risk, not the benefit of speed.
See: Three information regimes

Q: In the ABS public-information case, why is the leader's safety $\min(1,\Delta/e)$?
A: The runner-up can overtake by cutting its safety to the leader's minus the gap $\Delta$, gaining $s-\Delta$ instead of $s(1-e)$. That is unprofitable iff $se \le \Delta$. So the leader keeps as much safety as the gap allows.
See: Three information regimes

Q: What is the "curse of information" in ABS, and why is public information asymptotically worse than private?
A: No information is always safest. For large $\mu$, private-information risk is $O(\mu^{-n})$ because a risky winner needs all teams weak, while public-information risk is $O(\mu^{-1})$ because it only needs the top two close.
See: What drives the risk

Q: Does the ABS ranking "private information is safer than public" survive in later models?
A: Not in general. Emery-Xu, Park and Trager (2024) find public information generally *less* risky than private, except when races are highly decisive. Learning you are far apart relaxes competition; learning you are close intensifies it.
See: Follow-ups

Q: In Han et al.'s early-regime AI race, what separates "safety is collectively better" from "safety is selected"?
A: All-SAFE beats all-UNSAFE iff $p_r > 1-1/s$, but SAFE is risk-dominant (favoured by selection with rare mutations) only iff $p_r > 1-1/(3s)$. Between the two thresholds is the dilemma zone.
See: Follow-ups

## Quiz

Q: In the ABS no-information model with enmity $e = 1$ and $\mu = 1$, going from two teams to five changes the disaster probability from…
- [x] 50% to 80%
- [ ] 50% to 20%
- [ ] 0% to 60%
- [ ] 25% to 64%
E: $s = \mu/(en)$ gives $s = 1/2$ for $n = 2$ and $s = 1/5$ for $n = 5$, so disaster risk $1 - s$ goes from $0.5$ to $0.8$.
See: Three information regimes

Q: In ABS with private information, which teams skimp most on safety?
- [x] Low-capability teams, since $s(x)$ increases with own capability $x$
- [ ] High-capability teams, since they are most likely to win
- [ ] All teams equally, since the equilibrium is symmetric
- [ ] None, since private information makes everyone fully safe
E: $s(x) = x/(en-e+1)$. A weak team can only win by gambling; a strong one can afford caution. That is why more teams can *lower* risk at higher $\mu$: the winner is less likely to be weak.
See: Three information regimes

Q: Which change *lowers* equilibrium risk in every ABS information regime?
- [x] Raising $\mu$, the importance of capability relative to risk-taking
- [ ] Revealing all capabilities publicly
- [ ] Adding more teams
- [ ] Raising enmity $e$
E: The paper finds risk decreasing in $\mu$ and increasing in $e$ everywhere. More teams raise risk except in the private-information case at higher $\mu$, and more information never beats no information.
See: What drives the risk
