---
title: "Contracts in continuous time and with a mean field of agents"
tags: [contract-theory, principal-agent, stochastic-control, hjb, mean-field-games, mckean-vlasov, stackelberg, alignment]
created: 2026-11-29
related: [principal-agent-moral-hazard, relative-performance-and-tournaments, girsanov-and-hopf-cole, mckean-vlasov-and-propagation-of-chaos, martingales-and-optional-stopping, mean-field-games-in-oncology, scalable-oversight-and-ai-control]
source: "Background for the alignment-as-economics research thread (Research Hub card alignecon), which models many principal–agent pairs as a mean field game. This note covers the published continuous-time and mean-field contract theory around it."
---

## Article

Static [moral hazard](#/note/principal-agent-moral-hazard) asks for a function of the outcome. In continuous time the contract is a functional of the whole output path, which looks hopeless until one finds the right state variable. Then the principal's problem becomes ordinary stochastic control, and with many agents it becomes control of a mean field game.

### The continuation value as a state

**Sannikov (2008)**, *Review of Economic Studies*. Output is $dX_t = A_t\,dt + \sigma\,dZ_t$ with hidden effort $A_t$. Both parties discount at rate $r$; the agent gets $r\,E\int_0^\infty e^{-rt}\big(u(C_t) - h(A_t)\big)dt$, and the risk-neutral principal $r\,E\int_0^\infty e^{-rt}(dX_t - C_t\,dt)$. Define the agent's **continuation value** $W_t$, his expected discounted utility from $t$ on under the contract. By martingale representation,
$$
dW_t = r\big(W_t - u(C_t) + h(A_t)\big)dt + rY_t\,(dX_t - A_t\,dt)
$$
for some process $Y_t$, the **sensitivity** of promised value to output surprises. Incentive compatibility is local: $A_t$ maximizes $Y_t a - h(a)$, so for interior effort $Y_t = h'(A_t)$. The whole history matters only through $W_t$; it is the moral-hazard analogue of a value function used as a state, an idea from discrete-time repeated moral hazard (e.g. Spear–Srivastava 1987) made systematic.

### The principal's HJB is an ODE

The principal's value $F(W)$ solves
$$
F(W) = \max_{a>0,\,c}\Big\{a - c + F'(W)\big(W - u(c) + h(a)\big) + \tfrac r2\,F''(W)\,h'(a)^2\sigma^2\Big\},
$$
a fully nonlinear second-order ODE in one variable. The cost of incentives sits in the diffusion term: to induce effort $a$, $W$ must be volatile. At $W = 0$ the agent is retired with nothing, $F(0) = 0$. In Sannikov's solution there is also a high point $W_{gp}$ where the agent is retired on a constant pension (a **golden parachute**), where $F$ meets the retirement profit $F_0(W) = -u^{-1}(W)$ with $F' = F_0'$ (smooth pasting). Pay and effort are functions of $W$, which moves with output.

Caveat: Possamaï and Touzi (arXiv 2020, "Is there a Golden Parachute in Sannikov's principal–agent problem?") argue that parts of the original proof, including smoothness of $F$, have gaps, and that a golden parachute exists only in specific circumstances (for instance not if the agent's marginal cost of effort at zero is too large).

### The general finite-horizon method

**Holmström–Milgrom (1987)** is the finite-horizon CARA case: the optimal contract is linear in $X_T$. **Cvitanić, Possamaï and Touzi (2018)**, *Finance and Stochastics*, give a general method. Contracts that can be written as the terminal value of the agent's own value process, roughly
$$
\xi = Y_0 + \int_0^T Z_t\,dX_t + \tfrac12\int_0^T \Gamma_t\,d\langle X\rangle_t - \int_0^T H(t, X, Y_t, Z_t, \Gamma_t)\,dt
$$
with $H$ the agent's Hamiltonian, are **without loss of generality**. For them the agent's best response is read off from $(Z,\Gamma)$, and the principal solves a standard stochastic control problem with state $(X, Y)$ and controls $(Z, \Gamma)$. The $\Gamma$ term matters when the agent also controls volatility. The setting is the **weak formulation**: effort does not move the output path, it changes its law by a Girsanov density (see [Girsanov](#/note/girsanov-and-hopf-cole)). That is what makes contracts that depend on the path well defined.

### One principal, a mean field of agents

**Élie, Mastrolia and Possamaï (2019)**, "A tale of a principal and many, many agents", *Mathematics of Operations Research*. One principal hires infinitely many agents with mean-field interactions, over a finite horizon, with lump-sum and continuous payments. Given a contract, the agents play a **mean field game**, recast as a mean-field forward–backward SDE. The principal's problem then becomes a **McKean–Vlasov control problem** (see [propagation of chaos](#/note/mckean-vlasov-and-propagation-of-chaos)), and optimal contracts for $N$ agents converge to the mean-field contract as $N\to\infty$. This is a **Stackelberg** game with an MFG as the follower: the principal designs the agents' payoffs, subject to participation, and anticipates the equilibrium they produce.

**Carmona and Wang (2021)**, *Management Science*: the finite-state version, with agents controlling transition rates, built on the weak formulation of finite-state MFG; explicit solution in a case resembling linear–quadratic MFG, and a numerical epidemic-containment example. The epidemic Stackelberg MFG of Aurell, Carmona, Dayanıklı and Laurière (2022), cited in [MFG in oncology](#/note/mean-field-games-in-oncology), has the same architecture.

### Many principals

The other direction is many principals, each with an agent, interacting through aggregates: Ozdenoren–Yuan (2017) in the static setting (see [relative performance](#/note/relative-performance-and-tournaments/many-principal-agent-pairs)). In AI, **delegation games** (Sourbut, Hammond and Wood, IJCAI 2024) have human principals delegating to machine agents that then interact; failures split into **control** problems (an agent does not act on its principal's preferences) and **cooperation** problems (agents faithful to their principals still fail to reach good joint outcomes). Murphy's essay "Alignment Through Commerce" (Cosmos Institute, November 2026) argues for a multiprincipal, market-based view of alignment, without contract-theory formalism. I have not checked whether a continuous-time, mean-field model of many principal–agent pairs exists in the literature.

## Cards

Q: What is the state variable in Sannikov's continuous-time principal–agent problem, and why does it suffice?
A: The agent's continuation value $W_t$ (expected discounted future utility under the contract). The principal's problem depends on the output history only through what she has promised the agent.
See: The continuation value as a state

Q: In Sannikov's model, where does incentive compatibility enter?
A: In the sensitivity $Y_t$ of the continuation value to output surprises, $dW_t \ni rY_t(dX_t - A_t\,dt)$. The agent chooses $A_t$ to maximize $Y_t a - h(a)$, so $Y_t = h'(A_t)$ at an interior optimum.
See: The continuation value as a state

Q: What equation does the principal's value solve in Sannikov's model, and where is the cost of incentives?
A: A fully nonlinear second-order ODE (HJB) in the agent's continuation value $W$. Incentives require volatility of $W$, so the cost appears in the diffusion term $\tfrac r2F''(W)h'(a)^2\sigma^2$.
See: The principal's HJB is an ODE

Q: What reduction do Cvitanić, Possamaï and Touzi (2018) prove for finite-horizon contracts?
A: Restricting to contracts that are terminal values of the agent's controlled value process (a stochastic integral in output plus a Hamiltonian correction) loses no generality. The principal then solves a standard stochastic control problem with the sensitivities $(Z,\Gamma)$ as controls.
See: The general finite-horizon method

Q: Why are continuous-time contract problems set in the **weak formulation**?
A: Effort changes the law of output by a Girsanov density instead of changing the path, so the output process is fixed and a contract that is a functional of its path is well defined for every effort.
See: The general finite-horizon method

Q: In Élie–Mastrolia–Possamaï, what do the agents play and what problem does the principal solve?
A: Given a contract, the agents play a mean field game (a mean-field FBSDE). The principal then solves a McKean–Vlasov control problem, and $N$-agent optimal contracts converge to the mean-field one.
See: One principal, a mean field of agents

Q: Why is contracting with a mean field of agents a Stackelberg MFG?
A: The principal moves first and designs the agents' payoffs (subject to participation), anticipating the MFG equilibrium her contract induces. The follower's best response is an equilibrium, not a single optimization.
See: One principal, a mean field of agents

Q: In delegation games, what separates a **control** problem from a **cooperation** problem?
A: Control: an agent does not act on its own principal's preferences. Cooperation: agents that do serve their principals still fail to reach a good joint outcome.
See: Many principals

## Quiz

Q: In Sannikov's model, inducing higher effort from the agent requires…
- [ ] lower drift of the continuation value
- [x] a larger sensitivity of the continuation value to output, so more volatile promised utility
- [ ] a lump-sum bonus at a fixed date
- [ ] observing the agent's effort at some cost
E: Incentive compatibility gives $Y_t = h'(A_t)$, increasing in effort since $h$ is convex. The volatility of $W$ is $rY_t\sigma$, and that volatility is what costs the principal, through the second-order term of her HJB equation.
See: The continuation value as a state

Q: With a contract fixed, the continuum of agents in Élie–Mastrolia–Possamaï plays…
- [ ] a potential game whose potential the principal minimizes
- [x] a mean field game, and the principal's problem becomes McKean–Vlasov control
- [ ] a rank-order tournament
- [ ] a zero-sum game against the principal
E: The agents' equilibrium is an MFG (written as a mean-field FBSDE), and the principal optimizes over contracts anticipating it, a control problem for McKean–Vlasov dynamics.
See: One principal, a mean field of agents

Q: Possamaï and Touzi (2020) revisit Sannikov's model and argue that…
- [ ] the continuation value is not a valid state variable
- [ ] optimal contracts are linear in output
- [x] a golden parachute exists only in specific circumstances, and parts of the original proof have gaps
- [ ] an agent with small reservation utility earns no informational rent
E: They keep Sannikov's approach but find, for example, no golden parachute when the agent's marginal cost of effort at zero is too large. They confirm that an agent with small reservation utility does get an informational rent.
See: The principal's HJB is an ODE
