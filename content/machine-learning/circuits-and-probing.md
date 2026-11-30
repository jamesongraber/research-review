---
title: "Circuits, patching and probes: finding mechanisms inside a network"
tags: [interpretability, circuits, induction-heads, activation-patching, probing, steering, causal-inference]
created: 2026-11-29
related: [features-and-superposition, attention-query-key-value, transformer-token-lanes, residual-and-dense-connections, scalable-oversight-and-ai-control, reward-incentives-and-agency, singular-learning-theory]
source: "Background for the Mean Field episode on mechanistic interpretability (2026-11): how people find and test mechanisms, and what that has delivered for safety. Checked against the primary papers cited below."
---

## Article

[Features](#/note/features-and-superposition) are the nouns of mechanistic interpretability. **Circuits** are the sentences: features connected by weights into a computation. This note covers how circuits are found, how claims about them are tested causally, and the cheaper tools (probes, steering) that skip the mechanism.

### Circuits

Olah et al.'s *Zoom In* (Distill, 2020) made three claims about InceptionV1, an image classifier, and called them speculative. **Features** are the fundamental unit of neural networks and correspond to directions. **Circuits**: features are connected by weights, forming circuits. **Universality**: analogous features and circuits form across models and tasks. Examples: curve detectors built from smaller curves, and a car detector built from window, car-body and wheel detectors in the layer below.

### The transformer-circuits framework

Elhage et al. (*A Mathematical Framework for Transformer Circuits*, Anthropic, 2021) treat the residual stream as a communication channel: every layer reads from it and adds to it, so it is the sum of all earlier outputs. Expanding through the layers turns the model into a sum over paths, as in the [ResNet product expansion](#/note/residual-and-dense-connections). Each head splits into a **QK circuit** (where to attend, $W_Q^\top W_K$) and an **OV circuit** (what to write, $W_OW_V$), the routing/payload split of [query, key and value](#/note/attention-query-key-value). For attention-only models: zero layers compute bigram statistics; one layer is an ensemble of bigram and "skip-trigram" models, readable from the weights; two layers can **compose** heads (through queries, keys or values) and form induction heads. The authors called MLPs a major gap.

### Induction heads

An induction head completes the pattern $[A][B]\dots[A]\to[B]$. A previous-token head in an earlier layer writes "the token before me was $A$" into $B$'s position. The induction head, at the second $A$, then attends to positions whose previous token was $A$ (key composition) and copies $B$. Olsson et al. (2022) found that induction heads form in a sudden phase change, at the same point as a jump in in-context learning, visible as a bump in the loss curve. The evidence is causal for small attention-only models and correlational for large models with MLPs. A second classic: Nanda et al. (2023) showed that a one-layer transformer that groks modular addition (generalizing long after memorizing; training passes through memorization, circuit formation and cleanup) uses discrete Fourier transforms and trigonometric identities, turning addition into rotation around a circle.

### Activation patching

Correlation between an activation and a behaviour is not mechanism. **Activation patching** intervenes. Run a clean input ("When Mary and John went to the store, John gave a drink to") and a minimally corrupted one, cache activations, and paste one component's activation from one run into the other. Then measure a metric such as the logit difference between the right and wrong answer.

- **Denoising** (clean into corrupted) tests **sufficiency**: does this component restore the behaviour?
- **Noising** (corrupted into clean) tests **necessity**: does this component break it?

They are not equivalent. For $C = A \wedge B$, denoising $A$ alone does nothing; for $C = A\vee B$, noising $A$ alone does nothing (Heimersheim and Nanda, 2024). Backup heads that take over when one is disrupted can hide importance. Patching localizes; it does not explain *how*. Wang et al. (2022) used path patching to find a 26-head circuit, in 7 classes, for this indirect-object task in GPT-2 small. Meng et al. (2022) localized factual recall to middle-layer MLPs. But Hase et al. (NeurIPS 2023) found that this localization did not predict which layer is best to *edit*.

### Causal scrubbing

Causal scrubbing (Chan et al., Redwood Research, 2022) turns a hypothesis into a test. A hypothesis says which activations are irrelevant, or depend only on some property of the input. Resample those activations from *other inputs that the hypothesis says are equivalent*, and check that the loss is preserved. It generalizes zero- or mean-ablation, which can push activations off-distribution.

### Linear probes and their pitfalls

A **probe** is a simple classifier, often logistic regression $\sigma(w^\top a + c)$, trained to read a property from activations $a$. Pitfalls:

- **Decodable is not used.** A probe shows that the information is present, not that the model uses it.
- **Expressive probes learn the task.** Hewitt and Liang (2019) proposed control tasks with random labels: a probe should be **selective**, accurate on the real task and poor on the control.
- **Frame matters.** For Othello-GPT, Li et al. (ICLR 2023) needed nonlinear probes for "black/white" board state. Nanda, Lee and Wattenberg (2023) found a *linear* representation in a "mine/theirs" frame, and steered moves by vector arithmetic.

### Steering vectors and representation engineering

**Activation addition** (Turner et al., 2023) adds the difference of activations for a contrast pair, such as "Love" minus "Hate", to the residual stream at inference. **Representation engineering** (Zou et al., 2023) is "top-down": it studies population-level directions for honesty, harmlessness or power-seeking, not neurons or circuits. Arditi et al. (2024) found that refusal in 13 open chat models is mediated by one direction: project it out and the model stops refusing harmful requests; add it and it refuses harmless ones. That is a lesson in how brittle safety fine-tuning can be.

### Attribution graphs

Anthropic's circuit-tracing papers (Ameisen et al.; Lindsey et al., *On the Biology of a Large Language Model*, March 2025) replace a model's MLPs by a **cross-layer transcoder**: sparse features that read the residual stream at one layer and write to all later MLP outputs. For one prompt they build an **attribution graph** of linear effects between features, prune it, and validate it by interventions on the real model. On Claude 3.5 Haiku they found two-hop reasoning (Dallas → Texas → Austin), rhymes planned before a line is written, and a default "can't answer" circuit that recognition of a known entity suppresses. Limitations they state: satisfying insight for about a quarter of prompts tried; attention patterns are frozen, so QK computations are invisible; unexplained "error nodes"; hours of human work per prompt.

### What it has and hasn't delivered

Delivered: complete mechanisms in small models (induction heads, modular addition); features in production models that can steer behaviour; an auditing game (Marks et al., 2025) in which three of four blind teams found a model's planted hidden objective, using SAEs among other tools (behavioural attacks, training-data search); and use in pre-deployment audits (the Claude Sonnet 4.5 system card, 2025, includes inhibiting internal representations of evaluation awareness). Not delivered: a full explanation of any frontier-model behaviour, guarantees of completeness, or a reliable test that a model is *not* deceptive. Absence of a found mechanism is not evidence of absence. The 2025 *Open Problems* review (Sharkey et al.) lists methods, applications and validation as largely open.

## Cards

Q: State the three claims of *Zoom In* (Olah et al., 2020).
A: Features are the fundamental unit of networks and correspond to directions. Features are connected by weights into circuits. Analogous features and circuits form across models and tasks (universality). The authors called them speculative.
See: Circuits

Q: In the transformer-circuits framework, what do a head's QK and OV circuits do?
A: The QK circuit ($W_Q^\top W_K$) computes the attention pattern: where to look. The OV circuit ($W_OW_V$) decides what the attended tokens write into the residual stream.
See: The transformer-circuits framework

Q: Why can a one-layer attention-only transformer not contain an induction head?
A: An induction head needs composition: an earlier previous-token head must first write "the previous token was $A$" at each position, which the induction head's keys then read. One layer has no earlier head to compose with.
See: Induction heads

Q: In activation patching, what does **denoising** test, and what does **noising** test?
A: Denoising (paste clean activations into the corrupted run) tests sufficiency: does restoring this component restore the behaviour? Noising (paste corrupted into clean) tests necessity: does corrupting it break the behaviour?
See: Activation patching

Q: Why can denoising miss a component that computes $A\wedge B$?
A: Restoring $A$ alone leaves $B$ corrupted, so the AND stays off and the output doesn't recover. Noising either input does break it, so noising finds both.
See: Activation patching

Q: How does causal scrubbing test an interpretability hypothesis?
A: It resamples the activations the hypothesis declares irrelevant (or dependent only on some input property) from other inputs that the hypothesis treats as equivalent, and checks whether the loss is preserved.
See: Causal scrubbing

Q: A linear probe reads a property from a layer with 95% accuracy. Why doesn't that show the model *uses* the property?
A: Probing is correlational: it shows the information is decodable there, not that downstream computation depends on it. Showing use needs an intervention (patching, ablation, steering).
See: Linear probes and their pitfalls

Q: What did Arditi et al. (2024) find about refusal, and what does it suggest?
A: In 13 open chat models refusal is mediated by one residual-stream direction: projecting it out removes refusal of harmful requests, and adding it causes refusal of harmless ones. Safety fine-tuning can be brittle.
See: Steering vectors and representation engineering

## Quiz

Q: Olsson et al. (2022) observed that induction heads form during training…
- [ ] gradually and in proportion to the number of training tokens
- [x] in a sudden phase change, coinciding with a jump in in-context learning
- [ ] only in models with MLP layers
- [ ] only after the loss has fully converged
E: There is a visible bump in the loss curve when induction heads form. The evidence that they drive in-context learning is causal for small attention-only models and correlational for large ones.
See: Induction heads

Q: Hase et al. (NeurIPS 2023) compared causal-tracing localization of facts with model editing. They found that…
- [ ] editing works only at the layer causal tracing points to
- [x] the localized layer did not predict which layer is best to edit
- [ ] causal tracing fails to localize facts at all
- [ ] editing any layer breaks the model
E: Facts can be changed by editing layers other than the one causal tracing highlights. Understanding where something is computed did not straightforwardly tell them how to change it.
See: Activation patching

Q: Which is a limitation that Anthropic's attribution-graph papers (2025) state themselves?
- [ ] They work only on one-layer models
- [x] Attention patterns are frozen, so QK computations are invisible to the graphs
- [ ] They cannot be validated by interventions
- [ ] They give satisfying insight on nearly every prompt
E: The replacement model swaps MLPs for a transcoder but keeps the original attention patterns fixed. The authors report satisfying insight for about a quarter of the prompts they tried.
See: Attribution graphs
