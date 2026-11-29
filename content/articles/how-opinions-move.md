---
title: How opinions move
subtitle: Every model of opinion change conserves some kind of average, and persuasion is a question of which one
date: 2026-11-29
notes: [degroot-consensus, bounded-confidence-models, kinetic-opinion-models, bayesian-persuasion]
episode: how-opinions-move
---

I came into this episode assuming that persuasion is mostly about irrationality: people are moved because they fail to update properly. The courtroom example took that apart. Kamenica and Gentzkow's judge is a perfect Bayesian, knows the prosecutor wants convictions, sees exactly how the investigation was designed, and still convicts $60\%$ of defendants when $70\%$ are innocent. Nobody is fooled. Something else is going on.

What I took away, and what this post develops, is a question I now want to ask of every model of opinion change: **which average does it conserve?** DeGroot's averagers conserve one weighted mean. Deffuant's pairs and Toscani's gas conserve the plain mean. A Bayesian conserves her expected belief. In each case the thing that moves is something else, and that something else is where influence, polarization and persuasion live. But first the formulas the episode left out.

## Consensus is a random walk read backwards

Agents hold beliefs $p(t) \in \mathbb R^n$, and a row-stochastic trust matrix $T$ updates them:
$$
p(t) = T\,p(t-1) = T^t p(0).
$$
If $X$ is the Markov chain with transition matrix $T$, then $p_i(t) = E_i[p_{X_t}(0)]$. That is Nora's walker standing on Alice. The increment $p(t) - p(t-1) = (T - I)p(t-1)$ is the backward equation for the discrete generator $T - I$.

**Consensus.** If $T$ is strongly connected, $p(t)$ converges for every $p(0)$ iff $T$ is aperiodic. The limit is then
$$
p_i(\infty) = \sum_j s_j\, p_j(0) \quad\text{for every } i, \qquad sT = s,\ \ \sum_j s_j = 1,
$$
with $s > 0$ the Perron eigenvector, i.e. the stationary distribution of the walker. The two-person swap from the episode is $T = \begin{pmatrix}0&1\\1&0\end{pmatrix}$, which has eigenvalue $-1$; any positive diagonal entry removes it.

**The three people in a row.** With
$$
T = \begin{pmatrix} 1/2 & 1/2 & 0\\ 1/3 & 1/3 & 1/3\\ 0 & 1/2 & 1/2 \end{pmatrix},
$$
check that $s = (2/7, 3/7, 2/7)$ satisfies $sT = s$. The first column gives $\tfrac27\cdot\tfrac12 + \tfrac37\cdot\tfrac13 = \tfrac17 + \tfrac17 = \tfrac27$, and the others are similar. On air Nora said influence is "proportional to how many contacts you have". The precise statement needs mutual (symmetric) links and equal weights on neighbours, and here each person counts herself as a contact: the degrees are $2, 3, 2$, so $s_i = d_i/7$.

**Wisdom.** Golub and Jackson (2010) take a sequence of convergent networks $T(n)$, a true state $\mu \in [0,1]$, and independent initial beliefs $p_i(0) \in [0,1]$ with mean $\mu$ and variance at least $\sigma^2 > 0$. Their theorem says the limiting beliefs converge in probability to $\mu$, uniformly over agents, iff $\max_i s_i(n) \to 0$. The proof really is two lines:
$$
\operatorname{Var}\Big(\sum_j s_j p_j(0)\Big) = \sum_j s_j^2\, \operatorname{Var} p_j(0) \in \Big[\sigma^2 \max_j s_j^2,\ \max_j s_j\Big].
$$
The upper bound gives sufficiency by Chebyshev. The lower bound gives necessity, because bounded random variables converging in probability to a constant must have vanishing variance. For the star with self-loops, the hub has degree $n$ out of a total of $n + 2(n-1) = 3n - 2$, so its influence tends to $1/3$ and the society is not wise.

One more identity, which will matter below. Since $sT = s$,
$$
s\cdot p(t) = s\cdot T p(t-1) = s\cdot p(t-1).
$$
**DeGroot conserves the influence-weighted mean.** It does not conserve the plain mean unless $s$ is uniform, i.e. unless $T$ is doubly stochastic.

## Bounded confidence, precisely

