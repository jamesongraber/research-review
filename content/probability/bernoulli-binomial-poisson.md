---
title: Bernoulli, binomial and Poisson
tags: [probability, distributions, counting, poisson-approximation, thinning]
created: 2026-10-24
related: [geometric-negative-binomial, generating-functions-and-characteristic-functions, exponential-families-and-maximum-entropy, poisson-process, continuous-time-markov-chains, laws-of-large-numbers-and-clt, pre-existing-resistance, branching-process-resistance]
source: "Probability review section (2026-10)"
---

## Article

The three basic counting laws. A Bernoulli variable is one trial, a binomial counts the successes in $n$ independent trials, and a Poisson counts rare events. Poisson is the reference for dispersion: binomial counts are *under*dispersed, mixtures and clustered counts are *over*dispersed ([negative binomial](#/note/geometric-negative-binomial)).

### The three laws

| | Bernoulli$(p)$ | Binomial$(n,p)$ | Poisson$(\lambda)$ |
|---|---|---|---|
| support | $\{0,1\}$ | $\{0,\dots,n\}$ | $\{0,1,2,\dots\}$ |
| pmf | $p^x(1-p)^{1-x}$ | $\binom nk p^k(1-p)^{n-k}$ | $e^{-\lambda}\lambda^k/k!$ |
| mean | $p$ | $np$ | $\lambda$ |
| variance | $p(1-p)$ | $np(1-p)$ | $\lambda$ |
| pgf $\mathbb E z^X$ | $1-p+pz$ | $(1-p+pz)^n$ | $e^{\lambda(z-1)}$ |
| cf $\mathbb E e^{itX}$ | $1-p+pe^{it}$ | $(1-p+pe^{it})^n$ | $e^{\lambda(e^{it}-1)}$ |
| arises as | one trial | successes in $n$ i.i.d. trials | count of rare independent events |

Factorial moments come straight from the pgf: $\mathbb E[X(X-1)\cdots(X-r+1)] = G^{(r)}(1)$, which is $n(n-1)\cdots(n-r+1)\,p^r$ for the binomial and $\lambda^r$ for the Poisson. The Poisson cumulant generating function is $\log\mathbb E e^{sX} = \lambda(e^s-1)$, so **every cumulant equals $\lambda$**. The dispersion index $\operatorname{Var}X/\mathbb EX$ is $1-p$ for the binomial and $1$ for the Poisson.

### Sums and conditioning

- Independent $\mathrm{Bin}(n,p) + \mathrm{Bin}(m,p) = \mathrm{Bin}(n+m,p)$. The common $p$ is needed; with different $p_i$ the sum of Bernoullis is "Poisson-binomial".
- Independent $\mathrm{Poi}(\lambda)+\mathrm{Poi}(\mu) = \mathrm{Poi}(\lambda+\mu)$, since pgfs multiply. So the Poisson is infinitely divisible. A nondegenerate binomial is not (a bounded infinitely divisible law is degenerate).
- **Conditioning on the total.** If $X\sim\mathrm{Poi}(\lambda)$ and $Y\sim\mathrm{Poi}(\mu)$ are independent, then $X \mid X+Y=n \sim \mathrm{Bin}\big(n, \tfrac{\lambda}{\lambda+\mu}\big)$. More generally, independent Poissons conditioned on their sum are multinomial. Read backwards, this is **Poissonization**: making the sample size Poisson decouples multinomial cell counts into independent Poissons.

### Thinning and colouring

Let $N\sim\mathrm{Poi}(\lambda)$, and given $N$ mark each of the $N$ items independently as type 1 with probability $p$. Then $N_1 \sim \mathrm{Poi}(p\lambda)$ and $N_2 = N-N_1 \sim \mathrm{Poi}((1-p)\lambda)$, **and they are independent**. Proof: the joint pgf is
$$
\mathbb E\big[s^{N_1}t^{N_2}\big] = G_N\big(ps+(1-p)t\big) = e^{p\lambda(s-1)}\,e^{(1-p)\lambda(t-1)}.
$$
The independence characterizes the Poisson: for fixed $p\in(0,1)$, factorization of $G_N(ps+(1-p)t)$ means $f(x) = G_N(1+x)$ satisfies Cauchy's equation $f(a+b) = f(a)f(b)$, so $G_N$ is exponential. For a fixed $N = n$ the two counts are instead negatively correlated, $\operatorname{Cov}(N_1,N_2) = -np(1-p)$. This is the mechanism behind splitting a [Poisson process](#/note/poisson-process).

### Law of rare events

**Poisson limit theorem.** If $np_n\to\lambda\in(0,\infty)$, then $\mathrm{Bin}(n,p_n)\to\mathrm{Poi}(\lambda)$ in distribution, because $(1+p_n(z-1))^n \to e^{\lambda(z-1)}$ and pointwise convergence of pgfs on $[0,1)$ is equivalent to convergence in distribution for $\mathbb N$-valued variables.

**Le Cam's inequality (1960).** Let $X_i\sim\mathrm{Bernoulli}(p_i)$ be independent, $S=\sum_i X_i$ and $\lambda = \sum_i p_i$. Then
$$
d_{TV}\big(\mathcal L(S), \mathrm{Poi}(\lambda)\big) \le \sum_i p_i^2,
$$
with $d_{TV}(P,Q) = \sup_A\lvert P(A)-Q(A)\rvert$. The Stein–Chen method sharpens the right side to $\frac{1-e^{-\lambda}}{\lambda}\sum_i p_i^2 \le \min(1,\lambda^{-1})\sum_ip_i^2$, which for equal $p_i = p$ is at most $p$, uniformly in $n$, and it extends to weakly dependent indicators. Numerically, 50 trials with $p=0.02$ give $d_{TV} = 0.0056$, against Le Cam's $0.02$ and Stein–Chen's $0.0126$.

### The Markov-chain view

The counting process of a rate-$\lambda$ [Poisson process](#/note/poisson-process) has $P_k(t) = \mathbb P(N_t = k)$ solving the forward equation $P_k' = \lambda(P_{k-1}-P_k)$. Its generator is the discrete transport operator $Lf(k) = \lambda\,(f(k+1)-f(k))$, and the pgf solves $\partial_tG = \lambda(z-1)G$, so $G = e^{\lambda t(z-1)}$.

The **immigration–death chain** (the $M/M/\infty$ queue) is the one where the Poisson is a stationary law. Individuals immigrate at rate $\nu$ and each dies at rate $\mu$. Summing the master equation against $z^n$ gives a **first-order linear PDE** for the pgf,
$$
\partial_t G = (z-1)\big(\nu\,G - \mu\,\partial_z G\big).
$$
The stationary solution is $G = e^{(\nu/\mu)(z-1)}$, i.e. $\mathrm{Poi}(\nu/\mu)$, and from an empty start $N_t \sim \mathrm{Poi}\big(\tfrac{\nu}{\mu}(1-e^{-\mu t})\big)$ exactly. Both were checked symbolically. Poisson product-form stationary laws extend to complex-balanced chemical reaction networks (Anderson, Craciun and Kurtz, 2010). Compare the same pgf technique for [branching processes](#/note/branching-process-resistance/generating-functions-are-a-first-order-pde).

### Applications

- **Luria–Delbrück (1943).** If bacteria became resistant only when they met the virus, each cell independently with a small probability, the numbers of resistant colonies across parallel cultures would be approximately Poisson, with variance close to the mean. Luria and Delbrück observed variance far above the mean, the signature of random mutations that occurred *before* selection and left "jackpots" ([pre-existing resistance](#/note/pre-existing-resistance/mean-versus-probability)). The number of mutation *events* is still about Poisson with mean $m\approx\mu N$, which gives the "$p_0$ method": estimate $m$ by $-\log(\text{fraction of cultures with no mutant})$.
- **Count data.** Photon and decay counts, insurance claims, and technical replicates in sequencing are close to Poisson. Biological replicates are overdispersed and are modelled with the negative binomial. Poisson regression is the GLM for an [exponential family](#/note/exponential-families-and-maximum-entropy) with log link.

## Cards

Q: Mean and variance of $\mathrm{Bin}(n,p)$?
A: $np$ and $np(1-p)$. Its dispersion index $\operatorname{Var}/\mathbb E = 1-p < 1$ makes it underdispersed relative to the Poisson.
See: The three laws

Q: Why are all cumulants of $\mathrm{Poi}(\lambda)$ equal to $\lambda$?
A: The cumulant generating function is $\log \mathbb E e^{sX} = \lambda(e^s-1)$, and every derivative of it at $s=0$ is $\lambda$.
See: The three laws

Q: State the Poisson limit theorem with its hypothesis.
A: If $np_n\to\lambda\in(0,\infty)$, then $\mathrm{Bin}(n,p_n)\to\mathrm{Poi}(\lambda)$ in distribution, since the pgfs $(1+p_n(z-1))^n\to e^{\lambda(z-1)}$.
See: Law of rare events

Q: Le Cam's inequality for a sum $S$ of independent Bernoulli$(p_i)$?
A: $d_{TV}\big(\mathcal L(S),\mathrm{Poi}(\sum p_i)\big) \le \sum p_i^2$. Stein–Chen improves the constant to $(1-e^{-\lambda})/\lambda$.
See: Law of rare events

Q: $N\sim\mathrm{Poi}(\lambda)$, each item kept independently with probability $p$. What are the laws of the kept and discarded counts, and how are they related?
A: $\mathrm{Poi}(p\lambda)$ and $\mathrm{Poi}((1-p)\lambda)$, and they are independent.
See: Thinning and colouring

Q: Why is independence of the two thinned counts special to the Poisson?
A: Independence means $G_N(ps+(1-p)t)$ factorizes into a function of $s$ times a function of $t$. Then $f(x)=G_N(1+x)$ satisfies $f(a+b)=f(a)f(b)$, so $G_N(z) = e^{\lambda(z-1)}$.
See: Thinning and colouring

Q: $X\sim\mathrm{Poi}(\lambda)$, $Y\sim\mathrm{Poi}(\mu)$ independent. What is the law of $X$ given $X+Y=n$?
A: $\mathrm{Bin}\big(n,\lambda/(\lambda+\mu)\big)$. Independent Poissons conditioned on their total are multinomial.
See: Sums and conditioning

Q: Immigration at rate $\nu$, death at rate $\mu$ per individual: what PDE does the pgf satisfy, and what is the stationary law?
A: $\partial_t G = (z-1)(\nu G - \mu\partial_z G)$, a first-order linear PDE. Its stationary solution is $e^{(\nu/\mu)(z-1)}$, i.e. $\mathrm{Poi}(\nu/\mu)$.
See: The Markov-chain view

Q: In the Luria–Delbrück fluctuation test, what would Poisson counts have meant, and what was seen instead?
A: Poisson counts (variance ≈ mean) across parallel cultures would fit resistance induced at exposure. The observed variance was far above the mean, pointing to random mutations before selection that produce jackpots.
See: Applications

## Quiz

Q: $S$ is a sum of 50 independent Bernoulli$(0.02)$ variables. Le Cam's inequality bounds $d_{TV}(\mathcal L(S),\mathrm{Poi}(1))$ by…
- [x] $0.02$
- [ ] $0.0004$
- [ ] $0.14$
- [ ] $1$
E: $\sum p_i^2 = 50\times 0.0004 = 0.02$. The value $0.0004$ forgets to sum, and $0.14\approx 1/\sqrt{50}$ is a CLT-type rate, which is not what governs Poisson approximation. The true distance is about $0.0056$.
See: Law of rare events

Q: $N\sim\mathrm{Poi}(10)$, and each item is independently type 1 with probability $0.3$. What is $\operatorname{Cov}(N_1, N-N_1)$?
- [x] $0$
- [ ] $-2.1$
- [ ] $2.1$
- [ ] $3$
E: Poisson thinning gives independent counts. The value $-np(1-p) = -2.1$ is what you get for a fixed total $N=10$.
See: Thinning and colouring

Q: An immigration–death chain has immigration rate $\nu = 6$ and death rate $\mu = 2$ per individual. Its stationary variance is…
- [x] $3$
- [ ] $6$
- [ ] $1.5$
- [ ] $9$
E: The stationary law is $\mathrm{Poi}(\nu/\mu) = \mathrm{Poi}(3)$, whose variance equals its mean. $1.5 = \nu/(2\mu)$ is the variance formula for an Ornstein–Uhlenbeck process, which doesn't apply here.
See: The Markov-chain view
