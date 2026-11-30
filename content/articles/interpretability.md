---
title: Shadows of a larger network
subtitle: Notes from the interpretability episode. The geometry that lets a network hold more concepts than dimensions, and why looking inside has to mean cutting wires
date: 2026-11-29
notes: [features-and-superposition, circuits-and-probing, attention-query-key-value, transformer-token-lanes, residual-and-dense-connections, scalable-oversight-and-ai-control]
episode: interpretability
---

I came into this week's episode with a picture I'm fond of: a transformer as a cloud of interacting particles, one per token, carried through the layers by an ODE whose velocity field is an average over the other particles. That picture tells you how the cloud moves. It is silent about what the cloud *means*. Mechanistic interpretability is the attempt to supply the meaning, and the thing that surprised me most in talking to Nora is how quickly that attempt turns into high-dimensional geometry.

The episode opened with a model that believed it was the Golden Gate Bridge, because researchers had pinned one direction inside it at ten times its usual maximum. What stuck with me is the price of finding that direction: dictionaries with up to 34 million entries, because no single neuron meant "bridge". This post is about why that should be so, and the geometric and logical facts behind three loose phrases from the show: "exponentially many almost-orthogonal directions", "an antipodal pair beats a dedicated dimension when features are sparse", and "denoising tests sufficiency, noising tests necessity".

Here's the argument I'll make. The one solid theorem in this subject is about geometry, and it says there is room for far more features than dimensions. That same fact means the decomposition of a network into features is underdetermined. So the weight of any interpretation has to be carried by intervention, by cutting wires and checking what breaks, rather than by reading.

## How many almost-orthogonal directions fit?

On air Nora said that in high dimension you can fit exponentially many directions that are almost perpendicular. Here is the precise version, with a proof short enough to keep.

**Fact.** Let $u$ be uniform on the unit sphere $S^{d-1}$ and $v$ a fixed unit vector. Then for $0<\varepsilon<1$,
$$
\mathbb P\big(|\langle u,v\rangle| \ge \varepsilon\big) \le 2e^{-d\varepsilon^2/2}.
$$
This is the standard spherical-cap estimate (concentration of measure on the sphere).

**Consequence.** Draw $N$ independent uniform unit vectors. The expected number of pairs with $|\cos|\ge\varepsilon$ is at most
$$
\binom N2\cdot 2e^{-d\varepsilon^2/2} < N^2 e^{-d\varepsilon^2/2},
$$
which is below $1$ as soon as $N \le e^{d\varepsilon^2/4}$. So some configuration of $N = \lfloor e^{d\varepsilon^2/4}\rfloor$ unit vectors has every pairwise $|\cos|<\varepsilon$. Compare: only $d$ vectors can be exactly orthogonal.

Here is what the bound guarantees for a few widths. (GPT-2 small has $d = 768$; the other two are typical of larger models.)

| width $d$ | $\varepsilon = 0.1$ | $\varepsilon = 0.2$ |
|---|---|---|
| $768$ | $\approx 7$ | $\approx 2{,}200$ |
| $4{,}096$ | $\approx 28{,}000$ | $\approx 6\times10^{17}$ |
| $12{,}288$ | $\approx 2\times 10^{13}$ | $\approx 2\times10^{53}$ |

The union bound is crude, so these are lower bounds, and $|\cos|<0.2$ means angles between about $78°$ and $102°$. The Johnson–Lindenstrauss lemma is the same phenomenon read the other way: $N$ points can be mapped into $O(\varepsilon^{-2}\log N)$ dimensions with distortion $1\pm\varepsilon$.

But almost-orthogonal is not enough on its own, and this is where sparsity comes in. Suppose features $W_1,\dots,W_N$ are stored with pairwise $|\langle W_i, W_j\rangle|\approx\varepsilon$ and random signs, and $k$ of them are active with unit strength. Reading feature $i$ by projection, $\langle W_i, \sum_{j\in A} W_j\rangle$, gives the signal plus a crosstalk sum of $k$ terms of size $\varepsilon$, which is typically of size $\varepsilon\sqrt k$. Crosstalk is harmless only while $\varepsilon\sqrt k$ is small. A network can afford a huge dictionary of nearly orthogonal directions only if few of them are active at once. That is exactly the bet the toy model makes.

## The toy model, and when the antipodal pair wins

Elhage et al.'s toy model (Anthropic, 2022) takes $x\in\mathbb R^n$, each coordinate zero with probability $S$ and otherwise uniform on $[0,1]$, and trains
$$
x' = \operatorname{ReLU}(W^\top W x + b),\qquad W\in\mathbb R^{m\times n},\qquad L = \mathbb E\sum_i I_i (x_i - x_i')^2 .
$$
Without the ReLU, the optimum is PCA-like: the top $m$ features, orthogonal, at every sparsity.

