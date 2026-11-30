---
title: Who pays for your recklessness?
subtitle: Notes from the racing episode. The precipice model's equilibria, the curse of information in numbers, a stag hunt table, and a toy model of verification
date: 2026-11-29
notes: [ai-race-models, commitment-and-verification-in-ai-governance, stag-hunt-risk-dominance, stochastic-stability, two-strategy-games]
episode: racing-to-the-precipice
---

The sentence I kept coming back to after recording this episode was Nora's summary of Armstrong, Bostrom and Shulman: *the cost of risk gets diluted, and the benefit doesn't.* In their race, cutting a corner improves your chance of winning by an amount that does not depend on how many rivals you have. But you only pay for the extra danger in the world where you win, and with $n$ teams that is one world in $n$. Everything else in the model follows from that asymmetry.

I came into the episode expecting the usual Prisoner's Dilemma story about races to the bottom. I came out thinking that the useful question is *which* game a race is, and that the two kinds of information in this literature pull in opposite directions. Information about **capabilities** can make a race more dangerous. Information about **actions** is what makes commitments enforceable. This post does the algebra behind both, with numbers.

A standing caveat, the same one Nora gave on air. These are stylised models. They identify forces and test intuitions. They say nothing about what any particular developer or government intends, and they don't by themselves recommend a policy.

## The precipice model on one page

