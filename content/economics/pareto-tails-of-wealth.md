---
title: "Pareto tails of wealth: random growth, and why it is too slow"
tags: [wealth-inequality, power-laws, random-growth, heterogeneous-agents, fokker-planck, spectral-gap]
created: 2026-11-29
related: [heavy-tailed-and-stable-laws, bewley-huggett-aiyagari, saving-glut-of-the-rich, kolmogorov-equations-and-fokker-planck, mixing-times-and-spectral-gap]
source: "Background for the Mean Field episode on wealth tails and interest rates (2026-11): where the top of the wealth distribution comes from in Aiyagari-type models."
---

## Article

The top of the income and wealth distributions is well described by a power law. The standard explanation is random multiplicative growth plus something that stops the distribution from spreading forever. Gabaix, Lasry, Lions and Moll (GLLM, *Econometrica* 2016) showed that this explanation gets the *level* of top inequality but not its *speed* of change. The generic mechanisms are in [Heavy tails and stable laws](#/note/heavy-tailed-and-stable-laws/how-power-laws-arise); this note is about wealth.

### Pareto's law

Pareto (*Cours d'économie politique*, 1896–97) plotted the log of the number of people with income above $w$ against $\log w$ and found nearly straight lines, with slopes near $1.5$ in his data. So $\mathbb P(W>w)\approx Cw^{-\zeta}$ in the upper tail. Smaller $\zeta$ means a fatter tail. GLLM call $\eta = 1/\zeta$ **top inequality**.

A Pareto tail is self-similar. If it holds above the $p$-th top percentile, the share of total wealth held by the top fraction $q\le p$ is $S(q)\propto q^{1-\eta}$, so
$$
\frac{S(p/10)}{S(p)} = 10^{\eta-1}.
$$
GLLM's figures for US wealth (SCF) are $\eta\approx0.6$ in 1970 and $0.65$ in 2010, i.e. $\zeta\approx1.5$–$1.7$. With $\eta = 0.65$, the top 0.1% hold about $10^{-0.35}\approx45\%$ of what the top 1% hold.

### Random growth needs a stabilizer

Under **Gibrat's law** (growth rates independent of size), $dW = \mu W\,dt+\sigma W\,dZ$, and $\log W$ is a Brownian motion with drift. Its variance grows linearly, so there is no stationary distribution, only an ever-wider lognormal. Every random-growth theory adds a stabilizer. GLLM list four: death at rate $\delta$ with reinjection at a fixed level; a reflecting lower barrier (Gabaix 1999 on city sizes); both; or an additive term $y\,dt$, such as labor income. Earlier versions are Champernowne (1953), Simon (1955), and Kesten's recursion $X_{n+1} = A_nX_n+B_n$ (1973), where $B_n$ plays the role of the additive term.

### The tail exponent

Let $x = \log W$, so $dx = \tilde\mu\,dt+\sigma\,dZ$ with $\tilde\mu = \mu-\sigma^2/2$. Add death at rate $\delta$ with reset to $x = 0$. The density solves the Kolmogorov forward equation
$$
\partial_tp = -\tilde\mu\,\partial_xp+\tfrac{\sigma^2}{2}\partial_{xx}p-\delta p+\delta\,\delta_0 .
$$
For $x>0$ try $p\propto e^{-\zeta x}$: then $\frac{\sigma^2}{2}\zeta^2+\tilde\mu\zeta-\delta = 0$, whose positive root is
$$
\zeta = \frac{-\tilde\mu+\sqrt{\tilde\mu^2+2\sigma^2\delta}}{\sigma^2}.
$$
An exponential tail in $\log W$ is a Pareto tail in $W$. The tail gets fatter as $\sigma$ or $\tilde\mu$ rises and thinner as $\delta$ rises. With a barrier and no death ($\tilde\mu<0$) this becomes $\zeta = -2\tilde\mu/\sigma^2 = 1-2\mu/\sigma^2$.

For wealth, GLLM use $dw = [\,y+(r-g-\theta)w\,]dt+\sigma w\,dZ$, with after-tax return $r$, growth rate $g$, and a constant propensity $\theta$ to consume out of wealth. The tail exponent is
$$
\zeta = 1-\frac{r-g-\theta}{\sigma^2/2},\qquad\text{provided } r-g-\theta<\sigma^2/2 .
$$
A larger $r-g$ fattens the tail, which is Piketty's "amplifier".

### Return risk, not wage risk

Stachurski and Toda (*JET* 2019) proved an impossibility theorem for the canonical [Bewley–Huggett–Aiyagari](#/note/bewley-huggett-aiyagari) model. Assume infinitely lived agents, a risk-free asset, a constant discount factor, and bounded relative risk aversion. Then wealth inherits the tail behaviour of income, so light-tailed income gives light-tailed wealth. In the data wealth is more heavy-tailed than income, so the canonical model cannot match the top. Relaxing any one of the three assumptions can produce a Pareto tail. In Kesten's language, a power tail needs the multiplier on wealth to exceed one sometimes. Benhabib, Bisin and Zhu (*Econometrica* 2011; *JET* 2015) get it from idiosyncratic **capital income risk**: stochastic returns on wealth produce a Pareto right tail, and in their account return risk, not labor income risk, drives it.

### Transitions are too slow

GLLM measure how fast the density approaches its stationary state, in total variation, $\lVert p(\cdot,t)-p_\infty\rVert_{L^1}\le ke^{-\lambda t}$ (Proposition 1):
- with no barrier (death and reset only), $\lambda = \delta$;
- with a reflecting barrier, $\lambda = \frac{\tilde\mu^2}{2\sigma^2}\mathbf 1_{\{\tilde\mu<0\}}+\delta$. With no death this is $\lambda = \sigma^2/(8\eta^2)$, so high inequality goes with slow transitions.

The rate is the spectral gap of the forward operator. On the half-line, conjugating by $e^{\tilde\mu x/\sigma^2}$ turns $-\tilde\mu\partial_x+\frac{\sigma^2}{2}\partial_{xx}$ into $\frac{\sigma^2}{2}\partial_{xx}-\frac{\tilde\mu^2}{2\sigma^2}$. Its spectrum below the eigenvalue $0$ starts at $-\tilde\mu^2/(2\sigma^2)$.

The calibrations below are from the NBER working-paper version. For income, an expected working life of 30 years ($\delta = 1/30$) gives a half-life of $\ln2/\delta\approx21$ years. For wealth, with $\sigma = 0.3$ and $\eta = 0.65$, it gives about 26 years. Both are far slower than the rise in US top inequality since the late 1970s.

The tail is slower still. Without a barrier the moments $\mathbb E[W^{-\alpha}]$ converge at rate $\lambda(\alpha) = \tilde\mu\alpha-\frac{\sigma^2}{2}\alpha^2+\delta$, which for $\tilde\mu>0$ decreases as $\alpha$ becomes more negative, i.e. as more weight goes on the tail. In the income calibration the mean has a half-life of about 40 years, and the highest admissible moments about 100 years. On impact the local tail exponent does not move at all, and the distribution first shifts out in parallel.

### The fixes: break Gibrat's law

- **Type dependence.** Add a high-growth regime that agents leave at some rate. The dynamics then have two time scales, a fast one from the high-growth types and a slow one from the rest, and the tail exponent is the smaller of the two regimes' exponents.
- **Scale dependence ("superstar" shocks).** Let log income be $x = e^{S_t}y$ with $y$ stationary. Then the tail exponent is $\zeta_x = e^{-S_t}\zeta_y$, which moves instantly when the aggregate $S_t$ moves. GLLM's microfoundation is the Gabaix–Landier (2008) assignment model of CEO pay. Parker and Vissing-Jorgensen (2010) find that top incomes are more exposed to aggregate shocks.

Poisson jumps in individual income do not help. They leave the average speed unchanged and lower the speed in the tail. For wealth, GLLM suggest heterogeneous returns ("superstar investors") or shifts in the saving rates of the very rich.

## Cards

Q: Why does pure Gibrat growth ($dW = \mu W\,dt+\sigma W\,dZ$) not give a stationary Pareto law?
A: $\log W$ is Brownian with drift, so its variance grows linearly forever: an ever-wider lognormal. A stabilizer is needed: death and reset, a reflecting barrier, or an additive income term.
See: Random growth needs a stabilizer

Q: Log wealth $dx = \tilde\mu\,dt+\sigma\,dZ$ with death at rate $\delta$ and reset to $0$: how do you get the tail exponent $\zeta$?
A: Put $p\propto e^{-\zeta x}$ into the stationary forward equation for $x>0$: $\zeta$ is the positive root of $\frac{\sigma^2}{2}\zeta^2+\tilde\mu\zeta-\delta = 0$, i.e. $\zeta = (-\tilde\mu+\sqrt{\tilde\mu^2+2\sigma^2\delta})/\sigma^2$.
See: The tail exponent

Q: If wealth is Pareto with exponent $\zeta$ above the top 1%, what fraction of the top 1%'s wealth do the top 0.1% hold?
A: $10^{\eta-1}$ with $\eta = 1/\zeta$, since top shares scale like $q^{1-\eta}$. For $\zeta\approx1.5$, about 45%.
See: Pareto's law

Q: In GLLM's wealth model, how does the gap $r-g$ enter the tail exponent?
A: $\zeta = 1-(r-g-\theta)/(\sigma^2/2)$: a larger gap between the return on wealth and growth (net of the consumption rate $\theta$) fattens the tail.
See: The tail exponent

Q: In a canonical Aiyagari model (infinitely lived agents, risk-free saving, constant discount factor), what is the tail of wealth if income is light-tailed?
A: Light-tailed too: wealth inherits the tail of income (Stachurski–Toda 2019). A Pareto tail needs something like return risk, discount heterogeneity, or finite lives.
See: Return risk, not wage risk

Q: In random growth with death and reset but no barrier, what is GLLM's rate of convergence to the stationary distribution, and why is it a problem?
A: $\lambda = \delta$, the death rate. With $\delta = 1/30$ the half-life is about 21 years, far slower than the rise of US top inequality since the late 1970s.
See: Transitions are too slow

Q: Why does the upper tail converge more slowly than the bulk in random growth models?
A: Moments weighted towards the tail converge at $\lambda(\alpha) = \tilde\mu\alpha-\frac{\sigma^2}{2}\alpha^2+\delta<\delta$ for $\alpha<0$ (when $\tilde\mu>0$). The local tail exponent does not move on impact; the distribution first shifts out in parallel.
See: Transitions are too slow

Q: Why does a "superstar" (scale-dependent) shock change the tail exponent instantly?
A: If log income is $e^{S_t}y$ with $y$ stationary, the tail exponent is $e^{-S_t}\zeta_y$: it is rescaled the moment $S_t$ moves, without waiting for individuals to diffuse.
See: The fixes: break Gibrat's law

## Quiz

Q: With a reflecting barrier and no death, GLLM's speed is $\lambda = \sigma^2/(8\eta^2)$. If top inequality $\eta$ doubles at fixed $\sigma$, the half-life of the transition…
- [ ] halves
- [ ] doubles
- [x] quadruples
- [ ] is unchanged
E: The half-life is $\ln 2/\lambda\propto\eta^2$. More unequal stationary states are reached more slowly.
See: Transitions are too slow

Q: Which modification of random growth did GLLM find does **not** speed up the average transition?
- [ ] a high-growth regime that agents leave at some rate
- [ ] aggregate "superstar" shocks that scale log income
- [x] Poisson jumps in individual income
- [ ] a scale-dependent growth rate
E: Jumps help match micro data but leave the $L^1$ rate unchanged and lower the rate in the tail. The other three break Gibrat's law and can give fast transitions.
See: The fixes: break Gibrat's law

Q: Benhabib, Bisin and Zhu attribute the Pareto right tail of wealth mainly to…
- [ ] labor income risk with a borrowing limit
- [x] idiosyncratic risk in the return on wealth
- [ ] heterogeneous discount factors alone
- [ ] aggregate productivity shocks
E: A stochastic return makes the multiplier on wealth occasionally exceed one, the Kesten mechanism. Labor income risk alone, in the canonical model, gives wealth a tail no fatter than income's.
See: Return risk, not wage risk
