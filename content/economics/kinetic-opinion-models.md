---
title: "Kinetic opinion models: Toscani's Boltzmann equation and its Fokker–Planck limit"
tags: [opinion-dynamics, kinetic-theory, boltzmann-equation, fokker-planck, quasi-invariant-limit, polarization, stationary-distribution]
created: 2026-11-29
related: [bounded-confidence-models, degroot-consensus, bayesian-persuasion, kolmogorov-equations-and-fokker-planck, mckean-vlasov-and-propagation-of-chaos, wright-fisher-and-kimura-diffusion, beta-dirichlet-uniform, functional-inequalities-and-convergence-to-equilibrium]
source: "Background for the persuasion and opinion dynamics research thread (Research Hub card persuasion) and the Mean Field episode 'How opinions move'. Checked against Toscani, 'Kinetic models of opinion formation' (arXiv math-ph/0605052; Commun. Math. Sci. 4(3), 2006, 481–496). The peak and U-shape thresholds below were computed for this note from Toscani's formulas."
---

## Article

Treat a society as a gas whose molecules are opinions. Two people meet, each moves a little toward the other, and each is also jostled by something random: news, a conversation elsewhere, their own second thoughts. Kinetic theory turns this into a Boltzmann equation for the density of opinions. A scaling limit in which each encounter changes little turns that into a Fokker–Planck equation with explicit steady states. Whether the society ends up in consensus or polarized is then read off from the ratio of two numbers.

### The binary interaction

Opinions live in $I = [-1, 1]$, with $\pm 1$ the extremes. Toscani's rule for an encounter between opinions $w$ and $w_*$ is
$$
w' = w - \gamma P(|w|)(w - w_*) + \eta D(|w|), \qquad w_*' = w_* - \gamma P(|w_*|)(w_* - w) + \eta_* D(|w_*|).
$$
- $\gamma \in (0, \tfrac12)$ is the **compromise propensity**.
- $\eta, \eta_*$ are i.i.d., mean zero, variance $\sigma^2$: **self-thinking** or diffusion.
- $P, D \in [0,1]$ are nonincreasing in $|w|$: extreme opinions are harder to move. The support of $\eta$ is restricted so that $w'$ never leaves $I$.

