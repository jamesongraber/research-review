---
title: Exponential families and maximum entropy
tags: [probability, statistics, exponential-families, maximum-entropy, kl-divergence, gibbs-measures, variational-principles]
created: 2026-10-24
related: [bernoulli-binomial-poisson, geometric-negative-binomial, exponential-gamma-chi-square, gaussian-distribution, beta-dirichlet-uniform, kolmogorov-equations-and-fokker-planck, functional-inequalities-and-convergence-to-equilibrium, large-deviations-cramer-sanov, girsanov-and-hopf-cole, hj-wasserstein-applications, entropy-solutions-physical-entropy, bayesian-credences]
source: "Probability review section (2026-10)"
---

## Article

Almost every law in this chapter is an exponential family. One convex function, the log-partition $A$, generates their moments, MLEs, conjugate priors and KL divergences. Read through Legendre duality, the same structure says that these laws maximize entropy, and that Gibbs measures minimize free energy, the functional whose Wasserstein gradient flow is Fokker–Planck.

### Definition and the log-partition function

A family $p_\theta(x) = h(x)\exp\big(\langle\theta,T(x)\rangle - A(\theta)\big)$ with respect to a σ-finite measure $\nu$, where
$$
A(\theta) = \log\int h\,e^{\langle\theta,T\rangle}\,d\nu,\qquad \Theta = \{\theta: A(\theta)<\infty\}.
$$
- $\Theta$ is convex, and $A$ is convex (Hölder) and lower semicontinuous. The family is **minimal** if no nontrivial $\langle a,T\rangle$ is $\nu$-a.e. constant, and then $A$ is strictly convex and $\theta$ is identifiable. It is **regular** if $\Theta$ is open.
- On $\operatorname{int}\Theta$, $A$ is real-analytic, with
$$
\nabla A(\theta) = \mathbb E_\theta T,\qquad \nabla^2A(\theta) = \operatorname{Cov}_\theta T = \text{Fisher information}.
$$
  More generally $\mathbb E_\theta e^{\langle s,T\rangle} = e^{A(\theta+s)-A(\theta)}$: **$A$ is the cumulant generating function of $T$.**
