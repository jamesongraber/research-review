---
title: The clock is in the proof
subtitle: Notes from the learning episode. The cobweb on the page, rates on a logarithmic clock, the Moll–Ryzhik T-map, and a degree count that makes some equilibria unlearnable
date: 2026-11-29
notes: [learning-without-replays, adaptive-learning-e-stability, moll-ryzhik-learning-mfg, discounted-stationary-mfg]
episode: learning-without-rational-expectations
---

Last episode ended with a question I couldn't stop turning over: what happens to a mean field game when the players don't know the true flow of measures? Every MFG I have worked on assumes they do. The backward equation takes the future of $m$ as given, and the forward equation makes sure that future is the one that happens. That is rational expectations, and with aggregate shocks it is the "monster equation".

This week Nora gave the economists' answer, and the moment that rearranged my thinking came early. I asked whether the E-stability ODE, with its own auxiliary time, was just fictitious play's second clock sneaking back in. It isn't. In fictitious play the second clock is in the *model*: the population replays its whole history. In adaptive learning it is in the *proof*: a logarithmic reparametrization of the one history the agents live. This post puts that on the page, along with the formulas we kept off the air, and then argues for what I think the right theorem to want is.

## Perceived, actual, and the T-map

An adaptive learner holds a **perceived law of motion** (PLM) with parameter $\phi$, acts optimally given it, and updates $\phi$ by recursive least squares. Everyone's behaviour generates an **actual law of motion** (ALM). Write $T(\phi)$ for the ALM's parameter, projected back onto the PLM class. A **rational expectations equilibrium** (REE) is a fixed point,
$$
T(\phi^*) = \phi^*.
$$
In MFG terms: the PLM is a parametric guess about the path of the mean field or the prices it determines, the ALM is what Fokker–Planck produces when everyone optimizes against the guess, and an REE is an MFG equilibrium, provided the PLM class contains one.

