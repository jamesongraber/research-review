---
title: "DeGroot consensus: averaging, Perron–Frobenius and influence"
tags: [opinion-dynamics, social-learning, consensus, markov-chains, perron-frobenius, networks, wisdom-of-crowds]
created: 2026-11-29
related: [markov-chain-basics, stationary-distributions-and-ergodic-theorem, random-walks-on-lattices-and-graphs, mixing-times-and-spectral-gap, laws-of-large-numbers-and-clt, bounded-confidence-models, kinetic-opinion-models, bayesian-persuasion, attention-clustering-theorems, bayesian-credences]
source: "Background for the persuasion and opinion dynamics research thread (Research Hub card persuasion) and the Mean Field episode 'How opinions move'. Checked against Golub–Jackson's extended abstract of 'Naive Learning in Social Networks' and secondary summaries of DeGroot (1974); DeGroot's paper itself was not read."
---

## Article

The simplest model of people changing their minds: everyone repeatedly replaces their opinion by a weighted average of the opinions of the people they listen to. It is linear, it is a Markov chain read backwards, and it already answers two real questions. When does a group agree? And whose opinion does the agreement end up reflecting?

### The model

There are $n$ agents with beliefs $p(t) \in \mathbb R^n$. A row-stochastic **trust matrix** $T$ ($T_{ij} \ge 0$, $\sum_j T_{ij} = 1$) records how much weight $i$ puts on $j$, possibly including $T_{ii}$ on herself. Each period
$$
p(t) = T\,p(t-1), \qquad\text{so}\qquad p(t) = T^t p(0).
$$
Antecedents are French (1956) and Harary (1959); the general form is DeGroot, "Reaching a Consensus", *JASA* 69 (1974), 118–121, where a committee of experts pool their subjective distributions about a parameter this way. The same scheme applies to point estimates.

### Averaging is a Markov chain run backwards

Let $X$ be the Markov chain with transition matrix $T$: a walker at $i$ moves to $j$ with probability $T_{ij}$, following trust links. Then
$$
p_i(t) = (T^t p(0))_i = E_i\big[p_{X_t}(0)\big].
$$
Agent $i$'s belief at time $t$ is the initial belief found where a walker who starts at $i$ stands after $t$ steps. The update $p(t) - p(t-1) = (T - I)p(t-1)$ is the **backward equation** for the discrete generator $T - I$ (see [the discrete generator](#/note/markov-chain-basics/forward-and-backward-the-discrete-generator)): DeGroot updating is a discrete heat equation on the trust graph.

### When is there consensus

