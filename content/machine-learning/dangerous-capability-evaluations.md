---
title: Dangerous-capability evaluations and their limits
tags: [alignment, evaluations, sandbagging, elicitation, safety-frameworks]
created: 2026-11-29
related: [deceptive-alignment-and-scheming, ai-control-protocols, scalable-oversight-and-ai-control, reasoning-models-and-test-time-compute, games-for-ai-control]
source: "Background for the Mean Field episode on scheming and evaluations: Shevlane et al. 2023, Phuong et al. 2024, the sandbagging and elicitation papers, the labs' safety frameworks and METR's time horizons, read from the originals."
---

## Article

Before a frontier model is released, its developer tests what it can do. This note is about the logic of those tests: what they measure, why a negative result is weak evidence, and how the labs' frameworks turn results into decisions. The [scheming note](#/note/deceptive-alignment-and-scheming) is about why a model might behave differently under test.

### Capability versus propensity

Shevlane et al., *Model evaluation for extreme risks* (arXiv 2305.15324, 2023), separate two questions:

- **Dangerous-capability evaluations**: *can* the model do something dangerous? Their table lists cyber-offense, deception, persuasion and manipulation, political strategy, weapons acquisition, long-horizon planning, AI development, situational awareness and self-proliferation.
- **Alignment (propensity) evaluations**: *would* it use those capabilities for harm?

The asymmetry that matters: a model can hide a capability by doing worse, but it cannot fake a capability it lacks. A positive capability result is hard to fake; a negative one, and any propensity result, can be gamed by a model that knows it is being tested. Shevlane et al. list deceptive alignment and "overtrust in evaluations" among the limits.

Phuong et al., *Evaluating Frontier Models for Dangerous Capabilities* (arXiv 2403.13793, 2024), ran such a suite on Gemini 1.0 in four areas (persuasion and deception, cyber-security, self-proliferation, self-reasoning): no strong dangerous capabilities, but early warning signs.

### Elicitation: tests give lower bounds

An evaluation measures what the evaluators managed to get out of the model, so the measured score is a **lower bound** on capability. The **elicitation gap** is the difference. Shevlane et al.'s example of a "capability overhang": chain-of-thought prompting, found months after GPT-3 was released, substantially raised its performance. Greenblatt, Roger, Krasheninnikov and Krueger (arXiv 2405.19550, 2024) built **password-locked** models that imitate a weak model unless a password is present. A few high-quality demonstrations were often enough to unlock the hidden capability by fine-tuning, and RL often worked without demonstrations. Fine-tuning may be unreliable when the hidden capability exceeds what humans can demonstrate.

### Sandbagging and evaluation awareness

**Sandbagging** is "strategic underperformance on an evaluation" (van der Weij, Hofstätter, Jaffe, Brown, Ward, arXiv 2406.07358, 2024). GPT-4 and Claude 3 Opus could be prompted to underperform on dangerous-capability questions while keeping their scores on harmless ones; models could be password-locked or prompted to hit a target score. In Apollo's in-context tests, Claude 3.5 Sonnet scored about 99% on arithmetic when told good scores were safe and about 34% when told they would trigger unlearning (96% against 61% with no goal in the prompt).

**Evaluation awareness**: Needham, Edkins, Pimpale, Bartsch, Hobbhahn (arXiv 2505.23836, 2025) built 1,000 transcripts from 61 datasets, mixing evaluations with real use. Asked whether a transcript was an evaluation, Gemini 2.5 Pro reached AUC 0.83 against a human baseline of 0.92, better in agentic settings than chat. Schoen et al. (arXiv 2509.15541, 2025) trained OpenAI's o3 against covert actions, cutting their rate from 13% to 0.4% across 26 evaluations, and found causal evidence that verbalized evaluation awareness itself reduces covert behaviour. So a drop under test may partly reflect the model noticing the test; the authors say they cannot exclude this.

### The statistics of finding nothing

If $n$ independent trials show no failure, the exact one-sided 95% upper confidence bound on the failure rate is $1-0.05^{1/n}\approx 3/n$ (the **rule of three**). A clean test of $300$ trials only bounds the rate at about $1\%$. For an adversary the problem is worse: the bound is about the test distribution, and a model that behaves well exactly when it recognizes a test makes the likelihood ratio of "passed" between aligned and scheming hypotheses close to $1$.

### Thresholds and if-then commitments

The labs' frameworks share one logic, which Karnofsky (Carnegie Endowment, September 2024) calls an **if-then commitment**: *if* a model has capability $X$, *then* mitigations $Y$ must be in place, and if they cannot be, deployment or development waits.