The density $f(w,t)$ obeys a Boltzmann-type equation. With a constant (Maxwellian) collision rate its weak form is
$$
\frac{d}{dt}\int_I \varphi(w) f(w,t)\,dw = \int_{I^2} \big\langle \varphi(w') - \varphi(w) \big\rangle\, f(w)f(w_*)\,dw\,dw_*,
$$
with $\langle\cdot\rangle$ the average over $\eta,\eta_*$. Mass is conserved. If $P \equiv 1$, **the mean opinion $m$ is conserved too**: the compromise terms cancel in the pair sum, and the noise has mean zero. Without noise and with $P \equiv 1$, $|w' - w_*'| = (1-2\gamma)|w - w_*|$: every encounter shrinks the disagreement by a fixed factor, as in a granular gas losing energy, and the density collapses to a Dirac mass at $m$.

### The quasi-invariant limit

Let $\gamma \to 0$ and $\sigma^2 \to 0$ with
$$
\frac{\sigma^2}{\gamma} = \lambda \quad\text{fixed}, \qquad \tau = \gamma t.
$$
Each encounter changes opinions very little, but there are many of them per unit of rescaled time. Expanding $\varphi(w') - \varphi(w)$ to second order, the first-order term gives the drift $\gamma(w_* - w)\varphi'(w)$, the second gives $\tfrac{\sigma^2}{2}D^2\varphi''$, and the remainder vanishes in the limit. For $P \equiv 1$ the limit density $g(w,\tau)$ solves (Toscani's Theorem 4.2)
$$
\partial_\tau g = \frac{\lambda}{2}\,\partial_w^2\big(D(|w|)^2 g\big) + \partial_w\big((w - m)\,g\big).
$$
Toscani compares the procedure to the quasi-elastic limit for granular gases; for a kinetic theorist it is the analogue of the grazing-collision limit from Boltzmann to Landau. For general $P$ the drift is $P(|w|)(w - m(\tau))$ with a mean $m(\tau)$ that now moves, and the equation is nonlinear in the McKean–Vlasov sense ([McKean–Vlasov](#/note/mckean-vlasov-and-propagation-of-chaos)). The other balances give pure diffusion ($\sigma^2/\gamma \to \infty$) or pure drift ($\sigma^2/\gamma \to 0$).

### Stationary profiles

Zero flux gives $\tfrac{\lambda}{2}(D^2 g)' + (w - m)g = 0$, solvable by quadrature.

**Diffusion vanishing like $D = 1 - w^2$.**
$$
g_\infty(w) = c\,(1+w)^{-2 + m/(2\lambda)}\,(1-w)^{-2 - m/(2\lambda)} \exp\Big(-\frac{1 - mw}{\lambda(1-w^2)}\Big).
$$
The exponential kills all mass near $\pm1$: nobody sits at the extremes. For $m = 0$, write $u = 1/(1-w^2)$, so $g \propto u^2 e^{-u/\lambda}$. There is a single peak at $0$ if $\lambda \le \tfrac12$, and two symmetric peaks at $w = \pm\sqrt{1 - 1/(2\lambda)}$ if $\lambda > \tfrac12$. Raising the noise relative to compromise splits one moderate camp into two.

**Diffusion with $D^2 = 1 - w^2$.**
$$
g_\infty(w) = c\,(1+w)^{(1+m)/\lambda - 1}\,(1-w)^{(1-m)/\lambda - 1},
$$
a Beta$\big(\tfrac{1+m}{\lambda}, \tfrac{1-m}{\lambda}\big)$ law in $x = (1+w)/2$. In that variable the equation is the **Wright–Fisher diffusion with mutation** ([Kimura diffusion](#/note/wright-fisher-and-kimura-diffusion/mutation-and-the-beta-stationary-law)). Noise plays the role of genetic drift, and compromise plays mutation, pulling toward a fixed point. The profile is **U-shaped** (polarized, mass piling up at both extremes) iff $\lambda > 1 + |m|$. It has an interior peak iff $\lambda < 1 - |m|$. Toscani notes that this $D$ cannot come exactly from an admissible interaction, which would push opinions out of $I$; he obtains it as a limit of cut-off choices such as $D = (1 - (1+p)w^2)_+$.

Same society, same compromise rule: whether the steady state is consensus-like or polarized depends on how fast diffusion dies at the extremes, and on the single ratio $\lambda$.

### Relatives

- Deffuant–Weisbuch on the complete graph has a Boltzmann rate equation with a bounded-confidence kernel (Ben-Naim, Krapivsky and Redner 2003; see [bounded confidence](#/note/bounded-confidence-models)). Toscani's compromise-plus-diffusion setup follows Ben-Naim (*Europhys. Lett.* 69, 2005).
- **Strong leaders.** Düring, Markowich, Pietschmann and Wolfram (*Proc. R. Soc. A*, 2009) couple Boltzmann equations for followers and leaders and derive a Fokker–Planck system.
- **Wealth.** The same machinery, with a growth term, gives kinetic models of a market economy with Pareto tails (Cordier, Pareschi and Toscani, *J. Stat. Phys.* 120, 2005). Pareschi and Toscani's book *Interacting Multiagent Systems* covers both.

## Cards

Q: In Toscani's binary interaction, what two mechanisms change an opinion $w$ when it meets $w_*$?
A: Compromise, $-\gamma P(|w|)(w - w_*)$, a step toward the partner; and self-thinking, $\eta D(|w|)$, a random kick whose size shrinks near the extremes.
See: The binary interaction

Q: Why does Toscani's kinetic model conserve the mean opinion when $P \equiv 1$?
A: The two compromise terms are equal and opposite, so they cancel in $w' + w_*'$. The noise has mean zero.
See: The binary interaction

Q: What is the quasi-invariant opinion limit?
A: $\gamma \to 0$ and $\sigma^2 \to 0$ with $\sigma^2/\gamma = \lambda$ fixed, in time $\tau = \gamma t$. Each encounter changes little, there are many of them, and a second-order Taylor expansion of the Boltzmann operator gives a Fokker–Planck equation. It is the analogue of the grazing-collision (Boltzmann to Landau) limit.
See: The quasi-invariant limit

Q: Which Fokker–Planck equation does Toscani's limit give when $P \equiv 1$?
A: $\partial_\tau g = \tfrac{\lambda}{2}\partial_w^2(D^2 g) + \partial_w((w - m)g)$, with $m$ the conserved mean opinion and $\lambda = \sigma^2/\gamma$.
See: The quasi-invariant limit

Q: With $D^2 = 1 - w^2$, what is the stationary opinion profile, and what model from genetics is it?
A: Beta$\big(\tfrac{1+m}{\lambda}, \tfrac{1-m}{\lambda}\big)$ in $x = (1+w)/2$. The equation is the Wright–Fisher diffusion with mutation: noise plays genetic drift, compromise plays mutation.
See: Stationary profiles

Q: With $D^2 = 1 - w^2$, when is the stationary opinion profile polarized (U-shaped)?
A: Iff both Beta exponents are below $1$, that is $\lambda > 1 + |m|$: noise beats compromise near both extremes.
See: Stationary profiles

Q: With $D = 1 - w^2$ (so $D^2 = (1-w^2)^2$), why is there no mass near the extremes in the steady state?
A: Diffusion vanishes quadratically there while the drift toward $m$ does not, giving the factor $\exp(-(1 - mw)/(\lambda(1 - w^2)))$, which tends to $0$ at $\pm1$.
See: Stationary profiles

## Quiz

Q: In Toscani's model with no noise and $P \equiv 1$, the opinion density converges to…
- [x] a Dirac mass at the initial mean opinion
- [ ] a Dirac mass at $0$, the centre of the opinion interval
- [ ] two Dirac masses at $\pm1$
- [ ] a Beta distribution with the initial mean
E: Each encounter multiplies the gap by $1 - 2\gamma$, and the mean is conserved, so everything collapses to the mean, as a granular gas cools.
See: The binary interaction

Q: Toscani's Fokker–Planck model with $D^2 = 1 - w^2$, $m = 0$ and $\lambda = 2$ has stationary profile…
- [ ] uniform on $[-1, 1]$
- [ ] peaked at $0$, a moderate consensus
- [x] U-shaped, with mass piling up near both extremes
- [ ] two interior peaks at $\pm\tfrac12$
E: The law is Beta$(1/\lambda, 1/\lambda) = $ Beta$(\tfrac12, \tfrac12)$, the arcsine law. Uniform would be $\lambda = 1$, and an interior peak needs $\lambda < 1$.
See: Stationary profiles

Q: In the scaling $\gamma \to 0$, $\sigma^2 \to 0$, a pure drift equation (no diffusion) is obtained when…
- [ ] $\sigma^2/\gamma \to \lambda \in (0, \infty)$
- [x] $\sigma^2/\gamma \to 0$
- [ ] $\sigma^2/\gamma \to \infty$
- [ ] $\sigma^2$ is held fixed while $\gamma \to 0$
E: If noise is negligible relative to compromise, the second-order term vanishes in the limit and only the drift toward the mean survives. A finite ratio keeps both terms, and an infinite one gives pure diffusion.
See: The quasi-invariant limit
