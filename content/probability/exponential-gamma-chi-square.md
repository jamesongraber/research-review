---
title: Exponential, gamma and chi-square
tags: [probability, distributions, memorylessness, waiting-times, markov-processes]
created: 2026-10-24
related: [geometric-negative-binomial, beta-dirichlet-uniform, gaussian-distribution, poisson-process, continuous-time-markov-chains, kolmogorov-equations-and-fokker-planck, exponential-families-and-maximum-entropy]
source: "Probability review section (2026-10)"
---

## Article

The exponential is the continuous waiting time and the only memoryless one. The gamma is a sum of exponential waits (Erlang) and, for non-integer shape, the general positive law with a power at $0$ and an exponential tail. The chi-square is a gamma: the law of a squared Gaussian norm.

### The laws

Gamma is written here with a **rate** $\beta$. SciPy uses `scale` $= 1/\beta$.

| | $\mathrm{Exp}(\lambda)$ | $\mathrm{Gamma}(\alpha,\beta)$ | $\chi^2_k$ |
|---|---|---|---|
| density on $(0,\infty)$ | $\lambda e^{-\lambda x}$ | $\dfrac{\beta^\alpha x^{\alpha-1}e^{-\beta x}}{\Gamma(\alpha)}$ | $\dfrac{x^{k/2-1}e^{-x/2}}{2^{k/2}\Gamma(k/2)}$ |
| mean | $1/\lambda$ | $\alpha/\beta$ | $k$ |
| variance | $1/\lambda^2$ | $\alpha/\beta^2$ | $2k$ |
| mgf ($s$ below the rate) | $\dfrac{\lambda}{\lambda-s}$ | $(1-s/\beta)^{-\alpha}$ | $(1-2s)^{-k/2}$ |
| arises as | first event of a rate-$\lambda$ Poisson process | time of the $\alpha$-th event (integer $\alpha$) | $Z_1^2+\dots+Z_k^2$, $Z_i$ i.i.d. $N(0,1)$ |

So $\mathrm{Exp}(\lambda) = \mathrm{Gamma}(1,\lambda)$ and $\chi^2_k = \mathrm{Gamma}(k/2, 1/2)$. The characteristic function is the mgf at $s = it$. Scaling: $cX\sim\mathrm{Gamma}(\alpha,\beta/c)$. The coefficient of variation of $\mathrm{Gamma}(\alpha,\cdot)$ is $1/\sqrt\alpha$.

### Memorylessness and hazard

$\mathbb P(T>s+t\mid T>s) = \mathbb P(T>t)$ for all $s,t\ge0$ holds for a $(0,\infty)$-valued $T$ iff $T\sim\mathrm{Exp}(\lambda)$ for some $\lambda>0$. Proof: the survival function $S$ satisfies $S(s+t) = S(s)S(t)$, and a monotone solution of Cauchy's equation is $S(t) = e^{-\lambda t}$.

In terms of the **hazard rate** $h = f/S$, $S(t) = \exp(-\int_0^th)$, and memorylessness is a constant hazard. The gamma hazard increases for $\alpha>1$ and decreases for $\alpha<1$. The Weibull law, with $S(t) = e^{-(t/c)^k}$, has hazard $\propto t^{k-1}$.

### Competing exponentials

Let $T_1,\dots,T_n$ be independent with $T_i\sim\mathrm{Exp}(\lambda_i)$, and $\Lambda = \sum_i\lambda_i$. (A countable family works if $\Lambda<\infty$.) Then:
- $\min_iT_i\sim\mathrm{Exp}(\Lambda)$;
- $\mathbb P(\operatorname{argmin}_i T_i = j) = \lambda_j/\Lambda$;
- the minimum and the argmin are **independent**, and by memorylessness the overshoots $T_i - \min_j T_j$ ($i\neq$ argmin) are again independent $\mathrm{Exp}(\lambda_i)$.

