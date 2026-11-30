---
title: "Features and superposition: more concepts than dimensions"
tags: [interpretability, superposition, sparse-autoencoders, dictionary-learning, transformers, high-dimensional-geometry]
created: 2026-11-29
related: [circuits-and-probing, transformer-token-lanes, attention-query-key-value, residual-and-dense-connections, singular-learning-theory]
source: "Background for the Mean Field episode on mechanistic interpretability (2026-11): what a 'feature' inside a network is, and why neurons don't line up with them. Checked against Elhage et al. 2022, Bricken et al. 2023, Templeton et al. 2024, Cunningham et al. 2023, Gao et al. 2024."
---

## Article

Mechanistic interpretability tries to reverse-engineer a trained network into human-understandable parts. Its first question is what the parts are. The working answer is **features represented as directions**, and the main obstacle is that there seem to be far more features than dimensions.

### The linear representation hypothesis

Elhage et al. (*Toy Models of Superposition*, Anthropic, 2022) split the hypothesis in two. **Decomposability**: activations can be described in terms of independently understandable features. **Linearity**: each feature $f_i$ has a direction $W_i$, and features active with strengths $x_{f_1}, x_{f_2},\dots$ are represented by $x_{f_1}W_{f_1} + x_{f_2}W_{f_2} + \cdots$. The features themselves can be very nonlinear functions of the input; only the map from feature values to activations is linear. Evidence: word-embedding arithmetic, interpretable neurons, and linear probes. Park, Choe and Veitch (ICML 2024) formalize the hypothesis with counterfactual pairs. It is not universal: Engels et al. (ICLR 2025) found **irreducibly multi-dimensional** features, such as circles for days of the week and months, used for modular arithmetic.

### Polysemantic neurons and privileged bases

A basis is **privileged** if the architecture makes its directions special, for example through a coordinatewise nonlinearity (MLP neurons). The transformer's residual stream has no such nonlinearity, so it is *not* privileged: any invertible change of basis $M$, undone by $M^{-1}$ in the next weights, gives the same model. Only in a privileged basis does "is this neuron interpretable?" make sense. Even there, many neurons are **polysemantic**: they respond to unrelated things. In language models, Elhage et al. note, neurons that correspond to clean features seem rare. Olah et al.'s *Zoom In* (2020) described an InceptionV1 neuron responding to cat faces, fronts of cars and cat legs. (A 2026 reinterpretation by a co-author, as a V-shape detector, is reported only in secondary sources: unverified.)

### The toy model

Take $x\in\mathbb R^n$ with independent coordinates, each zero with probability $S$ (the **sparsity**) and otherwise uniform on $[0,1]$. Compress and decompress with one matrix $W\in\mathbb R^{m\times n}$, $m<n$:

$$
x' = \operatorname{ReLU}(W^\top W x + b),\qquad L = \mathbb E\sum_i I_i\,(x_i - x_i')^2,
$$

with importances $I_i$. Column $W_i$ is feature $i$'s direction. Without the ReLU the model is linear and learns the top $m$ features orthogonally, like PCA, at every sparsity. With the ReLU, as $S$ grows, the model represents **more than $m$ features** with non-orthogonal directions: **superposition**.

### Why sparsity pays

For a single active feature $x_i = 1$ the loss is

$$
I_i\big(1-\operatorname{ReLU}(\|W_i\|^2+b_i)\big)^2 + \sum_{j\neq i} I_j\operatorname{ReLU}(W_j\!\cdot\! W_i + b_j)^2 .
$$

The first term rewards representing a feature, the second charges **interference**. The ReLU makes negative interference free, and a negative bias filters small positive interference. Interference that cannot be filtered costs only when two features are active together, which has probability about $(1-S)^2$. High-dimensional geometry supplies the room: only $m$ vectors in $\mathbb R^m$ are exactly orthogonal, but exponentially many (in $m$) can have all pairwise $|\cos|<\varepsilon$ (the Johnson–Lindenstrauss phenomenon). Compressed sensing is the related fact that sparse vectors can be recovered from few linear measurements.

### Phase changes and geometry

For $n=2$, $m=1$ the optimal configuration jumps between "ignore the extra feature", "give it the dimension" and "store both as an **antipodal pair** $W=[1,-1]$", depending on sparsity and relative importance. The loss of these solutions crosses, so the transition is first-order. With many equal features, the "dimensions per feature" $m/\|W\|_F^2$ is "sticky" at $1$ and $\tfrac12$. Per feature, $D_i = \|W_i\|^2/\sum_j(\hat W_i\cdot W_j)^2$ clusters at $\tfrac34$ (tetrahedron), $\tfrac23$ (triangle), $\tfrac12$ (antipodal pair), $\tfrac25$ (pentagon) and $\tfrac38$ (square antiprism): uniform polytopes, as in the Thomson problem. The paper also shows a little computation (absolute value) done in superposition, and links superposition tentatively to adversarial examples. All of this is in a toy model; how much transfers to real networks is unclear.

### Sparse autoencoders

If activations $a\in\mathbb R^m$ are sparse combinations of many feature directions, recover the directions by **dictionary learning**. A sparse autoencoder (SAE) with $F\gg m$ latents is

$$
f = \operatorname{ReLU}\big(W_e(a-b_d)+b_e\big),\qquad \hat a = W_d f + b_d,\qquad \mathcal L = \|a-\hat a\|^2 + \lambda\|f\|_1 .
$$