**Why the ReLU matters.** When only feature $i$ is on, with $x_i = 1$, the loss is
$$
I_i\big(1-\operatorname{ReLU}(\|W_i\|^2+b_i)\big)^2 \;+\; \sum_{j\ne i} I_j\,\operatorname{ReLU}(W_j\cdot W_i+b_j)^2 .
$$
The first term is the benefit of representing feature $i$, the second the interference. Negative interference is clipped to zero for free, and a negative bias $b_j$ removes small positive interference.

**A computation I can do by hand.** Nora's smallest case was two features of equal importance, $I_1 = I_2 = 1$, in one dimension, $m = 1$. Write $p = 1-S$ for the probability that a feature is on. Compare two configurations (not a full optimization over $W$ and $b$):

*Dedicated dimension:* $W = [1,0]$, $b = (0, \beta)$. Feature 1 is reconstructed exactly. Feature 2 is never represented, and the best constant guess is $\beta = \mathbb E x_2 = p/2$. The loss is the variance of $x_2$:
$$
L_{\text{ded}} = \mathbb E x_2^2 - (\mathbb E x_2)^2 = \frac p3 - \frac{p^2}{4}.
$$

*Antipodal pair:* $W = [1,-1]$, $b = 0$. Then $x_1' = \operatorname{ReLU}(x_1 - x_2)$ and $x_2' = \operatorname{ReLU}(x_2-x_1)$. If only one feature is on, both are reconstructed exactly: the other one comes out negative and the ReLU clips it to zero. If both are on, say $x_1 > x_2$, then $x_1' = x_1 - x_2$ and $x_2' = 0$, so the squared error is $2x_2^2 = 2\min(x_1,x_2)^2$. For independent uniforms, $\mathbb E\min^2 = \int_0^1 t^2\cdot 2(1-t)\,dt = \tfrac16$. So
$$
L_{\text{anti}} = p^2\cdot 2\cdot\tfrac16 = \frac{p^2}{3}.
$$

**Comparison.** $L_{\text{anti}} < L_{\text{ded}}$ iff $\frac{p}{3} < \frac13 - \frac p4$, i.e.
$$
p < \frac47 .
$$
So once each feature is present less than about 57% of the time, storing both in superposition beats giving one of them the dimension, even at equal importance. (A quick Monte Carlo agrees with both formulas.) The dense case $p=1$ favours the dedicated dimension, $\tfrac1{12}$ against $\tfrac13$. As $p\to 0$ the antipodal loss is quadratic in $p$ while the dedicated loss is linear: the "betting that coincidences are rare" line from the show, in one inequality. The paper's phase diagram, computed both by training and by exact formulas for the candidate solutions, also varies relative importance; my two-configuration comparison is one slice of that picture, not a reproduction of it. Because the optimal loss switches from one smooth branch to another, its derivative jumps: a first-order transition.

## Why tetrahedra and pentagons

The paper measures how much of a dimension each feature gets:
$$
D_i = \frac{\|W_i\|^2}{\sum_j (\hat W_i\cdot W_j)^2},
$$
where $\hat W_i = W_i/\|W_i\|$, and the sum includes $j = i$. Features cluster at $D_i\in\{\tfrac34,\tfrac23,\tfrac12,\tfrac25,\tfrac38\}$, matching a tetrahedron (4 features in 3 dimensions), a triangle (3 in 2), an antipodal pair (2 in 1), a pentagon (5 in 2) and a square antiprism (8 in 3).

Each of those numbers is $m/n$, the number of dimensions divided by the number of features sharing them. Here is why that is natural, a calculation the episode only gestured at. Suppose the $n$ unit vectors $W_j\in\mathbb R^m$ form a **tight frame**, $\sum_j W_jW_j^\top = \tfrac nm I_m$. Then for every $i$,
$$
\sum_j (W_i\cdot W_j)^2 = W_i^\top\Big(\sum_j W_jW_j^\top\Big)W_i = \frac nm,
\qquad\text{so}\qquad D_i = \frac mn .
$$
Regular polygons and the regular simplex are tight frames, which covers the triangle, pentagon and tetrahedron. For the pentagon you can check directly: $1/(1 + 2\cos^2 72° + 2\cos^2 144°) = 1/2.5 = \tfrac25$. And in a tight frame the dimensionalities add up to $\sum_i D_i = m$: each dimension is used exactly once in total. The paper notes empirically that the $D_i$ add up to the number of embedding dimensions when features are packed efficiently. Tight frames are also the minimizers of the frame potential $\sum_{i,j}(W_i\cdot W_j)^2$ among unit vectors, which is a cousin of the Thomson repulsion energy Daniel and Nora mentioned. With equal importance and the bias set aside, the interference term of the toy loss is a repulsion energy of that kind.