- **Strongly connected $T$** (irreducible). Beliefs converge for every $p(0)$ iff $T$ is **aperiodic**, and then the limit is a consensus: every $p_i(\infty)$ equals
$$
p_i(\infty) = s \cdot p(0) = \sum_j s_j\,p_j(0),
$$
where $s$ is the unique probability vector with $sT = s$ (Perron–Frobenius; see [Perron–Frobenius](#/note/stationary-distributions-and-ergodic-theorem/perron-frobenius-on-a-finite-state-space)). Any self-trust $T_{ii} > 0$ gives aperiodicity.
- **Periodic failure.** Two people who each trust only the other, $T = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, swap opinions forever.
- **General $T$.** Beliefs converge for every $p(0)$ iff every closed strongly connected group is aperiodic. Each closed group reaches its own internal consensus, different groups can disagree forever, and an agent outside all closed groups ends at an average of their values weighted by the walker's absorption probabilities.

The rate of convergence to consensus is set by the second-largest eigenvalue modulus of $T$, as for mixing ([spectral gap](#/note/mixing-times-and-spectral-gap/spectral-gap-and-relaxation-time)).

### Influence is the stationary distribution

The weight $s_j$ is agent $j$'s **influence**: her share of the final consensus. The fixed-point equation $s_j = \sum_i s_i T_{ij}$ says you are influential if you are trusted by influential people. This is eigenvector centrality, the same object as [PageRank](#/note/stationary-distributions-and-ergodic-theorem/pagerank).

Worked example. Three agents on a path, each splitting weight equally over herself and her neighbours:
$$
T = \begin{pmatrix} 1/2 & 1/2 & 0\\ 1/3 & 1/3 & 1/3\\ 0 & 1/2 & 1/2 \end{pmatrix}, \qquad s = \left(\tfrac27, \tfrac37, \tfrac27\right).
$$
If only agent 3 starts at $1$ and the others at $0$, everyone ends at $2/7$. In general, with **symmetric links and equal weights on neighbours**, influence is proportional to degree, $s_i = d_i / \sum_k d_k$: the random walk on an undirected graph has the degree measure as its stationary law ([random walks on graphs](#/note/random-walks-on-lattices-and-graphs)).

### The wisdom of crowds

Golub and Jackson, "Naïve Learning in Social Networks and the Wisdom of Crowds", *AEJ: Microeconomics* 2(1) (2010), 112–149. Take a sequence of networks $T(n)$, convergent for each $n$, and a true state $\mu \in [0,1]$. Initial beliefs $p_i(0) \in [0,1]$ are independent with mean $\mu$ and variance at least $\sigma^2 > 0$. The society is **wise** if $\max_i |p_i(\infty) - \mu| \to 0$ in probability.

**Theorem.** The society is wise iff $\max_i s_i(n) \to 0$.

The proof is Chebyshev. The consensus $\sum_j s_j p_j(0)$ has mean $\mu$ and variance $\sum_j s_j^2 \operatorname{Var} p_j(0)$, which is at most $\max_j s_j$ (each variance is at most $1$ since beliefs lie in $[0,1]$) and at least $\sigma^2 \max_j s_j^2$. Since everything is bounded, convergence in probability to $\mu$ would force the variance to $0$, which gives the converse. The law of large numbers needs every individual error to get vanishing weight. Obstructions are **prominent groups**: a finite group receiving uniformly positive weight from everyone else keeps its errors in the consensus forever. Sufficient conditions in terms of the network itself are "balance" and "minimal out-dispersion". With symmetric links and equal weights, the society is wise iff the maximal degree divided by the total degree tends to $0$. A star is not wise: the centre keeps a fixed share of the influence. Golub and Jackson stress that whether the society is wise is unrelated to how fast it reaches consensus.

### Naive, not Bayesian

DeGroot agents keep re-counting the same information as it echoes around the network. DeMarzo, Vayanos and Zwiebel, "Persuasion Bias, Social Influence, and Unidimensional Opinions", *QJE* 118(3) (2003), 909–968, call this **persuasion bias**, the failure to discount repeated information. Its consequences in their model: influence depends on how well connected one is, not just on accuracy, and opinions on many issues collapse onto a single left–right axis.

Is it a good description of people? In lab experiments on networks with binary guesses, Chandrasekhar, Larreguy and Xandri (*Econometrica* 88(1), 2020) estimate that about 10% of subjects in Indian villages and 50% of Mexican university students behave as Bayesians. The rest follow DeGroot-style rules, in their binary setting a majority vote over neighbours' previous guesses.

## Cards

Q: In the DeGroot model, what is agent $i$'s belief at time $t$ in terms of a random walk on the trust graph?
A: $p_i(t) = E_i[p_{X_t}(0)]$, where $X$ is the Markov chain with transition matrix $T$ started at $i$. The update $p(t) = Tp(t-1)$ is the backward equation of that chain.
See: Averaging is a Markov chain run backwards

Q: For a strongly connected trust matrix $T$, when does DeGroot updating converge for every initial belief vector?
A: Iff $T$ is aperiodic. The limit is then a consensus. (Any positive self-weight makes $T$ aperiodic.)
See: When is there consensus

Q: In a strongly connected, aperiodic DeGroot network, what is the consensus value?
A: $s\cdot p(0)$, where $s$ is the stationary distribution of $T$ ($sT = s$, $\sum s_j = 1$), the left Perron eigenvector.
See: When is there consensus

Q: Why is the DeGroot influence vector a centrality measure?
A: $s_j = \sum_i s_i T_{ij}$: your influence is the trust you receive weighted by the truster's influence. It is eigenvector centrality, the same object as PageRank.
See: Influence is the stationary distribution

Q: With symmetric links and equal weights on neighbours, what is an agent's DeGroot influence?
A: Her degree divided by the total degree, because that is the stationary law of the random walk on an undirected graph.
See: Influence is the stationary distribution

Q: Golub–Jackson: when does a large DeGroot society with independent noisy initial beliefs reach the truth?
A: Iff the largest influence $\max_i s_i(n)$ tends to $0$. The consensus is $\sum_j s_jp_j(0)$, and the law of large numbers needs every individual error to get vanishing weight.
See: The wisdom of crowds

Q: Why does a small prominent group destroy the wisdom of a DeGroot crowd?
A: If a finite group gets uniformly positive weight from everyone else, its members' idiosyncratic errors keep positive weight in the consensus and never average out.
See: The wisdom of crowds

Q: What is **persuasion bias** (DeMarzo–Vayanos–Zwiebel)?
A: Failing to discount information one has already heard, as DeGroot agents do when opinions echo around a network. It makes influence depend on network position, not only on accuracy.
See: Naive, not Bayesian

## Quiz

Q: Two agents each put all their weight on the other and none on themselves, starting from different beliefs. Under DeGroot updating, their beliefs…
- [ ] converge to the simple average of the two initial beliefs
- [x] swap back and forth forever
- [ ] converge to agent 1's initial belief
- [ ] converge, but to two different values
E: $T$ is irreducible with period $2$, so $T^t$ alternates and has no limit. Adding any self-weight makes the chain aperiodic, and then they converge to the average.
See: When is there consensus

Q: In the three-agent path with $T$ rows $(\tfrac12,\tfrac12,0)$, $(\tfrac13,\tfrac13,\tfrac13)$, $(0,\tfrac12,\tfrac12)$, initial beliefs $(0,0,1)$ converge to…
- [ ] $1/3$
- [x] $2/7$
- [ ] $3/7$
- [ ] $1/2$
E: The stationary vector is $s = (2/7, 3/7, 2/7)$, proportional to the degrees counting self-loops ($2, 3, 2$). The consensus is $s\cdot p(0) = s_3 = 2/7$.
See: Influence is the stationary distribution

Q: A growing star network with symmetric links, where everyone also puts weight on themselves and weights are equal. Is the society wise in the Golub–Jackson sense?
- [ ] Yes, because the number of independent signals grows without bound
- [ ] Yes, because consensus is reached quickly through the centre
- [x] No, because the centre's influence stays bounded away from zero
- [ ] No, because the star is periodic and never reaches consensus
E: Influence is proportional to degree. With self-loops the centre has degree $n$ out of a total $3n - 2$, so her share tends to $1/3$ and her error never averages out. The self-loops make the chain aperiodic, so it does converge, to the wrong answer.
See: The wisdom of crowds
