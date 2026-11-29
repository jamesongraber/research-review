---
title: "Bayesian persuasion: Bayes plausibility and concavification"
tags: [information-design, bayesian-persuasion, concavification, martingales, persuasion, convex-analysis]
created: 2026-11-29
related: [degroot-consensus, bounded-confidence-models, kinetic-opinion-models, bayesian-credences, martingales-and-optional-stopping, principal-agent-moral-hazard]
source: "Background for the persuasion and opinion dynamics research thread (Research Hub card persuasion) and the Mean Field episode 'How opinions move'. Checked against Kamenica and Gentzkow, 'Bayesian Persuasion', AER 101(6) (2011), 2590–2615 (full text). The obstacle-problem and martingale readings are standard convex analysis, added as glosses."
---

## Article

Can you change the mind of someone who is perfectly rational, who knows you want to change it, and who knows exactly how you gathered your evidence? Kamenica and Gentzkow's answer is yes, on average and in a precise sense: you cannot move her average belief, but you can move what she does. The optimal amount of persuasion is a concave envelope.

### The game

A finite state space $\Omega$ and a common prior $\mu_0$. **Sender** chooses a **signal** $\pi$, a family of distributions $\pi(\cdot \mid \omega)$ on a finite set $S$ of realizations, before the state is drawn. **Receiver** sees $\pi$ and the realization $s$, forms the posterior $\mu_s$ by Bayes's rule, and takes an action $a^*(\mu_s)$ maximizing $E_{\mu_s} u(a,\omega)$, breaking ties in Sender's favour. Sender's payoff is $v(a,\omega)$. Write
$$
\hat v(\mu) = E_\mu\, v(a^*(\mu), \omega)
$$
for Sender's expected payoff when Receiver holds belief $\mu$. The key assumptions are **commitment** and **honesty**: Sender designs the experiment, and cannot distort or hide its outcome afterwards. That is what separates persuasion from cheap talk, where the informed party picks a message after seeing the state.

### Bayes plausibility

Every signal induces a distribution $\tau$ of posteriors, and
$$
E_\tau[\mu] = \mu_0.
$$
Conversely, every finitely supported $\tau$ with this property is induced by some signal, namely $\pi(s \mid \omega) = \mu_s(\omega)\tau(\mu_s)/\mu_0(\omega)$ (KG, Proposition 1). So the design problem is
$$
\max_\tau\; E_\tau\, \hat v(\mu) \quad\text{subject to}\quad E_\tau[\mu] = \mu_0 .
$$
Posteriors are a **martingale**: on average, information cannot move beliefs. It can only spread them out. If Receiver's action were linear in her belief, this would make persuasion useless. It is not, and that is the whole effect.

### Concavification

Let $V$ be the **concave closure** of $\hat v$: the smallest concave function with $V \ge \hat v$, i.e. the upper boundary of the convex hull of its graph. Aumann and Maschler (1995, repeated games with incomplete information) call it the **concavification**. The value of an optimal signal is $V(\mu_0)$, and Sender benefits from persuasion iff $V(\mu_0) > \hat v(\mu_0)$ (KG, Corollaries 1–2). Consequences:
- $\hat v$ concave: no disclosure is optimal.
- $\hat v$ convex: full disclosure is optimal.
- Otherwise the optimal $\tau$ splits $\mu_0$ onto points where $V$ touches $\hat v$.

### The prosecutor

Prior $P(\text{guilty}) = 0.3$. The judge gets $1$ for a just verdict and $0$ otherwise, so she convicts iff her posterior of guilt is at least $\tfrac12$. The prosecutor gets $1$ for a conviction. With $\mu$ the probability of guilt, $\hat v(\mu) = \mathbf 1\{\mu \ge \tfrac12\}$ and $V(\mu) = \min(2\mu, 1)$.
- No information: the judge always acquits. Payoff $0$.
- Full information: conviction $30\%$ of the time.
- Optimal: $V(0.3) = 0.6$. Split the prior onto posteriors $0$ and $\tfrac12$, with weights $0.4$ and $0.6$. As an investigation: if guilty, always report "g"; if innocent, report "g" with probability $3/7$ and "i" with probability $4/7$. Then $P(g) = 0.3 + 0.7\cdot\tfrac37 = 0.6$ and $P(\text{guilty} \mid g) = 0.3/0.6 = \tfrac12$.

The judge knows that $70\%$ of defendants are innocent, and that the investigation was designed to convict, yet she convicts $60\%$ of them. Two features generalize. When Receiver takes Sender's least-preferred action (acquit), she is certain: guilty defendants are never acquitted. At an interior posterior (after "g") she is exactly indifferent.

### When persuasion pays

KG show that Sender benefits, roughly, when (i) Receiver's default action is not Sender's preferred one and (ii) Receiver's action is locally constant in beliefs around the prior. A bad-news realization then costs nothing, and a good-news one sometimes flips the action. A counterintuitive comparative static: making Sender's and Receiver's preferences more aligned can *reduce* how much information is revealed. Their applications are lobbying a politician and free trials offered by a seller.

### Two views a PDE person already has