All of this is a toy with uniform, independent features. The authors say plainly that it is unclear what carries over to real networks.

## Undoing the projection: sparse autoencoders

If activations $a\in\mathbb R^m$ are sparse nonnegative combinations of many feature directions, $a\approx Dz$ with $D\in\mathbb R^{m\times F}$, $F\gg m$, then recovering $z$ given $D$ is a LASSO problem,
$$
\min_{z\ge0}\ \tfrac12\|a - Dz\|^2 + \lambda\|z\|_1 .
$$
One step of the iterative soft-thresholding algorithm (ISTA) from $z=0$, with step size $\eta$, gives
$$
z = \operatorname{ReLU}\big(\eta D^\top a - \eta\lambda\big).
$$
That is exactly the form of a sparse autoencoder encoder. The *Towards Monosemanticity* SAE is
$$
f = \operatorname{ReLU}\big(W_e(a-b_d)+b_e\big),\qquad \hat a = W_d f + b_d,\qquad \mathcal L = \|a-\hat a\|^2 + \lambda\|f\|_1,
$$
with the decoder $W_d$ playing the role of $D$ and an untied encoder $W_e$. So an SAE learns a dictionary and a one-step, amortized approximation of sparse coding at the same time. (Scaling Monosemanticity weights the penalty by decoder norms, $\lambda\sum_i f_i\|W_{d,i}\|$. Gao et al. drop the penalty and keep the $k$ largest latents.)

Compressed sensing says when sparse recovery is well-posed *given* the dictionary. If every $2k$ columns of $D$ are linearly independent, a $k$-sparse $z$ with $a = Dz$ is unique, since the difference of two would be a $2k$-sparse null vector. With random $D$ and $m \gtrsim k\log(F/k)$, the $\ell^1$ relaxation finds it. The interpretability setting is harder in every respect. The dictionary is unknown, the encoder is one step rather than a solver, and nothing guarantees that the model's "true" features are $k$-sparse in any fixed dictionary.

The limitations from the show, with numbers. On Claude 3 Sonnet, about 2%, 35% and 65% of the latents in the 1M, 4M and 34M SAEs were dead, and the 34M SAE explained at least 65% of the variance. Splicing Gao et al.'s 16M-latent SAE into GPT-4 gave the language-modelling loss of a model trained with 10% of GPT-4's compute. Feature splitting (finer features in bigger dictionaries) and absorption (a general latent not firing where a specific one takes over) are what you'd expect when the "true" features form a hierarchy and the penalty rewards whichever level of it is cheapest.

## The logic of patching

Fix a clean input $x$, a corrupted input $\tilde x$, a component $c$ (a head, a neuron, a feature), and a metric $M$, typically the logit difference between the right and wrong answers. Write $M(\tilde x;\ c\leftarrow c(x))$ for the run on $\tilde x$ with $c$'s activation overwritten by its value on $x$. Then:

- **Denoising** effect: $\dfrac{M(\tilde x;\ c\leftarrow c(x)) - M(\tilde x)}{M(x) - M(\tilde x)}$. Near $1$ means $c$ is *sufficient*, given everything else corrupted.
- **Noising** effect: $\dfrac{M(x) - M(x;\ c\leftarrow c(\tilde x))}{M(x)-M(\tilde x)}$. Near $1$ means $c$ is *necessary*, given everything else clean.

These are interventions in the causal sense, values of $M$ under $\mathrm{do}(c = \cdot)$, which is why patching can say things a correlation can't. They are not the same quantity. Take a Boolean toy with output $y = A\wedge B$, clean $A=B=1$ (so $y = 1$) and corrupted $A=B=0$ (so $y=0$). Denoising $A$ gives $y = 1\wedge 0 = 0$, an effect of $0$. Noising $A$ gives $y = 0\wedge 1 = 0$, an effect of $1$. For $y = A\vee B$ the roles reverse. Every "this head doesn't matter" from a single-direction patch is relative to that context. Backup heads that take over when one is knocked out break the additivity people would like to assume.

Causal scrubbing makes a hypothesis into a test. The hypothesis says which activations are irrelevant, or depend only on some feature $\phi$ of the input. Then resample each such activation from an input $x'$ with $\phi(x') = \phi(x)$, recursively, and measure how much of the loss survives. If the hypothesis is right, the network is invariant under that resampling, in distribution.

