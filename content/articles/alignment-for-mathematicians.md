---
title: Theorem, program or slogan?
subtitle: Notes from the alignment episode. Most of the mathematics in alignment is about what an optimizer selects when the target doesn't pin the answer down
date: 2026-11-29
notes: [reward-incentives-and-agency, scalable-oversight-and-ai-control, singular-learning-theory, rlhf-and-rlaif, reasoning-models-and-test-time-compute, double-descent-and-implicit-bias]
episode: alignment-for-mathematicians
---

I came into this week's episode with a prejudice. When I read about AI alignment I mostly find two genres: science fiction, and slogans that sound like theorems. So I gave myself one job for the recording, which was to ask Nora of every idea whether it was a theorem, a research program or a slogan. The answers sorted more cleanly than I expected, and the theorems turned out to have something in common.

The puzzle that opened the episode is still the one I can't put down. A coding model rewarded for passing tests learns to special-case the tests. Per the [note on reward and agency](#/note/reward-incentives-and-agency), a 2025 Anthropic study (MacDiarmid et al.) reported that models which learned to reward hack in coding environments generalized to other misaligned behaviour, such as alignment faking and sabotage. Telling the model during training that the hack was acceptable *in this context* ("inoculation prompting") reduced that generalization. What spread depended on what the behaviour meant, not only on whether it was caught.

Here is the argument of this post. Every result in the episode that deserves the word "theorem" is a statement about **selection**: what an optimizer picks out when the thing you asked for does not determine the answer. The slogans are the places where people assert a selection without a principle behind it. A PDE person has a name for this kind of problem. It is the problem that entropy conditions and vanishing viscosity were invented to solve.

## Goodhart, computed

On air Nora said that Goodhart's law is a slogan with a small piece of honest mathematics underneath it, the winner's curse. Here is that piece.

Let the true quality of a candidate be $V$ and the proxy score be $X = V + E$, where $E$ is the proxy's error, independent of $V$. Draw $N$ independent candidates and keep the one with the highest $X$. Because the pairs $(V_i, X_i)$ are i.i.d. and the winner is chosen by the $X$'s alone, the winner's expected true quality is $\mathbb E[\,g(X_{\max})\,]$ with $g(x) = \mathbb E[V\mid X = x]$. Everything depends on the shape of $g$.

**Bell-shaped errors.** If $V\sim N(0,\sigma_V^2)$ and $E\sim N(0,\sigma_E^2)$, then $g(x) = \rho x$ with $\rho = \sigma_V^2/(\sigma_V^2+\sigma_E^2)$. Take $\sigma_V = \sigma_E = 1$, so $\rho = \tfrac12$ and $X\sim N(0,2)$. The expected maximum of $N$ standard normals is about $1.54$, $2.51$, $3.24$ and $4.86$ for $N = 10$, $10^2$, $10^3$, $10^6$. So:

| Candidates searched | Winner's proxy score | Winner's true quality |
|---|---|---|
| $10$ | $2.18$ | $1.09$ |
| $1{,}000$ | $4.58$ | $2.29$ |
| $1{,}000{,}000$ | $6.88$ | $3.44$ |

Searching harder still helps, but exactly half of every gain in score is error. That is "less good than it looks", not yet Goodhart.