- **Martingales.** $V(\mu_0) = \sup E\,\hat v(M_\infty)$ over bounded belief martingales $M$ started at $\mu_0$, since any distribution with mean $\mu_0$ is the terminal law of such a martingale ([martingales](#/note/martingales-and-optional-stopping)). Information design is a control problem on the law of a martingale.
- **Obstacle problem.** The concave envelope is the smallest concave supersolution above an obstacle. In one dimension: $V \ge \hat v$, $V'' \le 0$, and $V'' = 0$ wherever $V > \hat v$. In general it is a viscosity solution of $\max\{\hat v - V,\ \lambda_{\max}(D^2V)\} = 0$, the concave version of Oberman's equation for the convex envelope (*Proc. AMS* 135, 2007). Here $\hat v$ is only upper semicontinuous, as in the prosecutor's step function.

With a real-valued state and a Sender who cares only about the posterior *mean*, the feasible distributions of posterior means are exactly the mean-preserving contractions of the prior (Gentzkow and Kamenica, *AER P&P* 2016; Kolotilin 2018). That is a convex-order constraint, the same one that appears in martingale optimal transport.

## Cards

Q: What is **Bayes plausibility**, and why is it the only constraint in Bayesian persuasion?
A: The distribution of posteriors must average to the prior, $E_\tau[\mu] = \mu_0$. Any finitely supported Bayes-plausible distribution can be produced by some signal, so Sender may choose freely among them.
See: Bayes plausibility

Q: Why can a Sender gain by persuading a fully rational Receiver who knows the signal was designed against her?
A: Bayes's rule fixes only the mean of her posteriors. Her action is a nonlinear (here, threshold) function of her belief, so spreading beliefs can change the distribution of actions in Sender's favour.
See: Bayes plausibility

Q: What is the value of the optimal signal in Bayesian persuasion, and when does Sender benefit at all?
A: $V(\mu_0)$, where $V$ is the concave closure of $\hat v$ (the smallest concave function above it). Sender benefits iff $V(\mu_0) > \hat v(\mu_0)$.
See: Concavification

Q: Prosecutor example: prior guilt $0.3$, the judge convicts iff her posterior is at least $\tfrac12$. What is the optimal investigation?
A: Guilty: always signal "g". Innocent: "g" with probability $3/7$. Then $P(g) = 0.6$ and the posterior after "g" is exactly $\tfrac12$, so the judge convicts $60\%$ of the time (versus $30\%$ under full information).
See: The prosecutor

Q: In Bayesian persuasion, when is full disclosure optimal, and when is no disclosure optimal?
A: Full disclosure when $\hat v$ is convex in beliefs; no disclosure when it is concave.
See: Concavification

Q: Under an optimal signal, what does Receiver believe when she takes Sender's least-preferred action?
A: She is certain that the state is one where that action is uniquely optimal. In the example, acquittal happens only after "i", which is never sent when the defendant is guilty.
See: The prosecutor

Q: How is the concave closure in Bayesian persuasion an obstacle problem?
A: It is the smallest concave function above the obstacle $\hat v$. In 1D: $V \ge \hat v$, $V'' \le 0$, and $V$ is affine where $V > \hat v$. In general it solves $\max\{\hat v - V, \lambda_{\max}(D^2V)\} = 0$ (cf. Oberman 2007).
See: Two views a PDE person already has

Q: What assumption separates Bayesian persuasion from cheap talk?
A: Commitment: Sender chooses the experiment before seeing the state and must report its realization truthfully. In cheap talk the informed party chooses a message after seeing the state.
See: The game

## Quiz

Q: Prior guilt $0.4$, and the judge convicts iff her posterior is at least $\tfrac12$. The prosecutor's maximal conviction probability is…
- [ ] $0.4$
- [ ] $0.5$
- [x] $0.8$
- [ ] $1$
E: $V(\mu) = \min(2\mu, 1)$, so $V(0.4) = 0.8$: split onto posteriors $0$ (weight $0.2$) and $\tfrac12$ (weight $0.8$). Conviction with probability $1$ would need every posterior $\ge \tfrac12$, which violates Bayes plausibility.
See: The prosecutor

Q: With prior $0.3$ on a binary state, which distribution of posteriors can no signal produce?
- [ ] posterior $0$ with probability $0.7$, posterior $1$ with probability $0.3$
- [ ] posterior $0$ with probability $0.4$, posterior $\tfrac12$ with probability $0.6$
- [x] posteriors $0.1$ and $0.9$, each with probability $\tfrac12$
- [ ] posterior $0.3$ with probability $1$
E: Its mean is $0.5 \neq 0.3$. The others are full disclosure, the prosecutor's optimal signal, and no information, all Bayes plausible.
See: Bayes plausibility

Q: If Sender's expected payoff $\hat v(\mu)$ is linear in Receiver's belief, then…
- [ ] full disclosure is strictly optimal
- [ ] no disclosure is strictly optimal
- [x] every signal gives Sender the same expected payoff
- [ ] Sender gains by sending signals whose posteriors sit at the indifference point
E: A linear $\hat v$ is its own concave closure, and $E_\tau\hat v(\mu) = \hat v(E_\tau\mu) = \hat v(\mu_0)$ for every Bayes-plausible $\tau$. Persuasion works only through nonlinearity.
See: Concavification