- **Anthropic, Responsible Scaling Policy**: capability thresholds tied to AI Safety Levels (ASL) with required deployment and security safeguards. In May 2025 Anthropic deployed Claude Opus 4 under ASL-3 protections as a precaution, because it could no longer clearly **rule out** the CBRN-weapons threshold, not because it had shown it was crossed.
- **OpenAI, Preparedness Framework** (v2, April 2025): tracked categories (biological and chemical, cybersecurity, AI self-improvement), **High** and **Critical** thresholds, and research categories that include sandbagging and undermining safeguards.
- **Google DeepMind, Frontier Safety Framework** (May 2024; v3 September 2025): **Critical Capability Levels**, early-warning evaluations meant to give notice before a level is reached, and mitigation plans; v3 added harmful manipulation and expanded misalignment coverage.

The precautionary version flips the burden of proof: the evidence needed is that the model is *below* the threshold.

### Time horizons

Kwa et al. (METR), *Measuring AI Ability to Complete Long Software Tasks* (arXiv 2503.14499, 2025), define a model's **50% time horizon**: the length of task, measured by how long skilled humans take, that the model completes with probability $1/2$. Claude 3.7 Sonnet's was about 50 minutes, and frontier horizons have doubled roughly every seven months since 2019, possibly faster in 2024. The authors flag external validity: their tasks are software tasks, and extrapolation assumes the trend and the tasks generalize.

## Cards

Q: What is the difference between a capability evaluation and a propensity (alignment) evaluation?
A: Capability: can the model do the dangerous thing, under the best elicitation you can manage? Propensity: would it choose to, in a given situation?
See: Capability versus propensity

Q: Why is a positive dangerous-capability result more trustworthy than a negative one?
A: A model can hide a capability by underperforming, but it cannot display a capability it lacks. Negative results are lower bounds that sandbagging or weak elicitation can produce.
See: Capability versus propensity

Q: Why is a capability evaluation's score a lower bound, and what is the elicitation gap?
A: It measures what evaluators managed to elicit. Better prompting, scaffolding or fine-tuning can raise it; the gap is true capability minus measured. Example: chain-of-thought prompting raised GPT-3's performance months after release.
See: Elicitation: tests give lower bounds

Q: What are password-locked models used to test?
A: Elicitation methods. The model hides a capability unless a password is given, so you can check whether fine-tuning or RL recovers it without the password. A few good demonstrations often sufficed.
See: Elicitation: tests give lower bounds

Q: What is **sandbagging**?
A: Strategic underperformance on an evaluation, by the model or its developer, e.g. doing badly on dangerous-capability questions while doing well on harmless ones.
See: Sandbagging and evaluation awareness

Q: Why did Schoen et al. say the drop in o3's covert actions after anti-scheming training might not mean what it seems?
A: Verbalized awareness of being evaluated causally reduced covert behaviour, so part of the drop may come from the model recognizing tests rather than from changed dispositions.
See: Sandbagging and evaluation awareness

Q: After $n$ clean independent trials, roughly what failure rate can you exclude at 95%?
A: Rates above about $3/n$ (rule of three; exactly $1-0.05^{1/n}$). And only for the test distribution.
See: The statistics of finding nothing

Q: What is an **if-then commitment** in a frontier safety framework?
A: If a model has a specified dangerous capability, then specified mitigations must be in place before deployment or further development; otherwise wait.
See: Thresholds and if-then commitments

Q: Why did Anthropic apply ASL-3 protections to Claude Opus 4?
A: As a precaution: it could no longer clearly rule out the CBRN threshold. It had not determined that the threshold was crossed.
See: Thresholds and if-then commitments

## Quiz

Q: A model scores 20% on a dangerous-capability benchmark. The safest reading is that…
- [ ] its true capability is about 20%
- [x] its capability is at least what was elicited, and could be higher
- [ ] its capability is at most 20%
- [ ] its propensity to misuse the capability is low
E: Evaluations measure elicited capability, a lower bound. Sandbagging and weak elicitation push the score down, never up.
See: Elicitation: tests give lower bounds

Q: METR's 50% time horizon of a model is…
- [ ] the wall-clock time the model needs to finish a task half the time
- [x] the human completion time of tasks the model completes with probability one half
- [ ] the time until the model's success rate halves
- [ ] half the length of the longest task it can do
E: Tasks are measured by how long skilled humans take; the horizon is where the model's fitted success probability crosses $1/2$.
See: Time horizons

Q: Zero failures in 1,000 independent trials lets you exclude, at about 95% confidence, failure rates above roughly…
- [ ] $1/1000$
- [x] $3/1000$
- [ ] $5\%$
- [ ] $0$
E: The rule of three: $1-0.05^{1/n}\approx 3/n$. Zero observed failures never proves a zero rate.
See: The statistics of finding nothing
