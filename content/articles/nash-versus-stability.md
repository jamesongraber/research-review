---
title: The equilibrium that runs away
subtitle: Nash and stability are independent conditions, the replicator dynamics get one implication for free, and monotonicity is the one hypothesis that makes the choice of dynamic irrelevant
date: 2026-11-29
notes: [gradient-play-stability, nash-stability-across-literatures, potential-games, replicator-dynamics, evolutionarily-stable-strategies, replicator-kl-lyapunov, singular-strategies-branching]
episode: nash-versus-stability
---

I came into this week's episode with a definition I was rather pleased with. In a game with continuous strategies, let every player follow the gradient of their own payoff in their own variable, and call a Nash equilibrium *stable* if it is a stable rest point of that flow. It felt like the obvious refinement. Nora's first move was to tell me it is sixty years old. Her second was to show me that it is not a refinement at all: being Nash and being stable are logically independent, and the simplest counterexample fits in a two-by-two matrix.

What stayed with me afterwards was a different point. Biologists, working with the replicator dynamics, get half of what I wanted for free: a stable rest point is automatically Nash. And there is exactly one hypothesis under which the whole question stops depending on which dynamic you choose. On the page I can show why both of those are true, and that the second is, in a precise sense, the same computation done in three geometries.

## The pseudo-gradient and Rosen's one-line proof

Player $i$ chooses $x_i \in \mathbb R^{d_i}$ and receives $J_i(x_1, \dots, x_N)$. Rosen (*Econometrica* 1965) stacked the players' own gradients into the **pseudo-gradient**

$$
F(x) = \big(\nabla_{x_1} J_1(x), \dots, \nabla_{x_N} J_N(x)\big),
$$

and **gradient play** (also called individual gradient ascent or naive learning) is $\dot x = F(x)$. Rosen's hypothesis, **diagonal strict concavity**, is

$$
\langle F(x) - F(y),\, x - y\rangle < 0 \qquad (x \ne y),
$$

so $-F$ is strictly monotone. Here is the proof that it works, in the interior case where an equilibrium $x^*$ satisfies $F(x^*) = 0$:

$$
\frac{d}{dt}\,\tfrac12|x - x^*|^2 = \langle F(x), x - x^*\rangle = \langle F(x) - F(x^*),\, x - x^*\rangle < 0 \quad (x \neq x^*).
$$

Uniqueness is the same inequality applied to two zeros of $F$, which would give $0 < 0$. If the monotonicity is strong, $\langle F(x) - F(y), x - y\rangle \le -\alpha|x-y|^2$, the same line gives $|x(t) - x^*| \le e^{-\alpha t}|x(0) - x^*|$.

On air Nora said gradient play "converges to it from anywhere". The precise statement in Rosen's setting has compact convex strategy sets and the *projected* flow, and Rosen allowed player-specific weights $r_i\nabla_{x_i}J_i$. For concave games on convex sets, $x^*$ is Nash if and only if it solves the variational inequality

$$
\langle F(x^*),\, x - x^*\rangle \le 0 \quad \text{for all feasible } x,
$$

which is how the monotone-operator literature (Facchinei–Pang) takes over. Strong monotonicity gives exponential convergence. Mere monotonicity allows cycling, as we will see, though averaged iterates and extragradient methods still converge.

## Two conditions that do not talk to each other

Ratliff, Burden and Sastry (2013, 2016) made my definition precise. A **differential Nash equilibrium** has, for every $i$,

$$
\nabla_{x_i} J_i(x^*) = 0, \qquad \nabla^2_{x_i x_i} J_i(x^*) \prec 0,
$$

and it is **stable** if in addition $DF(x^*)$ is Hurwitz (every eigenvalue has negative real part). The Jacobian is

$$
DF = \begin{pmatrix}
\nabla^2_{x_1x_1}J_1 & \nabla^2_{x_1x_2}J_1 & \cdots \\
\nabla^2_{x_2x_1}J_2 & \nabla^2_{x_2x_2}J_2 & \cdots \\
\vdots & & \ddots
\end{pmatrix}.
$$