- The support does not depend on $\theta$.
- The **KL divergence is the Bregman divergence of $A$**: $\mathrm{KL}(p_\theta\Vert p_{\theta'}) = A(\theta')-A(\theta)-\langle\nabla A(\theta),\theta'-\theta\rangle$.

| family | $T(x)$ | $\theta$ | $A(\theta)$ |
|---|---|---|---|
| Bernoulli$(p)$ | $x$ | $\log\frac p{1-p}$ | $\log(1+e^\theta)$ |
| Poisson$(\lambda)$, $h = 1/x!$ | $x$ | $\log\lambda$ | $e^\theta$ |
| $\mathrm{NB}(r,p)$, $r$ fixed | $x$ | $\log(1-p)$ | $-r\log(1-e^\theta)$ |
| $N(\mu,\sigma^2)$ | $(x,x^2)$ | $\big(\frac\mu{\sigma^2},-\frac1{2\sigma^2}\big)$ | $-\frac{\theta_1^2}{4\theta_2}-\frac12\log(-2\theta_2)$ |
| $\mathrm{Gamma}(\alpha,\beta)$ | $(\log x,x)$ | $(\alpha-1,-\beta)$ | $\log\Gamma(\theta_1+1)-(\theta_1+1)\log(-\theta_2)$ |
| $\mathrm{Beta}(a,b)$ | $(\log x,\log(1-x))$ | $(a-1,b-1)$ | $\log B(\theta_1+1,\theta_2+1)$ |

(For the Gaussian, $h = (2\pi)^{-1/2}$.) Differentiating $A$ recovers the tabulated means and variances; for example, the NB has $A' = re^\theta/(1-e^\theta) = rq/p$ and $A'' = rq/p^2$. All rows were checked symbolically. Binomial (fixed $n$), multinomial (softmax), Dirichlet, Wishart and the exponential law are also exponential families. **Not** exponential families: $U(0,\theta)$ and anything else whose support moves with $\theta$, Cauchy or Student-$t$ location families, and mixtures.

### Sufficiency and the MLE

**Fisher–Neyman factorization**: $T$ is sufficient iff $p_\theta(x) = g_\theta(T(x))\,k(x)$. For an i.i.d. sample, $\sum_iT(x_i)$ is sufficient and has fixed dimension. Conversely, the Pitman–Koopman–Darmois theorem says that, among regular families with $\theta$-independent support, only exponential families have a sufficient statistic of bounded dimension for all $n$.

The log-likelihood $\ell(\theta) = \langle\theta,\sum_iT(x_i)\rangle - nA(\theta)$ is **concave**, and the MLE is **moment matching**:
$$
\nabla A(\hat\theta) = \bar T = \frac1n\sum_iT(x_i).
$$
For a regular minimal family the MLE exists, and is then unique, iff $\bar T$ lies in the interior of the convex support of $T$. Bernoulli data that are all zeros put $\bar T = 0$ on the boundary, and $\hat\theta = -\infty$. The **mean map** $\mu = \nabla A(\theta)$ is a bijection from $\operatorname{int}\Theta$ onto that interior, and its inverse is $\nabla A^*$, where $A^*$ is the Legendre transform.

### Conjugate priors

Take a prior $\pi(\theta)\propto\exp\big(\langle\theta,\chi\rangle-n_0A(\theta)\big)\,d\theta$. After observing $x_1,\dots,x_n$, the posterior has the same form with
$$
\chi\mapsto\chi+\textstyle\sum_iT(x_i),\qquad n_0\mapsto n_0+n.
$$
The hyperparameters are **pseudo-data**: $n_0$ prior observations with total statistic $\chi$. **Diaconis–Ylvisaker (1979)**: for regular families and a proper prior of this form, $\mathbb E[\nabla A(\theta)] = \chi/n_0$. So the posterior mean of the mean parameter is
$$
\mathbb E[\mu\mid x] = \frac{\chi+\sum_iT(x_i)}{n_0+n},
$$
a linear shrinkage of the sample mean toward the prior mean. They also show that this linearity characterizes the conjugate prior. The standard pairs are Bernoulli/binomial–beta, Poisson–gamma (in $\lambda = e^\theta$ the prior is $\mathrm{Gamma}(\chi,n_0)$), multinomial–Dirichlet, Gaussian mean–Gaussian, Gaussian precision–gamma, and exponential–gamma.

### Maximum entropy

**Theorem.** Fix a reference $h\,d\nu$ and a target $m$. Among probability densities $p$ (w.r.t. $\nu$) with $\mathbb E_pT = m$, the relative entropy $H_h(p) = -\int p\log(p/h)\,d\nu$ is uniquely maximized by $p_\theta$ with $\nabla A(\theta) = m$, whenever such a $\theta$ exists.

Proof in one line: for any feasible $p$,
$$
0\le\mathrm{KL}(p\Vert p_\theta) = \int p\log\frac ph\,d\nu-\langle\theta,m\rangle+A(\theta) = H_h(p_\theta)-H_h(p),
$$
with equality iff $p = p_\theta$. The maximal entropy is $A(\theta)-\langle\theta,m\rangle = -A^*(m)$.

| constraint (on top of normalization) | space, reference | max-entropy law |
|---|---|---|
| none | finite set, counting | uniform |
| $\mathbb EX = m$ | $(0,\infty)$, Lebesgue | $\mathrm{Exp}(1/m)$ |
| $\mathbb EX = m$ | $\{0,1,\dots\}$, counting | geometric |
| $\mathbb EX,\ \mathbb EX^2$ | $\mathbb R$, Lebesgue | Gaussian |
| $\mathbb E\lvert X\rvert$ | $\mathbb R$, Lebesgue | Laplace |
| $\mathbb E\log X,\ \mathbb EX$ | $(0,\infty)$, Lebesgue | gamma |
| $\mathbb E\log X,\ \mathbb E\log(1-X)$ | $(0,1)$, Lebesgue | beta |
| $\mathbb E V = \bar E$ | state space | Gibbs $\propto e^{-\beta V}$ |

If no $\theta$ matches the constraint, there may be no maximizer. On $\mathbb R$ with only $\mathbb EX$ fixed, $N(0,\sigma^2)$ has entropy $\to\infty$ as $\sigma\to\infty$. In the Gibbs row, the inverse temperature $\beta$ is the Lagrange multiplier of the energy constraint (Jaynes, 1957).

### KL and the Gibbs variational principle

$\mathrm{KL}(\nu\Vert\mu) = \int\log\frac{d\nu}{d\mu}\,d\nu$ if $\nu\ll\mu$, and $+\infty$ otherwise. It is nonnegative, zero iff $\nu = \mu$, jointly convex, and weakly lower semicontinuous.

**Gibbs (Donsker–Varadhan) variational principle.** For a probability measure $\mu$ and bounded measurable $f$,
$$
\log\int e^f\,d\mu = \sup_{\nu}\Big\{\int f\,d\nu-\mathrm{KL}(\nu\Vert\mu)\Big\},
$$
with the supremum over probability measures, attained uniquely at $d\nu^* = e^f d\mu/\int e^f d\mu$. Proof: $\int f\,d\nu-\mathrm{KL}(\nu\Vert\mu) = \log\int e^fd\mu-\mathrm{KL}(\nu\Vert\nu^*)$. Dually, $\mathrm{KL}(\nu\Vert\mu) = \sup_f\{\int f\,d\nu-\log\int e^fd\mu\}$ over bounded measurable $f$ (Donsker–Varadhan, 1975). Log-mgf and relative entropy are convex conjugates, and this is the engine of [large deviations](#/note/large-deviations-cramer-sanov) (Varadhan's lemma, Sanov) and of the Boué–Dupuis formula in [stochastic control](#/note/girsanov-and-hopf-cole). (Checked on a 6-point space: the supremum equals $\log\int e^fd\mu$, and random $\nu$ fall below it.)

**Free energy.** With $\mu_\beta = Z_\beta^{-1}e^{-\beta V}dx$ and $Z_\beta = \int e^{-\beta V}<\infty$,
$$
\mathcal F(\rho) = \int V\rho\,dx+\beta^{-1}\int\rho\log\rho\,dx = \beta^{-1}\mathrm{KL}(\rho\Vert\mu_\beta)-\beta^{-1}\log Z_\beta.
$$
So the Gibbs measure is the unique minimizer, and the minimum is $-\beta^{-1}\log Z_\beta$: the log-partition function again.

### Gibbs measures as stationary states of Fokker–Planck

For $dX = -\nabla V(X)\,dt+\sqrt{2/\beta}\,dW$, the Fokker–Planck equation is a gradient flow of $\mathcal F$:
$$
\partial_t\rho = \nabla\cdot(\rho\nabla V)+\beta^{-1}\Delta\rho = \nabla\cdot\Big(\rho\,\nabla\frac{\delta\mathcal F}{\delta\rho}\Big),\qquad \frac{\delta\mathcal F}{\delta\rho} = V+\beta^{-1}\log\rho+\text{const}.
$$
It is stationary iff $\nabla(V+\beta^{-1}\log\rho) = 0$, i.e. $\rho = \mu_\beta$, and along the flow
$$
\frac{d}{dt}\mathrm{KL}(\rho_t\Vert\mu_\beta) = -\beta^{-1}I(\rho_t\vert\mu_\beta),\qquad I(\rho\vert\mu) = \int\rho\,\Big\lvert\nabla\log\frac\rho\mu\Big\rvert^2.
$$
Jordan, Kinderlehrer and Otto (1998) identified this as the gradient flow of $\mathcal F$ in the Wasserstein-2 metric. Exponential decay of KL follows from a log-Sobolev inequality ([convergence to equilibrium](#/note/functional-inequalities-and-convergence-to-equilibrium)). Hypotheses and the generator side: [Kolmogorov equations](#/note/kolmogorov-equations-and-fokker-planck/langevin-dynamics-and-gibbs-measures). Quadratic $V = \frac12x^\top Kx$ gives OU with Gaussian stationary law $N(0,(\beta K)^{-1})$. Pure heat flow raises entropy at the rate given by **de Bruijn's identity**, $\frac{d}{dt}h(X+\sqrt tZ) = \frac12J(X+\sqrt tZ)$, where $J$ is the Fisher information (checked for Gaussian $X$).

### Applications

- **GLMs.** Logistic, Poisson and multinomial regression are exponential families with canonical links, with concave log-likelihoods.
- **Softmax and logit choice.** Maximizing $\sum_ip_iu_i+\tau H(p)$ over the simplex gives $p_i\propto e^{u_i/\tau}$, with value $\tau\log\sum_ie^{u_i/\tau}$ (log-sum-exp, a smooth max). This is the Gibbs principle on a finite set, and it underlies quantal response, entropy-regularized RL and MFG, and entropic optimal transport (whose optimal plan has the Gibbs form $\alpha_i\beta_je^{-c_{ij}/\varepsilon}$, with scalings $\alpha,\beta$ fixed by the marginals). The same choice probabilities come from random utility with i.i.d. Gumbel shocks.
- **Variational inference.** $\log p(x) = \sup_q\{\mathbb E_q\log p(x\mid z)-\mathrm{KL}(q\Vert p_{\text{prior}})\}$ is the Gibbs principle with $f = \log p(x\mid\cdot)$. The ELBO is the bracket.
- **Statistical mechanics and ecology.** The canonical ensemble, and maximum-entropy models of species distributions and of neural spike patterns (pairwise Ising models).

## Cards

Q: In an exponential family $h\,e^{\langle\theta,T\rangle-A(\theta)}$, what are $\nabla A$ and $\nabla^2A$?
A: $\nabla A(\theta) = \mathbb E_\theta T$ and $\nabla^2A(\theta) = \operatorname{Cov}_\theta T$, the Fisher information. $A$ is the cgf of $T$.
See: Definition and the log-partition function

Q: What equation does the MLE solve in an exponential family, and when does it exist?
A: Moment matching, $\nabla A(\hat\theta) = \bar T$. For a regular minimal family it exists, uniquely, iff $\bar T$ is in the interior of the convex support of $T$.
See: Sufficiency and the MLE

Q: What is KL between two members of an exponential family, in terms of $A$?
A: The Bregman divergence $\mathrm{KL}(p_\theta\Vert p_{\theta'}) = A(\theta')-A(\theta)-\langle\nabla A(\theta),\theta'-\theta\rangle$.
See: Definition and the log-partition function

Q: Conjugate prior $\propto e^{\langle\theta,\chi\rangle-n_0A(\theta)}$: how does it update, and what is the posterior mean of $\mu = \nabla A(\theta)$?
A: $\chi\mapsto\chi+\sum T(x_i)$ and $n_0\mapsto n_0+n$. The posterior mean is $(\chi+\sum T(x_i))/(n_0+n)$ (Diaconis–Ylvisaker), a linear shrinkage.
See: Conjugate priors

Q: Why does the exponential family member with $\mathbb E T = m$ maximize entropy under that constraint?
A: For any feasible $p$, $0\le\mathrm{KL}(p\Vert p_\theta) = H(p_\theta)-H(p)$, because $\log p_\theta$ is affine in $T$, so its expectation is the same under every feasible $p$.
See: Maximum entropy

Q: Which law maximizes entropy on $\{0,1,2,\dots\}$ (counting measure) with a fixed mean?
A: The geometric law: the maximizer is $\propto e^{\theta x}$ with $T(x) = x$, i.e. $p_k\propto q^k$. (The analogue on $\mathbb R$ with $\mathbb E\lvert X\rvert$ fixed is the Laplace law.)
See: Maximum entropy

Q: State the Gibbs (Donsker–Varadhan) variational principle.
A: $\log\int e^fd\mu = \sup_\nu\{\int f\,d\nu-\mathrm{KL}(\nu\Vert\mu)\}$, attained at $\nu\propto e^f\mu$. Dually, $\mathrm{KL}(\nu\Vert\mu) = \sup_f\{\int f\,d\nu-\log\int e^fd\mu\}$.
See: KL and the Gibbs variational principle

Q: Write the free energy $\int V\rho+\beta^{-1}\int\rho\log\rho$ in terms of KL.
A: $\beta^{-1}\mathrm{KL}(\rho\Vert\mu_\beta)-\beta^{-1}\log Z_\beta$ with $\mu_\beta\propto e^{-\beta V}$. So the Gibbs measure is its unique minimizer.
See: KL and the Gibbs variational principle

Q: Along Fokker–Planck for $dX = -\nabla V\,dt+\sqrt{2/\beta}\,dW$, how does $\mathrm{KL}(\rho_t\Vert\mu_\beta)$ evolve?
A: $\frac d{dt}\mathrm{KL} = -\beta^{-1}\int\rho_t\lvert\nabla\log(\rho_t/\mu_\beta)\rvert^2$ (relative Fisher information). The equation is the Wasserstein gradient flow of the free energy (JKO).
See: Gibbs measures as stationary states of Fokker–Planck

Q: What is $\max_p\{\sum_ip_iu_i+\tau H(p)\}$ over the simplex, and where is it attained?
A: $\tau\log\sum_ie^{u_i/\tau}$, attained at the softmax $p_i\propto e^{u_i/\tau}$. This is the Gibbs principle on a finite set (logit choice, entropic RL and MFG).
See: Applications

## Quiz

Q: An exponential family on $\mathbb N$ has $T(x) = x$ and $A(\theta) = -r\log(1-e^\theta)$, for $\theta<0$. The variance of $X$ is…
- [x] $re^\theta/(1-e^\theta)^2$
- [ ] $re^\theta/(1-e^\theta)$
- [ ] $r/(1-e^\theta)^2$
- [ ] $-r\log(1-e^\theta)$
E: The variance is $A''(\theta)$. The second option is $A'$, the mean. With $e^\theta = 1-p$ this is the negative binomial, $rq/p^2$.
See: Definition and the log-partition function

Q: Among densities on $\mathbb R$ with $\mathbb EX = 0$ (and no other constraint), the entropy maximizer is…
- [x] none: entropy is unbounded under this constraint
- [ ] $N(0,1)$
- [ ] the Laplace law
- [ ] the Cauchy law
E: $N(0,\sigma^2)$ is feasible for every $\sigma$, and its entropy $\frac12\log(2\pi e\sigma^2)\to\infty$. The Gaussian needs the second moment fixed too, and the Laplace law needs $\mathbb E\lvert X\rvert$ fixed.
See: Maximum entropy

Q: The overdamped Langevin equation $dX = -\nabla V(X)\,dt+\sqrt2\,dW$ has invariant density proportional to…
- [x] $e^{-V}$
- [ ] $e^{-2V}$
- [ ] $e^{-V/2}$
- [ ] $\lvert\nabla V\rvert e^{-V}$
E: Here $\beta = 1$ ($\sqrt{2/\beta} = \sqrt2$). With noise $dW$ instead of $\sqrt2\,dW$, the answer would be $e^{-2V}$.
See: Gibbs measures as stationary states of Fokker–Planck

Q: For a probability measure $\mu$ and bounded $f$, $\sup_\nu\{\int f\,d\nu-\mathrm{KL}(\nu\Vert\mu)\}$ equals…
- [x] $\log\int e^f\,d\mu$
- [ ] $\int f\,d\mu$
- [ ] $\int e^f\,d\mu-1$
- [ ] $\sup f$
E: The Gibbs variational principle. $\int f\,d\mu$ is the value at $\nu = \mu$, a lower bound. $\sup f$ would be the value without the KL penalty.
See: KL and the Gibbs variational principle
