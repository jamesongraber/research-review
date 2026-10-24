---
title: The Kalman filter
tags: [probability, filtering, kalman-filter, riccati-equation, linear-quadratic-control, state-space-models, data-assimilation]
created: 2026-10-24
related: [gaussian-distribution, ornstein-uhlenbeck-and-gaussian-processes, ito-calculus-and-sdes, kolmogorov-equations-and-fokker-planck, adaptive-learning-e-stability, bayesian-credences, digital-twins-oncology]
source: "Probability review section (2026-10)"
---

## Article

The Kalman filter computes the law of a hidden linear-Gaussian Markov chain given noisy linear observations. It is nothing more than repeated Gaussian conditioning. Its covariance obeys a Riccati equation, the same one as in linear-quadratic control, and in continuous time it is the one case where the nonlinear filtering SPDE closes in finitely many dimensions.

### The linear-Gaussian state-space model

$$
x_k = Ax_{k-1} + w_k, \qquad y_k = Hx_k + v_k, \qquad k \ge 1,
$$
with $x_0 \sim N(m_0, P_0)$, $w_k \sim N(0,Q)$, $v_k \sim N(0,R)$, $R \succ 0$, all independent. Then $(x_0,\dots,x_n,y_1,\dots,y_n)$ is jointly Gaussian, so every conditional law of $x_k$ given $y_{1:k}$ is Gaussian. By induction the filter only has to propagate a mean $m_k$ and a covariance $P_k$.

### Predict and update

