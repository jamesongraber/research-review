---
title: Black–Scholes and risk-neutral pricing
tags: [probability, mathematical-finance, black-scholes, geometric-brownian-motion, feynman-kac, girsanov, heat-equation]
created: 2026-10-24
related: [brownian-motion, ito-calculus-and-sdes, feynman-kac-and-dirichlet-problem, girsanov-and-hopf-cole, kolmogorov-equations-and-fokker-planck, martingales-and-optional-stopping, gaussian-distribution]
source: "Probability review section (2026-10)"
---

## Article

Black–Scholes is the cleanest example of every tool in this tour working together. Itô's formula gives a PDE, Feynman–Kac solves it as an expectation, Girsanov explains why the expectation uses the "wrong" drift, and a change of variables turns everything into the heat equation.

### Geometric Brownian motion

The stock follows $dS_t = \mu S_t\,dt + \sigma S_t\,dW_t$ with $\sigma > 0$. By Itô, $d\log S = (\mu - \frac{\sigma^2}{2})dt + \sigma\,dW$, so
$$
S_t = S_0\exp\Big(\big(\mu - \tfrac{\sigma^2}{2}\big)t + \sigma W_t\Big).
$$
$S_t$ is lognormal, with $ES_t = S_0e^{\mu t}$, $\operatorname{Var}S_t = S_0^2e^{2\mu t}(e^{\sigma^2t} - 1)$ and **median** $S_0e^{(\mu - \sigma^2/2)t}$. The mean grows at rate $\mu$, the typical path at rate $\mu - \sigma^2/2$. The generator is $\frac12\sigma^2s^2\partial_s^2 + \mu s\partial_s$, an Euler-type operator that degenerates at $s = 0$.

### The hedging argument

A bond grows as $dB = rB\,dt$. An option pays $h(S_T)$ at time $T$, e.g. $(S_T - K)^+$ for a call. Look for a price $V(t,S_t)$ with $V \in C^{1,2}([0,T)\times(0,\infty))$, and a **self-financing** portfolio of $\Delta_t$ shares and $\eta_t$ bonds that replicates it: $\Pi = \Delta S + \eta B = V$ and $d\Pi = \Delta\,dS + \eta\,dB$. By Itô,
$$
dV = \big(V_t + \mu SV_S + \tfrac12\sigma^2S^2V_{SS}\big)dt + \sigma SV_S\,dW.
$$
Matching the $dW$ terms forces $\Delta = V_S$, the **delta hedge**. Matching the $dt$ terms, with $\eta B = V - SV_S$, gives $V_t + \mu SV_S + \frac12\sigma^2S^2V_{SS} = \mu SV_S + r(V - SV_S)$. The $\mu SV_S$ terms cancel, leaving the **Black–Scholes equation**
$$
V_t + \tfrac12\sigma^2S^2V_{SS} + rSV_S - rV = 0, \qquad V(T,S) = h(S).
$$
**The drift $\mu$ has disappeared.** The hedge removes all risk, so the price cannot depend on anyone's view of the expected return. By no-arbitrage, any other price could be exploited by selling the option and holding the replicating portfolio, or the reverse.

### Feynman–Kac representation

The equation is a backward Kolmogorov equation with killing rate $r$ for the diffusion $dS = rS\,dt + \sigma S\,d\tilde W$. If $h$ is continuous with polynomial growth, the solution of polynomial growth is unique and
$$
V(t,s) = E\big[e^{-r(T-t)}h(S_T)\ \big|\ S_t = s\big], \qquad dS = rS\,dt + \sigma S\,d\tilde W.
$$
Price = discounted expectation of the payoff, **with the drift replaced by $r$**. Under the real-world drift $\mu$ the same expectation gives the wrong price. With the parameters below and $\mu = 0.12$ it gives $15.53$, against the correct $10.45$.

### The risk-neutral measure (Girsanov)