Hegselmann–Krause with radius $R$:
$$
x_i(t+1) = \frac{1}{|N_i(t)|}\sum_{j \in N_i(t)} x_j(t), \qquad N_i(t) = \{j : |x_i(t) - x_j(t)| < R\}.
$$
Deffuant–Weisbuch, for a random pair with $|x_i - x_j| < d$:
$$
x_i \leftarrow x_i + \mu(x_j - x_i), \qquad x_j \leftarrow x_j + \mu(x_i - x_j), \qquad 0 < \mu \le \tfrac12 .
$$
The second rule changes $x_i + x_j$ by $\mu(x_j - x_i) + \mu(x_i - x_j) = 0$, so **Deffuant conserves the plain mean**.

What is proved and what is observed, since the episode moved quickly:

| Claim | Status |
|---|---|
| HK preserves the order of opinions (1D) | theorem |
| HK reaches a fixed point in finite time; distinct limits at least $R$ apart | theorem |
| Equal-weight HK clusters are stable to a small added agent iff at least $2R$ apart | theorem (Blondel–Hendrickx–Tsitsiklis 2009) |
| Typical initial data converge to stable configurations as $N \to \infty$ | conjecture (BHT); a 2025 preprint announces a proof "in expectation" |
| Observed spacing about $2.2R$ for uniform initial opinions | numerical |
| HK consensus iff $R \gtrsim 0.2$ on $[0,1]$ (complete graph) | numerical |
| Deffuant: about $\lfloor 1/(2d) \rfloor$ clusters; consensus for $d > 1/2$ | numerical |

The stability theorem allows spacing below $2R$ when the two clusters have unequal weights, and BHT show simulations where that happens. So "camps end up twice the range apart" is the equal-weight, many-agent statement. The rule of thumb $\lfloor 1/(2d)\rfloor$ says that for $d = 0.1$ you should expect about five camps.

## The Fokker–Planck limit, derived