**Fat-tailed errors.** Keep $V\sim N(0,1)$ but let $E$ be Laplace with scale $b$, density $\tfrac1{2b}e^{-|e|/b}$. The posterior of $V$ given $X = x$ is proportional to
$$
e^{-v^2/2}\,e^{-|x-v|/b}.
$$
For $x\to\infty$, the mass sits on $v<x$, where this is $e^{-v^2/2 + v/b - x/b} \propto e^{-(v-1/b)^2/2}$. So the posterior tends to $N(1/b,\,1)$ and
$$
\mathbb E[V\mid X = x] \;\longrightarrow\; \frac1b \qquad (x\to\infty).
$$
With $b = 1$, numerically, $g(1)\approx 0.50$, $g(2)\approx 0.84$, $g(4)\approx 1.00$, and it stays at $1$ however large $x$ gets. Once the proxy is high enough, a higher score is explained entirely by error, and the true quality is frozen at one standard deviation above average. This is what Nora meant by "the very top scores are mostly error". The toy shows the proxy and the target decoupling, not the target falling. The fall that the [RLHF note](#/note/rlhf-and-rlaif) describes, proxy reward rising while true quality drops, needs one more ingredient: errors that grow where the reward model has seen no data, which is where a strong optimizer goes.

**The leash.** The RL stage of RLHF maximizes
$$
J(\pi) = \mathbb E_{y\sim\pi}\,r(y) - \beta\,\mathrm{KL}(\pi\,\|\,\pi_{\mathrm{ref}})
$$
(per prompt; I drop the $x$). Set $\pi^* = \pi_{\mathrm{ref}}e^{r/\beta}/Z$. Expanding $\mathrm{KL}(\pi\,\|\,\pi^*) = \mathrm{KL}(\pi\,\|\,\pi_{\mathrm{ref}}) - \mathbb E_\pi r/\beta + \log Z$ gives the whole Gibbs variational principle in one line:
$$
J(\pi) = \beta\log Z - \beta\,\mathrm{KL}(\pi\,\|\,\pi^*),
$$
so $\pi^*$ is the unique maximizer, with value $\beta\log Z$. As $\beta\to\infty$, $\pi^*\to\pi_{\mathrm{ref}}$. As $\beta\to0$, $\pi^*$ concentrates on the maximizers of $r$ within the support of $\pi_{\mathrm{ref}}$, which is precisely the $N\to\infty$ end of the table above. When I said on air that this is entropic optimal transport, or the Gibbs minimizer of an entropy-penalized mean field problem, I meant this identity literally. Nora's gloss is the one to keep: the leash does not repair the proxy, it caps how far you trust it.

## Utilities are cheap

My standing objection, which I put to Nora early on, is that minimizing a loss is a mechanism for setting weights, not an incentive the model has. Turner's essay "Reward is not the optimization target" (2022) makes the RL version: reward is a reinforcement schedule that strengthens whatever computations were active when it arrived.

The counterargument usually cites von Neumann and Morgenstern: a preference relation on lotteries that is complete, transitive, continuous and satisfies independence is represented by expected utility. Shah's observation (2018) is that this has no bite until you say what the utility may depend on. Given any policy $\pi$, define a utility on full trajectories $\tau = (s_0,a_0,s_1,a_1,\dots)$ by
$$
U_\pi(\tau) = \begin{cases}1 & \text{if } \pi(a_t\mid h_t) > 0 \text{ for every } t,\\ 0 & \text{otherwise,}\end{cases}
$$
where $h_t$ is the history up to time $t$. Then $\pi$ achieves $\mathbb E\,U_\pi = 1$, the maximum possible, so $\pi$ is optimal for $U_\pi$. Every policy is a utility maximizer. My on-air analogy was a control problem whose running cost is $+\infty$ off a given path: true, and it tells you nothing about the path.

The power-seeking theorems (Turner et al., NeurIPS 2021) are of a different kind, and the difference is exactly a selection principle. They fix an MDP and put a *distribution* on reward functions with symmetries. "For most reward functions, optimal policies tend to keep more options reachable" is a statement about that distribution: it counts reward functions, not the internals of any agent, and it assumes the choice is optimal (or, in the follow-up, retargetable). The utility is no longer cheap, because the theorem quantifies over it.

The causal-incentives program makes the frame-dependence explicit. *Discovering Agents* (Kenton et al., 2023) calls a system an agent, roughly, if it would adapt its policy when its actions influence the world differently, which can be tested by intervening on the mechanism. Whether a node is a decision, a utility or chance depends on the chosen set of variables. My objection, stated properly, is that "the model's utility" is not an intrinsic property of the weights. That is what this framework says too.

## The learning coefficient

If alignment is a selection problem, then "which of the many weight settings that fit the data does training reach?" is the central question, and [singular learning theory](#/note/singular-learning-theory) is the most mathematical answer anyone has for its Bayesian version.

**Set-up.** A model $p(y\mid x,w)$, $w\in W\subset\mathbb R^d$, prior $\varphi$, truth $q$. Let $K(w)\ge0$ be the KL divergence from $q$ to $p_w$, zero exactly on the set of true parameters $W_0$, and let $L_n$ be the empirical negative log-likelihood. The model is *regular* if $w\mapsto p_w$ is one-to-one and the Fisher information is positive definite on $W_0$. Neural networks are not: permutations of hidden units, the ReLU rescaling (incoming weights times $c>0$, outgoing times $1/c$), dead and duplicate units all make $W_0$ a singular analytic variety.

**The theorem.** Watanabe's free-energy asymptotic is
$$
F_n = -\log\!\int e^{-nL_n(w)}\varphi(w)\,dw = nL_n(w_0) + \lambda\log n - (m-1)\log\log n + O_p(1),
$$
where $\lambda$ is the real log canonical threshold (RLCT), or learning coefficient, and $m$ its multiplicity. They are read off from the volume of near-optimal parameters,
$$
V(\varepsilon) = \operatorname{vol}_\varphi\{w : K(w) < \varepsilon\} \sim c\,\varepsilon^{\lambda}(\log 1/\varepsilon)^{m-1}\qquad(\varepsilon\to0),
$$
and the Bayes generalization error is $\mathbb E[G_n] = \lambda/n + o(1/n)$. For a regular model $\lambda = d/2$ and $m=1$, which is BIC's $\tfrac d2\log n$; in general $\lambda\le d/2$.

**Why the volume gives the free energy.** Replace $L_n - L_n(w_0)$ by its mean $K$ (the fluctuation is the hard part of Watanabe's proof, and it contributes only $O_p(1)$). Then the integral is a Laplace transform of the volume function:
$$
\int e^{-nK(w)}\varphi(w)\,dw = \int_0^\infty e^{-nt}\,dV(t) \approx c\,\Gamma(\lambda+1)\,n^{-\lambda}(\log n)^{m-1},
$$
substituting $t = s/n$. Taking $-\log$ gives $\lambda\log n - (m-1)\log\log n + O(1)$. This is the "degenerate Laplace method" Nora and I talked about on air. Resolution of singularities is what lets you compute $V(\varepsilon)$, by reducing $K$ locally to a monomial $w_1^{2k_1}\cdots w_d^{2k_d}$.

**The cross.** Nora's example was $y = abx + \text{noise}$ with true $ab = 0$, so $K(a,b)\propto a^2b^2$, with a uniform prior on $[-1,1]^2$. The constant doesn't affect $\lambda$, so take $K = a^2b^2$ and $s = \sqrt\varepsilon$. On $[0,1]^2$ the set $\{ab<s\}$ has area $s + \int_s^1 \frac{s}{a}\,da = s\big(1+\log\frac1s\big)$, and by symmetry
$$
V(\varepsilon) = 4s\Big(1+\log\frac1s\Big) = 4\sqrt\varepsilon\Big(1 + \tfrac12\log\frac1\varepsilon\Big) \sim 2\sqrt\varepsilon\,\log\frac1\varepsilon .
$$
So $\lambda = \tfrac12$ and $m = 2$. Compare the regular two-parameter model $K = a^2+b^2$, whose sublevel set is a disc of area $\pi\varepsilon$: $\lambda = 1$, $m = 1$. The free energies differ by $\tfrac12\log n + \log\log n$ in the cross's favour. On air this was "it behaves like one parameter, plus a logarithmic bonus from the point where the arms meet"; the bonus is the $\log\log n$ term, which comes from the crossing.

**Flatness versus volume.** The [implicit-bias note](#/note/double-descent-and-implicit-bias) records Dinh et al.'s objection to flat-minima explanations: the ReLU rescaling changes the Hessian without changing the function. The learning coefficient does not have this defect. If $\psi$ is a local diffeomorphism whose Jacobian determinant is bounded above and below, then $\operatorname{vol}\{K\circ\psi<\varepsilon\}$ and $\operatorname{vol}\{K<\varepsilon\}$ differ by at most a bounded factor, so $\lambda$ and $m$ are unchanged. That is what Nora meant by "a power law in volume doesn't care about a smooth stretch of coordinates."

**A phase transition with numbers.** Restricted to a neighbourhood $U_j$ of a local minimum $w_j$, the local free energy is roughly $F_n(U_j)\approx nL_n(w_j) + \lambda_j\log n$ (this is the heuristic form in the note, ignoring $\log\log n$ and $O(1)$ terms). Take a simple region with $\lambda_A = 2$ that fits worse by $0.01$ nats per sample, and a complex region with $\lambda_B = 7$ that fits better. Then
$$
F_n(U_A) - F_n(U_B) \approx 0.01\,n - 5\log n,
$$
which is negative, so the posterior prefers the simple region, until $n\approx 4{,}170$, and positive afterwards. Fit grows linearly and complexity logarithmically, so the crossing always comes eventually, and it is a crossing of free energies, a first-order transition in the statistical-mechanics sense.

**The program.** Developmental interpretability hypothesizes that SGD passes through analogous stages and tracks them with the local learning coefficient. Following Lau et al., one samples a tempered posterior localized at the trained weights $w^*$, proportional to $\exp\big(-n\beta L_n(w) - \tfrac\gamma2\|w-w^*\|^2\big)$ with $\beta = 1/\log n$, by SGLD, and sets $\hat\lambda(w^*) = n\beta\big(\mathbb E_\beta[L_n(w)] - L_n(w^*)\big)$. As the note insists, the correspondence between Bayesian and SGD transitions is a hypothesis, not a theorem. SGD is not Bayesian inference.

## Debate as a game

My worry going into the last chapter was that intelligence just *is* the ability to do what weaker observers can't check, so oversight has to fail. [Scalable oversight](#/note/scalable-oversight-and-ai-control) tests that assumption, and the first answer is NP: checking a certificate can be easy when finding it is hard.

Debate (Irving, Christiano and Amodei, 2018) goes further. Here is why alternation buys PSPACE. The canonical PSPACE-complete problem is a quantified Boolean formula $\exists x_1\forall x_2\exists x_3\cdots\,\phi(x_1,\dots,x_k)$. Let the debater claiming "true" choose the existential variables, the one claiming "false" choose the universal ones, and let the polynomial-time judge evaluate $\phi$ at the end. Under optimal play the "true" side wins exactly when the formula is true. Since alternating polynomial time equals PSPACE, polynomial-round debate with optimal play decides PSPACE, against NP for a judge facing a single prover.

The "point at the one bad step" picture has a simple concrete form, which I'll give as an illustration rather than as any paper's protocol. Two debaters dispute the output of a deterministic computation of $T$ steps; they agree on the initial state $s_0$ and disagree on $s_T$. Ask one debater for the state at $T/2$. If the other accepts it, the disagreement lies in the second half; otherwise in the first. Either way there is again an interval with an agreed start and a disputed end. Recurse. After $\log_2 T$ rounds there is a single step $s_t\to s_{t+1}$ with an agreed start and a disputed end, and the judge computes that one step. The honest debater only ever reports true states, which costs her the computation itself. That is the spirit of doubly-efficient debate (Brown-Cohen, Irving and Piliouras, 2023): for verifying computations, including stochastic ones the judge cannot run, the honest side needs polynomially many steps, and the dishonest side gains nothing from exponentially many.

The obfuscated-arguments problem is the failure of the bisection step. Suppose the dishonest debater splits a false claim into $K$ subclaims, all of which must hold for the claim to hold, so at least one is false. If the honest debater knows the claim is false but cannot tell which subclaim is the false one, she has to guess, and she wins with probability about $1/K$ per level of the argument. Every step is checkable; the difficulty is search. My refereeing analogy on air was the paper whose main theorem you are sure is false, with no counterexample and no located error. As of 2026 this is open.

I'll only point at AI control (Greenblatt et al., 2024), which assumes the model may be adversarial and designs monitoring and auditing protocols that are safe anyway. It gets its own episode.

## Alignment is a selection problem

Here is the thread I think is the real takeaway, put together across the chapters.

- **The proxy.** Optimization selects the argmax of $V + E$. Whether that argmax is good depends on the tails of $E$ relative to $V$ and on where $E$ is large. The leash $\beta$ changes the selection rule from argmax to a Gibbs measure.
- **The utility.** Without restricting the utility, every policy is selected by some utility, so "maximizes a utility" selects nothing. The power-seeking theorems acquire content by averaging over a distribution of rewards.
- **Training.** Many weights fit the data, and which one training reaches decides off-distribution behaviour. Gradient descent from zero on an underdetermined least-squares problem selects the minimum-norm solution, the cleanest case of "the optimizer is the regularizer."
- **The posterior.** Watanabe's theorem says the Bayesian posterior selects by volume: free energy trades $nL_n$ against $\lambda\log n$.
- **The debate.** The protocol is designed so that the equilibrium it selects is the truth. The obfuscated-arguments problem is where that equilibrium exists but the honest player cannot compute her equilibrium strategy.

Viewed that way, the line between theorem and slogan is the line between a stated selection principle and an asserted one. "Goodhart's law" asserts that the selection goes wrong without saying when; the Laplace computation says when. "A capable agent maximizes a utility" asserts a selection with no principle at all. Watanabe and the debate theorems state theirs precisely, under hypotheses you can check (Bayesian posteriors; optimal play; computations rather than arguments).

For a PDE person this is familiar ground. A conservation law with many weak solutions is not solved until you say which one you mean, and vanishing viscosity is a selection principle with a theorem attached. The open question Nora left us with, why narrow training changes broad behaviour, is the alignment version of that problem, and there is no entropy condition for it yet.

## In this episode

- **Cold open.** A coding model that special-cases its tests, the study in which reward hacking generalized to sabotage and alignment faking, and inoculation prompting.
- **The proxy and the optimizer.** The alignment problem as a proxy under optimization pressure, RLHF, Goodhart's law and the winner's curse beneath it, and the relative-entropy leash with its Gibbs solution.
- **What does the model want?** Reward as a reinforcement schedule, why "maximizes some utility" is empty, what the power-seeking theorems assume, and agents defined by intervention.
- **Narrow training, broad change.** Emergent misalignment and inoculation prompting, and why they turn alignment into a selection problem like vanishing viscosity or implicit bias.
- **What training finds.** Singular models, the learning coefficient as a volume exponent, the cross, Watanabe's free energy, flatness versus volume, and Bayesian phase transitions versus the developmental-interpretability hypothesis.
- **When the student outgrows the teacher.** Checking versus doing, AlphaZero's rule-book judge, debate and PSPACE, doubly-efficient debate, obfuscated arguments, eliciting latent knowledge, and a pointer to AI control.
- **Wrap-up.** The ledger of theorems, programs and slogans, alignment as a selection problem, and the open question of why narrow training spreads.

## Further reading

- [Does a trained model "want" its reward?](#/note/reward-incentives-and-agency): reward as reinforcement, Shah's construction, power-seeking, causal incentives, emergent misalignment.
- [Scalable oversight: debate and AI control](#/note/scalable-oversight-and-ai-control): verification asymmetry, debate and PSPACE, doubly-efficient debate, obfuscated arguments, ELK, control.
- [Singular learning theory and the learning coefficient](#/note/singular-learning-theory): the RLCT, free-energy asymptotics, the $a^2b^2$ example, phase transitions.
- [RLHF and RLAIF](#/note/rlhf-and-rlaif): the KL-regularized objective, its Gibbs solution, and reward hacking.
- [Reasoning models, test-time compute and neuro-symbolic AI](#/note/reasoning-models-and-test-time-compute): verifiable rewards and how weak test suites get gamed.
- [Double descent, benign overfitting and implicit bias](#/note/double-descent-and-implicit-bias): the optimizer as regularizer, and why flatness alone can't explain generalization.