The Nash condition constrains the diagonal blocks. Stability constrains the spectrum of the whole matrix, and since the off-diagonal blocks of different rows come from different payoff functions, $DF$ is neither symmetric nor a Hessian. For non-symmetric matrices, negative diagonal blocks say nothing about the spectrum. So the refinement has to be the conjunction, Nash *and* Hurwitz. Mazumdar, Ratliff and Sastry (*SIAM J. Math. Data Sci.* 2020) show that gradient learning can converge to non-Nash points and be repelled from Nash points.

## The two games from the cold open

Take scalar players with

$$
J_1 = -\tfrac a2 x^2 + bxy, \qquad J_2 = -\tfrac c2 y^2 + dxy, \qquad DF = \begin{pmatrix} -a & b \\ d & -c\end{pmatrix}.
$$

**Nash, unstable.** Let $a = c = 1$ and $b = d = 2$. Each payoff is strictly concave in its owner's variable, and the best replies $x = 2y$, $y = 2x$ ("twice the other", as Nora put it) meet only at the origin, which is therefore the unique Nash equilibrium. But

$$
DF = \begin{pmatrix} -1 & 2 \\ 2 & -1 \end{pmatrix}, \qquad \text{eigenvalues } 1 \text{ (eigenvector } (1,1)) \text{ and } -3 \text{ (eigenvector } (1,-1)).
$$

On the diagonal $x = y = s$ the flow is $\dot s = -s + 2s = s$: the runaway that Nora described, where my own penalty pulls me back by $s$ and your move pushes me forward by $2s$. Since $b = d$ this is a potential game, with

$$
\Phi(x, y) = -\tfrac12 x^2 - \tfrac12 y^2 + 2xy, \qquad \Phi(s, s) = s^2, \qquad \Phi(s, 0) = \Phi(0,s) = -\tfrac12 s^2.
$$

The origin is a maximum along each axis and a minimum along the diagonal: a saddle.

**Stable, not Nash.** Let $a = -1$, $c = 3$, $b = 1$, $d = -4$, so $J_1 = \tfrac12 x^2 + xy$ and $J_2 = -\tfrac32 y^2 - 4xy$. Then

$$
DF = \begin{pmatrix} 1 & 1 \\ -4 & -3 \end{pmatrix}, \qquad \operatorname{tr} = -2, \quad \det = 1,
$$

so both eigenvalues equal $-1$ and the origin attracts. But $J_1(x, 0) = \tfrac12 x^2$: given $y = 0$, player 1 sits at the global *minimum* of his own payoff. My inverted-pendulum remark on air can be made literal. If player 2 adjusts much faster than player 1, she stays near her best reply, $y \approx -\tfrac43 x$, and player 1's dynamics become

$$
\dot x = x + y \approx x - \tfrac43 x = -\tfrac13 x.
$$

His own incentive pushes him away at rate $1$; her feedback pulls him back at rate $\tfrac43$. That is stabilization by feedback, and nothing about it is an equilibrium of the game.

## Hills, whirlpools and learning rates

Balduzzi et al. (ICML 2018) split $DF = S + A$ into symmetric and antisymmetric parts.

- **$A = 0$: potential games.** $F = \nabla\Phi$, gradient play is gradient ascent of $\Phi$, and a stable point is a nondegenerate strict local maximum of $\Phi$. A negative definite Hessian has negative definite diagonal blocks, so **stable implies Nash**. The first game shows the converse fails.
- **$S = 0$: Hamiltonian games.** Along any trajectory,
$$
\frac{d}{dt}\,\tfrac12|F(x)|^2 = F^\top DF\,F = F^\top A\,F = 0,
$$
so $|F|$ is conserved and trajectories cannot approach a rest point. For $J_1 = xy$, $J_2 = -xy$ (continuous matching pennies) the field is $F = (y, -x)$ and the orbits are circles. This rotational part is what made GAN training oscillate (Mescheder–Nowozin–Geiger; Nagarajan–Kolter, both 2017), and what Symplectic Gradient Adjustment corrects.

**Learning rates.** With $\dot x_i = \tau_i\,\nabla_{x_i}J_i$ the Jacobian becomes $\operatorname{diag}(\tau)\,DF$. For two scalar players at a differential Nash point, write $DF = \begin{pmatrix} p & q \\ r & s\end{pmatrix}$ with $p, s < 0$. A real $2\times2$ matrix is Hurwitz iff its trace is negative and its determinant positive, and