This is the whole jump mechanism of a [continuous-time Markov chain](#/note/continuous-time-markov-chains): in state $i$, wait $\mathrm{Exp}(q_i)$, then jump to $j$ with probability $q_{ij}/q_i$. Simulating it this way is the Gillespie algorithm. (Simulated with rates $1, 2, 3.5$: the argmin frequencies and the mean minimum match.)

**Order statistics (Rényi).** For $n$ i.i.d. $\mathrm{Exp}(1)$, the spacings $E_{(k)} - E_{(k-1)}$ are independent $\mathrm{Exp}(n-k+1)$, so $E_{(k)} \overset d= \sum_{j=1}^k E_j/(n-j+1)$. Hence $\mathbb E\max = H_n\approx\log n$, and $\max - \log n$ converges in law to the Gumbel distribution.

### Sums: Erlang and the Poisson process

- Independent $\mathrm{Gamma}(\alpha,\beta)+\mathrm{Gamma}(\alpha',\beta) = \mathrm{Gamma}(\alpha+\alpha',\beta)$, by multiplying mgfs. A **common rate** is needed.
- $S_n$, the sum of $n$ i.i.d. $\mathrm{Exp}(\lambda)$, is $\mathrm{Gamma}(n,\lambda)$, the **Erlang** law: the time of the $n$-th point of a [Poisson process](#/note/poisson-process). The duality $\{S_n\le t\} = \{N_t\ge n\}$ gives
$$
\mathbb P(S_n\le t) = 1 - \sum_{k=0}^{n-1}e^{-\lambda t}\frac{(\lambda t)^k}{k!}.
$$
- **Gamma–beta.** If $X\sim\mathrm{Gamma}(\alpha,\beta)$ and $Y\sim\mathrm{Gamma}(\alpha',\beta)$ are independent, then $X/(X+Y)\sim\mathrm{Beta}(\alpha,\alpha')$, **independent** of $X+Y$ ([beta and Dirichlet](#/note/beta-dirichlet-uniform/gamma-representation-and-aggregation)). Lukacs's theorem: for independent positive nondegenerate $X,Y$, that independence characterizes gammas with a common rate.
- **Chi-square in statistics.** For an i.i.d. $N(\mu,\sigma^2)$ sample, $(n-1)S^2/\sigma^2\sim\chi^2_{n-1}$, independent of $\bar X$. Student's $t$ is $Z/\sqrt{\chi^2_k/k}$ and Fisher's $F$ is a ratio of independent scaled chi-squares. For $d$-dimensional Brownian motion, $\lvert B_t\rvert^2\sim t\,\chi^2_d$.

### Markov and PDE connections

**The resolvent is evaluation at an exponential time.** Let $X$ be a Markov process with Feller semigroup $P_t$ and generator $L$, $T\sim\mathrm{Exp}(\lambda)$ independent, $\lambda>0$ and $f$ bounded. Then
$$
\mathbb E_x f(X_T) = \lambda\int_0^\infty e^{-\lambda t}P_tf(x)\,dt = \lambda(\lambda - L)^{-1}f(x).
$$
So the elliptic problem $(\lambda - L)u = \lambda f$ is solved by running the process until an independent exponential killing time, the probabilistic reading of the Laplace transform in time.

**The linear chain trick.** An $\mathrm{Erlang}(n, n\lambda)$ delay (mean $1/\lambda$, coefficient of variation $1/\sqrt n$) is the passage time through $n$ compartments in series, each exited at rate $n\lambda$. A delay equation with a gamma kernel thus becomes $n$ linear ODEs, and $n\to\infty$ recovers a fixed delay $1/\lambda$.

**The square-root (CIR) diffusion.** $dX = \kappa(\theta - X)\,dt + \sigma\sqrt X\,dW$, with $\kappa,\theta,\sigma>0$, has a stationary Fokker–Planck solution with zero flux, $\kappa(\theta-x)p = \tfrac12(\sigma^2xp)'$, which gives
$$
p_\infty = \mathrm{Gamma}\Big(\frac{2\kappa\theta}{\sigma^2},\ \frac{2\kappa}{\sigma^2}\Big), \qquad \text{mean }\theta,\ \text{variance } \frac{\theta\sigma^2}{2\kappa}.
$$
**Feller's condition** $2\kappa\theta\ge\sigma^2$ (shape $\ge1$) is exactly when $0$ is not reached. The squared Bessel process $dX = d\,dt + 2\sqrt X\,dW$ started at $0$ is $\lvert B_t\rvert^2$, with law $\mathrm{Gamma}(d/2, 1/(2t))$. (The zero-flux identity was checked symbolically and the stationary law by simulation.)

### Applications

- **Survival analysis and reliability.** Hazard modelling, with the exponential as the constant-hazard baseline. Radioactive half-life is $\log 2/\lambda$.
- **Cell cycles and epidemics.** Measured cell-cycle times and infectious periods are far less variable than exponential. Multi-stage (Erlang) models fit better and keep the ODE structure, via the linear chain trick (e.g. SEIR models with several $I$ compartments).
- **Queues.** $M/M/1$ service times. Gillespie simulation of reaction networks.
- **Statistics.** $\chi^2$ goodness-of-fit, and Wilks's theorem: $2\log(\text{likelihood ratio})\to\chi^2_k$ under regularity conditions. The gamma is the conjugate prior for a Poisson rate and for a Gaussian precision.
- **Finance.** CIR short rates and the variance process in Heston's model.

## Cards

Q: Mean and variance of $\mathrm{Gamma}(\alpha,\text{rate }\beta)$?
A: $\alpha/\beta$ and $\alpha/\beta^2$. The coefficient of variation is $1/\sqrt\alpha$.
See: The laws

Q: Mean and variance of $\chi^2_k$, and which gamma is it?
A: $k$ and $2k$. It is $\mathrm{Gamma}(k/2,\ \text{rate }1/2)$.
See: The laws

Q: Independent $T_i\sim\mathrm{Exp}(\lambda_i)$: what are the law of the minimum and the law of the argmin, and how are they related?
A: $\min\sim\mathrm{Exp}(\sum\lambda_i)$, $\mathbb P(\operatorname{argmin} = j) = \lambda_j/\sum\lambda_i$, and the two are independent. This is the CTMC jump rule.
See: Competing exponentials

Q: Why is the exponential the only memoryless law on $(0,\infty)$?
A: Memorylessness says the survival function satisfies $S(s+t) = S(s)S(t)$. A monotone solution of this Cauchy equation is $e^{-\lambda t}$.
See: Memorylessness and hazard

Q: Write the Erlang cdf $\mathbb P(S_n\le t)$ using the Poisson process.
A: $\{S_n\le t\} = \{N_t\ge n\}$, so $\mathbb P(S_n\le t) = 1-\sum_{k<n}e^{-\lambda t}(\lambda t)^k/k!$.
See: Sums: Erlang and the Poisson process

Q: For a Markov process with generator $L$ and an independent $T\sim\mathrm{Exp}(\lambda)$, what is $\mathbb E_xf(X_T)$?
A: $\lambda(\lambda-L)^{-1}f(x) = \lambda\int_0^\infty e^{-\lambda t}P_tf\,dt$. The resolvent is evaluation at an exponential time.
See: Markov and PDE connections

Q: What is the stationary law of the CIR diffusion $dX = \kappa(\theta-X)dt + \sigma\sqrt X dW$, and what is Feller's condition?
A: $\mathrm{Gamma}(2\kappa\theta/\sigma^2,\ \text{rate }2\kappa/\sigma^2)$, from the zero-flux equation $\kappa(\theta-x)p = \frac12(\sigma^2xp)'$. Feller's condition $2\kappa\theta\ge\sigma^2$ (shape $\ge1$) is when $0$ is never hit.
See: Markov and PDE connections

Q: What is the linear chain trick?
A: An $\mathrm{Erlang}(n,n\lambda)$ delay (mean $1/\lambda$, CV $1/\sqrt n$) is the passage through $n$ exponential compartments in series. So a gamma-distributed delay becomes $n$ linear ODEs.
See: Markov and PDE connections

Q: Expected maximum of $n$ i.i.d. $\mathrm{Exp}(1)$?
A: $H_n = 1 + \frac12 + \dots + \frac1n\approx\log n$. By Rényi's representation the spacings are independent $\mathrm{Exp}(n), \mathrm{Exp}(n-1), \dots, \mathrm{Exp}(1)$.
See: Competing exponentials

## Quiz

Q: $X\sim\mathrm{Gamma}(2,\text{rate }3)$ and $Y\sim\mathrm{Gamma}(5,\text{rate }3)$ are independent. Then $X/(X+Y)$ is…
- [x] $\mathrm{Beta}(2,5)$, independent of $X+Y$
- [ ] $\mathrm{Beta}(2,5)$, but correlated with $X+Y$
- [ ] $\mathrm{Beta}(3,3)$
- [ ] $\mathrm{Gamma}(2/7, 3)$
E: This is the gamma–beta algebra, and the independence of the ratio and the sum characterizes gammas with a common rate (Lukacs).
See: Sums: Erlang and the Poisson process

Q: Three independent exponential clocks have rates $1, 2, 3$. What are the probability that the rate-2 clock rings first and the expected time of the first ring?
- [x] $1/3$ and $1/6$
- [ ] $1/3$ and $1/2$
- [ ] $2/3$ and $1/6$
- [ ] $1/3$ and $2$
E: $\mathbb P = 2/6$, and the minimum is $\mathrm{Exp}(6)$ with mean $1/6$. $1/2$ is the mean of the rate-2 clock alone.
See: Competing exponentials

Q: The CIR diffusion $dX = (0.5 - X)\,dt + \sqrt X\,dW$ ($\kappa = 1$, $\theta = 0.5$, $\sigma = 1$) has stationary law…
- [x] $\mathrm{Exp}(2)$, with Feller's condition holding with equality
- [ ] $\mathrm{Gamma}(1/2,\text{rate }1)$
- [ ] $N(0.5, 0.25)$
- [ ] $\mathrm{Gamma}(2,\text{rate }2)$
E: Shape $2\kappa\theta/\sigma^2 = 1$ and rate $2\kappa/\sigma^2 = 2$, so it is $\mathrm{Gamma}(1,2) = \mathrm{Exp}(2)$, with mean $\theta = 1/2$. $\mathrm{Gamma}(1/2,1)$ drops the factor $2$. The Gaussian answer treats the noise as additive (OU).
See: Markov and PDE connections
