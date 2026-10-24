---
title: Uniform, beta and Dirichlet
tags: [probability, distributions, order-statistics, bayesian-conjugacy, polya-urn, population-genetics]
created: 2026-10-24
related: [exponential-gamma-chi-square, exponential-families-and-maximum-entropy, poisson-process, wright-fisher-and-kimura-diffusion, martingales-and-optional-stopping, kolmogorov-equations-and-fokker-planck, bayesian-credences]
source: "Probability review section (2026-10)"
---

## Article

These are the laws of proportions and probabilities themselves: the uniform as the universal source of randomness, beta as the law of an order statistic, a posterior or an allele frequency, and Dirichlet as the same on the simplex.

### The laws

| | $U(0,1)$ | $\mathrm{Beta}(a,b)$ | $\mathrm{Dir}(\alpha_1,\dots,\alpha_K)$ |
|---|---|---|---|
| support | $[0,1]$ | $[0,1]$ | simplex $\{x_i\ge0,\ \sum x_i = 1\}$ |
| density | $1$ | $\dfrac{x^{a-1}(1-x)^{b-1}}{B(a,b)}$ | $\dfrac{\Gamma(\alpha_0)}{\prod_i\Gamma(\alpha_i)}\prod_ix_i^{\alpha_i-1}$ |
| mean | $1/2$ | $\dfrac{a}{a+b}$ | $\alpha_i/\alpha_0$ |
| variance | $1/12$ | $\dfrac{ab}{(a+b)^2(a+b+1)}$ | $\dfrac{\alpha_i(\alpha_0-\alpha_i)}{\alpha_0^2(\alpha_0+1)}$ |
| mgf | $\dfrac{e^s-1}{s}$ | ${}_1F_1(a;a+b;s)$ | via gammas (below) |
| arises as | quantile transform | order statistics; posterior of a probability | normalized gammas; posterior of a categorical law |

Here $\alpha_0 = \sum_i\alpha_i$, and the Dirichlet density is with respect to Lebesgue measure on the first $K-1$ coordinates. The Dirichlet covariance is $-\alpha_i\alpha_j/(\alpha_0^2(\alpha_0+1))$ for $i\ne j$, negative because the coordinates sum to $1$. $\mathrm{Beta}(1,1) = U(0,1)$, $\mathrm{Dir}(a,b)$ is $(\mathrm{Beta}(a,b), 1-\mathrm{Beta}(a,b))$, and $\mathrm{Beta}(\frac12,\frac12)$ is the arcsine law. (The moments and covariances were checked symbolically and by simulation.)

### Uniform and the quantile transform