From [the race-models note](#/note/ai-race-models): $n$ teams, capabilities $c_i$ i.i.d. uniform on $[0,\mu]$, safety levels $s_i\in[0,1]$. Team $i$'s score is $c_i - s_i$; the highest score wins. The winner's AI is safe with probability equal to its own $s$, a disaster otherwise. Payoffs are $1$ for your own safe AI, $1-e$ for a rival's safe AI, and $0$ for a disaster. The enmity $e\in[0,1]$ measures how private the prize is, and $\mu$ measures how much skill, rather than corner-cutting, decides the race.

So the value of winning, compared with a rival winning at the same safety level, is
$$
s\cdot 1 - s\,(1-e) = s e .
$$

## The dilution argument, derived

Take the no-information case: nobody knows any $c_i$, so in a symmetric equilibrium everyone plays the same $s$, and everyone wins with probability $1/n$. Now let one team play $s - \varepsilon$. Its score rises by $\varepsilon$, so its win probability becomes
$$
\int_0^\mu \Big(\frac{\min(x+\varepsilon,\mu)}{\mu}\Big)^{n-1}\frac{dx}{\mu},
\qquad
\frac{d}{d\varepsilon}\Big|_{\varepsilon=0} = \int_0^\mu \frac{(n-1)x^{n-2}}{\mu^{n-1}}\,\frac{dx}{\mu} = \frac1\mu .
$$
The marginal gain in win probability is $1/\mu$, **independent of $n$**. (More rivals means a smaller chance of winning, but also a denser crowd just above you; the two effects cancel exactly for the uniform distribution.) Its value is $\varepsilon\, s e/\mu$.

The marginal cost is that, *if you win*, your AI is $\varepsilon$ more likely to be a disaster: $\varepsilon\cdot\frac1n$. Setting gain equal to cost,
$$
\frac{s e}{\mu} = \frac1n
\quad\Longrightarrow\quad
s^* = \min\Big(1,\ \frac{\mu}{e n}\Big),
\qquad
\mathbb P(\text{disaster}) = \Big(1 - \frac{\mu}{e n}\Big)_+ .
$$
This is the paper's first-order condition. If $s^* = 1$ the corner solution holds because cutting safety is not worth it even from full safety.

The numbers Nora quoted, with $\mu = 1$:

| | $e = 1$ | $e = 1/2$ |
|---|---|---|
| $n = 2$ | $s^* = 1/2$, risk $50\%$ | $s^* = 1$, risk $0$ |
| $n = 5$ | $s^* = 1/5$, risk $80\%$ | $s^* = 2/5$, risk $60\%$ |

On air these were "a coin flip" and "four chances in five". The table also shows why Nora singled out enmity: halving it at $n=2$ removes the risk entirely.

## Three information regimes

**Private information.** Each team knows its own $x = c_i$. With a symmetric increasing score $x - s(x)$, a team with capability $x$ wins with probability $(x/\mu)^{n-1}$. Lowering $s(x)$ by $\varepsilon$ is like raising $x$ by $\varepsilon/(1-s'(x))$, so the first-order condition is
$$
s e\,(n-1)\,x^{n-2} = x^{n-1}\,\big(1 - s'(x)\big).
$$
Trying $s = kx$ gives $k e(n-1) = 1 - k$, so
$$
s(x) = \frac{x}{e n - e + 1}\quad(\text{capped at } 1),
$$
and integrating the risk $1-s(x)$ against the density $n x^{n-1}/\mu^n$ of the winner's capability,
$$
\mathbb P(\text{disaster}) =
\begin{cases}
1 - \dfrac{n\mu}{(n+1)(en-e+1)}, & \mu < en-e+1,\\[2mm]
\dfrac{(en-e+1)^n}{(n+1)\mu^n}, & \mu \ge en - e + 1 .
\end{cases}
$$
Safety rises with own capability: weak teams gamble, strong teams can afford caution.

**Public information.** Let $\Delta$ be the gap between the top two capabilities. If the leader plays $s$, the runner-up can overtake by playing $s - \Delta$ (just below), earning $s - \Delta$ instead of $s(1-e)$. That is unprofitable iff $se \le \Delta$, so the leader plays $s_{\text{top}} = \min(1,\Delta/e)$. The gap has density $n(\mu-\Delta)^{n-1}/\mu^n$ and mean $\mu/(n+1)$, which gives
$$
\mathbb P(\text{disaster}) = 1 - \frac{\mu}{e(n+1)}\quad (\mu < e).
$$
More teams shrink the expected gap, which is the public-information version of "numbers hurt".

**Worked comparison**, computed from the formulas above:

| $(n, e, \mu)$ | no information | private | public |
|---|---|---|---|
| $(2, 1, 1.5)$ | $25\%$ | $50\%$ | $51.9\%$ |
| $(2, 1, 4)$ | $0$ | $8.3\%$ | $22.9\%$ |
| $(2, \tfrac12, 1)$ | $0$ | $55.6\%$ | $41.7\%$ |
| $(5, 1, 3)$ | $40\%$ | $50\%$ | $54.4\%$ |

No information is always safest. Between the other two, the third row is the case the paper flags: at low enmity, public information can be safer than private. On air we compressed this to "the more they know, the worse it gets", which is right for no information against either alternative but not for private against public. A detail I noticed while computing: at $e = 1$ and $\mu \le 1$ the private and public formulas coincide exactly, both $1 - \mu/(n+1)$, so the gap between them opens only once skill matters enough.

The asymptotics are the clean part. For large $\mu$, private-information risk is $O(\mu^{-n})$: a risky winner needs every team to be weak. Public-information risk is $O(\mu^{-1})$: it only needs the top two to be close. Nora's line "two teams being close is far more likely than all of them being weak" is exactly this.

And then the caveat from the episode. Emery-Xu, Park and Trager (2024), in a richer model of international races, find public information generally *less* risky than private, except in highly decisive races. What survives across models is the mechanism (information acts through the gaps it reveals), not the ranking.

## The many-team limit is degenerate

Fix $\mu$ and $e>0$ and let $n\to\infty$. Then $1 - \mu/(en) \to 1$, $1 - n\mu/((n+1)(en - e + 1)) \to 1$ and $1 - \mu/(e(n+1)) \to 1$ (for $\mu \ge e$ the extra term in the public formula is of order $(1-e/\mu)^n \to 0$). In every information regime, disaster becomes certain. That is my computation from the paper's formulas, not a claim the paper makes, but it is why Nora said on air that a mean field version needs a rescaling. Winner-take-all with i.i.d. noise has no interesting continuum limit. A mean field race would need rank-dependent rewards, as in Nutz and Zhang's mean field competition, where agents are ranked by completion time. Or it would need a risk that depends on the population's distribution of caution rather than on the single winner. I don't know of a paper that does this for the precipice model, and I'd like to.

## Dilemma or stag hunt

From [the commitment note](#/note/commitment-and-verification-in-ai-governance), reduce the race to two actions:

| | rival Cautious | rival Races |
|---|---|---|
| **Cautious** | $R$ | $S$ |
| **Race** | $T$ | $P$ |

A **Prisoner's Dilemma** has $T > R > P > S$: racing dominates. A **Stag Hunt** has $R > T \ge P > S$: mutual caution is an equilibrium, but so is mutual racing. In the Stag Hunt, caution is payoff-dominant ($R > P$), and by [the risk-dominance note](#/note/stag-hunt-risk-dominance) it is **risk-dominant** iff
$$
R - T > P - S,
$$
equivalently iff caution is the best reply to a rival who is equally likely to do either. Caution is a best reply iff your belief that the rival is cautious is at least
$$
p^* = \frac{P - S}{(R-T) + (P-S)} .
$$
Example: $(R,T,P,S) = (4,3,2,0)$. Then $R - T = 1 < P - S = 2$, racing is risk-dominant, and $p^* = 2/3$: you need to be two-thirds sure of your rival before caution pays. Under the replicator dynamics that is the basin boundary, and under rare-mistake dynamics the risk-dominant equilibrium is [stochastically stable](#/note/stochastic-stability). So this Stag Hunt drifts to racing in the long run, even though $(4,4)$ beats $(2,2)$ for both.

Han, Pereira, Santos and Lenaerts (2020) turn this into a picture for AI. Unsafe developers are $s>1$ times faster and suffer a setback with probability $p_r$. Writing $B/W$ for the prize per development round when the race is short (and dropping the small per-round benefits, which is my simplification), the payoffs are roughly
$$
\begin{array}{c|cc}
 & \text{SAFE} & \text{UNSAFE}\\ \hline
\text{SAFE} & \tfrac{B}{2W} & 0\\
\text{UNSAFE} & (1-p_r)\,\tfrac{sB}{W} & (1-p_r)\,\tfrac{sB}{2W}
\end{array}
$$
Mutual safety beats mutual unsafety iff $\tfrac12 > (1-p_r)\tfrac s2$, i.e. $p_r > 1 - 1/s$. Safety is risk-dominant iff $\tfrac12 > (1-p_r)\tfrac{3s}{2}$, i.e. $p_r > 1 - 1/(3s)$. These reproduce their thresholds. With $s = 1.5$ the **dilemma zone** is $1/3 < p_r < 7/9$. Below it, unsafe development is better for everyone and regulation would hurt. Above it, safety wins without help.

## How verification changes the game

Now the toy model I promised on air, which is mine, not from a paper. Suppose a racer facing a cautious rival is detected with probability $q$, *early enough that the rival switches to racing*. Then the off-diagonal payoffs become mixtures:
$$
T_q = (1-q)\,T + q\,P,\qquad S_q = (1-q)\,S + q\,P .
$$
Detection pulls both towards $P$: the temptation falls and the sucker's payoff rises. Two thresholds follow.

1. The game becomes a Stag Hunt when $T_q < R$:
$$
q > q_1 = \frac{T - R}{T - P}.
$$
2. Caution becomes risk-dominant when $R - T_q > P - S_q$. Expanding, $R - P - (1-q)(T-P) > (1-q)(P-S)$, so
$$
q > q_2 = 1 - \frac{R - P}{T - S}.
$$

Take the dilemma $(R,T,P,S) = (4,5,1,0)$. Then $q_1 = 1/4$ and $q_2 = 2/5$. At $q = 1/2$: $T_q = 3$, $S_q = 1/2$, and $p^* = \frac{1/2}{1 + 1/2} = 1/3$. You now need only to be one-third sure of your rival. The same verification technology that cannot make a selfish developer good has moved the game from "racing dominates" to "caution is the safer bet".

Everything hangs on *early enough*. If detection arrives after the race is won, then $T_q = T$ and nothing changes. That is why the nuclear vocabulary of **breakout time** is the right one, and why the [compute governance](#/note/commitment-and-verification-in-ai-governance/compute-governance) proposals of Sastry, Heim et al. focus on large training runs, which are detectable, excludable and quantifiable *before* they finish. It is also why their caveat matters. As algorithmic and hardware efficiency lowers the compute needed for a given capability, the window shrinks, and in the toy model $q$ falls.

## The argument: two kinds of information

Here is the thread I think is the real takeaway. The precipice model says information is a hazard. The commitment literature says information is the cure. Both are right, because they are about different information.

- Information about **capabilities** reveals the gaps between racers. In the precipice model it creates desperate players, a weak team that knows it is weak or a leader who knows its lead is thin. In Emery-Xu, Park and Trager it can also calm a race, when it reveals that rivals are far apart. Its sign depends on the model.
- Information about **actions** is what conditional strategies run on. "I stay cautious as long as you do" is an empty promise if I can't see what you do. In the toy model, the detection probability $q$ moves payoffs monotonically towards cooperation.

The 1963 Partial Test Ban Treaty is the historical version of this distinction. The parties could not agree on how to verify underground tests, so they banned only the tests that could be detected: in the atmosphere, in space and under water. A treaty about what could be *seen* was possible even when trust was low. Information barriers, which reveal "compliant or not" and nothing more, are an attempt to get action-information without capability-information. As I said on air, in [Bayesian persuasion](#/note/bayesian-persuasion) terms that is designing an experiment in advance so that the induced beliefs reveal only what the agreement needs. That's my gloss; it is not a claim of the compute-governance paper.

If-then commitments sit oddly in this picture. Karnofsky's tripwires condition on a *capability* ("if the model can do X"), not on a rival's *action*. Their great strength is that they can be agreed by people who disagree about timing. But as a move in a race, a tripwire changes incentives only if it is reciprocal, enforced, or verified. Otherwise it is a unilateral commitment, and unilateral commitments in a Prisoner's Dilemma get exploited.

## In this episode

- **Cold open.** The claim that telling everyone everything makes a race more dangerous, and the warning that part of it flipped.
- **A race with a cliff at the end.** The Armstrong–Bostrom–Shulman model: safety as a handicap, only the winner's caution matters, and the three dials of enmity, skill and number of teams.
- **How safety drains away.** The dilution argument, the numbers for two and five teams, why lower enmity and more decisive skill help, and the ratchet that motivates the equilibrium.
- **The curse of knowing.** Private versus public information, the leader's gap, the information hazard, and its partial reversal by Emery-Xu, Park and Trager. Stafford, Trager and Dafoe on laggards and risk compensation.
- **Dilemma or stag hunt.** Which game a race is, Jervis and the five factors of Askell, Brundage and Hadfield, risk dominance and stochastic stability, and the dilemma zone of Han and colleagues.
- **Trust, but check.** Conditional commitment, verification as something that changes the game, breakout time, the test-ban story, compute as uranium and its limits, information barriers, and if-then commitments.
- **Wrap-up.** Name the game first, and the open question of a mean field race among a continuum of developers.

## Further reading

- [Racing to the precipice: race models of AI development](#/note/ai-race-models): the model, its three information regimes, follow-ups, and older race models.
- [Commitment and verification in AI governance](#/note/commitment-and-verification-in-ai-governance): dilemma or stag hunt, commitment, verification, compute governance, arms control and if-then policies.
- [Stag Hunt and risk dominance](#/note/stag-hunt-risk-dominance), [the 1/3 rule and stochastic stability](#/note/stochastic-stability), and [symmetric 2×2 games](#/note/two-strategy-games): the evolutionary game theory behind the long-run argument.
- Armstrong, Bostrom, Shulman, *Racing to the precipice: a model of artificial intelligence development*, AI & Society 31(2):201–206 (2016), [doi:10.1007/s00146-015-0590-y](https://doi.org/10.1007/s00146-015-0590-y).
- Emery-Xu, Park, Trager, *Uncertainty, information, and risk in international technology races*, J. Conflict Resolution 68(10):2019–2047 (2024), [doi:10.1177/00220027231214996](https://doi.org/10.1177/00220027231214996).
- Han, Pereira, Santos, Lenaerts, *To regulate or not: a social dynamics analysis of an idealised AI race*, JAIR 69:881–921 (2020), [arXiv 1907.12393](https://arxiv.org/abs/1907.12393).
- Askell, Brundage, Hadfield, *The role of cooperation in responsible AI development*, [arXiv 1907.04534](https://arxiv.org/abs/1907.04534).
- Sastry, Heim et al., *Computing power and the governance of artificial intelligence*, [arXiv 2402.08797](https://arxiv.org/abs/2402.08797).