$$
\operatorname{tr}\big(\operatorname{diag}(\tau)DF\big) = \tau_1 p + \tau_2 s < 0, \qquad \det\big(\operatorname{diag}(\tau)DF\big) = \tau_1\tau_2\det DF.
$$

The trace is always negative and the determinant keeps its sign, so the verdict is the sign of $\det DF$, whatever the rates. With three players this breaks. Take $J_i = -\tfrac12 x_i^2 + x_i\sum_{j\ne i}M_{ij}x_j$ with

$$
M = \begin{pmatrix} -1 & 5 & 3 \\ -4 & -1 & 3 \\ 1 & 0 & -1 \end{pmatrix}.
$$

Then $DF = M$, with eigenvalues about $-1.42 \pm 4.19i$ and $-0.15$: stable. With $\tau = (1, 1, 100)$ the eigenvalues become about $0.40 \pm 1.66i$ and $-102.8$: unstable. Same game, same equilibrium, opposite verdict. Keep this example in mind for the last section, because it has to violate monotonicity, and it does: the symmetric part $M + M^\top$ has eigenvalues about $-6.55$, $-2.96$ and $+3.51$.

## Why the replicator gets "stable implies Nash" for free

The replicator dynamics for a symmetric game with payoff matrix $A$ are

$$
\dot x_j = x_j\big((Ax)_j - x^\top A x\big).
$$

The folk theorem (Hofbauer–Sigmund, *Bull. AMS* 2003; Sandholm 2010) says that Nash equilibria are rest points, strict Nash equilibria are asymptotically stable, and Lyapunov-stable rest points are Nash. The third clause is the one gradient play lacks, and at a vertex its proof is a single linearization. At the pure state $e_k$, use the frequencies $(x_j)_{j\ne k}$ as coordinates on the simplex. For $j \ne k$, write $g_j(x) = (Ax)_j - x^\top Ax$, so

$$
\frac{\partial \dot x_j}{\partial x_l}\bigg|_{e_k} = \delta_{jl}\,g_j(e_k) + x_j\,\frac{\partial g_j}{\partial x_l}\bigg|_{e_k} = \delta_{jl}\,(A_{jk} - A_{kk}),
$$

because $x_j = 0$ there. The linearization is **diagonal**, and its eigenvalues are the invasion advantages $A_{jk} - A_{kk}$: how much better strategy $j$ does against an all-$k$ population than $k$ does against itself. If any is positive the vertex is unstable. So a stable vertex has $A_{jk} \le A_{kk}$ for all $j$, which is exactly the statement that $e_k$ is a symmetric Nash equilibrium. (Interior and face rest points need the general argument in Hofbauer–Sigmund, but the mechanism is the same.)

That diagonal matrix is the whole story. The factor $x_j$ in front of each growth rate kills every cross-effect at the boundary, which is the precise version of what Nora said on air: a rare invader is too rare to change the environment it is being tested in. In gradient play the off-diagonal blocks survive and mix with the Nash conditions.

Hawk–Dove with $V = 2$, $C = 4$ (rows and columns Hawk, Dove):

$$
A = \begin{pmatrix} -1 & 2 \\ 0 & 1 \end{pmatrix}.
$$

At all-Dove, a Hawk's advantage is $A_{HD} - A_{DD} = 2 - 1 = 1 > 0$; at all-Hawk, a Dove's advantage is $A_{DH} - A_{HH} = 0 - (-1) = 1 > 0$. Both vertices are rest points and neither is stable, and the dynamics settle at the mixed ESS with Hawk share $V/C = \tfrac12$.

The other direction stays broken. An **ESS** (Maynard Smith–Price 1973) requires, for every $y \ne x^*$, either $u(x^*,x^*) > u(y,x^*)$, or equality and $u(x^*,y) > u(y,y)$. It implies asymptotic stability (Taylor–Jonker 1978), not conversely. For interior $x^*$, the relative entropy $V(x) = D_{\mathrm{KL}}(x^*\,\|\,x)$ satisfies

$$
\dot V = (x - x^*)^\top A\,(x - x^*),
$$