The cobweb, from the [E-stability note](#/note/adaptive-learning-e-stability). Producers commit supply a period ahead on the expected price, and demand clears the market:
$$
p_t = \mu + \alpha\,E^*_{t-1}p_t + \delta\,w_{t-1} + \eta_t, \qquad \alpha < 0,
$$
with $w_{t-1}$ observed (weather, say) and $\eta_t$ unforecastable. The sign $\alpha < 0$ is the economics: a higher expected price raises supply, which lowers the price. The PLM with the REE's own functional form is $p_t = a + b\,w_{t-1} + \eta_t$. Plugging its forecast into the model gives
$$
T(a, b) = (\mu + \alpha a,\ \delta + \alpha b), \qquad (a^*, b^*) = \Big(\frac{\mu}{1 - \alpha},\ \frac{\delta}{1 - \alpha}\Big).
$$

**E-stability.** Decreasing-gain least squares is a stochastic approximation scheme, and Ljung's ODE method says its asymptotics follow
$$
\frac{d\phi}{d\tau} = T(\phi) - \phi.
$$
An REE is E-stable if it is a locally asymptotically stable rest point, i.e.
$$
\operatorname{spec} DT(\phi^*) \subset \{\operatorname{Re}\lambda < 1\},
$$
which for a scalar parameter is $T'(\phi^*) < 1$. That is the condition Nora said on air was "in the article". In the cobweb $DT = \alpha I$, so the REE is E-stable iff $\alpha < 1$, which always holds.

**Naive expectations as an Euler step.** Naive forecasters set $E^*_{t-1}p_t = p_{t-1}$, so their belief obeys $\phi_t = T(\phi_{t-1})$. That is explicit Euler for the E-stability ODE with step $h = 1$:
$$
\phi_t = \phi_{t-1} + h\,\big(T(\phi_{t-1}) - \phi_{t-1}\big)\Big|_{h=1}.
$$
Linearized, the amplification factor is $1 + h(\lambda - 1)$ for each eigenvalue $\lambda$ of $DT$. With $h = 1$ it is $\lambda$, so stability needs $|\lambda| < 1$: the classic cobweb condition, supply less elastic than demand. As $h \to 0$ the condition becomes $\operatorname{Re}\lambda < 1$. A learner with gain $1/t$ takes the step $h = 1/t$, so eventually only the ODE matters. This was my "numerical analysis" gloss on air, and I think it is the cleanest way to remember why the two conditions differ.

## A worked example

Take the deterministic cobweb ($\delta = 0$, $\eta \equiv 0$) with $\alpha = -1.5$, and let $e_t$ be the belief's error from the REE, starting from $e_0 = 1$. Naive forecasters have $e_t = \alpha\, e_{t-1}$. Sample-mean learners update $\phi_t = \phi_{t-1} + \frac1t(p_t - \phi_{t-1})$ with $p_t = \mu + \alpha\phi_{t-1}$, so
$$
e_t = \Big(1 + \frac{\alpha - 1}{t}\Big)e_{t-1} = \Big(1 - \frac{2.5}{t}\Big)e_{t-1}.
$$

| $t$ | naive $e_t$ | sample-mean $e_t$ |
|---|---|---|
| 1 | $-1.5$ | $-1.5$ |
| 2 | $2.25$ | $0.375$ |
| 3 | $-3.375$ | $0.0625$ |
| 4 | $5.06$ | $0.0234$ |
| 5 | $-7.59$ | $0.0117$ |
| 10 | $57.7$ | $0.0016$ |

The first step is identical: with $t = 1$ the sample mean *is* the last observation. After that the learner's steps shrink, and the error decays like $t^{-2.5}$ (at $t = 100$ and $t = 1000$ it is about $0.43$ times $t^{-2.5}$), while the naive error grows by half again every period. Same market, same $T$, opposite fates. The note reports that both facts were checked by simulation.

## Rates on a logarithmic clock

Why the gain is $1/t$: an agent who believes the price is a constant plus noise estimates it by the sample mean, and
$$
\hat p_t = \frac1t\sum_{s=1}^t p_s \quad\Longleftrightarrow\quad \hat p_t = \hat p_{t-1} + \frac1t\,(p_t - \hat p_{t-1}).
$$
In continuous time, $\dot{\hat p} = \frac1t(p_t - \hat p_t)$. Now substitute $\tau = \log t$:
$$
\frac{d\hat p}{d\tau} = t\,\frac{d\hat p}{dt} = p_t - \hat p_t.
$$
That is the whole content of "the clock is in the proof". The ODE time is a reparametrization of calendar time along one history. More generally a gain sequence $\gamma_t$ needs $\sum\gamma_t = \infty$ and $\sum\gamma_t^2 < \infty$, and the ODE time is $\tau_t = \sum_{s \le t}\gamma_s$.

The cost of the logarithm is speed. If convergence in $\tau$ is exponential at rate $1 - \max\operatorname{Re}\lambda(DT)$, then in calendar time
$$
|\hat p_t - \phi^*| \sim t^{-(1 - \max\operatorname{Re}\lambda)} \qquad \text{(no shocks)}.
$$
With shocks, each enters with weight $1/t$, and together they leave a central-limit error of order $t^{-1/2}$. So
$$
|\hat p_t - \phi^*| \sim t^{-\min(1 - \max\operatorname{Re}\lambda,\ 1/2)}.
$$
Learning is $\sqrt t$-consistent iff $\max\operatorname{Re}\lambda < 1/2$, a strictly stronger condition than E-stability. Concretely, for scalar $T$:

| $T(p)$ | slope | no shocks | with shocks | error reduction from $t$ to $1000t$ |
|---|---|---|---|---|
| $0.5 - 0.8p$ | $-0.8$ | $t^{-1.8}$ | $t^{-1/2}$ | about $32\times$ (with shocks) |
| $0.5 + 0.8p$ | $+0.8$ | $t^{-0.2}$ | $t^{-0.2}$ | about $4\times$ |

The note reports 200-run simulations confirming both rows with shocks. Nora's "a thousand times longer, four times smaller" is the last column of the second row: $1000^{0.2} \approx 3.98$.

## Constant gain and rare escapes

With constant gain $\kappa$, $\phi_t = \phi_{t-1} + \kappa(p_t - \phi_{t-1})$: least squares with weight $(1 - \kappa)^k$ on data $k$ periods old, a memory of about $1/\kappa$ periods. Take the scalar case $p_t = T(\phi_{t-1}) + \sigma\varepsilon_t$ with i.i.d. standard shocks, $e_t = \phi_t - \phi^*$ and $c = 1 - T'(\phi^*) > 0$. Linearizing,
$$
e_t = (1 - \kappa c)\,e_{t-1} + \kappa\sigma\,\varepsilon_t,
$$
an AR(1). Its mean decays like $e^{-\kappa c t}$, faster than any power, but its variance converges to
$$
\operatorname{Var}(e_\infty) = \frac{\kappa^2\sigma^2}{1 - (1 - \kappa c)^2} = \frac{\kappa\sigma^2}{c\,(2 - \kappa c)} \approx \frac{\kappa\sigma^2}{2c}.
$$
That is the band Nora described: its width is $O(\sqrt\kappa)$, so it narrows as $\kappa \to 0$, but more slowly than $\kappa$. Compare the $1/t$ gain, where the shock at time $t$ has size $\sigma/t$ and $\sum t^{-2} < \infty$.

In the slow time $\tau = \kappa t$, for small $\kappa$,
$$
d\phi = \big(T(\phi) - \phi\big)\,d\tau + \sqrt\kappa\,\sigma\,dW_\tau, \qquad \rho_\infty(\phi) \propto \exp\!\Big(-\frac{2U(\phi)}{\kappa\sigma^2}\Big), \quad U'(\phi) = \phi - T(\phi).
$$
The minima of $U$ are the E-stable REE, and $\rho_\infty$ concentrates there. With several wells, the mean exit time from the basin of $\phi^*$ is of order $\exp\big(2\Delta U/(\kappa\sigma^2)\big)$ in $\tau$-units (Kramers in one dimension; Freidlin–Wentzell and the quasipotential in general), and escapes follow the minimizer of the Freidlin–Wentzell action. That is the mechanism of Cho–Williams–Sargent, "Escaping Nash inflation" (*Rev. Econ. Stud.* 2002): a government learning a Phillips curve with constant gain sits near a high-inflation self-confirming equilibrium, and recurrent rare escapes carry it toward the low-inflation Ramsey outcome before the mean dynamics pull it back.

## The Moll–Ryzhik system

Moll–Ryzhik, "Mean Field Games without Rational Expectations" (arXiv 2506.11838; *Commun. Contemp. Math.* 2026), rely on **low-dimensional coupling**: the reward depends on $m$ only through $p = P^*(m) \in \mathbb R^\ell$, prices, so agents need forecasts of $p$, not of $m$. The paper works on $[0, T]$ with a terminal condition and proves no asymptotic results. The system below is the infinite-horizon reformulation from the [Moll–Ryzhik note](#/note/moll-ryzhik-learning-mfg), with the simplest belief, "the price stays at my estimate forever", updated with gain $1/t$. Let $\hat u(\cdot\,; p)$ solve $\rho\hat u = H(x, \nabla\hat u, p) + \nu\Delta\hat u$, with optimal policy $\pi(\cdot\,; p)$. Then
$$
\partial_t m_t = -\operatorname{div}\big(\pi(\cdot\,;\hat p_t)\,m_t\big) + \nu\Delta m_t, \qquad p_t = P^*(m_t), \qquad \dot{\hat p}_t = \frac1t\,(p_t - \hat p_t).
$$
The policy uses the belief $\hat p_t$, while the observed price comes from the actual $m_t$.

The belief is slow and $m$ is fast, so freeze $\hat p = p$, let $m^\infty(p)$ be the stationary measure of the frozen Fokker–Planck equation, and set
$$
T(p) := P^*\big(m^\infty(p)\big).
$$
Fixed points of $T$ are exactly stationary MFG equilibria, and E-stability is $\operatorname{spec} DT(\bar p) \subset \{\operatorname{Re}\lambda < 1\}$.

The Aiyagari heuristic: higher perceived $r$, more saving, more capital $K$, lower $F_K$, lower actual $r$. If aggregate asset supply is increasing in $r$, then $T'(\bar r) < 0 < 1$ and the equilibrium is E-stable.

## The degree count

The natural conjecture was that Lasry–Lions monotonicity plus uniform ergodicity makes constant-belief learning converge to a unique stationary equilibrium. The [discounted stationary MFG note](#/note/discounted-stationary-mfg) records why that fails. Last episode's article showed the first half: with $\rho > 0$, the Lasry–Lions identity leaves only $\int (u_1 - u_2)\,d(m_1 - m_2) \le 0$, and monotone discounted stationary MFGs can have several solutions. The same idea gives examples, worked out in the note, in which $T'$ is arbitrarily large. Here is the second half, the proof Nora said takes a paragraph.

**Lemma.** Let $T: \bar B \to \bar B$ be $C^1$ on a closed ball $\bar B \subset \mathbb R^\ell$, with no fixed points on $\partial B$ and only nondegenerate ones inside. If every fixed point is E-stable, there is exactly one.

*Proof.* At a nondegenerate fixed point the index is $\operatorname{sign}\det(I - DT)$. If every eigenvalue $\lambda$ of $DT$ has $\operatorname{Re}\lambda < 1$, every eigenvalue $1 - \lambda$ of $I - DT$ has positive real part. Real ones are positive, and complex ones come in conjugate pairs with product $|1 - \lambda|^2 > 0$, so $\det(I - DT) > 0$ and the index is $+1$. Now consider the homotopy $x - sT(x)$, $s \in [0, 1]$. If $|x| = R$ and $s < 1$, then $|sT(x)| \le sR < |x|$, so there is no zero; at $s = 1$ a zero on $\partial B$ would be a boundary fixed point, which is excluded. Hence $\deg(I - T, B, 0) = \deg(I, B, 0) = 1$. The indices sum to $1$, each E-stable point contributes $+1$, so there is exactly one. $\square$

**Contrapositive.** Several equilibria force at least one that is not E-stable.

**The converse holds only in dimension one.** If $T$ maps an interval into itself with no fixed points at the endpoints, and $T'(\bar p) > 1$, then $T(p) - p$ changes sign from $-$ to $+$ at $\bar p$, so it must cross zero again. In dimension $\ell \ge 2$, two real eigenvalues of $DT$ greater than $1$ give $\det(I - DT) > 0$, index $+1$, so an E-unstable equilibrium can be unique.

**Why monotonicity can't bound $DT$.** Linearize the discounted identity at one equilibrium. What survives is
$$
\rho\int \delta u\,\delta m \le 0,
$$
one scalar sign condition. E-stability constrains the spectrum of an $\ell \times \ell$ matrix. A single inequality on a bilinear pairing cannot bound an operator: it constrains a pairing, not a magnitude.

What might survive is conjectural: in the ergodic case $\rho = 0$ the duality closes; for small $\rho$ the defect is $O(\rho)$, and one can hope for a threshold, depending on the spectral gap of the frozen Fokker–Planck operator and on bounds for $F$ and $D^2 H$, below which uniqueness and E-stability return. That is unproven.

## The argument: the theorem worth wanting

Here is the thread I want to pull further than we could on air. Moll's critique was about dimension: rational expectations with aggregate risk makes agents forecast an element of $\mathcal P(\mathbb R^n)$. The learning reformulation is also about dimension, in the opposite direction. With low-dimensional coupling the belief lives in $\mathbb R^\ell$, and that is exactly what Ljung's ODE method and Benaïm's stochastic-approximation theory need: a finite-dimensional slow variable. The infinite-dimensional part, $m$, only has to be *contracted*, uniformly in the belief (a spectral gap for the frozen Fokker–Planck operator, uniform in $p$), not tracked as a flow on Wasserstein space. A perceived master field $\hat U(t, x, m)$ would put the slow variable back in infinite dimensions and lose all of this.

So the theorem I'd want has a recognizable shape: *if the frozen Fokker–Planck operators have a spectral gap uniform in $p$, and $\bar p$ is an E-stable fixed point of $T$, then the Moll–Ryzhik learning system converges locally to the stationary equilibrium, at the rate dictated by the logarithmic clock.* That is my extrapolation from the note's "why a theorem looks reachable", not a result anyone has stated.

Three things in this episode tell me it is not the end of the story, and each is a mathematically sharper question than "does learning converge?".

1. **Monotonicity won't supply the hypothesis.** E-stability has to be checked, and the degree count says it must fail somewhere whenever there are several equilibria. The patience-threshold conjecture is the honest version of "monotone implies learnable".
2. **The limit may not be Nash.** With a parametric perceived law $\dot p = \mu_p(p, \theta)$, the true price is a nonlinear functional of the Markov state $(m_t, Z_t)$ and is not itself Markov, so the belief class cannot contain the truth. The natural limit is a Berk–Nash equilibrium (Esponda–Pouzo, *Econometrica* 2016): actions optimal given beliefs, beliefs the Kullback–Leibler projection of the true process onto the class. Berk (1966) is the underlying fact about misspecified posteriors, and Fudenberg–Lanzani–Strack (*Econometrica* 2021) characterize which Berk–Nash equilibria are stable limits of learning.
3. **The stationary target presumes a turnpike.** Even the constant-price belief is only "asymptotically self-fulfilling" if the rational path $p^*_t$ converges. Otherwise it is permanently misspecified. The question that needs no steady state is shadowing: from the same $m_0$, does $\hat p_t - p^*_t \to 0$? That looks like a continuity-in-beliefs estimate between two forward–backward systems with the same datum, which is to say a PDE estimate, not an ODE-method argument.

And behind all three sits the open question about heterogeneity: with beliefs $\theta$ distributed across agents, $m$ lives on $(x, \theta)$-space with a transport term $-\operatorname{div}_\theta(L\,m)$, coupled only through $p_t = P^*(m_t)$. Does the $\theta$-marginal collapse to a point mass? I'd bet on persistent disagreement being the interesting answer.

## In this episode

- **Cold open.** A cobweb market destroyed by naive forecasts and rescued by patient averaging.
- **Two clocks.** Fictitious play as Groundhog Day; three ways to learn in calendar time: myopia (quasi-stationary and forward–forward MFG), Bayesian learning of a hidden state, and adaptive learning.
- **Perceived and actual.** PLM, ALM and the T-map; where perceived laws come from; Kreps's anticipated utility; Hicks and Grandmont's temporary equilibrium.
- **The clock in the proof.** The $1/t$ gain as a sample mean, Ljung's ODE, E-stability, naive expectations as an Euler step of size one, and why the logarithmic clock is so slow.
- **Beliefs that never settle.** Constant gain, the invariant Gibbs density, Kramers escapes, and "Escaping Nash inflation".
- **A mean field game that learns.** Moll–Ryzhik, low-dimensional coupling, the two-timescale T-map, and the Aiyagari heuristic.
- **Monotonicity is not enough.** Multiplicity, the degree count, why one sign condition can't bound a spectrum, and the patience conjecture.
- **Right about what you see.** Restricted perceptions, self-confirming and Berk–Nash equilibria, the turnpike caveat, shadowing, and heterogeneous beliefs.
- **Wrap-up.** One idea, four wrong turns, two open questions.

## Further reading

- [Learning in calendar time, without replaying the game](#/note/learning-without-replays): the Groundhog Day objection, myopic and Bayesian routes, anticipated utility.
- [Adaptive learning and E-stability](#/note/adaptive-learning-e-stability): PLM and ALM, the cobweb, rates, constant gain, temporary equilibrium.
- [MFG without rational expectations](#/note/moll-ryzhik-learning-mfg): low-dimensional coupling, the T-map, Berk–Nash.
- [Discounted stationary MFG](#/note/discounted-stationary-mfg): the Lasry–Lions computation with a discount and the degree lemma.
- Marcet and Sargent, *J. Econ. Theory* (1989); Evans and Honkapohja, *Learning and Expectations in Macroeconomics* (Princeton, 2001).
- Moll and Ryzhik, "Mean Field Games without Rational Expectations", arXiv 2506.11838; *Commun. Contemp. Math.* (2026).
- Cho, Williams and Sargent, "Escaping Nash inflation", *Rev. Econ. Stud.* (2002).
- Esponda and Pouzo, *Econometrica* (2016); Fudenberg, Lanzani and Strack, *Econometrica* (2021).
