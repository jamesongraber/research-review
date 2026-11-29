---
title: Fat tails and the price of money
subtitle: The Pareto tail of wealth, the spectral gap that makes it slow, and the saving curve that lets inequality pull down interest rates
date: 2026-11-29
notes: [pareto-tails-of-wealth, saving-glut-of-the-rich, bewley-huggett-aiyagari, heavy-tailed-and-stable-laws]
episode: wealth-tails-and-interest-rate
---

I came into this episode thinking the Pareto tail of wealth was a solved problem. You take random multiplicative growth, add something that keeps the distribution from spreading forever, and get a power law. Nora agreed with all of that and then told me about a paper that asked the solved problem one more question: how fast? Gabaix, Lasry, Lions and Moll (*Econometrica* 2016) found that the textbook mechanism adjusts on a clock of decades, and of a century in the far tail. The rise in US top inequality since the late 1970s was much faster than that.

The second half of the episode went from the shape of the top to what the top does, namely save, and to Mian, Straub and Sufi's argument that this saving helps set the interest rate. This post has the formulas we kept off the air. At the end I make an argument that ties the two halves together: both rest on the same symmetry, and the data break it in both places.

## Reading a Pareto tail

Write $\mathbb P(W>w)\approx Cw^{-\zeta}$ for large $w$, with **tail exponent** $\zeta$ and **top inequality** $\eta = 1/\zeta$. On air Nora said a Pareto tail is self-similar. Here is the precise version. Suppose the tail holds above the threshold $w_p$ of the top fraction $p$. The top fraction $q\le p$ starts at $w_q = w_p(q/p)^{-1/\zeta}$, and for $\zeta>1$ the wealth it holds is

$$
\int_{w_q}^\infty w\,f(w)\,dw \;\propto\; w_q^{\,1-\zeta}\;\propto\; q^{\,1-1/\zeta} = q^{\,1-\eta}.
$$

So top shares are power functions of the fraction, and every factor-of-ten zoom gives the same ratio:

$$
\frac{S(p/10)}{S(p)} = 10^{\eta-1}.
$$

GLLM read $\eta$ off exactly this ratio. Worked numbers:

| $\zeta$ | $\eta$ | share of the top 1%'s wealth held by the top 0.1% |
|---|---|---|
| 2.0 | 0.50 | 32% |
| 1.7 | 0.59 | 39% |
| 1.5 | 0.67 | 46% |
| 1.3 | 0.77 | 59% |