Toscani's interaction for opinions $w, w_* \in [-1,1]$ is
$$
w' = w - \gamma P(|w|)(w - w_*) + \eta D(|w|),
$$
and symmetrically for $w_*'$, with $\gamma \in (0, \tfrac12)$ and $\eta$ of mean zero and variance $\sigma^2$. For a test function $\varphi$, Taylor's theorem gives
$$
\varphi(w') - \varphi(w) = \big(\gamma P(w_* - w) + \eta D\big)\varphi'(w) + \tfrac12\big(\gamma P(w_* - w) + \eta D\big)^2\varphi''(\tilde w).
$$
Average over $\eta$ and over the partner $w_* \sim f$. With $P \equiv 1$ the first term becomes $\gamma(m - w)\varphi'(w)$, where $m$ is the mean opinion. The second becomes $\tfrac{\sigma^2}{2}D^2\varphi''$ plus $O(\gamma^2)$ and a remainder. Now let $\gamma, \sigma^2 \to 0$ with $\sigma^2/\gamma = \lambda$, and rescale time by $\tau = \gamma t$. Dividing by $\gamma$, the $O(\gamma^2)$ term and the remainder vanish, and integrating by parts,
$$
\partial_\tau g = \frac{\lambda}{2}\,\partial_w^2\big(D^2 g\big) + \partial_w\big((w - m)\,g\big).
$$
That is Daniel's remark on air: after the rescaling, only the ratio $\lambda$ survives. Toscani proves the convergence (up to a subsequence) in a weak sense.

**Steady states.** Zero flux means $\tfrac{\lambda}{2}(D^2 g)' = -(w - m)g$.

*Case 1, $D = 1 - w^2$.* Solving,
$$
g_\infty(w) = c\,(1+w)^{-2 + \frac{m}{2\lambda}}(1-w)^{-2 - \frac{m}{2\lambda}} \exp\!\Big(-\frac{1 - mw}{\lambda(1-w^2)}\Big).
$$
Nora's "one peak, then two" is the case $m = 0$. Put $u = 1/(1-w^2) \in [1, \infty)$, which increases with $|w|$. Then $g_\infty \propto u^2 e^{-u/\lambda}$, maximized at $u = 2\lambda$ when $2\lambda \ge 1$ and at $u = 1$ otherwise. So:
$$
\lambda \le \tfrac12:\ \text{one peak at } 0; \qquad \lambda > \tfrac12:\ \text{two peaks at } w = \pm\sqrt{1 - \tfrac{1}{2\lambda}}.
$$
With $\lambda = 2$, for example, the peaks sit at $\pm\sqrt{3}/2 \approx \pm 0.87$, far out but with the density still vanishing at $\pm1$. (Toscani's paper just says the profile has two peaks; the threshold is my computation from his formula.)

*Case 2, $D^2 = 1 - w^2$.* Now
$$
g_\infty(w) = c\,(1+w)^{\frac{1+m}{\lambda} - 1}(1-w)^{\frac{1-m}{\lambda} - 1}.
$$
Here is the Wright–Fisher connection, worked out. Set $x = (1+w)/2$, so $1 - w^2 = 4x(1-x)$ and $\partial_w = \tfrac12\partial_x$. The generator dual to the Fokker–Planck equation, $\tfrac{\lambda}{2}(1-w^2)\partial_w^2 - (w - m)\partial_w$, becomes
$$
\frac{\lambda}{2}\,x(1-x)\,\partial_x^2 + \big(x_m - x\big)\partial_x, \qquad x_m = \frac{1+m}{2}.
$$
Divide by $\lambda$ (a change of time unit) and this is the neutral Wright–Fisher generator $\tfrac12 x(1-x)\partial_x^2 + (u(1-x) - vx)\partial_x$ with mutation rates $u = x_m/\lambda$ and $v = (1 - x_m)/\lambda$. Its stationary law is Beta$(2u, 2v) = $ Beta$\big(\tfrac{1+m}{\lambda}, \tfrac{1-m}{\lambda}\big)$, matching the formula above. The profile is U-shaped iff both parameters are below $1$, i.e. $\lambda > 1 + |m|$, and has an interior mode iff $\lambda < 1 - |m|$. At $m = 0$, $\lambda = 1$ it is exactly uniform.

## The courtroom on the page

States $\Omega$, prior $\mu_0$. A signal induces a distribution $\tau$ of posteriors, and Bayes's rule forces
$$
E_\tau[\mu] = \mu_0 .
$$
Conversely, any finitely supported $\tau$ with this mean is induced by the signal $\pi(s \mid \omega) = \mu_s(\omega)\,\tau(\mu_s)/\mu_0(\omega)$. Writing $\hat v(\mu)$ for Sender's payoff when Receiver holds belief $\mu$, the design problem is
$$
\max_{\tau}\ E_\tau\,\hat v(\mu) \quad\text{s.t.}\quad E_\tau[\mu] = \mu_0, \qquad \text{with value } V(\mu_0),
$$
where $V$ is the concave closure of $\hat v$.

For the prosecutor, let $\mu$ be the probability of guilt. The judge convicts iff $\mu \ge \tfrac12$ (ties go to the prosecutor), so $\hat v(\mu) = \mathbf 1\{\mu \ge \tfrac12\}$. The smallest concave function above this step is the chord from $(0,0)$ to $(\tfrac12, 1)$, then flat:
$$
V(\mu) = \min(2\mu, 1), \qquad V(0.3) = 0.6 .
$$
The optimal split puts weight $a$ on posterior $\tfrac12$ and $1 - a$ on posterior $0$, with $a\cdot\tfrac12 = 0.3$, so $a = 0.6$. To build the signal, send "g" with probability $1$ if guilty and with probability $q$ if innocent, where
$$
\frac{0.3}{0.3 + 0.7q} = \frac12 \;\Longrightarrow\; q = \frac37, \qquad P(g) = 0.3 + 0.7\cdot\tfrac37 = 0.6 .
$$
Full disclosure gives $\hat v$ averaged over posteriors $0$ and $1$, which is $0.3$. No disclosure gives $\hat v(0.3) = 0$.

On air Daniel called this an obstacle problem, and that is literally right. $V$ is the least concave function above $\hat v$. In one dimension $V \ge \hat v$, $V'' \le 0$, and $V'' = 0$ off the contact set; in general $V$ is a viscosity solution of
$$
\max\big\{\hat v - V,\ \lambda_{\max}(D^2 V)\big\} = 0,
$$
the concave mirror image of Oberman's equation for the convex envelope (*Proc. AMS*, 2007). The caveat: $\hat v$ here is a discontinuous step, only upper semicontinuous, so one is in the territory of discontinuous obstacles. Nora's martingale version is $V(\mu_0) = \sup_M E\,\hat v(M_\infty)$ over bounded martingales started at $\mu_0$. When the state is real and Sender cares only about the posterior mean, the feasible laws of that mean are the mean-preserving contractions of the prior (Gentzkow–Kamenica 2016, Kolotilin 2018). That is a convex-order constraint, the same one that defines martingale optimal transport.

## The argument: who can move which mean

Here is the thread I want to pull. Put the four models side by side and ask what each one holds fixed.

- **DeGroot** conserves $s\cdot p(t)$, the influence-weighted mean. The plain average of opinions *does* move: it drifts toward the opinions of the central. If one agent $j$ shifts her initial opinion by $\delta$, the consensus moves by $s_j\delta$. Influence is linear, and it is bought with centrality. That is persuasion bias in one line.
- **Deffuant–Weisbuch, and Toscani with $P \equiv 1$**, conserve the plain mean $m$. Nobody can move the average by talking. All the action is in the *shape* of the distribution: one camp or several, a moderate bump or a U.
- **Toscani with nonconstant $P$** breaks this. From his equation (34), $\frac{dm}{d\tau} = \int P(|w|)(m - w)\,g\,dw$. Since $\int (m - w)g = 0$, this equals $\int (P - \bar P)(m - w)\, g$ with $\bar P = \int P g$. If the hard-to-move agents (small $P$) sit on one side of the mean, both halves of the integral have the same sign and the mean drifts toward the stubborn. Stubbornness is a way to move the mean when compromise alone cannot. That reading of the formula is mine, not Toscani's.
- **A Bayesian** conserves $E[\text{posterior}]$. Here even a designer with full control of the evidence cannot move the mean belief. What he moves is the spread, and the payoff comes only through the nonlinearity of the action.

So "can opinions be moved?" is the wrong question. Every one of these models has a conserved average and a free shape. Naive averaging lets a central agent move the conserved quantity itself, by being trusted. Rational updating does not, and persuasion has to work entirely through the shape and through thresholds. That is also why the prosecutor's design looks the way it does. He puts as much belief mass as possible *exactly at* the threshold, and dumps the rest where it costs nothing.

It also suggests, at least to me, why polarization and persuasion belong in one episode. Polarization is a statement about the shape of the opinion distribution at fixed mean. Bayesian persuasion is a statement about the shape of the belief distribution at fixed mean. In the kinetic models the shape is selected by a ratio of noise to compromise. In persuasion it is selected by a concave envelope. I don't know a model that does both at once, with a designer choosing information for a population that then talks among itself, so I'll leave it as a question rather than a claim.

## In this episode

- **Cold open.** The judge who convicts six in ten while knowing seven in ten are innocent.
- **A committee of averagers.** DeGroot's model as a random walk read backwards; periodicity; influence as the stationary distribution; three people in a row.
- **Is the crowd wise?** Golub–Jackson's theorem, prominent groups and the star; speed versus wisdom; persuasion bias; experiments on naive versus Bayesian learners.
- **Listening only to the near.** Hegselmann–Krause and Deffuant; camps from compromise; the $2R$ puzzle and the small moderate who merges two camps.
- **A gas of opinions.** Toscani's Boltzmann equation, the quasi-invariant limit, one ratio, two steady states, Wright–Fisher in disguise.
- **Persuading a Bayesian.** Bayes plausibility, the courtroom numbers, concavification as an obstacle problem and as martingale control.
- **Wrap-up.** You can move a rational listener's beliefs only in distribution; the $2R$ conjecture; which model fits real people.

## Further reading

- [DeGroot consensus: averaging, Perron–Frobenius and influence](#/note/degroot-consensus): consensus conditions, influence, Golub–Jackson wisdom, persuasion bias.
- [Bounded confidence: Hegselmann–Krause, Deffuant–Weisbuch and the 2R conjecture](#/note/bounded-confidence-models): the two models, what is proved, and the stability argument.
- [Kinetic opinion models](#/note/kinetic-opinion-models): Toscani's interaction, the quasi-invariant limit and the steady states.
- [Bayesian persuasion: Bayes plausibility and concavification](#/note/bayesian-persuasion): the general model, the prosecutor, and the obstacle-problem view.
- [Wright–Fisher and the Kimura diffusion](#/note/wright-fisher-and-kimura-diffusion): the beta stationary law the opinion model turns out to share.
- DeGroot, "Reaching a Consensus", *JASA* 69 (1974). Golub and Jackson, "Naïve Learning in Social Networks and the Wisdom of Crowds", *AEJ: Microeconomics* 2(1) (2010).
- Blondel, Hendrickx and Tsitsiklis, "On Krause's multi-agent consensus model with state-dependent connectivity", *IEEE Trans. Automat. Control* 54(11) (2009).
- Toscani, "Kinetic models of opinion formation", *Commun. Math. Sci.* 4(3) (2006); arXiv math-ph/0605052.
- Kamenica and Gentzkow, "Bayesian Persuasion", *American Economic Review* 101(6) (2011).