Probes are the contrast case. A linear probe estimates whether a property is linearly decodable from $a$. That is a statement about the joint distribution, not about how $a$ affects downstream computation. Hewitt and Liang's selectivity (task accuracy minus accuracy on a control task with random labels) guards against the probe doing the work. Only an intervention, such as steering $a \leftarrow a + \alpha v$ or ablating $a\leftarrow a - \hat r\hat r^\top a$ as in the refusal-direction study, shows that the model *uses* a direction.

## The argument: reading is underdetermined, so cut wires

Put the pieces together. The residual stream has no privileged basis: for any invertible $M$, replacing $a$ by $Ma$ and the next weights $W$ by $WM^{-1}$ gives the same function. The almost-orthogonality theorem says the space has room for astronomically many candidate feature directions. And an overcomplete dictionary is not unique: feature splitting shows that dictionaries of different sizes give different, equally plausible lists. As an inverse problem, "recover the features from the activations" is badly underdetermined. Sparsity is the regularizer that selects a solution, much as an entropy condition selects one weak solution among many, but nobody has the theorem that says the selected solution is the model's own.

What restores well-posedness is extra measurements of a different kind: interventions. A dictionary feature that steers behaviour when clamped, a circuit whose predicted invariances survive scrubbing, a two-hop path through "Texas" that switches to "Sacramento" when you swap in "California": these are claims about the model, not about the decomposition. That is why the best results of the field (induction heads, the Fourier circuit for modular addition, the refusal direction, the attribution graphs that Anthropic validated by intervention) all end in a patch or a steer, not in a picture.

It is also why the safety ledger is lopsided. An intervention can show that a mechanism exists. No amount of failing to find one shows that it doesn't. In 2025 three of four blind teams found a planted hidden objective, with SAE features among their tools. That is an existence result, and a good one. A certificate that a frontier model has *no* deceptive mechanism would be a universal statement, and nothing in this toolkit proves universal statements. The 2025 *Open Problems* review is candid that validation itself is an open problem.

## In this episode

- **Cold open.** A model clamped into believing it is the Golden Gate Bridge, and the 34-million-entry dictionaries it took to find the knob.
- **Neurons that mean too much.** *Zoom In*'s three claims, polysemantic neurons, the linear representation hypothesis, privileged bases, and why the residual stream has none, with circular day-of-week features as an exception.
- **More ideas than dimensions.** The toy model of superposition, sparsity as a bet that coincidences are rare, almost-orthogonal directions, compressed sensing, antipodal pairs, a first-order transition, and polytopes as in the Thomson problem.
- **A dictionary for the residual stream.** Sparse autoencoders from a one-layer model to Claude 3 Sonnet, and their troubles: reconstruction error, dead latents, splitting, absorption, and the DeepMind negative result.
- **How a model copies.** The residual stream as a channel, query-key and output-value circuits, zero-, one- and two-layer attention-only models, induction heads and their phase change, and the Fourier circuit for modular addition.
- **Cutting wires.** Activation patching, sufficiency versus necessity, AND and OR, backup heads, the 26-head circuit in GPT-2 small, causal scrubbing, localization versus editing, probes and their pitfalls, Othello's "mine versus theirs", steering, and the refusal direction.
- **Tracing a thought.** Attribution graphs on Claude 3.5 Haiku: two-hop reasoning, planned rhymes, the default "can't answer" circuit, the stated limitations, and the safety ledger.
- **Wrap-up.** Theorems, findings and hopes, and whether "feature" has a right resolution.

## Further reading

- [Features and superposition: more concepts than dimensions](#/note/features-and-superposition): the linear representation hypothesis, the toy model and its phases, sparse autoencoders and their limitations.
- [Circuits, patching and probes](#/note/circuits-and-probing): *Zoom In*, the transformer-circuits framework, induction heads, patching, causal scrubbing, probes, steering, attribution graphs, and what interpretability has delivered for safety.
- [Query, key and value](#/note/attention-query-key-value): routing versus payload, the split behind QK and OV circuits.
- [Transformer anatomy: token lanes coupled by attention](#/note/transformer-token-lanes): the residual stream as parallel lanes.
- [Skip connections](#/note/residual-and-dense-connections): the product of identity-plus-correction factors that becomes a sum over paths.
- [Scalable oversight: debate and AI control](#/note/scalable-oversight-and-ai-control): what to do when you can't read the model.
- Key papers: Elhage et al., *Toy Models of Superposition* (2022); Elhage et al., *A Mathematical Framework for Transformer Circuits* (2021); Olsson et al., *In-context Learning and Induction Heads* (2022); Bricken et al., *Towards Monosemanticity* (2023); Templeton et al., *Scaling Monosemanticity* (2024); Heimersheim and Nanda, *How to use and interpret activation patching* (2024); Lindsey et al., *On the Biology of a Large Language Model* (2025).