GLLM's figures for US wealth (SCF) are $\eta\approx0.6$ in 1970 and $0.65$ in 2010. Nora's warning about log-log plots stands: a lognormal with large variance looks straight over several decades (see [Heavy tails and stable laws](#/note/heavy-tailed-and-stable-laws/three-examples)). The self-similarity of top shares is a sharper test than the eyeball.

## The tail exponent, derived

Let $x = \log W$ follow $dx = \tilde\mu\,dt+\sigma\,dZ$, where $\tilde\mu = \mu-\sigma^2/2$ if $W$ itself is a geometric Brownian motion with drift $\mu$. Without a stabilizer, $x_t$ is Gaussian with variance $\sigma^2t$ and nothing is stationary. Add death at rate $\delta$ with reinjection at $x = 0$:

$$
\partial_tp = -\tilde\mu\,\partial_xp+\frac{\sigma^2}{2}\partial_{xx}p-\delta p+\delta\,\delta_0 .
$$

Away from $0$ the stationary equation is a constant-coefficient ODE. Trying $p\propto e^{-\zeta x}$ on $x>0$ gives

$$
\frac{\sigma^2}{2}\zeta^2+\tilde\mu\zeta-\delta = 0
\quad\Longrightarrow\quad
\zeta = \frac{-\tilde\mu+\sqrt{\tilde\mu^2+2\sigma^2\delta}}{\sigma^2}.
$$

The stationary law is double-exponential in $x$, so it is Pareto in $W$ at both ends. Differentiating the quadratic implicitly gives $\partial\zeta/\partial(\sigma^2) = -\zeta^2/(2\sqrt{\tilde\mu^2+2\sigma^2\delta})<0$ at fixed $\tilde\mu$. That is what "more spread out growth rates fatten the tail, other things fixed" meant on air. The "other things" matter: holding the level drift $\mu$ fixed instead, $\tilde\mu$ falls as $\sigma$ rises, and the sign can change. With a reflecting barrier and no death, the same computation gives $\zeta = -2\tilde\mu/\sigma^2 = 1-2\mu/\sigma^2$, and Zipf's $\zeta = 1$ at $\mu = 0$.

GLLM's wealth model is $dw = [\,y+(r-g-\theta)w\,]dt+\sigma w\,dZ$, with after-tax return $r$, growth $g$, consumption rate $\theta$ out of wealth, and labor income $y$ as the additive stabilizer. Its tail exponent is

$$
\zeta = 1-\frac{r-g-\theta}{\sigma^2/2},\qquad r-g-\theta<\frac{\sigma^2}{2}.
$$

**A worked amplifier.** Take $\sigma = 0.3$, so $\sigma^2/2 = 0.045$. To get $\zeta = 1.5$ you need $r-g-\theta = -0.0225$. Now raise $r-g$ by one percentage point, to $r-g-\theta = -0.0125$. Then $\zeta = 1+0.0125/0.045\approx1.28$, and by the table the top 0.1% go from holding about 46% of the top 1%'s wealth to about 60%. One point on a return gap moves the shape of the top a long way. That is the sense in which the gap is an amplifier. The episode's next section is about how *long* that move takes.

## Why the canonical Aiyagari model has no Pareto tail

Stachurski and Toda (*JET* 2019) prove that in a Bewley–Huggett–Aiyagari economy with infinitely lived agents, a risk-free asset and a constant discount factor (and bounded relative risk aversion), wealth inherits the tail of income. The proof is theirs and more delicate than what follows. Still, a one-line computation shows why Kesten's mechanism needs the multiplier to exceed one sometimes.

Take $X_{n+1} = A_nX_n+B_n$ with $B_n\ge0$ i.i.d. and light-tailed, $\mathbb Ee^{s_0B}<\infty$. Suppose $0\le A_n\le a<1$ always. The stationary solution is $X = \sum_{n\ge0}\big(\prod_{k<n}A_k\big)B_n\le\sum_n a^nB_n$. Since $u\mapsto u^{a^n}$ is concave, Jensen gives $\mathbb E e^{sa^nB} = \mathbb E[(e^{sB})^{a^n}]\le(\mathbb Ee^{sB})^{a^n}$, and so

$$
\mathbb Ee^{sX}\le\prod_n(\mathbb Ee^{sB})^{a^n} = (\mathbb Ee^{sB})^{1/(1-a)}<\infty\qquad(s\le s_0).
$$

So $X$ has exponential moments and no power tail. Kesten's theorem (1973) needs $\mathbb E\log A<0$ but $\mathbb EA^\kappa = 1$ for some $\kappa>0$, which forces $\mathbb P(A>1)>0$, and then the tail is $\mathbb P(X>x)\sim Cx^{-\kappa}$. In the canonical Aiyagari model, $r<\rho$ and the precautionary motive fades for the rich, so a rich household's wealth multiplier sits below one. That is my heuristic, not their argument. Benhabib, Bisin and Zhu (*Econometrica* 2011; *JET* 2015) make the return on wealth idiosyncratically risky, which supplies the $A>1$ draws, and get a Pareto right tail.

## The speed, precisely

GLLM's Proposition 1 says that under a mild integrability condition $\lVert p(\cdot,t)-p_\infty\rVert_{L^1}\le ke^{-\lambda t}$, with

$$
\lambda = \delta\quad\text{(no barrier)},\qquad
\lambda = \frac{\tilde\mu^2}{2\sigma^2}\mathbf 1_{\{\tilde\mu<0\}}+\delta\quad\text{(reflecting barrier at }x = 0\text{)}.
$$

**Where the barrier formula comes from.** The forward operator on the half-line is $\mathcal A p = -\tilde\mu p'+\frac{\sigma^2}{2}p''$. Write $p = e^{kx}q$ with $k = \tilde\mu/\sigma^2$. Then

$$
\mathcal A p = e^{kx}\Big(\frac{\sigma^2}{2}q''-\frac{\tilde\mu^2}{2\sigma^2}q\Big),
$$

since the first-order terms cancel. The drift has become a constant potential. For $q$ in $L^2$ of the half-line, the spectrum consists of the eigenvalue $0$, the stationary density, and the half-line $(-\infty,-\tilde\mu^2/(2\sigma^2)]$. The gap is $\tilde\mu^2/(2\sigma^2)$, and death shifts everything by $\delta$. With no death, using $\eta = -\sigma^2/(2\tilde\mu)$,

$$
\lambda = \frac{\sigma^2}{8\eta^2},\qquad t_{1/2} = \frac{\ln 2}{\lambda} = \frac{8\ln2\,\eta^2}{\sigma^2}.
$$

**Where $\lambda = \delta$ comes from.** Take the two-sided Laplace transform $\hat p(\xi,t) = \mathbb E e^{-\xi x_t}$ of the forward equation. Derivatives become multiplication, and the point source becomes $1$:

$$
\partial_t\hat p = -\lambda(\xi)\,\hat p+\delta,\qquad \lambda(\xi) = \tilde\mu\xi-\frac{\sigma^2}{2}\xi^2+\delta.
$$

That is one linear ODE per $\xi$, so $\hat p(\xi,t)-\hat p_\infty(\xi) = e^{-\lambda(\xi)t}\big(\hat p(\xi,0)-\hat p_\infty(\xi)\big)$. At $\xi = 0$ the rate is $\delta$. At $\xi = -1$, $\hat p = \mathbb EW$, and the rate is $\delta-\tilde\mu-\sigma^2/2 = \delta-\mu$. That is just the mean equation $\frac{d}{dt}\mathbb EW = \mu\,\mathbb EW-\delta(\mathbb EW-1)$. More negative $\xi$ weights the tail more heavily, and for $\tilde\mu>0$ the rate falls. This is the precise statement behind "the tail is slower still".

**The numbers** (from the NBER working-paper version):

- Income, no barrier, $\delta = 1/30$: $t_{1/2} = 30\ln2\approx20.8$ years. Moving the variance of permanent earnings from $0.01$ to $0.025$, as the data suggest, the mean has a half-life of about 40 years, and the highest admissible moments about 100.
- Wealth, with $\sigma = 0.3$ and $\eta = 0.65$: $t_{1/2} = 8\ln2\,(0.65)^2/0.09\approx26$ years.

On air I asked whether jumps would help. In the Laplace picture a jump intensity $\phi$ with jump law $f$ adds $-\phi(\hat f(\xi)-1)$ to $\lambda(\xi)$. Since $\hat f(0) = 1$, the average rate is untouched. Since $\hat f(\xi)>1$ for $\xi<0$, the tail rate goes down.

## Breaking Gibrat's law, in two lines

- **Type dependence.** Take a high-growth regime $(\tilde\mu_H,\sigma_H)$ that agents leave at rate $\psi$, and a low-growth regime $(\tilde\mu_L,\sigma_L)$ that they leave only by death. The transforms then solve a triangular linear system with rates
$$
\lambda_H(\xi) = \tilde\mu_H\xi-\frac{\sigma_H^2}{2}\xi^2+\psi+\delta,\qquad \lambda_L(\xi) = \tilde\mu_L\xi-\frac{\sigma_L^2}{2}\xi^2+\delta .
$$
The transition runs on two time scales, fast at $\lambda_H$ and slow at $\lambda_L$, and the tail exponent is $\min(\zeta_H,\zeta_L)$.
- **Scale dependence.** If log income is $x_t = e^{S_t}y_t$ and $\mathbb P(y>z)\sim Ke^{-\zeta_yz}$, then
$$
\mathbb P(x>z) = \mathbb P(y>e^{-S_t}z)\sim Ke^{-\zeta_ye^{-S_t}z},\qquad \zeta_x = e^{-S_t}\zeta_y,
$$
and the exponent jumps when $S_t$ does. In the Gabaix–Landier assignment model, $e^{S_t}$ is an equilibrium elasticity of pay to rank, set by economy-wide forces.

## The saving supply curve

Now the second half. In *Indebted Demand* (Mian, Straub and Sufi, *QJE* 2021) each dynasty dies at rate $\delta$, maximizes

$$
\int_0^\infty e^{-(\rho+\delta)t}\Big\{\log c_t+\frac{\delta}{\rho}v(a_t)\Big\}dt\quad\text{s.t.}\quad \dot a_t\le r_ta_t-c_t,
$$

and $\eta(a) = av'(a)$ measures non-homotheticity, with $\eta\equiv1$ for $v = \log$. The saver's Euler equation is

$$
\frac{\dot c}{c} = r-\rho-\delta+\frac{\delta}{\rho}\frac{c}{a}\eta(a).
$$

In a steady state $\dot c = 0$ and $c = ra$, so $0 = r-\rho-\delta+\frac{\delta}{\rho}r\,\eta(a)$, which gives

$$
r = \frac{\rho+\delta}{1+\frac{\delta}{\rho}\eta(a)} .
$$

This is the interest rate at which a saver with wealth $a$ is content to keep it constant. If $\eta\equiv1$, it is flat at $r = \rho$, and any constant $\eta$ gives a flat schedule. If $\eta$ is increasing, meaning saving is a luxury, it slopes **down**. Borrowers sit at a collateral constraint, $d = \ell/r$, and the steady state is where the two curves cross. Raising the savers' income share shifts their curve left, so $r$ falls and $d$ rises. In the homothetic model it does nothing.

Why the homothetic case is neutral, in the Aiyagari setting Straub had in mind: with CRRA utility $u(c) = c^{1-\gamma}/(1-\gamma)$ and income $z\,\epsilon_t$, where $z$ is permanent income and $\epsilon_t$ a shock process, and a borrowing limit that is zero or proportional to $z$, the scaling $(a,z)\mapsto(\lambda a,\lambda z)$ maps feasible plans to feasible plans and multiplies utility by $\lambda^{1-\gamma}$. So the value function is homogeneous of degree $1-\gamma$, and the policy satisfies $c(\lambda a,\lambda z,\epsilon) = \lambda c(a,z,\epsilon)$. Starting from wealth proportional to $z$, everything is linear in $z$, and aggregate saving depends on the distribution of $z$ only through its mean. Straub's PSID estimate of the elasticity of consumption to permanent income, about $0.7$, says the data are not linear. A household that always earns twice as much spends about 70% more.

## The argument: one symmetry, broken twice

Here is the thread I wanted to pull further than we could on air.

Gibrat's law says the distribution of *growth rates* does not depend on size. Homotheticity says *saving rates* do not depend on size. Both are scale invariance, and both are what make the canonical models tractable. Under Gibrat the forward equation in $\log W$ has constant coefficients, so you get Laplace transforms, explicit exponents and explicit spectral gaps. Under homotheticity the Bellman equation reduces by one dimension, and aggregates depend only on means.

The evidence in this episode says the symmetry fails at the top, in both places. GLLM need growth that depends on type or scale to get fast tails. Straub and Mian–Straub–Sufi need saving that rises with permanent income to make inequality move $r$. And the two failures are not independent. GLLM's own list of candidate mechanisms for wealth includes "shifts in the saving rates of the very rich", which is a non-homothetic saving rule viewed as a scale-dependent growth rate of wealth. If the rich save a larger share, their wealth grows faster in proportion, which breaks Gibrat's law, and the same behaviour shifts the saving supply curve that sets $r$.

I want to be careful about how far this goes. The *Indebted Demand* model is a deterministic two-dynasty economy. It has no cross-section to speak of, so it says nothing about tails. The GLLM processes are partial equilibrium: $r$ is a parameter. Nobody in our notes has a model in which one non-homothetic saving rule produces a Pareto tail, its speed of adjustment and the equilibrium interest rate together. That is the open question Nora ended on. To me it is a natural mean field game: an HJB with non-homothetic preferences, a forward equation whose tail and spectral gap you care about, and market clearing for $r$. The new feature is that the coupling runs through the shape of the top, not only through the mean.

## In this episode

- **Cold open.** A good model of the shape of the top, and a clock that runs ten times too slow.
- **Pareto's straight line.** Pareto's plots, the tail exponent, the self-similarity of top shares, and why a log-log plot alone is weak evidence.
- **Growth with a floor.** Gibrat's law and the ever-widening lognormal; death, floors and additive income as stabilizers; Kesten's theorem; the exponent as a balance; the return-minus-growth amplifier.
- **What the Aiyagari model can't do.** Stachurski and Toda's impossibility theorem; why the rich run down wealth when the interest rate is below impatience; Benhabib, Bisin and Zhu's risky returns.
- **The clock is too slow.** GLLM's question; the rate as a spectral gap; the death rate as the whole answer without a barrier; decades for the bulk and a century for the tail; jumps don't help. Then the fixes that break Gibrat's law: high-growth types and two time scales, superstar shocks that rescale the tail instantly, and CEO pay as a microfoundation.
- **The saving glut of the rich.** Who saved and who borrowed in the US since the 1980s, and where the saving went.
- **When saving is a luxury.** Straub's neutrality result and the 0.7 elasticity; the downward-sloping saving supply curve; indebted demand and the debt trap; inequality versus demographics; Auclert and Rognlie's distinction; where Aiyagari stands.
- **Wrap-up.** Two scale invariances, three wrong turns, and the joint model nobody has.

## Further reading

- [Pareto tails of wealth: random growth, and why it is too slow](#/note/pareto-tails-of-wealth): the tail exponent, Stachurski–Toda and Benhabib–Bisin–Zhu, GLLM's speeds and fixes.
- [The saving glut of the rich and the natural rate of interest](#/note/saving-glut-of-the-rich): the facts, Straub's neutrality and elasticity, the *Indebted Demand* propositions.
- [Bewley–Huggett–Aiyagari: stationary MFG in macroeconomics](#/note/bewley-huggett-aiyagari): the model at the bottom of the distribution, and why $r<\rho$.
- [Heavy tails and stable laws](#/note/heavy-tailed-and-stable-laws): the generic mechanisms for power laws, Kesten's recursion, and the lognormal warning.
- Gabaix, Lasry, Lions and Moll, "The Dynamics of Inequality", *Econometrica* 84(6), 2071–2111 (2016); NBER WP 21363.
- Stachurski and Toda, "An impossibility theorem for wealth in heterogeneous-agent models with limited heterogeneity", *Journal of Economic Theory* 182 (2019).
- Benhabib, Bisin and Zhu, "The Distribution of Wealth and Fiscal Policy in Economies With Finitely Lived Agents", *Econometrica* 79(1) (2011).
- Mian, Straub and Sufi, "Indebted Demand", *Quarterly Journal of Economics* 136(4), 2243–2307 (2021), and "The Saving Glut of the Rich", NBER WP 26941.
- Straub, "Consumption, Savings, and the Distribution of Permanent Income" (working paper).
