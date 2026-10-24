---
title: Geometric and negative binomial
tags: [probability, distributions, overdispersion, mixtures, birth-death-processes]
created: 2026-10-24
related: [bernoulli-binomial-poisson, exponential-gamma-chi-square, generating-functions-and-characteristic-functions, heavy-tailed-and-stable-laws, exponential-families-and-maximum-entropy, continuous-time-markov-chains, branching-process-resistance, pre-existing-resistance]
source: "Probability review section (2026-10)"
---

## Article

The geometric law is the discrete waiting time, and the negative binomial (NB) is a sum of geometric waiting times. Its second life is as **the** overdispersed count distribution: a Poisson whose rate is gamma-distributed, and the stationary law of several linear birth–death chains.

### The laws

Conventions vary (trials or failures, success or failure probability). Here $q = 1-p$, and NB counts failures before the $r$-th success, as in `scipy.stats.nbinom`.

| | Geometric on $\{1,2,\dots\}$ | Geometric on $\{0,1,\dots\}$ | $\mathrm{NB}(r,p)$, $r>0$ |
|---|---|---|---|
| pmf | $pq^{k-1}$ | $pq^k$ | $\frac{\Gamma(k+r)}{k!\,\Gamma(r)}p^rq^k$ |
| mean | $1/p$ | $q/p$ | $rq/p$ |
| variance | $q/p^2$ | $q/p^2$ | $rq/p^2$ |
| pgf | $\dfrac{pz}{1-qz}$ | $\dfrac{p}{1-qz}$ | $\Big(\dfrac{p}{1-qz}\Big)^r$ |
| arises as | trial of first success | failures before it | failures before $r$-th success; gamma–Poisson mixture |

The pgfs converge for $\lvert z\rvert < 1/q$. For integer $r$ the NB coefficient is $\binom{k+r-1}{k}$, but $r$ may be any positive real. In ecology and genomics the NB is written in terms of its mean $m$ and **size** (or dispersion) $r$, with $p = r/(r+m)$:
$$
\operatorname{Var}X = m + \frac{m^2}{r}.
$$
The dispersion index is $1 + m/r > 1$, and $r\to\infty$ at fixed $m$ gives back the Poisson.

### Memorylessness

For $T$ geometric on $\{1,2,\dots\}$, $\mathbb P(T>m+n\mid T>m) = \mathbb P(T>n)$ for all $m,n\in\mathbb N$, i.e. the discrete hazard $\mathbb P(T=n\mid T\ge n) = p$ is constant. Conversely, if $T$ takes values in $\{1,2,\dots\}$ and is memoryless, then $\mathbb P(T>n) = \mathbb P(T>1)^n$, so $T$ is geometric. It is the discrete shadow of the exponential: for $E\sim\mathrm{Exp}(\lambda)$, $\lfloor E\rfloor$ is geometric on $\{0,1,\dots\}$ with $p = 1-e^{-\lambda}$.

**Coupon collector.** Collecting all $n$ equally likely coupons takes $T = \sum_{j=1}^n G_j$ draws, with independent geometric $G_j$ of success probability $(n-j+1)/n$, so $\mathbb E T = n H_n \approx n\log n$. (Simulated for $n=10$: $29.5$ against $nH_n = 29.3$.)

### Sums and limits

- A sum of $r$ independent $\mathrm{Geom}_{\{0,1,\dots\}}(p)$ is $\mathrm{NB}(r,p)$. Independent $\mathrm{NB}(r,p)+\mathrm{NB}(s,p) = \mathrm{NB}(r+s,p)$ for real $r,s>0$.
- The NB is infinitely divisible: it is **compound Poisson**, a $\mathrm{Poi}(-r\log p)$ number of clusters whose sizes follow the logarithmic series law $\mathbb P(Y=k) = q^k/(k\log(1/p))$, $k\ge1$. (Check: $\exp\big(r\log(1/p)\,(h(z)-1)\big) = (p/(1-qz))^r$ with $h(z) = \log(1-qz)/\log p$.) "Clustered" counts are therefore literally NB.
- **Poisson limit**: $r\to\infty$ with $rq/p\to\lambda$ gives $\mathrm{Poi}(\lambda)$.

### Gamma–Poisson mixture