Columns of $W_d$ are the candidate feature directions. Cunningham et al. (2023) and Bricken et al. (*Towards Monosemanticity*, Anthropic, 2023) found SAE latents more interpretable than neurons and other decompositions. Bricken et al. decomposed a one-layer transformer's 512-neuron MLP, mainly into 4,096 features, with dictionaries up to 256 times the width. Templeton et al. (*Scaling Monosemanticity*, 2024) trained SAEs with about 1M, 4M and 34M latents on the middle-layer residual stream of Claude 3 Sonnet. They found multilingual, multimodal and abstract features, including safety-relevant ones (deception, sycophancy, security vulnerabilities). Clamping a "Golden Gate Bridge" feature to ten times its maximum activation pulled the model's outputs toward the bridge, and it began to identify as the bridge. Gao et al. (OpenAI, 2024) replaced the L1 penalty by keeping the top $k$ latents, and trained a 16M-latent SAE on GPT-4.

### Known limitations

- **Dead latents**: latents that never fire. About 2%, 35% and 65% of the 1M, 4M and 34M Sonnet SAEs.
- **Reconstruction error**: the 34M SAE explained at least 65% of the variance. Splicing Gao et al.'s 16M SAE into GPT-4 gave the language-modelling loss of a model trained with 10% of the compute.
- **Feature splitting**: one feature in a small dictionary becomes several finer ones in a larger dictionary, so "the" features depend on dictionary size.
- **Absorption** (Chanin et al., 2024): with hierarchical features, a general latent fails to fire where a more specific one absorbs it.
- **Incompleteness**: rarer concepts need larger dictionaries.
- **Downstream value**: Google DeepMind's interpretability team reported in 2025 that SAE-based probes underperformed plain linear probes at detecting harmful intent out of distribution, and deprioritized SAE research.

## Cards

Q: State the two parts of the linear representation hypothesis, as Elhage et al. (2022) split it.
A: Decomposability: activations decompose into independently understandable features. Linearity: each feature has a direction, and active features add, $\sum_i x_{f_i} W_{f_i}$. The features themselves may be nonlinear functions of the input.
See: The linear representation hypothesis

Q: Why is the transformer residual stream a *non-privileged* basis, while MLP neurons are privileged?
A: No coordinatewise nonlinearity acts on the residual stream, so an invertible change of basis $M$ there (undone by $M^{-1}$ in the next weights) gives the same model. The ReLU/GELU in an MLP acts coordinatewise and singles out the neuron directions.
See: Polysemantic neurons and privileged bases

Q: In the toy model $x' = \operatorname{ReLU}(W^\top Wx+b)$, what does the *linear* version (no ReLU) learn, and why no superposition?
A: The top $m$ features by importance, orthogonally, like PCA. Without a nonlinearity, interference between non-orthogonal features cannot be filtered out, so storing extra features never pays.
See: The toy model

Q: Why does feature sparsity make superposition worthwhile?
A: Interference between two features costs only when both are active, probability about $(1-S)^2$, while the benefit of representing a feature scales like $1-S$. The ReLU also makes negative interference free, and a negative bias filters small positive interference.
See: Why sparsity pays

Q: What geometric fact makes room for many features in $m$ dimensions?
A: Only $m$ vectors in $\mathbb R^m$ are exactly orthogonal, but exponentially many (in $m$) can be almost orthogonal, with all pairwise $|\cos|<\varepsilon$ (the Johnson–Lindenstrauss phenomenon).
See: Why sparsity pays

Q: In the toy model with $n=2$ features and $m=1$ dimension, what are the three candidate solutions, and what kind of transition separates them?
A: Ignore the extra feature, give it the dimension, or store both as an antipodal pair $W=[1,-1]$. Which wins depends on sparsity and relative importance, and the switch is first-order: the losses of the candidate solutions cross.
See: Phase changes and geometry

Q: Write the sparse autoencoder objective of *Towards Monosemanticity*. Where are the feature directions?
A: $f=\operatorname{ReLU}(W_e(a-b_d)+b_e)$, $\hat a = W_df+b_d$, loss $\|a-\hat a\|^2+\lambda\|f\|_1$ with $F\gg m$ latents. The columns of the decoder $W_d$ are the feature directions.
See: Sparse autoencoders

Q: What is **feature splitting** in sparse autoencoders, and why is it a problem for "the" features of a model?
A: A feature in a smaller dictionary becomes several finer features in a larger one. So which features you find depends on the dictionary size, and there may be no canonical list.
See: Known limitations

## Quiz

Q: In *Toy Models of Superposition*, what happens as features become sparser in the ReLU output model?
- [ ] The model keeps exactly $m$ orthogonal features, as PCA would
- [x] It represents more features than dimensions, using non-orthogonal directions
- [ ] It stops representing the most important features first
- [ ] The linear and ReLU models behave identically
E: The linear model learns the top $m$ features at every sparsity. The ReLU model starts storing extra, less important features in superposition, first as antipodal pairs, then in other polytope configurations.
See: The toy model

Q: In the uniform toy model, a feature that is part of an antipodal pair has feature dimensionality $D_i$ equal to
- [ ] $1$
- [ ] $\tfrac23$
- [x] $\tfrac12$
- [ ] $\tfrac25$
E: Two features share one dimension: $D_i = 1/(1+1)$. Triangles give $\tfrac23$ and pentagons $\tfrac25$.
See: Phase changes and geometry

Q: Which is a documented limitation of large sparse autoencoders on Claude 3 Sonnet?
- [ ] They found no safety-relevant features
- [ ] Their reconstructions explain essentially all the variance
- [x] A large fraction of latents were dead (about 65% in the 34M SAE)
- [ ] Their features could not be used to steer the model
E: The 34M SAE explained at least 65% of the variance, had about 65% dead latents, and its features *could* steer (Golden Gate Bridge). Safety-relevant features were found.
See: Known limitations