With the generalized inverse $F^{-1}(u) = \inf\{x: F(x)\ge u\}$, $F^{-1}(U)\sim F$ for **every** distribution function $F$: this is inverse-transform sampling. The converse, $F(X)\sim U(0,1)$ (the probability integral transform), needs $F$ **continuous**. Applied coordinatewise, it separates a multivariate law into its marginals and a copula (Sklar's theorem).

### Order statistics and spacings

For i.i.d. $U_1,\dots,U_n\sim U(0,1)$, the $k$-th smallest satisfies
$$
U_{(k)}\sim\mathrm{Beta}(k,\,n-k+1),\qquad \mathbb EU_{(k)} = \frac{k}{n+1}.
$$
The density is $\frac{n!}{(k-1)!(n-k)!}u^{k-1}(1-u)^{n-k}$: choose which point sits at $u$, $k-1$ points below and $n-k$ above. The $n+1$ spacings $(U_{(1)}, U_{(2)}-U_{(1)},\dots,1-U_{(n)})$ are $\mathrm{Dir}(1,\dots,1)$, uniform on the simplex, and have the same law as $(E_1,\dots,E_{n+1})/\sum_jE_j$ with i.i.d. exponentials. This is the conditional uniformity of [Poisson process](#/note/poisson-process) points given their number.

### Gamma representation and aggregation

Let $X_i\sim\mathrm{Gamma}(\alpha_i,1)$ be independent and $S = \sum_iX_i$. Then
$$
\Big(\frac{X_1}{S},\dots,\frac{X_K}{S}\Big)\sim\mathrm{Dir}(\alpha_1,\dots,\alpha_K),\quad\text{independent of } S\sim\mathrm{Gamma}(\alpha_0,1).
$$
This is how Dirichlets are sampled, and it gives everything else at once ([gamma–beta](#/note/exponential-gamma-chi-square/sums-erlang-and-the-poisson-process)):
- **aggregation**: merging coordinates adds their parameters, so $(x_1+x_2, x_3,\dots)\sim\mathrm{Dir}(\alpha_1+\alpha_2,\alpha_3,\dots)$;
- **marginals**: $x_i\sim\mathrm{Beta}(\alpha_i,\alpha_0-\alpha_i)$;
- **neutrality**: after removing $x_1$ and renormalizing, the rest is $\mathrm{Dir}(\alpha_2,\dots,\alpha_K)$, independent of $x_1$.

### Conjugacy

With a $\mathrm{Beta}(a,b)$ prior on $p$ and $k$ successes in $n$ Bernoulli$(p)$ trials, the posterior is $\mathrm{Beta}(a+k,\,b+n-k)$, with mean $\frac{a+k}{a+b+n}$. So $a$ and $b$ act as **pseudo-counts**. A uniform prior gives Laplace's rule of succession, $\frac{k+1}{n+2}$. Dirichlet–multinomial works the same way, with $\alpha_i\mapsto\alpha_i+n_i$. The general mechanism is in [exponential families](#/note/exponential-families-and-maximum-entropy/conjugate-priors).

The prior predictive is the **beta-binomial**, overdispersed relative to the binomial with the same mean $\mu = a/(a+b)$:
$$
\operatorname{Var} = n\mu(1-\mu)\Big[1+\frac{n-1}{a+b+1}\Big].
$$

### The Pólya urn

An urn holds weights $a$ (red) and $b$ (black), $a,b>0$. At each step a colour is drawn with probability proportional to its weight, and one unit of that colour is added. Then:
- the red fraction $M_n$ is a martingale with values in $[0,1]$, so it converges a.s. ([martingale convergence](#/note/martingales-and-optional-stopping)), and its **limit is random**, $M_\infty\sim\mathrm{Beta}(a,b)$;
- the draws are **exchangeable**: a sequence with $k$ reds out of $n$ has probability $\frac{a^{\overline k}\,b^{\overline{n-k}}}{(a+b)^{\overline n}}$ (rising factorials), whatever the order. By de Finetti, they are i.i.d. Bernoulli$(p)$ given $p\sim\mathrm{Beta}(a,b)$;
- so the urn **is** Bayesian updating: the predictive probability of red, $\frac{a+k}{a+b+n}$, is the posterior mean, and the number of reds in $n$ draws is beta-binomial.

Adding $c$ units instead of one gives the limit $\mathrm{Beta}(a/c,b/c)$. Starting from one ball of each colour, the limit is uniform. (Simulated with $a=2$, $b=1$: the limit has mean $0.669$ and variance $0.0549$, against $2/3$ and $1/18$, KS $p = 0.17$.) The many-colour version with a new colour created at rate $\theta$ is the Blackwell–MacQueen urn, or Chinese restaurant process, of the Dirichlet process.

**Reinforcement.** Early random draws are amplified and then frozen in. This is the textbook model of path dependence and lock-in under increasing returns (W. B. Arthur's technology-adoption models), of "rich get richer", and of reinforcement learning by urn-type choice rules.

### Wright–Fisher and the beta stationary law

The Wright–Fisher diffusion with two-way mutation has generator, on $[0,1]$,
$$
Lf = \tfrac12x(1-x)f'' + \big(u(1-x)-vx\big)f', \qquad u,v>0,
$$
with $u, v$ the scaled mutation rates (see [Wright–Fisher](#/note/wright-fisher-and-kimura-diffusion) for the scaling from the chain). The zero-flux stationary Fokker–Planck equation $\big(u(1-x)-vx\big)p = \tfrac12\big(x(1-x)p\big)'$ is solved by
$$
p_\infty = \mathrm{Beta}(2u,\,2v).
$$
For $2u, 2v<1$ the density is U-shaped: with weak mutation the population sits near fixation most of the time. Without mutation, $0$ and $1$ are absorbing and there is no stationary density. With $K$ alleles and parent-independent mutation, the stationary law is Dirichlet. $L$ maps polynomials of degree $n$ into themselves, with eigenvalues $-\big(\tfrac{n(n-1)}2 + n(u+v)\big)$ (Jacobi polynomials), so the spectral gap is $u+v$. (The zero flux and the eigenvalues were checked symbolically, and the stationary law by simulation.)

### Applications

- **Bayesian A/B tests and Thompson sampling**: Beta–Bernoulli posteriors per arm.
- **Topic models (LDA)** and microbiome compositions: Dirichlet priors, and Dirichlet–multinomial for overdispersed category counts.
- **Population genetics**: allele frequencies, the beta stationary law, and the Dirichlet in the multi-allele case.
- **Order statistics** in nonparametric statistics (quantile confidence intervals) and Monte Carlo sampling by the quantile transform.

## Cards

Q: Law and mean of the $k$-th order statistic of $n$ i.i.d. $U(0,1)$?
A: $\mathrm{Beta}(k,n-k+1)$, with mean $k/(n+1)$.
See: Order statistics and spacings

Q: Mean and variance of $\mathrm{Beta}(a,b)$?
A: $\frac{a}{a+b}$ and $\frac{ab}{(a+b)^2(a+b+1)}$.
See: The laws

Q: $\mathrm{Beta}(a,b)$ prior and $k$ successes in $n$ trials: what are the posterior and its mean?
A: $\mathrm{Beta}(a+k,b+n-k)$, with mean $(a+k)/(a+b+n)$. $a$ and $b$ act as pseudo-counts. With a uniform prior this is Laplace's rule $(k+1)/(n+2)$.
See: Conjugacy

Q: How do you build a $\mathrm{Dir}(\alpha)$ vector from gammas, and what extra fact comes with it?
A: Normalize independent $X_i\sim\mathrm{Gamma}(\alpha_i,1)$ by their sum $S$. The normalized vector is independent of $S\sim\mathrm{Gamma}(\alpha_0,1)$.
See: Gamma representation and aggregation

Q: Pólya urn started with weights $a$ red and $b$ black, adding one unit per draw: what happens to the red fraction?
A: It converges a.s. (bounded martingale) to a random limit with law $\mathrm{Beta}(a,b)$.
See: The Pólya urn

Q: Why is the Pólya urn the same thing as Bayesian updating of a coin's bias?
A: The draws are exchangeable, so by de Finetti they are i.i.d. Bernoulli$(p)$ given $p\sim\mathrm{Beta}(a,b)$. The urn's next-draw probability $(a+k)/(a+b+n)$ is the posterior mean.
See: The Pólya urn

Q: Stationary law of the Wright–Fisher diffusion $Lf = \frac12x(1-x)f''+(u(1-x)-vx)f'$?
A: $\mathrm{Beta}(2u,2v)$, from the zero-flux equation $(u(1-x)-vx)p = \frac12(x(1-x)p)'$. It is U-shaped when $2u,2v<1$.
See: Wright–Fisher and the beta stationary law

Q: When is $F(X)\sim U(0,1)$, and when is $F^{-1}(U)\sim F$?
A: $F^{-1}(U)\sim F$ always, with the generalized inverse. $F(X)\sim U(0,1)$ requires $F$ continuous: an atom of $X$ makes $F(X)$ atomic.
See: Uniform and the quantile transform

Q: Variance of the beta-binomial with mean $\mu = a/(a+b)$, compared with the binomial?
A: $n\mu(1-\mu)\big[1+\frac{n-1}{a+b+1}\big]$. The bracket is the overdispersion factor, and it tends to $1$ as $a+b\to\infty$.
See: Conjugacy

## Quiz

Q: For $9$ i.i.d. $U(0,1)$ variables, the sample median has law…
- [x] $\mathrm{Beta}(5,5)$
- [ ] $\mathrm{Beta}(4,5)$
- [ ] $\mathrm{Beta}(5,4)$
- [ ] $N(1/2, 1/36)$
E: The median is $U_{(5)}$, which is $\mathrm{Beta}(k, n-k+1) = \mathrm{Beta}(5,5)$. $\mathrm{Beta}(4,5)$ is the off-by-one error, and the normal is only the large-$n$ approximation.
See: Order statistics and spacings

Q: A Pólya urn starts with one red and one black ball, and each draw adds one ball of the drawn colour. The limiting red fraction is…
- [x] uniform on $[0,1]$
- [ ] $1/2$ almost surely
- [ ] $\mathrm{Beta}(1/2,1/2)$
- [ ] $0$ or $1$ with probability $1/2$ each
E: The limit is $\mathrm{Beta}(1,1) = U(0,1)$. It is random because early draws are reinforced, but there is no fixation at $0$ or $1$, since every colour keeps a positive weight.
See: The Pólya urn

Q: With a $\mathrm{Beta}(2,2)$ prior, $7$ successes in $10$ trials give a posterior mean of…
- [x] $9/14$
- [ ] $7/10$
- [ ] $8/12$
- [ ] $9/12$
E: $(2+7)/(2+2+10) = 9/14$. $7/10$ is the MLE, and $8/12$ is Laplace's rule (uniform prior).
See: Conjugacy

Q: The Wright–Fisher diffusion $Lf = \frac12x(1-x)f''+(u(1-x)-vx)f'$ with $u = v = 1/4$ has stationary law…
- [x] $\mathrm{Beta}(1/2,1/2)$, U-shaped
- [ ] $\mathrm{Beta}(1/4,1/4)$
- [ ] $U(0,1)$
- [ ] $\mathrm{Beta}(2,2)$
E: The stationary law is $\mathrm{Beta}(2u,2v)$. The factor $2$ comes from the $\frac12$ in front of the diffusion coefficient. With weak mutation the frequency lingers near $0$ and $1$.
See: Wright–Fisher and the beta stationary law
