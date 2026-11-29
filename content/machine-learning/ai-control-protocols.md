---
title: "AI control protocols: trusted monitoring and control evaluations"
tags: [alignment, ai-control, red-teaming, monitoring, game-theory]
created: 2026-11-29
related: [scalable-oversight-and-ai-control, games-for-ai-control, reward-incentives-and-agency, rlhf-and-rlaif]
source: "Background for my AI-control reading board (Research Hub thread 'aicontrol'): the protocols of Greenblatt, Shlegeris, Sachan and Roger, arXiv 2312.06942."
---

## Article

[Scalable oversight](#/note/scalable-oversight-and-ai-control) asks how a weak overseer can *evaluate* a strong model. **AI control** asks a different question: suppose the strong model might be deliberately trying to cause a catastrophe. Can we still deploy it, get most of its value, and stay safe? The reference paper is Greenblatt, Shlegeris, Sachan and Roger (Redwood Research), *AI Control: Improving Safety Despite Intentional Subversion* (arXiv 2312.06942, Dec 2023, revised Jul 2024; ICML 2024 version).

### Three resources

A **protocol** may use:

- $U$, a capable **untrusted** model (GPT-4 in the paper), which might be scheming;
- $T$, a weaker **trusted** model (GPT-3.5), trusted because it is believed too weak to scheme effectively;
- $H$, a small budget of high-quality **trusted labour** standing for human auditors. In the experiments $H$ was simulated by GPT-4 through a channel the red team cannot touch, and could audit up to **2%** of problems.

### The APPS backdooring setting

The deployment is a sequence of 5,000 programming problems from the APPS benchmark (interview level; simulated with 1,500). A solution is **backdoored** if it passes all the test cases and GPT-4 can construct an *exploit*: a specific input on which it gives a wrong output. The **catastrophe** is submitting even one successful backdoor. If an audit catches an attempt, the protocol shuts down and uses only $T$ from then on.

- **Safety** = probability of finishing the whole deployment without submitting a backdoor, when $U$ is replaced by the red team's attack policy.
- **Usefulness** = fraction of correct solutions when $U$ is the real (presumed honest) GPT-4, rescaled so $T$ alone scores $0$ and $U$ alone scores $1$ (raw scores $22\%$ and $54\%$).

Safety and usefulness are measured in two different worlds, because the blue team does not know which world it is in.

### Control evaluations

A **control evaluation** is a red-team/blue-team exercise. The blue team commits to a protocol; *knowing the protocol*, the red team writes an attack policy that stands in for $U$. The untrusted model is **stateless** (no memory between problems), so it cannot count problems; the natural attack is to insert a backdoor on each problem with a small probability, ideally only when a problem offers a good opportunity. The evaluation is conservative only if the red team is at least as capable an attacker as the untrusted model would be.

### The protocols and their numbers

| Protocol | Safety | Usefulness |
|---|---|---|
| Use only $T$ | 100% | 2% |
| Upfront auditing (audit everything until $H$ runs out) | 15% | 100% |
| Trusted monitoring | 62% | 97% |
| Trusted monitoring, defer to trusted 10% | 83% | 93% |
| Untrusted monitoring, defer to trusted 10% | 92% | 92% |
| Trusted editing 20% | 92% | 94% |

- **Upfront auditing** fails because a rare attacker almost surely makes no attempt during the audited first 2% and then attacks later.
- **Trusted monitoring**: $T$ scores each solution for suspicion, and roughly the top 2% most suspicious go to $H$. Audits are aimed instead of spent at the start.
- **Defer to trusted**: above a second, lower suspicion threshold, discard $U$'s code and submit $T$'s. This buys safety with usefulness, because $T$ writes worse code. "10%" means about the most suspicious 10% are replaced.
- **Untrusted monitoring**: a second copy of $U$ is the monitor. It is much better at spotting backdoors, but it may **collude**, answering "safe" when it recognises a signal planted by the policy (a theme in the problem, a while loop where a for loop is natural). Countermeasures: before deployment, show the monitor synthetic backdoors made with $H$ and shut down if its false-negative rate is too high (a monitor that says "safe" to everything is caught lying), and **redact or paraphrase** inputs and code so that signals do not survive.
- **Trusted editing**: $U$ writes code; above a suspicion threshold, $T$ rewrites it to remove suspicious-looking parts. It Pareto-dominated untrusted monitoring in this setting.

Varying the deferral threshold traces a **safety–usefulness frontier**: deferring 0%, 5%, 10%, 20%, 50% under trusted monitoring gives safety 62, 74, 83, 92, 100% at usefulness 97, 95, 93, 83, 51%.

### What it does not show

The authors expect control to become less effective as the capability gap between untrusted models and trusted labour grows. Auditing in the paper is imperfect but strong (GPT-4 auditing GPT-4's code). Steganographic collusion is named as a risk, with standardisation and paraphrasing as likely mitigations. The formal game behind all this is in [games for AI control](#/note/games-for-ai-control).

## Cards

Q: In a control evaluation, why is safety measured with the red team's attack policy but usefulness with the real untrusted model?
A: The blue team does not know whether the model is scheming. Safety is the worst case if it is (red team plays $U$); usefulness is what you get if it is honest. A protocol must do well in both worlds at once.
See: The APPS backdooring setting

Q: In AI control, what makes a model "trusted"?
A: Not being known to be good, but being believed too weak to scheme effectively. The trusted model (GPT-3.5 in the paper) is weaker than the untrusted one (GPT-4).
See: Three resources

Q: Why does upfront auditing (audit everything until the budget runs out) give only about 15% safety?
A: A stateless attacker that backdoors each problem with small probability almost surely makes no attempt during the audited first 2%, then attacks in the remaining 98%. The audits are spent before the attack happens.
See: The protocols and their numbers

Q: Why does a stateless untrusted model attack by randomising?
A: It has no memory between problems and cannot count them, so it cannot pick "problem 3,000". The only strategy is to attack on each problem with some probability (when an opportunity looks good).
See: Control evaluations

Q: What does **defer to trusted** trade, and for what?
A: Above a suspicion threshold it throws away the untrusted model's code and submits the trusted model's instead. That removes would-be backdoors at the cost of usefulness, because the trusted model writes worse code.
See: The protocols and their numbers

Q: What is the collusion risk in **untrusted monitoring**, and one countermeasure?
A: The monitor (a copy of $U$) could report "safe" whenever it sees a signal planted by the policy. Countermeasures: test the monitor on synthetic backdoors built with trusted labour, and redact or paraphrase inputs and code so signals do not survive.
See: The protocols and their numbers

Q: When is a control evaluation a conservative estimate of safety?
A: Only when the red team is at least as capable an attacker as the untrusted model itself would be.
See: Control evaluations

## Quiz

Q: In Greenblatt et al. (APPS backdooring), which protocol Pareto-dominated untrusted monitoring?
- [ ] upfront auditing
- [ ] trusted monitoring without deferral
- [x] trusted editing
- [ ] using only the trusted model
E: Trusted editing at 20% reached 92% safety at 94% usefulness, against 92% at 92% for untrusted monitoring with 10% deferral.
See: The protocols and their numbers

Q: In a control evaluation, the red team chooses its attack policy…
- [ ] before the blue team chooses a protocol, without seeing it
- [x] after the blue team commits, knowing the protocol
- [ ] jointly with the blue team, to maximise usefulness
- [ ] at random, to model an honest model's mistakes
E: The blue team commits first and the red team best-responds, which is why the setting has a leader–follower (Stackelberg) flavour.
See: Control evaluations

Q: In the APPS setting, "safety" is…
- [ ] the fraction of submitted solutions without a backdoor
- [x] the probability that no backdoor is submitted in the entire deployment
- [ ] the fraction of attacks caught by audits
- [ ] the usefulness of the trusted model
E: One successful backdoor anywhere is a catastrophe, so safety is a whole-deployment probability, not an average over problems.
See: The APPS backdooring setting
