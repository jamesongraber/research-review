---
title: The Gaussian distribution
tags: [probability, distributions, gaussian, heat-kernel, stein-lemma, conditioning]
created: 2026-10-24
related: [heavy-tailed-and-stable-laws, exponential-families-and-maximum-entropy, generating-functions-and-characteristic-functions, laws-of-large-numbers-and-clt, brownian-motion, ornstein-uhlenbeck-and-gaussian-processes, kalman-filter, score-based-diffusion]
source: "Probability review section (2026-10)"
---

## Article

The Gaussian is three things at once: the universal limit of sums ([CLT](#/note/laws-of-large-numbers-and-clt)), the only finite-variance stable law, and the heat kernel. Its algebra (affine images, conditioning by Schur complements) underlies the Kalman filter, GP regression and every linear-quadratic model.

### Basic facts

| | $N(\mu,\sigma^2)$ | $N_d(\mu,\Sigma)$ |
|---|---|---|
| density | $\dfrac{1}{\sqrt{2\pi}\,\sigma}e^{-(x-\mu)^2/2\sigma^2}$ | $\dfrac{e^{-\frac12(x-\mu)^\top\Sigma^{-1}(x-\mu)}}{(2\pi)^{d/2}(\det\Sigma)^{1/2}}$ if $\Sigma\succ0$ |
| mean, covariance | $\mu$, $\sigma^2$ | $\mu$, $\Sigma$ |
| mgf | $e^{\mu s+\sigma^2s^2/2}$ | $e^{\langle s,\mu\rangle + \frac12 s^\top\Sigma s}$ |
| cf | $e^{i\mu t-\sigma^2t^2/2}$ | $e^{i\langle t,\mu\rangle - \frac12 t^\top\Sigma t}$ |
| cumulants | $\kappa_1 = \mu$, $\kappa_2 = \sigma^2$, $\kappa_n = 0$ for $n\ge3$ | |
| arises as | CLT limit; heat kernel; max entropy at fixed variance | |

The characteristic function defines $N_d(\mu,\Sigma)$ for every $\Sigma\succeq0$. A singular $\Sigma$ gives a law supported on $\mu+\operatorname{range}\Sigma$, with no density. For $Z\sim N(0,1)$, $\mathbb EZ^{2k} = (2k-1)!! = \frac{(2k)!}{2^kk!}$ (so $1, 3, 15, 105$), and the odd moments vanish. **Isserlis/Wick**: for a centred Gaussian vector, $\mathbb E[X_1X_2X_3X_4] = \Sigma_{12}\Sigma_{34}+\Sigma_{13}\Sigma_{24}+\Sigma_{14}\Sigma_{23}$, a sum over pairings. **Mills ratio**: for $x>0$, with $\varphi$ the standard density,
$$
\frac{x}{1+x^2}\,\varphi(x)\ \le\ \mathbb P(Z>x)\ \le\ \frac{\varphi(x)}{x}.
$$

### What "jointly Gaussian" means

$X\in\mathbb R^d$ is Gaussian iff $\langle a,X\rangle$ is a (possibly degenerate) normal variable for every $a$ (Cramér–Wold). Equivalently, $X = \mu + AZ$ with $Z$ standard and $AA^\top = \Sigma$. Then affine images are Gaussian: $BX+c\sim N(B\mu+c, B\Sigma B^\top)$.

For **jointly** Gaussian vectors, uncorrelated means independent. Marginal Gaussianity is not enough. Take $X\sim N(0,1)$, an independent fair sign $\varepsilon$, and $Y = \varepsilon X$. Then $Y\sim N(0,1)$ and $\operatorname{Cov}(X,Y) = 0$, but $\lvert Y\rvert = \lvert X\rvert$, and $X+Y$ has an atom at $0$ of mass $1/2$, so $(X,Y)$ is not Gaussian.

### Conditioning: the Schur complement

Partition $X = (X_1,X_2)$, with mean $(\mu_1, \mu_2)$, covariance blocks $\Sigma_{ij}$, and $\Sigma_{22}\succ0$. Then
$$
X_1\mid X_2 = x_2\ \sim\ N\big(\mu_1 + \Sigma_{12}\Sigma_{22}^{-1}(x_2-\mu_2),\ \ \Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\big).
$$
Proof: $W = X_1 - \Sigma_{12}\Sigma_{22}^{-1}X_2$ is uncorrelated with $X_2$, hence independent of it, and $X_1 = W + \Sigma_{12}\Sigma_{22}^{-1}X_2$.

Consequences:
- The conditional mean is **affine** in $x_2$. The best $L^2$ predictor is linear regression.
- The conditional covariance **does not depend on $x_2$**. It is the Schur complement $\Sigma/\Sigma_{22} = (Q_{11})^{-1}$, where $Q = \Sigma^{-1}$ is the precision matrix.
- Hence $Q_{ij} = 0$ iff $X_i\perp X_j$ given all the other coordinates. This is the basis of Gaussian graphical models: sparse precision means sparse conditional dependence.

(The identities $\Sigma/\Sigma_{22} = Q_{11}^{-1}$ and $\Sigma_{12}\Sigma_{22}^{-1} = -Q_{11}^{-1}Q_{12}$ were checked numerically.) Each step of the [Kalman filter](#/note/kalman-filter) and each [GP regression](#/note/ornstein-uhlenbeck-and-gaussian-processes/gp-regression) posterior is this formula.

### Stability and characterizations

- Independent Gaussians add: $aZ_1+bZ_2\overset d=\sqrt{a^2+b^2}\,Z$. This is stability with index $2$ ([stable laws](#/note/heavy-tailed-and-stable-laws/stable-laws)).
- **Cramér's decomposition theorem**: if $X$ and $Y$ are independent and $X+Y$ is Gaussian, then $X$ and $Y$ are Gaussian.
- **Maxwell**: if $X\in\mathbb R^d$ ($d\ge2$) has independent coordinates and a rotation-invariant law, its coordinates are centred Gaussians with a common variance.
- **Maximum entropy**: among densities on $\mathbb R^d$ with covariance $\Sigma$, $N(\cdot,\Sigma)$ uniquely maximizes the differential entropy, $\frac12\log\big((2\pi e)^d\det\Sigma\big)$ ([max entropy](#/note/exponential-families-and-maximum-entropy/maximum-entropy)).

### Stein's lemma

For $Z\sim N(0,1)$ and every absolutely continuous $f$ with $\mathbb E\lvert f'(Z)\rvert<\infty$,
$$
\mathbb E[Zf(Z)] = \mathbb E[f'(Z)].
$$
This is integration by parts with $\varphi'(x) = -x\varphi(x)$. **Conversely**, if $\mathbb E[Wf(W)] = \mathbb E f'(W)$ for all bounded $C^1$ functions $f$ with bounded derivative, then $W\sim N(0,1)$. Taking $f(x) = x^{n}$ gives the moment recursion $\mathbb EZ^{n+1} = n\,\mathbb EZ^{n-1}$. In the multivariate form, $\mathbb E[(X-\mu)f(X)] = \Sigma\,\mathbb E\nabla f(X)$.

In operator language, the Ornstein–Uhlenbeck generator $Lf = f''-xf'$ satisfies $\mathbb E[g\,Lf] = -\mathbb E[f'g']$ under $N(0,1)$. Stein's method of normal approximation bounds $\lvert\mathbb E h(W) - \mathbb E h(Z)\rvert$ through the solution of the Stein equation $f' - xf = h - \mathbb Eh(Z)$.

### The heat kernel

$p_t(x) = (2\pi t)^{-d/2}e^{-\lvert x\rvert^2/2t}$ is the density of $N(0,tI)$ and the transition density of [Brownian motion](#/note/brownian-motion/the-heat-kernel-and-the-generator). It solves $\partial_tp = \tfrac12\Delta p$, with $p_t\to\delta_0$ as $t\downarrow0$. For bounded continuous $f$,
$$
u(t,x) = \mathbb E f(x+B_t) = (p_t*f)(x)\quad\text{solves}\quad \partial_tu = \tfrac12\Delta u,\ u(0,\cdot) = f.
$$
The semigroup property $p_t*p_s = p_{t+s}$ is the additivity of variances. On the Fourier side it is $e^{-t\lvert\xi\rvert^2/2}$, the characteristic function.

**Conventions**: the analysts' $\partial_tu = \Delta u$ has kernel $N(0,2tI)$, and $\partial_tu = \frac12\sum a_{ij}\partial_{ij}u$ with constant $A\succ0$ has kernel $N(0,tA)$.

**Heat flow in the covariance.** For $X$ independent of $Y\sim N(0,A)$ and smooth bounded $f$,
$$
\frac{d}{dt}\,\mathbb E f(X+\sqrt t\,Y) = \tfrac12\,\mathbb E\operatorname{tr}\big(A\nabla^2f(X+\sqrt tY)\big).
$$
Linear SDEs with Gaussian initial data stay Gaussian, which is why linear-quadratic control and MFG problems have Gaussian solutions.

### Applications

- **Statistics.** Least squares is the MLE under Gaussian noise. The $\chi^2$, $t$ and $F$ laws come from Gaussian samples.
- **Filtering and regression.** Kalman filtering and GP regression are repeated Schur complements.
- **Diffusion models.** Noising convolves with a Gaussian (heat kernel or OU). **Tweedie's formula**: if $Y = X+\sigma Z$ with $Z$ independent of $X$, then $\mathbb E[X\mid Y=y] = y + \sigma^2\nabla\log p_Y(y)$, by differentiating $p_Y = p_X*\varphi_\sigma$ under the integral. Denoising and score estimation are therefore the same problem ([score-based diffusion](#/note/score-based-diffusion)).
- **Finance.** Log-returns are modelled as Gaussian in Black–Scholes. Real returns have heavier tails ([heavy tails](#/note/heavy-tailed-and-stable-laws)).

## Cards

Q: $X = (X_1,X_2)$ jointly Gaussian with $\Sigma_{22}\succ0$. What is the law of $X_1$ given $X_2 = x_2$?
A: $N\big(\mu_1+\Sigma_{12}\Sigma_{22}^{-1}(x_2-\mu_2),\ \Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\big)$.
See: Conditioning: the Schur complement

Q: Why does the Gaussian conditional covariance not depend on the observed value $x_2$?
A: $W = X_1-\Sigma_{12}\Sigma_{22}^{-1}X_2$ is uncorrelated with $X_2$, hence independent of it. Conditioning only shifts the mean, and the covariance is that of $W$, the Schur complement $= Q_{11}^{-1}$.
See: Conditioning: the Schur complement

Q: For a Gaussian vector with precision matrix $Q = \Sigma^{-1}$, what does $Q_{ij} = 0$ mean?
A: $X_i$ and $X_j$ are conditionally independent given all the other coordinates. (A zero $\Sigma_{ij}$ means marginal independence instead.)
See: Conditioning: the Schur complement

Q: Give two uncorrelated $N(0,1)$ variables that are not independent.
A: $X$ and $Y = \varepsilon X$ with an independent fair sign $\varepsilon$. $\lvert Y\rvert = \lvert X\rvert$, and $(X,Y)$ is not jointly Gaussian ($X+Y$ has an atom at $0$).
See: What "jointly Gaussian" means

Q: State Stein's lemma for $Z\sim N(0,1)$.
A: $\mathbb E[Zf(Z)] = \mathbb E f'(Z)$ for absolutely continuous $f$ with $\mathbb E\lvert f'(Z)\rvert<\infty$. Conversely, this identity characterizes $N(0,1)$.
See: Stein's lemma

Q: $\mathbb E Z^{2k}$ for $Z\sim N(0,1)$?
A: $(2k-1)!! = (2k)!/(2^kk!)$, which gives $1, 3, 15, 105$. It follows from Stein: $\mathbb EZ^{n+1} = n\,\mathbb EZ^{n-1}$.
See: Basic facts

Q: The heat equation $\partial_tu = \Delta u$ (analysts' convention): its kernel is the density of which Gaussian?
A: $N(0, 2tI)$. With the probabilists' $\frac12\Delta$ it is $N(0,tI)$, the law of $B_t$.
See: The heat kernel

Q: Two-sided Mills-ratio bounds for $\mathbb P(Z>x)$, $x>0$?
A: $\frac{x}{1+x^2}\varphi(x)\le\mathbb P(Z>x)\le\varphi(x)/x$. So $\mathbb P(Z>x)\sim\varphi(x)/x$ as $x\to\infty$.
See: Basic facts

Q: What is Tweedie's formula, and why does it link denoising to the score?
A: For $Y = X+\sigma Z$, $\mathbb E[X\mid Y=y] = y+\sigma^2\nabla\log p_Y(y)$. So the optimal denoiser and the score of the noised law determine each other.
See: Applications

Q: What does Cramér's decomposition theorem say?
A: If $X$ and $Y$ are independent and $X+Y$ is Gaussian, then both $X$ and $Y$ are Gaussian.
See: Stability and characterizations

## Quiz

Q: $(X,Y)$ is centred bivariate normal with $\operatorname{Var}X = 4$, $\operatorname{Var}Y = 1$ and $\operatorname{Cov}(X,Y) = 1$. The law of $X$ given $Y=y$ is…
- [x] $N(y, 3)$
- [ ] $N(y/4, 3)$
- [ ] $N(y/4, 3/4)$
- [ ] $N(y, 4)$
E: Mean $\Sigma_{XY}\Sigma_{YY}^{-1}y = y$, variance $4 - 1^2/1 = 3$. The coefficient $1/4$ and the variance $3/4$ belong to the reverse regression of $Y$ on $X$. Variance $4$ forgets that conditioning reduces variance.
See: Conditioning: the Schur complement

Q: $X\sim N(0,1)$, $\varepsilon = \pm1$ is an independent fair sign, and $Y = \varepsilon X$. Which is true?
- [x] $Y\sim N(0,1)$ and $\operatorname{Cov}(X,Y) = 0$, but $X$ and $Y$ are not independent
- [ ] $X$ and $Y$ are independent, since they are uncorrelated Gaussians
- [ ] $(X,Y)$ is jointly Gaussian with identity covariance
- [ ] $Y$ is not Gaussian
E: "Uncorrelated ⇒ independent" needs joint Gaussianity, and $X+Y$ has an atom at $0$, so $(X,Y)$ is not jointly Gaussian.
See: What "jointly Gaussian" means

Q: The fundamental solution of $\partial_tu = \Delta u$ on $\mathbb R^d$ at time $t$ is the density of…
- [x] $N(0,2tI)$
- [ ] $N(0,tI)$
- [ ] $N(0,\tfrac t2 I)$
- [ ] $N(0,4tI)$
E: $\partial_t p = \frac12\Delta p$ for $N(0,tI)$, so doubling the diffusion coefficient doubles the variance.
See: The heat kernel

Q: $\mathbb E Z^6$ for $Z\sim N(0,1)$ is…
- [x] $15$
- [ ] $6$
- [ ] $5$
- [ ] $105$
E: $(6-1)!! = 5\cdot3\cdot1 = 15$. $105 = 7!!$ is $\mathbb EZ^8$.
See: Basic facts
