---
title: Concentration inequalities
tags: [probability, concentration-of-measure, chernoff-bound, hoeffding, log-sobolev, sub-gaussian]
created: 2026-10-24
related: [laws-of-large-numbers-and-clt, large-deviations-cramer-sanov, functional-inequalities-and-convergence-to-equilibrium, martingales-and-optional-stopping, gaussian-distribution, ornstein-uhlenbeck-and-gaussian-processes, polyak-lojasiewicz-inequality]
source: "Probability review section (2026-10)"
---

## Article

The CLT describes $\bar X_n$ at scale $n^{-1/2}$ asymptotically. Concentration inequalities give **non-asymptotic** tail bounds, $P(|f(X) - Ef(X)| \ge t) \le 2e^{-ct^2}$ for every $n$ and $t$, often with no dependence on the dimension. Almost all of them come from one move: bound the Laplace transform, then apply Markov.

### Markov, Chebyshev, Chernoff

- **Markov.** If $Y \ge 0$ and $a > 0$, then $P(Y \ge a) \le EY/a$.
- **Chebyshev.** $P(|X - EX| \ge t) \le \operatorname{Var}X/t^2$ (Markov applied to $(X - EX)^2$).
- **Chernoff.** For every $\lambda \ge 0$, $P(X - EX \ge t) \le e^{-\lambda t}E e^{\lambda(X - EX)}$. Optimizing over $\lambda$,
$$
P(X - EX \ge t) \le \exp\big(-\psi^*(t)\big), \qquad \psi(\lambda) = \log E e^{\lambda(X - EX)},\quad \psi^*(t) = \sup_{\lambda\ge0}\big(\lambda t - \psi(\lambda)\big).
$$
For a sum of $n$ i.i.d. copies, $\psi_{S_n} = n\psi$, so $P(\bar X_n - \mu \ge t) \le e^{-n\psi^*(t)}$. This has the exact exponential rate given by [Cramér's theorem](#/note/large-deviations-cramer-sanov). Only the polynomial prefactor is lost.

A centred variable is **sub-Gaussian with variance proxy $\sigma^2$** if $\psi(\lambda) \le \lambda^2\sigma^2/2$ for all $\lambda \in \mathbb R$. Chernoff then gives $P(X - EX \ge t) \le e^{-t^2/(2\sigma^2)}$. Variance proxies add over independent summands, because log-mgfs do.

### Hoeffding

**Hoeffding's lemma.** If $a \le X \le b$ a.s., then $\log Ee^{\lambda(X - EX)} \le \lambda^2(b-a)^2/8$. So a bounded variable is sub-Gaussian with proxy $(b-a)^2/4$. Proof sketch: $\psi''(\lambda)$ is the variance of $X$ under the tilted law $\propto e^{\lambda X}dP$, which is supported in $[a,b]$, so $\psi'' \le (b-a)^2/4$. Then use Taylor with $\psi(0) = \psi'(0) = 0$.

**Hoeffding's inequality.** If $X_1,\dots,X_n$ are independent with $a_i \le X_i \le b_i$, then for $t > 0$
$$
P\big(S_n - ES_n \ge t\big) \le \exp\Big(-\frac{2t^2}{\sum_i (b_i - a_i)^2}\Big).
$$
For $[0,1]$-valued variables, $P(\bar X_n - \mu \ge t) \le e^{-2nt^2}$.

**Example (learning theory).** For a finite class $\mathcal H$ of predictors with losses in $[0,1]$, Hoeffding and a union bound give, with probability at least $1-\delta$, $|\hat R(h) - R(h)| \le \sqrt{\log(2|\mathcal H|/\delta)/(2n)}$ simultaneously for all $h \in \mathcal H$. The dependence on the class size is only logarithmic.

### Bernstein

Hoeffding ignores the variance. If the $X_i$ are independent, $EX_i = 0$, $|X_i| \le M$ and $\sum_i EX_i^2 = v$, then
$$
P(S_n \ge t) \le \exp\Big(-\frac{t^2}{2(v + Mt/3)}\Big).
$$
There are two regimes. For $t \ll v/M$ the bound is Gaussian, $e^{-t^2/(2v)}$, with the true variance. For $t \gg v/M$ it is exponential, $e^{-3t/(2M)}$, the Poisson-like tail of a sum dominated by a few large terms. This matters for rare events. For $n = 1000$ Bernoulli$(0.01)$ variables, $P(S_n \ge 30)$ (mean $10$) is about $2\times10^{-7}$. Bernstein gives $6\times10^{-6}$, while Hoeffding gives only $0.45$, because it sees the range $[0,1]$ and not the variance $0.0099$.

### Bounded differences (McDiarmid)

Let $X_1,\dots,X_n$ be independent and let $f$ satisfy $|f(x) - f(x')| \le c_i$ whenever $x, x'$ differ only in coordinate $i$. Then
$$
P\big(f(X) - Ef(X) \ge t\big) \le \exp\Big(-\frac{2t^2}{\sum_i c_i^2}\Big).
$$
Proof: the Doob martingale $M_k = E[f(X)\mid X_1,\dots,X_k]$ has increments confined to an interval of length $c_k$ given the past, and the Azuma–Hoeffding argument (Hoeffding's lemma applied conditionally, step by step) gives the bound. Example: the number of empty bins after throwing $n$ balls into $n$ bins has $c_i = 1$, so it fluctuates by $O(\sqrt n)$ around its mean $\approx n/e$. The function $f$ can be anything with bounded influence, not just a sum.

### Gaussian concentration

If $X \sim N(0, I_d)$ and $f:\mathbb R^d \to \mathbb R$ is $L$-Lipschitz, then
$$
P\big(f(X) - Ef(X) \ge t\big) \le e^{-t^2/(2L^2)} \qquad (t > 0),
$$
**with no dependence on $d$**. Examples: $|X|$ concentrates around $\sqrt d$ with $O(1)$ fluctuations, and so does the operator norm of a Gaussian matrix around its mean. The Hoeffding-type results are coordinate-wise. This one is geometric: it holds for any Lipschitz function of the whole vector.

### Herbst: log-Sobolev implies Gaussian concentration

Say $\mu$ on $\mathbb R^d$ satisfies a **log-Sobolev inequality with constant $C$** if
$$
\operatorname{Ent}_\mu(g^2) := \int g^2\log\frac{g^2}{\int g^2d\mu}\,d\mu \le 2C\int|\nabla g|^2d\mu
$$
for smooth $g$. The standard Gaussian satisfies it with $C = 1$ (Gross). Conventions for the constant differ by factors of $2$ between sources. This note uses the one in which the Gaussian has $C = 1$. The inequality itself, and its role in convergence to equilibrium, is in [functional inequalities](#/note/functional-inequalities-and-convergence-to-equilibrium).

**Herbst's argument.** Let $F$ be $L$-Lipschitz, $H(\lambda) = Ee^{\lambda F}$, and apply LSI to $g = e^{\lambda F/2}$. Then $\operatorname{Ent}(e^{\lambda F}) = \lambda H' - H\log H$ and $|\nabla g|^2 \le \tfrac{\lambda^2L^2}{4}e^{\lambda F}$, so
$$
\lambda H'(\lambda) - H\log H \le \tfrac{C\lambda^2L^2}{2}H \iff \frac{d}{d\lambda}\Big(\frac{\log H(\lambda)}{\lambda}\Big) \le \frac{CL^2}{2}.
$$
Since $\log H(\lambda)/\lambda \to EF$ as $\lambda \to 0$, integrating gives $\log Ee^{\lambda(F - EF)} \le C\lambda^2L^2/2$. So $F$ is sub-Gaussian with proxy $CL^2$, and $P(F - EF \ge t) \le e^{-t^2/(2CL^2)}$. With $C = 1$ this is Gaussian concentration. The proof is an ODE inequality for the Laplace transform.

Consequences for the PDE reader:

- **Bakry–Émery.** If $\mu = e^{-V}dx$ with $\nabla^2V \ge \rho I$, $\rho > 0$, then $\mu$ satisfies LSI with $C = 1/\rho$, so Lipschitz functions concentrate like a Gaussian of variance $L^2/\rho$. Log-concave measures concentrate.
- **Tensorization.** LSI constants do not grow under products: $\mu^{\otimes n}$ has the same $C$ as $\mu$. This is the source of dimension-free bounds.
- **Poincaré is weaker.** A Poincaré inequality $\operatorname{Var}_\mu g \le C_P\int|\nabla g|^2d\mu$ gives only **exponential** concentration, $P(F - EF \ge t) \le Ke^{-ct/(L\sqrt{C_P})}$ (Gromov–Milman). The two-sided exponential law satisfies Poincaré but not LSI, and its tails really are exponential.
- **Transport.** LSI implies Talagrand's inequality $W_2(\nu,\mu)^2 \le 2C\,H(\nu\mid\mu)$ (Otto–Villani), and a $W_1$ transport inequality is equivalent to sub-Gaussian concentration of all Lipschitz functions (Bobkov–Götze). The same functional inequalities give exponential convergence of the Fokker–Planck flow, and in optimization they become the [PL inequality](#/note/polyak-lojasiewicz-inequality).

## Cards

Q: State the Chernoff bound for $P(X - EX \ge t)$.
A: $P(X - EX \ge t) \le \inf_{\lambda\ge0}e^{-\lambda t}Ee^{\lambda(X - EX)} = e^{-\psi^*(t)}$, where $\psi$ is the centred log-mgf and $\psi^*$ its Legendre transform. It is Markov's inequality applied to $e^{\lambda(X - EX)}$.
See: Markov, Chebyshev, Chernoff

Q: Hoeffding's lemma: what bound on the log-mgf holds for $a \le X \le b$?
A: $\log Ee^{\lambda(X - EX)} \le \lambda^2(b-a)^2/8$, i.e. sub-Gaussian with variance proxy $(b-a)^2/4$. Reason: $\psi''(\lambda)$ is the variance of a tilted law on $[a,b]$, which is at most $(b-a)^2/4$.
See: Hoeffding

Q: State Hoeffding's inequality for independent $X_i \in [a_i, b_i]$.
A: $P(S_n - ES_n \ge t) \le \exp\big(-2t^2/\sum_i(b_i - a_i)^2\big)$. For $[0,1]$ variables, $P(\bar X_n - \mu \ge t) \le e^{-2nt^2}$.
See: Hoeffding

Q: When is Bernstein's inequality much better than Hoeffding's?
A: When the variance is much smaller than the squared range, e.g. sums of rare Bernoulli events. Bernstein, $\exp(-t^2/(2(v + Mt/3)))$, uses the true variance $v$. Hoeffding only sees the range.
See: Bernstein

Q: What are the two regimes of Bernstein's bound $\exp(-t^2/(2(v + Mt/3)))$?
A: Gaussian, $e^{-t^2/(2v)}$, for $t \ll v/M$, and exponential, $e^{-3t/(2M)}$, for $t \gg v/M$, where a few large summands dominate (Poisson-like tails).
See: Bernstein

Q: State McDiarmid's bounded-differences inequality.
A: If $X_1,\dots,X_n$ are independent and changing coordinate $i$ changes $f$ by at most $c_i$, then $P(f(X) - Ef(X) \ge t) \le \exp(-2t^2/\sum_ic_i^2)$. Proof: Azuma–Hoeffding for the Doob martingale $E[f\mid X_1..X_k]$.
See: Bounded differences (McDiarmid)

Q: Gaussian concentration: what is the tail bound for an $L$-Lipschitz $f$ of $X \sim N(0,I_d)$?
A: $P(f(X) - Ef(X) \ge t) \le e^{-t^2/(2L^2)}$, independent of the dimension $d$.
See: Gaussian concentration

Q: What does Herbst's argument derive from a log-Sobolev inequality with constant $C$?
A: Every $L$-Lipschitz $F$ is sub-Gaussian: $\log Ee^{\lambda(F - EF)} \le C\lambda^2L^2/2$, hence $P(F - EF \ge t) \le e^{-t^2/(2CL^2)}$. Apply LSI to $e^{\lambda F/2}$ and integrate the ODE inequality $\frac{d}{d\lambda}(\lambda^{-1}\log Ee^{\lambda F}) \le CL^2/2$.
See: Herbst: log-Sobolev implies Gaussian concentration

Q: What concentration does a Poincaré inequality give, compared with log-Sobolev?
A: Only exponential tails $e^{-ct/L}$ for Lipschitz functions, against Gaussian tails $e^{-t^2/(2CL^2)}$ from LSI. The two-sided exponential law satisfies Poincaré but not LSI.
See: Herbst: log-Sobolev implies Gaussian concentration

Q: Why do log-Sobolev inequalities give dimension-free concentration?
A: They tensorize: if $\mu$ satisfies LSI with constant $C$, so does $\mu^{\otimes n}$ with the same $C$. Herbst then gives the same sub-Gaussian bound in every dimension.
See: Herbst: log-Sobolev implies Gaussian concentration

## Quiz

Q: $X_1,\dots,X_n$ i.i.d. in $[0,1]$ with mean $\mu$. Hoeffding gives $P(\bar X_n - \mu \ge t) \le$ …
- [x] $e^{-2nt^2}$
- [ ] $e^{-nt^2/2}$
- [ ] $e^{-nt^2/8}$
- [ ] $e^{-2t^2/n}$
E: $\sum_i(b_i - a_i)^2 = n$ and the deviation of $S_n$ is $nt$, so the exponent is $2(nt)^2/n = 2nt^2$. The factor $1/8$ belongs to the log-mgf in Hoeffding's lemma, not to the tail.
See: Hoeffding

Q: $\mu = e^{-V}dx$ on $\mathbb R^d$ with $\nabla^2V \ge \rho I$, $\rho > 0$, and $F$ is $L$-Lipschitz. Which bound holds?
- [x] $P(F - E_\mu F \ge t) \le e^{-\rho t^2/(2L^2)}$
- [ ] $P(F - E_\mu F \ge t) \le e^{-t^2/(2\rho L^2)}$
- [ ] $P(F - E_\mu F \ge t) \le e^{-\rho t^2 d/(2L^2)}$
- [ ] only $P(F - E_\mu F \ge t) \le L^2/(\rho t^2)$, with nothing exponential
E: Bakry–Émery gives LSI with $C = 1/\rho$, and Herbst gives sub-Gaussian proxy $CL^2 = L^2/\rho$. Stronger convexity means tighter concentration, and there is no factor $d$.
See: Herbst: log-Sobolev implies Gaussian concentration

Q: $n = 1000$ independent Bernoulli$(0.01)$ variables; you want a bound on $P(S_n \ge 30)$. Which inequality gives a useful answer?
- [x] Bernstein, because it uses the variance $\approx 9.9$ rather than the range
- [ ] Hoeffding, because the variables are bounded
- [ ] Chebyshev, because it is the sharpest for sums
- [ ] McDiarmid, because $S_n$ has bounded differences $c_i = 1$
E: Exact: about $2\times10^{-7}$. Bernstein: $6\times10^{-6}$. Hoeffding and McDiarmid (the same bound here): $e^{-2\cdot400/1000} \approx 0.45$. Chebyshev: $9.9/400 \approx 0.025$.
See: Bernstein