If $\Lambda\sim\mathrm{Gamma}(r,\text{rate }\beta)$ and $X\mid\Lambda\sim\mathrm{Poi}(\Lambda)$, then
$$
X\sim\mathrm{NB}\Big(r,\ p=\frac{\beta}{1+\beta}\Big),
\qquad\text{since}\quad \mathbb E\, e^{\Lambda(z-1)} = \Big(\frac{\beta}{\beta+1-z}\Big)^r.
$$
The law of total variance shows where the overdispersion comes from:
$$
\operatorname{Var}X = \mathbb E\operatorname{Var}(X\mid\Lambda) + \operatorname{Var}\mathbb E(X\mid\Lambda) = \mathbb E\Lambda + \operatorname{Var}\Lambda = m + \frac{m^2}{r}, \quad m = r/\beta.
$$
The Poisson part contributes $m$ and the rate heterogeneity contributes $m^2/r$. The posterior of the rate is $\Lambda\mid X=k\sim\mathrm{Gamma}(r+k,\beta+1)$, the conjugacy of [exponential families](#/note/exponential-families-and-maximum-entropy). (The mixture pmf was checked against the NB pmf by quadrature.)

### Birth–death chains with geometric and NB laws

These are first-order PDEs for pgfs, as in [branching processes](#/note/branching-process-resistance/generating-functions-are-a-first-order-pde) and the [pgf note](#/note/generating-functions-and-characteristic-functions).

- **Yule process** (each individual splits at rate $b$), from one individual: $N_t$ is geometric on $\{1,2,\dots\}$ with $p = e^{-bt}$. Its pgf $G = ze^{-bt}/(1-(1-e^{-bt})z)$ solves the forward equation $\partial_tG = b(z^2-z)\partial_zG$ and the backward equation $\partial_t G = b(G^2-G)$. So $\mathbb E N_t = e^{bt}$ and $e^{-bt}N_t\to\mathrm{Exp}(1)$. From $r$ individuals, $N_t - r\sim\mathrm{NB}(r, e^{-bt})$.
- **Birth–death with immigration.** Birth rate $bn+\nu$ and death rate $dn$ in state $n$, with $b<d$. Detailed balance gives $\pi_{n+1}/\pi_n = (bn+\nu)/(d(n+1))$, which is the NB ratio, so the stationary law is $\mathrm{NB}(r = \nu/b,\ p = 1-b/d)$, with mean $\nu/(d-b)$.
- **Bursty gene expression.** mRNA is made in bursts at rate $k$, with burst sizes geometric on $\{0,1,\dots\}$ with mean $B$, and each molecule decays at rate $\gamma$. The stationary pgf solves $k(B(z)-1)G = \gamma(z-1)\partial_zG$ with $B(z) = 1/(1+B(1-z))$, so $G = (1+B(1-z))^{-k/\gamma}$: $\mathrm{NB}(k/\gamma,\,1/(1+B))$ with Fano factor $1+B$. Bursting, not heterogeneity, is the source of the overdispersion here.

All three were checked symbolically.

### Applications

- **Sequencing counts.** RNA-seq tools (DESeq2, edgeR) model read counts as NB with $\operatorname{Var} = m + \alpha m^2$, $\alpha = 1/r$, because biological replicates are overdispersed relative to Poisson.
- **Superspreading.** With an NB offspring distribution (mean $R$, dispersion $k$), small $k$ means most cases infect nobody and a few infect many (Lloyd-Smith et al., *Nature* 2005). With $R=2$, the probability that one case starts a major outbreak is $0.80$ for Poisson offspring, $0.50$ for $k=1$ and $0.11$ for $k=0.1$ (computed from the [extinction equation](#/note/generating-functions-and-characteristic-functions/galton-watson-iterating-the-pgf)).
- **Ecology.** Parasites per host and individuals per quadrat are aggregated, and the NB $k$ is the classical aggregation index.
- **Luria–Delbrück.** Mutant counts are overdispersed but **not** NB: the tail is a power law, $\mathbb P(X\ge k)\approx m/k$ ([heavy tails](#/note/heavy-tailed-and-stable-laws/how-power-laws-arise)).

## Cards

Q: Mean and variance of $\mathrm{NB}(r,p)$ (failures before the $r$-th success)?
A: Mean $rq/p$, variance $rq/p^2$, with $q = 1-p$. Variance/mean $= 1/p > 1$.
See: The laws

Q: Variance of a negative binomial in terms of its mean $m$ and size $r$?
A: $m + m^2/r$. The dispersion index is $1 + m/r$, and $r\to\infty$ gives the Poisson.
See: The laws

Q: $\Lambda\sim\mathrm{Gamma}(r,\text{rate }\beta)$ and $X\mid\Lambda\sim\mathrm{Poi}(\Lambda)$. What is the law of $X$?
A: $\mathrm{NB}(r, \beta/(1+\beta))$, from $\mathbb E e^{\Lambda(z-1)} = (\beta/(\beta+1-z))^r$.
See: Gamma–Poisson mixture

Q: Where does the extra $m^2/r$ in a gamma–Poisson mixture's variance come from?
A: The law of total variance: $\operatorname{Var}X = \mathbb E\Lambda + \operatorname{Var}\Lambda$. The Poisson noise gives $m$, and the heterogeneity of rates gives $\operatorname{Var}\Lambda = m^2/r$.
See: Gamma–Poisson mixture

Q: Which distributions on $\{1,2,\dots\}$ are memoryless, and why?
A: Only the geometric ones: memorylessness gives $\mathbb P(T>m+n) = \mathbb P(T>m)\mathbb P(T>n)$, so $\mathbb P(T>n) = \mathbb P(T>1)^n$.
See: Memorylessness

Q: Why is the NB a compound Poisson distribution?
A: Its pgf is $\exp\big(r\log(1/p)\,(h(z)-1)\big)$ with $h$ the logarithmic-series pgf: a Poisson number of clusters with log-series sizes. In particular, the NB is infinitely divisible.
See: Sums and limits

Q: Yule process at rate $b$ from one individual: what is the law of $N_t$?
A: Geometric on $\{1,2,\dots\}$ with success probability $e^{-bt}$, so $\mathbb E N_t = e^{bt}$ and $e^{-bt}N_t\to\mathrm{Exp}(1)$.
See: Birth–death chains with geometric and NB laws

Q: Birth rate $bn+\nu$, death rate $dn$, with $b<d$: what is the stationary law?
A: $\mathrm{NB}(\nu/b,\ 1-b/d)$, from detailed balance $\pi_{n+1}/\pi_n = (bn+\nu)/(d(n+1))$. The mean is $\nu/(d-b)$.
See: Birth–death chains with geometric and NB laws

Q: Mean number of draws to collect all $n$ coupons, and why?
A: $nH_n\approx n\log n$. The wait for the $j$-th new coupon is geometric with success probability $(n-j+1)/n$, and the means $n/(n-j+1)$ add up.
See: Memorylessness

Q: With NB offspring of fixed mean $R>1$, why does a smaller dispersion $k$ lower the chance that one case causes a major outbreak?
A: Small $k$ puts most mass at zero offspring (most cases infect nobody), which raises the extinction probability $q = f(q)$. For $R=2$: $1-q = 0.80$ (Poisson), $0.50$ ($k=1$), $0.11$ ($k=0.1$).
See: Applications

## Quiz

Q: Counts have mean $10$ and variance $60$. Fitting a negative binomial, the size $r$ is…
- [x] $2$
- [ ] $0.2$
- [ ] $6$
- [ ] $1/6$
E: $60 = m + m^2/r = 10 + 100/r$ gives $r = 2$. $6$ is the variance-to-mean ratio, and $0.2 = m/(\text{excess variance})$ uses $m$ where $m^2$ belongs.
See: The laws

Q: $\Lambda\sim\mathrm{Gamma}(\text{shape }3,\text{ rate }0.5)$ and $X\mid\Lambda\sim\mathrm{Poi}(\Lambda)$. Then…
- [x] $\mathbb EX = 6$ and $\operatorname{Var}X = 18$
- [ ] $\mathbb EX = 6$ and $\operatorname{Var}X = 6$
- [ ] $\mathbb EX = 6$ and $\operatorname{Var}X = 12$
- [ ] $\mathbb EX = 1.5$ and $\operatorname{Var}X = 2.25$
E: $\mathbb E\Lambda = 3/0.5 = 6$ and $\operatorname{Var}\Lambda = 3/0.25 = 12$, so $\operatorname{Var}X = 6 + 12 = 18$. $12$ forgets the Poisson noise, and $1.5$ reads $0.5$ as a scale instead of a rate.
See: Gamma–Poisson mixture

Q: A Yule process with splitting rate $b$ starts from one individual. Which is correct?
- [x] $\mathbb E N_t = e^{bt}$ and $\mathbb P(N_t = 1) = e^{-bt}$
- [ ] $N_t\sim\mathrm{Poi}(e^{bt})$
- [ ] $\mathbb E N_t = 1+bt$
- [ ] $\mathbb E N_t = e^{bt}$ and $\mathbb P(N_t=1) = e^{-2bt}$
E: $N_t$ is geometric on $\{1,2,\dots\}$ with $p = e^{-bt}$. $\mathbb P(N_t = 1)$ is the probability that the first split takes longer than $t$, which is $e^{-bt}$. The Poisson guess ignores the strong positive dependence between lineages.
See: Birth–death chains with geometric and NB laws
