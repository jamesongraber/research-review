---
title: Laws of large numbers and the central limit theorem
tags: [probability, limit-theorems, law-of-large-numbers, central-limit-theorem, convergence-of-random-variables]
created: 2026-10-24
related: [concentration-inequalities, large-deviations-cramer-sanov, generating-functions-and-characteristic-functions, heavy-tailed-and-stable-laws, gaussian-distribution, random-walks-on-lattices-and-graphs, brownian-motion, adaptive-learning-e-stability]
source: "Probability review section (2026-10)"
---

## Article

Let $X_1, X_2, \dots$ be random variables, $S_n = X_1 + \dots + X_n$ and $\bar X_n = S_n/n$. Three scales of question: does $\bar X_n$ converge (law of large numbers, scale $n$), what are its fluctuations (CLT, scale $\sqrt n$), and how unlikely are deviations of order one ([large deviations](#/note/large-deviations-cramer-sanov)) or of a given size at finite $n$ ([concentration](#/note/concentration-inequalities)).

### Modes of convergence

For random variables on one probability space:

- **almost surely**: $P(Y_n \to Y) = 1$;
- **in probability**: $P(|Y_n - Y| > \varepsilon) \to 0$ for every $\varepsilon > 0$;
- **in $L^p$**: $E|Y_n - Y|^p \to 0$;
- **in distribution** (weakly; the variables may live on different spaces): $E f(Y_n) \to E f(Y)$ for all bounded continuous $f$, equivalently $F_{Y_n}(x) \to F_Y(x)$ at every continuity point of $F_Y$.

Implications: a.s. $\Rightarrow$ in probability $\Rightarrow$ in distribution, and $L^p \Rightarrow$ in probability. None of the converses holds in general, with these repairs:

- in probability $\Rightarrow$ a.s. **along a subsequence** (Borel–Cantelli). The "typewriter" indicators $1_{[k2^{-j},(k+1)2^{-j}]}$ on $[0,1]$ converge in probability and in $L^1$ to $0$ but at no point.
- in distribution $\Rightarrow$ in probability **if the limit is a constant**.
- in probability $\Rightarrow$ in $L^1$ **iff** $(Y_n)$ is uniformly integrable (Vitali).

Two workhorses: the **continuous mapping theorem** ($Y_n \Rightarrow Y$ and $g$ continuous give $g(Y_n) \Rightarrow g(Y)$) and **Slutsky's lemma** ($Y_n \Rightarrow Y$ and $Z_n \to c$ in probability give $Y_n + Z_n \Rightarrow Y + c$ and $Z_nY_n \Rightarrow cY$).

### Laws of large numbers

**Weak LLN, $L^2$ version.** If the $X_i$ are uncorrelated with mean $\mu$ and $\operatorname{Var} X_i \le C$, then $\operatorname{Var}\bar X_n \le C/n$, so $\bar X_n \to \mu$ in $L^2$ and in probability (Chebyshev).

**Strong LLN (Kolmogorov; Etemadi's version needs only pairwise independence).** If the $X_i$ are i.i.d. with $E|X_1| < \infty$, then $\bar X_n \to EX_1$ almost surely. The moment condition is **necessary**: if $E|X_1| = \infty$ then $\limsup |S_n|/n = \infty$ a.s.

The standard counterexample is Cauchy: if $X_i$ are i.i.d. standard Cauchy, $\bar X_n$ is again standard Cauchy for every $n$ (its characteristic function is $e^{-|t|}$, and $(e^{-|t|/n})^n = e^{-|t|}$). Averaging does nothing. This is the $\alpha = 1$ case of the [stable laws](#/note/heavy-tailed-and-stable-laws).

### The central limit theorem

**Lindeberg–Feller.** For each $n$ let $X_{n,1},\dots,X_{n,k_n}$ be independent with $EX_{n,i} = 0$ and $\sum_i E X_{n,i}^2 = 1$. If the **Lindeberg condition**
$$
\sum_{i=1}^{k_n} E\big[X_{n,i}^2;\ |X_{n,i}| > \varepsilon\big] \longrightarrow 0 \quad\text{for every } \varepsilon > 0
$$
holds, then $\sum_i X_{n,i} \Rightarrow N(0,1)$. Conversely (Feller), if $\max_i E X_{n,i}^2 \to 0$ and the sum converges to $N(0,1)$, the Lindeberg condition holds. It says that no single summand carries a non-negligible share of the variance. Lyapunov's condition $\sum_i E|X_{n,i}|^{2+\delta} \to 0$ for some $\delta > 0$ implies it.

The i.i.d. case: if $EX_1 = \mu$ and $0 < \sigma^2 = \operatorname{Var}X_1 < \infty$, then $\sqrt n(\bar X_n - \mu)/\sigma \Rightarrow N(0,1)$. Finite variance is exactly what is needed for $\sqrt n$ scaling: for i.i.d. summands, if $S_n/\sqrt n$ converges in distribution then $EX_1^2 < \infty$. With infinite variance the possible limits are stable laws under other normalizations, e.g. still Gaussian but at scale $\sqrt{n\log n}$ for tails $P(|X| > x) \sim x^{-2}$, and non-Gaussian $\alpha$-stable for heavier tails.

**Multivariate CLT.** If $X_i \in \mathbb R^d$ are i.i.d. with mean $\mu$ and covariance $\Sigma$, then $\sqrt n(\bar X_n - \mu) \Rightarrow N(0,\Sigma)$. The proof reduces to $d = 1$ by the **Cramér–Wold device**: $Y_n \Rightarrow Y$ in $\mathbb R^d$ iff $\langle a, Y_n\rangle \Rightarrow \langle a, Y\rangle$ for every $a$.

### The CLT as a heat-semigroup limit

Here is the PDE reading. Let $X$ have mean $0$, variance $\sigma^2$, and set $P_n f(x) = E f(x + X/\sqrt n)$. For $f \in C^3_b$, Taylor expansion gives
$$
P_n f = f + \frac1n\cdot\frac{\sigma^2}{2}f'' + O(n^{-3/2}),
$$
and $E f(x + S_n/\sqrt n) = P_n^n f(x)$. So the CLT says $(I + \tfrac1n A + o(\tfrac1n))^n \to e^{A}$ with $A = \tfrac{\sigma^2}{2}\partial_x^2$: $n$ small random steps compose into one step of the heat semigroup. Lindeberg's proof makes this quantitative: swap the summands one at a time for Gaussians of the same variance, which costs $O(\|f'''\|_\infty E|X_i|^3)$ per swap. Equivalently, compare with the solution $u(t,x) = E f(x + \sqrt{t}\,\sigma Z)$ of $u_t = \tfrac{\sigma^2}{2}u_{xx}$ along the walk. The functional version (Donsker) is in [random walks](#/note/random-walks-on-lattices-and-graphs).

### Berry–Esseen

If the $X_i$ are i.i.d. with $\sigma^2 = \operatorname{Var}X_1 > 0$ and $\rho = E|X_1 - \mu|^3 < \infty$, then
$$
\sup_x \Big|P\Big(\frac{S_n - n\mu}{\sigma\sqrt n} \le x\Big) - \Phi(x)\Big| \le \frac{C\rho}{\sigma^3\sqrt n}
$$
with an absolute constant $C$ (the best known value is below $0.48$; unverified). The rate $n^{-1/2}$ cannot be improved in general: for fair $\pm1$ steps, $S_n$ lives on a lattice and its distribution function jumps by $P(S_n = 0) \sim \sqrt{2/(\pi n)}$ at $0$ for even $n$.

### The delta method

If $\sqrt n(T_n - \theta) \Rightarrow N(0,\sigma^2)$ and $g$ is differentiable at $\theta$, then
$$
\sqrt n\big(g(T_n) - g(\theta)\big) \Rightarrow N\big(0,\ g'(\theta)^2\sigma^2\big).
$$
Proof: $g(T_n) - g(\theta) = g'(\theta)(T_n - \theta) + o_P(n^{-1/2})$, then Slutsky. In $\mathbb R^d$ the variance is $\nabla g^\top\Sigma\nabla g$. If $g'(\theta) = 0$ the first-order limit is degenerate and one goes to second order: if $g''(\theta)$ exists, $n\big(g(T_n) - g(\theta)\big) \Rightarrow \tfrac12 g''(\theta)\sigma^2\chi^2_1$. Example: with mean-zero data, $n\bar X_n^2 \Rightarrow \sigma^2\chi^2_1$ (checked by simulation).

### Applications

- **Monte Carlo.** The error of an $n$-sample average is $\sigma/\sqrt n$ in any dimension. The CLT gives the confidence interval $\bar X_n \pm 1.96\,\hat\sigma/\sqrt n$, where $\hat\sigma$ is consistent, by Slutsky.
- **Statistics.** Under regularity conditions the MLE satisfies $\sqrt n(\hat\theta_n - \theta) \Rightarrow N(0, I(\theta)^{-1})$, a CLT for the score combined with a delta-method argument.
- **Learning.** The $t^{-1/2}$ floor on the convergence of $1/t$-gain learning in [adaptive learning](#/note/adaptive-learning-e-stability) is the CLT for the averaged shocks.

## Cards

Q: Does convergence in probability imply almost sure convergence?
A: No, only along a subsequence (Borel–Cantelli). The "typewriter" sequence of indicators of dyadic intervals sweeping $[0,1]$ tends to $0$ in probability and in $L^1$ but converges at no point.
See: Modes of convergence

Q: When does convergence in distribution imply convergence in probability?
A: When the limit is a constant $c$. Then $P(|Y_n - c| > \varepsilon) \to 0$ follows from weak convergence, since $c \pm \varepsilon$ are continuity points.
See: Modes of convergence

Q: What extra condition upgrades convergence in probability to convergence in $L^1$?
A: Uniform integrability of $(Y_n)$. It is necessary and sufficient (Vitali's theorem).
See: Modes of convergence

Q: State the strong law of large numbers with its sharp hypothesis.
A: If the $X_i$ are i.i.d. with $E|X_1| < \infty$, then $\bar X_n \to EX_1$ a.s. If $E|X_1| = \infty$, then $\limsup|S_n|/n = \infty$ a.s., so integrability is necessary.
See: Laws of large numbers

Q: Why does the sample mean of i.i.d. Cauchy variables not converge?
A: $\bar X_n$ is again standard Cauchy for every $n$: the characteristic function is $e^{-|t|}$ and $(e^{-|t|/n})^n = e^{-|t|}$. The SLLN fails because $E|X_1| = \infty$.
See: Laws of large numbers

Q: State the Lindeberg condition for a triangular array with $\sum_i EX_{n,i}^2 = 1$.
A: $\sum_i E[X_{n,i}^2;\ |X_{n,i}| > \varepsilon] \to 0$ for every $\varepsilon > 0$: no single summand carries a non-negligible share of the variance. It implies $\sum_i X_{n,i} \Rightarrow N(0,1)$.
See: The central limit theorem

Q: What is the heat-equation reading of the CLT?
A: With $P_nf(x) = Ef(x + X/\sqrt n)$ one has $P_n = I + \frac1n\frac{\sigma^2}{2}\partial_x^2 + O(n^{-3/2})$ on $C^3_b$, and $Ef(x + S_n/\sqrt n) = P_n^nf(x) \to e^{\frac{\sigma^2}{2}\partial_x^2}f(x)$, the heat semigroup at time $1$. Lindeberg's swapping proof quantifies this.
See: The CLT as a heat-semigroup limit

Q: State the Berry–Esseen bound.
A: For i.i.d. summands with variance $\sigma^2$ and third absolute central moment $\rho < \infty$: $\sup_x|F_n(x) - \Phi(x)| \le C\rho/(\sigma^3\sqrt n)$ for the standardized sum, with an absolute constant $C$.
See: Berry–Esseen

Q: Why can the $n^{-1/2}$ rate in Berry–Esseen not be improved?
A: Lattice laws: for fair $\pm1$ steps the distribution function of $S_n$ jumps by $P(S_n = 0) \sim \sqrt{2/(\pi n)}$ at $0$ for even $n$, while $\Phi$ is continuous.
See: Berry–Esseen

Q: Delta method: if $\sqrt n(T_n - \theta) \Rightarrow N(0,\sigma^2)$, what is the limit law of $\sqrt n(g(T_n) - g(\theta))$?
A: $N(0, g'(\theta)^2\sigma^2)$, assuming $g$ is differentiable at $\theta$. If $g'(\theta) = 0$, use second order: $n(g(T_n) - g(\theta)) \Rightarrow \tfrac12 g''(\theta)\sigma^2\chi^2_1$.
See: The delta method

Q: How does the multivariate CLT reduce to the scalar one?
A: By the Cramér–Wold device: $Y_n \Rightarrow Y$ in $\mathbb R^d$ iff $\langle a, Y_n\rangle \Rightarrow \langle a, Y\rangle$ for all $a \in \mathbb R^d$ (characteristic functions along lines determine the law).
See: The central limit theorem

## Quiz

Q: $X_i$ i.i.d. with mean $0$ and variance $\sigma^2$. What is the limit law of $n\bar X_n^2$?
- [x] $\sigma^2\chi^2_1$
- [ ] $N(0, 4\sigma^4)$
- [ ] $\delta_0$
- [ ] $\tfrac12\sigma^2\chi^2_1$
E: $g(x) = x^2$ has $g'(0) = 0$, so the first-order delta method gives the degenerate limit at scale $\sqrt n$. At scale $n$: $n\bar X_n^2 = (\sqrt n\bar X_n)^2 \Rightarrow (\sigma Z)^2$ by continuous mapping, which is $\tfrac12 g''(0)\sigma^2\chi^2_1$ with $g'' = 2$.
See: The delta method

Q: Which implication between modes of convergence holds without further hypotheses?
- [x] in $L^p$ $\Rightarrow$ in probability
- [ ] in probability $\Rightarrow$ almost surely
- [ ] in distribution $\Rightarrow$ in probability
- [ ] almost surely $\Rightarrow$ in $L^1$
E: Markov's inequality gives $P(|Y_n - Y| > \varepsilon) \le E|Y_n - Y|^p/\varepsilon^p$. The others need a subsequence, a constant limit, or uniform integrability.
See: Modes of convergence

Q: For i.i.d. summands with finite third moment, the Kolmogorov distance between the standardized sum and $N(0,1)$ is in general of order…
- [x] $n^{-1/2}$
- [ ] $n^{-1}$
- [ ] $e^{-cn}$
- [ ] $(\log n)/n$
E: Berry–Esseen gives $O(n^{-1/2})$, and lattice laws show it is attained. Faster rates (Edgeworth expansions) need extra hypotheses such as a non-lattice law and more moments.
See: Berry–Esseen

Q: The i.i.d. variables $X_i$ have $E|X_1| < \infty$ but $EX_1^2 = \infty$. Which is true?
- [x] $\bar X_n \to EX_1$ a.s., but $\sqrt n(\bar X_n - EX_1)$ has no Gaussian limit
- [ ] neither the LLN nor the CLT holds
- [ ] both the SLLN and the CLT with $\sqrt n$ scaling hold
- [ ] only the weak LLN holds
E: The SLLN needs only $E|X_1| < \infty$. Convergence of $S_n/\sqrt n$ in distribution forces $EX_1^2 < \infty$. With infinite variance a limit needs another normalization: $\sqrt{n\log n}$ (still Gaussian) for tails $\sim x^{-2}$, or a non-Gaussian stable law for heavier tails.
See: Laws of large numbers