so an interior ESS is exactly negative definiteness of $A$ on the tangent space $\{\sum_i\xi_i = 0\}$. Rock–Paper–Scissors has skew-symmetric $A$, so $\dot V \equiv 0$, $x_1x_2x_3$ is conserved, and the Nash point is a center: the Hamiltonian game again, in biology.

## Adaptive dynamics: the same mixed partial

With a continuous trait, let $s(z, z')$ be the invasion fitness of a rare mutant $z'$ among residents $z$, with $s(z,z) = 0$. The selection gradient is $D(z) = \partial_{z'}s(z,z')\big|_{z'=z}$ and the canonical equation (Dieckmann–Law 1996) is $\dot z = k(z)D(z)$, gradient play for one monomorphic population. At a singular point $z^*$,

$$
\text{ES:}\ \ \partial^2_{z'z'}s < 0, \qquad \text{CS:}\ \ D'(z^*) = \partial^2_{z'z'}s + \partial^2_{zz'}s < 0.
$$

Evolutionary stability is the diagonal block; convergence stability (Eshel 1983) adds the mixed partial, which plays the role of the off-diagonal blocks of $DF$. Geritz, Kisdi, Meszéna and Metz (1998):

| | CS | not CS |
|---|---|---|
| **ES** | continuously stable strategy (CSS) | Garden of Eden: uninvadable, repelling |
| **not ES** | branching point: converge, then split | repeller |

In the Dieckmann–Doebeli model, with a Gaussian carrying capacity of width $\sigma_K$ and a Gaussian competition kernel of width $\sigma_\alpha$, the peak $z^* = 0$ is always convergence stable, and $\partial^2_{z'z'}s_0(0) = 1/\sigma_\alpha^2 - 1/\sigma_K^2$. So it is a branching point exactly when $\sigma_\alpha < \sigma_K$: competition narrower than the resource. The cell that is a pathology for an economist is a mechanism of diversification for a biologist.

## The argument: one inequality, three geometries

Here is the thread I wanted to pull further than we could on air. We saw three monotonicity conditions:

$$
\underbrace{\langle F(x) - F(y),\, x - y\rangle < 0}_{\text{Rosen (players)}}, \qquad
\underbrace{(y - x)^\top\big(F(y) - F(x)\big) \le 0}_{\text{Hofbauer–Sandholm stable games}}, \qquad
\underbrace{\int \big(F(x, m_1) - F(x, m_2)\big)\,d(m_1 - m_2)(x) \ge 0}_{\text{Lasry–Lions (costs)}}.
$$

The sign of the third is flipped because $F$ there is a cost. For a linear population game $F(x) = Ax$, the second says $A$ is negative semidefinite on the tangent space, and the ESS condition above is its strict version. Nora's claim was that monotonicity is what makes convergence independent of the dynamic. Why should one inequality serve every dynamic at once?

My answer: because the dynamics differ only in their geometry, and monotonicity is a statement about the field that does not refer to any geometry. Let $h$ be strictly convex and consider the mirror flow

$$
\frac{d}{dt}\nabla h(x) = F(x),
$$

with the Bregman divergence $D_h(x^*, x) = h(x^*) - h(x) - \langle\nabla h(x), x^* - x\rangle$. Differentiating,

$$
\frac{d}{dt}D_h(x^*, x) = -\Big\langle \frac{d}{dt}\nabla h(x),\ x^* - x\Big\rangle = \langle F(x),\, x - x^*\rangle \le \langle F(x^*),\, x - x^*\rangle \le 0,
$$

using monotonicity for the first inequality and the variational inequality for Nash for the second. Now read off the cases.

- $h(x) = \tfrac12|x|^2$: the flow is gradient play and $D_h = \tfrac12|x - x^*|^2$. That is Rosen's proof.
- $h(x) = \sum_i |x_i|^2/(2\tau_i)$: the flow is $\dot x_i = \tau_i F_i$, gradient play with learning rates. Under monotonicity, rates cannot destabilize anything: the weighted distance never increases. That is why the three-player counterexample had to have a symmetric part with a positive eigenvalue.
- $h(x) = \sum_i x_i\log x_i$ on the simplex: the flow is $\dot x_i/x_i = F_i(x) - \lambda$, and the multiplier $\lambda$ that keeps $\sum_i x_i = 1$ is $x^\top F(x)$. That is the replicator dynamics (continuous-time exponential weights), and $D_h(x^*, x) = D_{\mathrm{KL}}(x^*\,\|\,x)$. That is the relative-entropy Lyapunov function from the last section, and the computation there, $\dot V = x^\top Ax - x^{*\top}Ax$, is $\langle F(x), x - x^*\rangle$ with $F = Ax$.

So "Rosen's distance" and "the biologists' KL divergence" are one computation in two geometries. Online mirror descent in mean field games is the same scheme with a different $h$, and its convergence under Lasry–Lions monotonicity (Pérolat et al.) fits the same picture. Fictitious play is not a mirror flow, and the Cardaliaguet–Hadikhanloo convergence theorem (*ESAIM COCV* 2017) is proved for potential MFGs; my source note files it under monotonicity, so treat that attribution with care. I'm offering the mirror-flow picture as my own synthesis, not as a theorem from the notes, but every step above is elementary.

The flip side is what I find most interesting. Without monotonicity, the derivative $\langle F(x), x - x^*\rangle$ has no sign, and nothing ties different geometries together. That is exactly where the cold-open games live, and where learning rates flip verdicts. For mean field games the natural "Jacobian" is a linearization of a learning flow on $\mathcal P(\mathbb R^d)$, and the question we ended on is what a stable differential Nash equilibrium should mean there, and whether there is a clean example of an MFG equilibrium that solves the forward-backward system and repels the flow. Macroeconomists bolted stability onto equilibrium in their own way, through E-stability; that, and the question of which of several equilibria gets selected, are other episodes.

## In this episode

- **Cold open.** Two dials, a unique Nash equilibrium that learning flees, and a stable point where one player sits at his worst position.
- **Two questions about a resting point.** Nash as a static fixed point, stability as a property of a dynamic; Rosen's pseudo-gradient and diagonal strict concavity, the ancestor of Lasry–Lions.
- **Nash without stability, stability without Nash.** Differential Nash and stable differential Nash, why the block Jacobian makes them independent, both counterexamples, and feedback stabilization.
- **Hills and whirlpools.** Potential games (stable implies Nash, but saddles), Hamiltonian games (circles, GAN oscillations), variational inequalities, and learning rates that flip stability.
- **The biologists' folk theorem.** Replicator dynamics, why stable rest points are Nash, Hawk–Dove, Rock–Paper–Scissors as a whirlpool, and the ESS as a static condition chosen to guarantee stability.
- **Arriving versus staying.** Adaptive dynamics, convergence versus evolutionary stability, the Garden of Eden and the branching point.
- **One condition for every dynamic.** Stable games, the three faces of monotonicity, mean field learning, the open Wasserstein question, and why the literatures disagree.
- **Wrap-up.** One idea, three wrong turns, and "stable under what?"

## Further reading

- [Gradient play: Nash equilibria vs. stable equilibria](#/note/gradient-play-stability): Rosen, differential Nash, the two examples, the $S + A$ split and the learning-rate example.
- [Nash vs. stability in evolutionary games, adaptive dynamics and MFG](#/note/nash-stability-across-literatures): the folk theorem, ESS, the adaptive-dynamics table, stable games and the MFG question.
- [Potential games](#/note/potential-games): Monderer–Shapley, congestion games, and potential MFGs.
- [Replicator dynamics](#/note/replicator-dynamics) and [evolutionarily stable strategies](#/note/evolutionarily-stable-strategies): the folk theorem and the ESS in full.
- [Relative entropy as a Lyapunov function](#/note/replicator-kl-lyapunov): the KL computation and Rock–Paper–Scissors.
- [Singular strategies, CSS and evolutionary branching](#/note/singular-strategies-branching): the Dieckmann–Doebeli model.
- Rosen, "Existence and uniqueness of equilibrium points for concave $n$-person games", *Econometrica* (1965).
- Ratliff, Burden and Sastry, *IEEE Transactions on Automatic Control* (2016); Mazumdar, Ratliff and Sastry, *SIAM Journal on Mathematics of Data Science* (2020).
- Hofbauer and Sandholm, "Stable games and their dynamics", *Journal of Economic Theory* (2009).