Why drift $r$? Let $\theta = (\mu - r)/\sigma$, the **market price of risk**, and define $Q$ by
$$
\frac{dQ}{dP}\Big|_{\mathcal F_T} = \exp\Big(-\theta W_T - \tfrac12\theta^2T\Big).
$$
By Girsanov ($\theta$ is constant, so Novikov's condition is trivial), $\tilde W_t = W_t + \theta t$ is a $Q$-Brownian motion, and $dS = rS\,dt + \sigma S\,d\tilde W$. Under $Q$ the discounted price $e^{-rt}S_t$ is a martingale, and so is the discounted value of every self-financing portfolio. Since the replicating portfolio ends at $h(S_T)$,
$$
V(t,S_t) = E^Q\big[e^{-r(T-t)}h(S_T)\mid\mathcal F_t\big].
$$
This is the probabilistic content of the hedging argument. The general statement is the **fundamental theorem of asset pricing**: absence of arbitrage (in the precise form "no free lunch with vanishing risk") is equivalent to the existence of an equivalent martingale measure, and the market is complete (every claim can be hedged) iff that measure is unique. Here there is one Brownian motion and one risky asset, so $Q$ is unique. The Monte Carlo check below also reweights $P$-samples by $dQ/dP$ and recovers the price.

### Reduction to the heat equation

Write $\tau = T - t$ and
$$
x = \log S + \big(r - \tfrac{\sigma^2}{2}\big)\tau, \qquad V(t,S) = e^{-r\tau}w(\tau,x).
$$
Then $V_S = e^{-r\tau}w_x/S$, $V_{SS} = e^{-r\tau}(w_{xx} - w_x)/S^2$ and $V_t = -V_\tau = e^{-r\tau}\big(rw - w_\tau - (r - \frac{\sigma^2}{2})w_x\big)$. Substituting, all the $w$ and $w_x$ terms cancel:
$$
w_\tau = \tfrac{\sigma^2}{2}w_{xx}, \qquad w(0,x) = h(e^x).
$$
Each step has a job. The logarithm turns the Euler operator $S^2\partial_S^2$ into a constant-coefficient one, the discount factor removes the $-rV$ term, and the moving frame removes the drift. So
$$
V = e^{-r\tau}\int_{\mathbb R}h(e^y)\,\frac{1}{\sqrt{2\pi\sigma^2\tau}}e^{-(x-y)^2/(2\sigma^2\tau)}\,dy,
$$
which is Feynman–Kac again, because $\log S_T = x + \sigma\tilde W_\tau$ under $Q$. (Textbooks often also rescale time by $\sigma^2/2$ and use $k = 2r/\sigma^2$ to reach $u_\tau = u_{xx}$.)

### The call formula

With $h = (S - K)^+$, evaluating the Gaussian integral gives
$$
C = SN(d_1) - Ke^{-r\tau}N(d_2), \qquad d_{1,2} = \frac{\log(S/K) + (r \pm \frac{\sigma^2}{2})\tau}{\sigma\sqrt\tau}.
$$
- $N(d_2) = Q(S_T > K)$, the risk-neutral probability of exercise. $N(d_1)$ is the same probability under the measure that uses the stock as numéraire.
- $\Delta = \partial_SC = N(d_1)$ and $\Gamma = \varphi(d_1)/(S\sigma\sqrt\tau)$.
- **Put–call parity**: $C - P = S - Ke^{-r\tau}$, model-free, since $(S-K)^+ - (K-S)^+ = S - K$.

**Numerical check** ($S = K = 100$, $r = 0.05$, $\sigma = 0.2$, $T = 1$): the formula gives $C = 10.4506$. Monte Carlo under $Q$ with $4\times10^5$ antithetic pairs gives $10.438 \pm 0.023$ (95%). Sampling under $P$ with $\mu = 0.12$ and weighting by $dQ/dP$ gives $10.469 \pm 0.030$. Crank–Nicolson on $w_\tau = \frac{\sigma^2}{2}w_{xx}$ ($2000$ space and $1000$ time steps) gives $10.4500$. The put is $5.5735$.

### Beyond Black–Scholes

- **American options** can be exercised at any time. The price solves the **obstacle problem** $\max\{V_t + \frac12\sigma^2S^2V_{SS} + rSV_S - rV,\ h - V\} = 0$, an optimal stopping problem with a free boundary (the exercise boundary). Early exercise of a call on a non-dividend-paying stock is never optimal, so only the American put is interesting.
- **The smile.** Implied volatilities depend on $K$ and $T$, so the model is misspecified. **Breeden–Litzenberger**: $\partial_K^2C(K,T) = e^{-rT}q_T(K)$, the risk-neutral density of $S_T$. Prices in $K$ therefore satisfy a forward, Fokker–Planck-type equation, **Dupire's equation** $\partial_TC = \frac12\sigma_{\text{loc}}^2K^2\partial_K^2C - rK\partial_KC$, which defines the local volatility that fits all the call prices.
- **Bachelier** (1900) used arithmetic Brownian motion. Prices could go negative, but it is the same heat equation.

## Cards

Q: What are the mean and median of geometric Brownian motion $dS = \mu S\,dt + \sigma S\,dW$ at time $t$?
A: Mean $S_0e^{\mu t}$, median $S_0e^{(\mu - \sigma^2/2)t}$, from $S_t = S_0\exp((\mu - \sigma^2/2)t + \sigma W_t)$.
See: Geometric Brownian motion

Q: State the Black–Scholes PDE with its terminal condition.
A: $V_t + \frac12\sigma^2S^2V_{SS} + rSV_S - rV = 0$ on $[0,T)\times(0,\infty)$, with $V(T,S) = h(S)$.
See: The hedging argument

Q: Why does the stock's expected return $\mu$ not enter the Black–Scholes price?
A: The replicating portfolio holds $\Delta = V_S$ shares, which cancels the $dW$ term. Matching the $dt$ terms, $\mu SV_S$ appears on both sides and cancels. A perfect hedge leaves no risk for anyone's views about $\mu$ to price.
See: The hedging argument

Q: What are the dynamics of $S$ under the risk-neutral measure, and what is $dQ/dP$?
A: $dS = rS\,dt + \sigma S\,d\tilde W$ with $\tilde W = W + \theta t$, $\theta = (\mu - r)/\sigma$, and $dQ/dP = \exp(-\theta W_T - \theta^2T/2)$. The volatility is unchanged and only the drift moves to $r$.
See: The risk-neutral measure (Girsanov)

Q: Which change of variables turns Black–Scholes into the heat equation?
A: $\tau = T - t$, $x = \log S + (r - \sigma^2/2)\tau$, $V = e^{-r\tau}w$. Then $w_\tau = \frac{\sigma^2}{2}w_{xx}$ with $w(0,x) = h(e^x)$.
See: Reduction to the heat equation

Q: State the Black–Scholes call price.
A: $C = SN(d_1) - Ke^{-r\tau}N(d_2)$ with $d_{1,2} = [\log(S/K) + (r \pm \sigma^2/2)\tau]/(\sigma\sqrt\tau)$.
See: The call formula

Q: What is the probabilistic meaning of $N(d_2)$ in the call formula?
A: The risk-neutral probability $Q(S_T > K)$ that the call is exercised. ($N(d_1)$, the delta, is the same probability under the stock-numéraire measure.)
See: The call formula

Q: Which PDE problem gives the price of an American put?
A: An obstacle problem (variational inequality): $\max\{V_t + \frac12\sigma^2S^2V_{SS} + rSV_S - rV,\ (K - S)^+ - V\} = 0$. It is optimal stopping with a free exercise boundary.
See: Beyond Black–Scholes

Q: How do you read the risk-neutral density of $S_T$ off call prices?
A: Breeden–Litzenberger: $\partial_K^2C(K,T) = e^{-rT}q_T(K)$, since $\partial_K^2(s - K)^+ = \delta_{s=K}$.
See: Beyond Black–Scholes

## Quiz

Q: Under the risk-neutral measure $Q$, the stock in the Black–Scholes model satisfies…
- [x] $dS = rS\,dt + \sigma S\,d\tilde W$
- [ ] $dS = \mu S\,dt + \sigma S\,d\tilde W$
- [ ] $dS = (r - \sigma^2/2)S\,dt + \sigma S\,d\tilde W$
- [ ] $dS = rS\,dt + (\sigma - \theta)S\,d\tilde W$
E: Girsanov shifts the drift by $-\sigma\theta = -(\mu - r)$, turning $\mu$ into $r$. The volatility is unchanged, since quadratic variation is the same under equivalent measures. $r - \sigma^2/2$ is the drift of $\log S$, not of $S$.
See: The risk-neutral measure (Girsanov)

Q: With $x = \log S + (r - \sigma^2/2)(T - t)$ and $V = e^{-r(T-t)}w$, the function $w(\tau, x)$ solves…
- [x] $w_\tau = \frac{\sigma^2}{2}w_{xx}$
- [ ] $w_\tau = \sigma^2w_{xx}$
- [ ] $w_\tau = \frac{\sigma^2}{2}w_{xx} - \frac{\sigma^2}{2}w_x$
- [ ] $w_\tau = \frac{\sigma^2}{2}S^2w_{xx}$
E: The $-\frac{\sigma^2}{2}w_x$ from $V_{SS}$ is cancelled by the moving frame, and the $rw$ terms by discounting. $\log S_T$ has variance $\sigma^2\tau$, which is the heat kernel of $\frac{\sigma^2}{2}\partial_x^2$ at time $\tau$.
See: Reduction to the heat equation

Q: A trader with $\mu = 12\% > r = 5\%$ prices a call as $e^{-rT}E^P[(S_T - K)^+]$. Compared with Black–Scholes, the price is…
- [x] too high, because it uses the real-world drift instead of $r$
- [ ] correct, because expectations under $P$ and $Q$ agree for martingales
- [ ] too low, because it ignores volatility
- [ ] correct only if $\sigma$ is small
E: Under $P$ the stock drifts at $\mu > r$, so the call pays more on average. With $S = K = 100$, $\sigma = 0.2$, $T = 1$, this gives $15.53$ against $10.45$. Pricing needs the measure under which discounted prices are martingales.
See: Feynman–Kac representation

Q: $S = 100$, $K = 100$, $r = 5\%$, $T = 1$, and the call costs $10.45$. The European put with the same strike costs…
- [x] $10.45 - 100 + 100e^{-0.05} \approx 5.57$
- [ ] $10.45$, by symmetry at the money
- [ ] $10.45 + 100 - 100e^{-0.05} \approx 15.33$
- [ ] it cannot be determined without $\sigma$
E: Put–call parity, $C - P = S - Ke^{-rT}$, is model-free. At the money the call is worth more than the put because the forward $Se^{rT}$ is above $K$.
See: The call formula