**Predict** (push forward through the dynamics):
$$
m_k^- = Am_{k-1}, \qquad P_k^- = AP_{k-1}A^\top + Q.
$$
**Update** (condition on $y_k$). Given $y_{1:k-1}$, the pair $(x_k, y_k)$ is Gaussian with mean $(m_k^-, Hm_k^-)$ and covariance $\begin{pmatrix}P_k^- & P_k^-H^\top\\ HP_k^- & S_k\end{pmatrix}$, where $S_k = HP_k^-H^\top + R$. The [Gaussian conditioning formula](#/note/gaussian-distribution) (a Schur complement) gives
$$
K_k = P_k^-H^\top S_k^{-1}, \qquad m_k = m_k^- + K_k\big(y_k - Hm_k^-\big), \qquad P_k = (I - K_kH)P_k^-.
$$
$K_k$ is the **Kalman gain** and $e_k = y_k - Hm_k^-$ the **innovation**. Equivalently, in **information form** (Bayes' rule with Gaussian densities, precisions add):
$$
P_k^{-1} = (P_k^-)^{-1} + H^\top R^{-1}H, \qquad P_k^{-1}m_k = (P_k^-)^{-1}m_k^- + H^\top R^{-1}y_k.
$$
(Both forms were checked against brute-force conditioning on a 2-d example.)

**Optimality.** In the Gaussian model $m_k = E[x_k\mid y_{1:k}]$ minimizes the mean-square error over all measurable functions of the data. If the noises are only uncorrelated with these second moments, the same recursion gives the best **affine** estimator.

### The Riccati recursion

Eliminating the update, the prior covariance satisfies the discrete **Riccati equation**
$$
P_{k+1}^- = AP_k^-A^\top + Q - AP_k^-H^\top\big(HP_k^-H^\top + R\big)^{-1}HP_k^-A^\top.
$$
**It does not involve the data**, so the covariances and gains can be computed offline. If $(A,H)$ is detectable and $(A,Q^{1/2})$ is stabilizable, then $P_k^-$ converges, from any $P_0 \succeq 0$, to the unique stabilizing solution of the algebraic Riccati equation, and the gain converges to a constant.

### The example that makes it click

Track a random walk observed in noise: $x_k = x_{k-1} + w_k$, $y_k = x_k + v_k$, in one dimension. The prior variance evolves as $p \mapsto pR/(p+R) + Q$, with fixed point
$$
p^- = \frac{Q + \sqrt{Q^2 + 4QR}}{2}, \qquad K = \frac{p^-}{p^- + R}.
$$
With $Q = R = 1$, $p^-$ is the golden ratio $1.618$ and $K = 0.618$. In steady state the filter is **exponential smoothing**, $m_k = m_{k-1} + K(y_k - m_{k-1})$, with $K \approx \sqrt{Q/R}$ when $Q \ll R$. With $Q = 0$ (the state is a constant) one finds $K_k = P_0/(R + kP_0) \sim 1/k$, and the filter is the running sample mean shrunk toward the prior. This is the Bayesian justification of the two gains in [adaptive learning](#/note/adaptive-learning-e-stability/why-constant-gain-at-all): a $1/t$ gain for a parameter believed constant, and a constant gain of order $\sqrt{Q/R}$ for one believed to drift.

### Innovations and the likelihood

In the Gaussian model the innovations $e_k$ are independent, with $e_k \sim N(0, S_k)$. They are the "new information" in $y_k$. This gives the **prediction-error decomposition** of the likelihood,
$$
\log p(y_{1:n}) = -\tfrac12\sum_{k=1}^n\Big(\log\det(2\pi S_k) + e_k^\top S_k^{-1}e_k\Big),
$$
which is how $A$, $Q$, $R$ are estimated by maximum likelihood in econometrics (state-space and DSGE models). Whiteness of the innovations is also the standard diagnostic of a well-specified filter.

### Kalman–Bucy

In continuous time, $dX_t = AX_t\,dt + B\,dW_t$ and $dY_t = HX_t\,dt + D\,dV_t$ with independent Brownian motions, $Q = BB^\top$ and $R = DD^\top \succ 0$. Then $X_t \mid \mathcal F^Y_t \sim N(m_t, P_t)$ with
$$
dm_t = Am_t\,dt + P_tH^\top R^{-1}\big(dY_t - Hm_t\,dt\big), \qquad \dot P_t = AP_t + P_tA^\top + Q - P_tH^\top R^{-1}HP_t.
$$
The innovation process $dI = dY - Hm\,dt$ is a Brownian motion (covariance $R$) in the observation filtration. One gets this as the limit of the discrete filter with time step $\delta$, using $A \to I + A\delta$, $Q \to Q\delta$ and observation noise $R/\delta$. In the scalar case $dX = aX\,dt + \sqrt q\,dW$, $dY = X\,dt + \sqrt r\,dV$, the steady state is
$$
P_\infty = r\big(a + \sqrt{a^2 + q/r}\big),
$$
which is finite **even if $a > 0$**: observations can stabilize the estimate of an unstable system.

### Duality with LQ control

LQR for $x_{k+1} = Ax_k + Bu_k$ with cost $\sum(x^\top Qx + u^\top Ru)$ has value $x^\top\Pi_kx$, with the **backward** recursion
$$
\Pi_k = Q + A^\top\Pi_{k+1}A - A^\top\Pi_{k+1}B\big(R + B^\top\Pi_{k+1}B\big)^{-1}B^\top\Pi_{k+1}A.
$$
Substituting $A \to A^\top$ and $B \to H^\top$ gives exactly the filter recursion, run **forward**. (Checked numerically: the two iterations produce identical matrices.) In continuous time, the control equation $-\dot\Pi = A^\top\Pi + \Pi A - \Pi BR^{-1}B^\top\Pi + Q$ maps to the Kalman–Bucy equation the same way. Under this duality, observability of $(A,H)$ corresponds to controllability of $(A^\top,H^\top)$.

There are two further links.

- **Separation principle (LQG).** With linear dynamics, quadratic cost and Gaussian noise, the optimal output-feedback control is the LQR feedback applied to the Kalman estimate $m_t$ (certainty equivalence).
- **Variational form.** The most likely trajectory given $y_{1:n}$ minimizes $\frac12|x_0 - m_0|^2_{P_0^{-1}} + \frac12\sum|x_k - Ax_{k-1}|^2_{Q^{-1}} + \frac12\sum|y_k - Hx_k|^2_{R^{-1}}$. This is a deterministic LQ problem with the noise $w_k$ as the control, and $-\log$ of the filtering density is its quadratic value function. The filter is the forward dynamic-programming recursion of that problem. Weather forecasting's 4D-Var solves this problem directly.

### Nonlinear filtering and applications

For a general diffusion signal with observation $dY = h(X)dt + dV$ (covariance $R$), the unnormalized conditional density solves the **Zakai equation**, a linear SPDE,
$$
dp_t = \mathcal L^*p_t\,dt + p_t\,h^\top R^{-1}dY_t,
$$
where $\mathcal L^*$ is the [Fokker–Planck operator](#/note/kolmogorov-equations-and-fokker-planck). Normalizing gives the nonlinear Kushner–Stratonovich equation. Only in the linear-Gaussian case does a Gaussian ansatz close it, and that closure is Kalman–Bucy. Practical substitutes are the extended Kalman filter (linearize), the ensemble Kalman filter (Monte Carlo covariances, used for weather and ocean data assimilation) and particle filters.

Applications include spacecraft navigation (Apollo), econometric state-space models, tracking and sensor fusion, and **GP regression in linear time**: a Gaussian process with a Markov covariance (OU, Matérn-$\frac32$, …) is a linear SDE, so regression on $n$ points costs $O(n)$ with a Kalman smoother instead of $O(n^3)$ ([Gaussian processes](#/note/ornstein-uhlenbeck-and-gaussian-processes)). Patient-specific models that are updated with new measurements, as in [digital twins](#/note/digital-twins-oncology), are data assimilation problems of the same kind.

## Cards

Q: Kalman filter: what are the predict-step formulas?
A: $m_k^- = Am_{k-1}$ and $P_k^- = AP_{k-1}A^\top + Q$: push the Gaussian forward through the linear dynamics and add the process noise.
See: Predict and update

Q: Kalman filter: what are the gain and the update of mean and covariance?
A: $S = HP^-H^\top + R$, $K = P^-H^\top S^{-1}$, $m = m^- + K(y - Hm^-)$, $P = (I - KH)P^-$. This is Gaussian conditioning of $(x,y)$, i.e. a Schur complement.
See: Predict and update

Q: Kalman update in information form: how do the precisions combine?
A: $P^{-1} = (P^-)^{-1} + H^\top R^{-1}H$. Prior precision plus observation precision, because Bayes' rule multiplies Gaussian densities.
See: Predict and update

Q: Why can the Kalman gains be computed before any data arrive?
A: The covariance recursion (the Riccati equation) involves only $A, H, Q, R$ and $P_0$, not the observations. In the linear-Gaussian model the conditional covariance is deterministic.
See: The Riccati recursion

Q: Random walk observed in noise with $Q = R = 1$: what are the steady-state prior variance and gain?
A: $p^- = (1 + \sqrt5)/2 \approx 1.618$ (the golden ratio) and $K = p^-/(p^- + 1) \approx 0.618$. The filter becomes exponential smoothing.
See: The example that makes it click

Q: Scalar Kalman filter for a slowly drifting ($Q > 0$) versus constant ($Q = 0$) state: how does the gain behave?
A: For $Q > 0$ the gain tends to a constant $\approx\sqrt{Q/R}$ (for $Q \ll R$): constant-gain learning. For $Q = 0$, $K_k = P_0/(R + kP_0) \sim 1/k$: the running sample mean.
See: The example that makes it click

Q: What is the prediction-error decomposition of the likelihood?
A: $\log p(y_{1:n}) = -\frac12\sum_k(\log\det(2\pi S_k) + e_k^\top S_k^{-1}e_k)$. The innovations $e_k = y_k - Hm_k^-$ are independent $N(0, S_k)$.
See: Innovations and the likelihood

Q: Write the Kalman–Bucy Riccati ODE.
A: $\dot P = AP + PA^\top + Q - PH^\top R^{-1}HP$, with $Q = BB^\top$ the signal noise covariance and $R = DD^\top$ the observation noise covariance.
See: Kalman–Bucy

Q: State the duality between the Kalman filter and LQ control.
A: The filter Riccati recursion for $(A, H, Q, R)$, run forward in time, is the LQR Riccati recursion for $(A^\top, B = H^\top, Q, R)$, run backward. Observability of $(A,H)$ corresponds to controllability of $(A^\top,H^\top)$.
See: Duality with LQ control

Q: What is the separation principle of LQG control?
A: For linear dynamics, quadratic cost and Gaussian noise, the optimal output-feedback control is the deterministic LQR feedback applied to the Kalman filter estimate (certainty equivalence). Estimation and control can be designed separately.
See: Duality with LQ control

Q: Which PDE governs nonlinear filtering, and how does Kalman–Bucy fit in?
A: The Zakai equation $dp = \mathcal L^*p\,dt + p\,h^\top R^{-1}dY$, a linear SPDE for the unnormalized conditional density. In the linear-Gaussian case it preserves Gaussians, and the mean and covariance follow Kalman–Bucy.
See: Nonlinear filtering and applications

## Quiz

Q: Random walk $x_k = x_{k-1} + w_k$ observed as $y_k = x_k + v_k$, with $Q = 1$ and $R = 4$. The steady-state Kalman gain is about…
- [x] $0.39$
- [ ] $0.20$
- [ ] $0.50$
- [ ] $0.62$
E: $p^- = (1 + \sqrt{1 + 16})/2 \approx 2.56$, so $K = 2.56/6.56 \approx 0.39$. $0.62$ is the $Q = R$ answer, and $0.20 = Q/(Q+R)$ forgets that the prior variance includes accumulated uncertainty, not just one step of noise.
See: The example that makes it click

Q: The filter Riccati recursion for the model $(A, H, Q, R)$ coincides with the LQR Riccati recursion of…
- [x] $x_{k+1} = A^\top x_k + H^\top u_k$, run backward in time
- [ ] $x_{k+1} = Ax_k + Hu_k$, run forward in time
- [ ] $x_{k+1} = A^{-1}x_k + H^\top u_k$, run backward in time
- [ ] $x_{k+1} = A^\top x_k + H^\top u_k$, with $Q$ and $R$ swapped
E: Transpose the dynamics, use $H^\top$ as the input matrix, keep $Q$ (state cost) and $R$ (control cost), and reverse time. Then the two recursions are identical.
See: Duality with LQ control

Q: Scalar Kalman–Bucy with $dX = aX\,dt + dW$, $a > 0$ (unstable), observed through $dY = X\,dt + dV$. As $t \to \infty$ the error variance $P_t$…
- [x] converges to $a + \sqrt{a^2 + 1}$
- [ ] diverges, because the signal is unstable
- [ ] converges to $1/(2a)$
- [ ] converges to $0$, because observations accumulate
E: The steady state solves $0 = 2aP + 1 - P^2$, whose positive root is $a + \sqrt{a^2+1}$. Observations stabilize the error even though $X$ itself blows up. $1/(2|a|)$ is the stationary variance of the unobserved OU process when $a < 0$, and $0$ would need $Q = 0$.
See: Kalman–Bucy

Q: In information form, the Kalman update of the covariance reads…
- [x] $P^{-1} = (P^-)^{-1} + H^\top R^{-1}H$
- [ ] $P = P^- + H^\top RH$
- [ ] $P^{-1} = (P^-)^{-1} - H^\top R^{-1}H$
- [ ] $P^{-1} = (P^-)^{-1} + HRH^\top$
E: Multiplying the prior density by the likelihood adds the quadratic forms, so precisions add, and an observation can only shrink the covariance.
See: Predict and update
