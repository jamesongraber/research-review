---
title: The discrete heat equation
subtitle: Markov chains as the PDE world in miniature, from gambler's ruin to seven shuffles
date: 2026-11-28
notes: [markov-chain-basics, hitting-times-and-harmonic-functions, moran-fixation-probability, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, random-walks-on-lattices-and-graphs, continuous-time-markov-chains, markov-chain-monte-carlo]
article: discrete-heat-equation
description: |
  Daniel and Nora read Markov chains as a discrete copy of elliptic and parabolic PDE: P minus the identity
  is a generator, hitting probabilities solve a Dirichlet problem (gambler's ruin, Moran fixation), the
  master equation is a discrete Fokker–Planck equation, detailed balance is self-adjointness, and the
  spectral gap is a Poincaré constant. Along the way: why a random walk comes home in two dimensions but not
  in three, what a circuit of resistors has to do with it, why seven riffle shuffles, what "equilibrium"
  really means, and how MCMC runs the whole theory backwards.
---

## Cold open
NORA: Here's a fact that should bother a PDE person. Put a walker at the origin of the integer lattice. Every second it steps to one of its neighbours, chosen uniformly at random. In one dimension, or in two, it comes back to the origin. Not with high probability. With probability one.
DANIEL: And in three?
NORA: In three dimensions it comes back with probability about thirty-four percent. Two times out of three, it wanders off and never returns. There's a line probabilists like to quote about this. A drunk man will find his way home, but a drunk bird may not.
DANIEL: So the bird is lost because it has one more direction to be lost in.
NORA: That's the slogan. The theorem is about whether a certain series diverges, and that series adds up the heat kernel at the origin over all time. By the end of today I want you to feel why two is the borderline. And to see that you get the same answer from a circuit of resistors.
[pause 1.5]

## A heat equation you can do by hand
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel. With me is Nora, a mathematician who has worked across probability, PDE, economics and biology. Today's topic is Markov chains, and the claim I want to test is that a Markov chain is the PDE world in miniature. Nora, is that a theorem or a slogan?
NORA: It's more literal than people expect. You have a state space, finite or countable, and a transition matrix P. The entry P of x y is the probability of jumping from x to y in one step, so every row sums to one. But the key object isn't P. It's P minus the identity. Apply it to a function f, and at the point x you get the sum over y of P of x y times f of y minus f of x. The expected change of f in one step. Call it L, the discrete generator.
DANIEL: What is it for the simple walk on the integers?
NORA: One half of f at x plus one, minus two f at x, plus f at x minus one. Half the second difference. A discrete Laplacian with a one half in front, exactly like the generator of Brownian motion.
DANIEL: Let me push. Renaming P minus I a generator is cheap. What do I actually get?
NORA: Both Kolmogorov equations, for a start. Let u n of x be the expected value of f of X n, started from x. Then u n plus one minus u n is L applied to u n: the backward equation. The law of the chain gets multiplied by P on the right, so its increment is the law times P minus I: the forward equation, a discrete Fokker–Planck. And you get Dynkin's formula, a discrete Itô formula. f of X n, minus f of X zero, minus the sum of L f along the path, is a martingale.
DANIEL: You said more literal than people expect. Where's the literal part?
NORA: Take the heat equation on a grid and use the explicit Euler scheme, the five-point stencil in two dimensions. The stability condition says the diffusion coefficient times the time step over h squared is at most one over two d, where d is the dimension. Now sit exactly at that limit. The centre coefficient vanishes, and each of the two d neighbours gets weight one over two d. That update is the simple random walk. The scheme is the transition matrix.
DANIEL: So the stability condition is the condition that the weights are probabilities.
NORA: That's exactly it. In general, a monotone explicit scheme, with nonnegative coefficients that sum to one, is the transition matrix of a Markov chain. That's the idea behind the Kushner–Dupuis method for Hamilton–Jacobi–Bellman equations: the scheme is a controlled chain, and its value function is your numerical solution.
DANIEL: Here's what bothers me philosophically. The heat equation is deterministic. The scheme is deterministic. Where did the randomness come from, and is it doing any work?
NORA: The equation for u is deterministic, and so is the equation for the law. The randomness lives in a representation. u at x is an average over random paths that start at x. Any positive operator that preserves constants is an averaging operator, and you can read an average as an expectation.
DANIEL: So it's a change of language.
NORA: A change of language that gives you new arguments. Paths can be stopped at random times. Two copies can be coupled, run side by side until they meet. None of that is natural if all you have is a matrix. Later we'll see a convergence proof that amounts to "two walkers meet," and a mixing bound that is the coupon collector problem. The randomness isn't in the equation. It's in the proof.

## Harmonic functions and the gambler
DANIEL: Let's do boundary value problems. What's the discrete Dirichlet problem?
NORA: Pick a target set A, the boundary, and call everything else D, the domain. Let h of x be the probability, starting from x, of ever hitting A. Condition on the first step: h at x is the average of h over where you land, the sum over y of P of x y times h of y. So h is harmonic in D and equal to one on A. That's first-step analysis.
DANIEL: And expected hitting times?
NORA: Same move. Call the expected time to hit A k of x. One step costs one unit of time, so k is one plus the average of k over where you land. In other words, I minus P applied to k equals one in D, with k equal to zero on A. A discrete Poisson problem, the analogue of minus L u equals one for the expected exit time of a diffusion.
DANIEL: Give me the textbook example.
NORA: Fair gambler's ruin. You have x dollars. You bet one dollar at a time on a fair coin, and you stop at zero or at N. Harmonic means the second difference vanishes, so h is linear. The probability of reaching N is x over N. For the duration, the second difference of k is minus two, so k is quadratic. The expected duration is x times N minus x.
DANIEL: Numbers?
NORA: Start with fifty dollars and aim for a hundred. You make it half the time, and the game lasts fifty times fifty, two thousand five hundred bets, on average.
DANIEL: Those are the Brownian answers on the interval from zero to N.
NORA: Exactly, not approximately, because second differences are exact on quadratics. Even the matrix of expected visits before absorption is the Dirichlet Green's function of the interval, sampled at the lattice points.
DANIEL: Now make the coin unfair.
NORA: This is where intuition fails. American roulette, betting on red. You win each bet with probability eighteen over thirty-eight, about forty-seven percent. Same fifty dollars, same goal. Betting one dollar at a time, your chance of reaching a hundred is about half a percent.
DANIEL: Half a percent?
NORA: About zero point five one percent, and the game lasts about nine hundred and forty bets on average. Bet ten dollars at a time and it's about thirty-seven percent. Put the whole fifty on one spin and it's forty-seven percent.
DANIEL: But every bet has the same expected loss per dollar. Why should the stake matter?
NORA: Equal expected loss per dollar doesn't make the hitting probabilities equal. With small stakes you need many steps to cover the distance, and the negative drift gets all those steps to act. In a subfair game, bold play beats timid play. Over n steps the drift costs you order n, and the fluctuations only buy you order root n.
DANIEL: Is the solution unique? In PDE I'd want a maximum principle.
NORA: You have one. If D is finite and A can be reached from every point of D, a subharmonic function can't exceed its boundary values inside. The proof is one line. At an interior maximum, u is at most the average of its neighbours, and they're all at most the maximum, so they're all maxima too. Follow a path to the boundary, and you get a contradiction.
DANIEL: And if D is infinite?
NORA: Then uniqueness fails, and that's instructive. Take a walk on the nonnegative integers that steps up with probability two thirds and down with probability one third, absorbed at zero. The ruin probability is harmonic away from zero and equals one at zero. The constant one solves that. So does one half to the power x. Both are nonnegative, with the right boundary value.
DANIEL: Which one is the ruin probability?
NORA: The theorem says the minimal nonnegative solution. So one half to the x. Start at two, and you're ruined with probability one quarter. "Minimal" is doing the job of a boundary condition at infinity. The equation alone doesn't know what happens out there. You have to tell it.
DANIEL: You promised me some biology.
NORA: The Moran process. A population of fixed size N with two types. At each step one individual reproduces, chosen with probability proportional to fitness, and one chosen uniformly at random dies. The count of one type is a birth–death chain with both ends absorbing. So without mutation the population ends up all one type, with probability one, even when the replicator equation has a stable mixed equilibrium. Drift destroys coexistence.
DANIEL: And the chance that a single mutant takes over is a hitting probability.
NORA: Gambler's ruin with odds that change from state to state. With no selection it's the fair game started from one, so the answer is one over N. Selection favours a type when its fixation probability beats one over N. And small populations can be stark. Take a Stag Hunt with four players, where hunting stag alone pays zero. A lone stag hunter has fitness zero, so it's never chosen to reproduce. Its fixation probability is exactly zero. A single hare mutant among stag hunters fixes with probability zero point four, against the neutral one quarter.

## Why the bird gets lost
DANIEL: Back to the cold open. Why does dimension decide whether the walker comes home?
NORA: First a clean criterion. Count visits to the origin. Say a return happens with probability f. By the strong Markov property, each return is a fresh start, so the number of visits is geometric, with mean one over one minus f. So the walk is recurrent exactly when the expected number of visits is infinite. And that's the sum over n of the probability of being at the origin at time n.
DANIEL: The Green's function at the origin.
NORA: Yes. Now the local central limit theorem. After n steps the walk is spread over a ball of radius about root n, which holds about n to the power d over two sites. So the chance of being at the origin is about one over n to the d over two. Sum over n. It diverges in dimensions one and two, and converges in three and higher. That's Pólya's theorem, from nineteen twenty-one.
DANIEL: Which is the heat kernel at the origin, t to the minus d over two, integrated in time.
NORA: And Brownian motion has the same dichotomy. It keeps coming back near its start in the plane, and it escapes in three dimensions and up.
DANIEL: Where does thirty-four percent come from?
NORA: In three dimensions, the expected number of visits to the origin, counting time zero, is about one point five one six. That's one over one minus f. So the return probability is one minus one over one point five one six, which is about zero point three four.
DANIEL: And two dimensions is borderline.
NORA: Very. The chance of being back at time two n is about one over pi n. Sum that, and the expected number of returns grows like the logarithm of time, divided by pi. Recurrent, but only just. One dimension has its own twist. You return with probability one, but the expected time to return is infinite. Null recurrence.
DANIEL: Is this about the lattice or about dimension? If I allow diagonal steps, does anything change?
NORA: Nothing. Recurrence is a large-scale property. Every mean-zero walk on the plane lattice with finite variance that genuinely uses both directions is recurrent. Local geometry washes out. What matters is how volume grows far away.
DANIEL: You also promised resistors.
NORA: My favourite dictionary. Put a resistor on every edge. Hold one vertex, a, at one volt and another, z, at zero. Kirchhoff's law says the voltage at every other vertex is a weighted average of its neighbours. That's harmonicity. So the voltage at x is the probability, starting from x, of hitting a before z.
DANIEL: And recurrence?
NORA: The probability of escaping far away before coming back is controlled by the effective conductance to infinity. The walk is recurrent if and only if the effective resistance from a point to infinity is infinite.
DANIEL: Let me guess. In two dimensions it diverges like a logarithm.
NORA: And you can see it with no computation. Take the square boxes around the origin. Short together all the vertices on the boundary of each box. Rayleigh's monotonicity principle says shorting can only lower the resistance. Between the boundary of box k and box k plus one there are eight k plus four edges, now in parallel, and the layers are in series. So the resistance is at least the sum of one over eight k plus four. That's a harmonic series. It diverges.
DANIEL: And in three dimensions?
NORA: Send a unit current out radially. Across the sphere of radius r it spreads over about r squared edges, so each carries about one over r squared. The energy is the sum over r of r squared times one over r to the fourth, which is the sum of one over r squared. Finite. A finite-energy flow to infinity means finite resistance, and the walk is transient. The continuum version is the integral of r to the power one minus d, finite exactly when d is at least three.
DANIEL: So the bird gets lost because three-dimensional space conducts too well.
NORA: There's room for the current to get away.

## What equilibrium means
DANIEL: Let's talk about the long run. My sense is that "equilibrium" gets used for at least three different things.
NORA: It does. Continuous time makes it cleanest. Replace the transition matrix by a matrix of jump rates. The law evolves by the master equation: the rate of change of the probability at y is the probability flowing in from other states minus the probability flowing out. Gain minus loss.
DANIEL: A conservation law.
NORA: Exactly. Define the current on each edge, the flow from x to y minus the flow from y to x. The master equation says the time derivative of the law is minus the divergence of the current. Fokker–Planck in conservation form.
DANIEL: So the three meanings.
NORA: Stationary: the law doesn't change, which means the current is divergence-free. Detailed balance: the current is zero on every edge. That's thermodynamic equilibrium. In between are nonequilibrium steady states, where the law is constant but probability circulates around cycles.
DANIEL: An example of the in-between?
NORA: A walk on a cycle that always steps clockwise. The uniform law is stationary, but there's a steady current around the loop. Run it backwards in time and it goes counterclockwise. Stationary, not reversible.
DANIEL: And detailed balance is self-adjointness.
NORA: Yes. Detailed balance with respect to pi says pi of x times P of x y equals pi of y times P of y x. That's exactly the statement that P is self-adjoint on L two of pi, and it's equivalent to the stationary chain looking the same run backwards. For irreducible chains there's also Kolmogorov's criterion: around every cycle, the product of the transition probabilities one way equals the product the other way.
DANIEL: That sounds like a curl-free condition.
NORA: It is one. The log of P of x y over P of y x plays the role of a drift, and Kolmogorov's criterion says it's a gradient, the difference of log pi. For a diffusion with noise root two times a Brownian motion and invariant density pi, reversibility holds exactly when the drift is the gradient of log pi. Add a divergence-free circulation on top, and pi stays invariant, but reversibility is gone.
DANIEL: Gradient flows on one side, circulation on the other. Here's my skeptical question, though. The chain never stops moving. In what sense is anything at rest?
NORA: The path never rests. The law does. And there's a classic example of how far apart those are. The Ehrenfest urn. N balls in two urns, and at each step a ball chosen uniformly at random switches urns. Its stationary law is binomial. It's a birth–death chain, and every stationary birth–death chain satisfies detailed balance. So it's reversible.
DANIEL: No arrow of time in the dynamics.
NORA: None. Now start with urn one empty. Kac's formula says the expected return time to a state is one over its stationary probability. The empty state has probability two to the minus N. So the expected return time is two to the N. With ten balls, one thousand and twenty-four steps. The balanced state, five and five, comes back in about four steps.
DANIEL: And with ten to the twenty-three molecules?
NORA: The return is guaranteed and absurdly far away. That's Kac's resolution of the Zermelo–Boltzmann recurrence paradox. Recurrence is a theorem. Irreversibility is a statement about time scales.
DANIEL: Does the law always converge to pi?
NORA: Not without hypotheses, and the counterexample has two states. A chain that always flips. The uniform law is stationary, but if you start in state one, the law alternates forever. That's periodicity. The convergence theorem needs three things: irreducible, aperiodic, positive recurrent. Then from any start, the law converges to pi in total variation.
DANIEL: And the proof is the two walkers.
NORA: Doeblin's coupling. Run one copy from your initial law and an independent copy from pi. Aperiodicity is what makes the pair chain irreducible, so the two eventually meet. After they meet, glue them together. The distance to pi is at most the probability they haven't met yet. For the flipping chain started in different states, they never meet. They stay out of phase forever.
DANIEL: And time averages?
NORA: The ergodic theorem doesn't need aperiodicity. The flipping chain still spends half its time in each state. And in continuous time, periodicity disappears. Exponential holding times smear it out.

## Gaps, cutoff and seven shuffles
DANIEL: Now, how fast. I'd expect the PDE answer. A spectral gap, so exponential decay.
NORA: That's the first answer, and it's right as far as it goes. Take a reversible chain. Its Dirichlet form is one half the sum over pairs x and y of pi of x, times P of x y, times the square of f of x minus f of y: the discrete integral of the squared gradient. The spectral gap, one minus the second eigenvalue, is the minimum over nonconstant f of the Dirichlet form divided by the variance. That's a Poincaré inequality, with the best constant.
DANIEL: And in continuous time the variance decays like e to the minus two times the gap times t, by the same two lines as for Fokker–Planck. So where's the surprise?
NORA: Two examples. First, the lazy walk on a cycle of n sites. The eigenfunctions are Fourier modes, and the gap is about pi squared over n squared. It's the heat equation on a circle, whose first mode decays at a rate of order one over n squared. The mixing time is just under a tenth of n squared. Double n and mixing takes four times as long. The distance to equilibrium decays smoothly, like a spreading heat kernel.
DANIEL: No surprise yet.
NORA: Second, the hypercube. The states are strings of n bits. At each step, pick a coordinate at random and replace it with a fresh fair bit. The eigenfunctions are characters, and the gap is one over n. So the relaxation time is n.
DANIEL: So it mixes in time of order n.
NORA: It doesn't. It mixes at one half n log n, and abruptly. Take a thousand and twenty-four bits. One half n log n is about three thousand five hundred and fifty. The total variation distance first drops below ninety percent at step two thousand three hundred and thirty-seven, and below ten percent at step four thousand nine hundred and sixty-one. The whole drop takes a window of about two and a half n steps.
DANIEL: Why is the gap wrong?
NORA: The gap sees only the slowest mode. Here there are n modes all at the slowest rate, one per coordinate. Starting from the all-zeros string, every one of them is excited, and each contributes about e to the minus two t over n to the chi-squared distance. So you need n times e to the minus two t over n to be small. That means t beyond one half n log n.
DANIEL: And coupling?
NORA: Coupling gives n log n. Run two copies using the same coordinate and the same random bit. Once a coordinate has been chosen, the copies agree there forever, so they agree everywhere once every coordinate has been touched. That's the coupon collector's time. Off by a factor of two, but it finds the log.
DANIEL: So the probabilistic argument sees the dimension and the spectral one doesn't.
NORA: The spectral bounds bracket the truth, loosely. The upper one is about n squared log two, too big, and the lower one is of order n, too small.
DANIEL: This abrupt drop has a name.
NORA: Cutoff. A family of chains has cutoff when the distance falls from near one to near zero in a window that's negligible compared with the mixing time. The hypercube has it. Random transpositions of n cards have it, also at one half n log n. And so does the riffle shuffle.
DANIEL: Seven shuffles.
NORA: Seven shuffles. The standard model of a riffle shuffle is the Gilbert–Shannon–Reeds shuffle, and Bayer and Diaconis worked out the distance to uniform exactly, in nineteen ninety-two. For fifty-two cards: after five shuffles, total variation zero point nine two. After six, zero point six one. After seven, zero point three three. Then zero point one seven, zero point oh eight five, and zero point oh four three.
DANIEL: Is seven a theorem or a slogan? A third is a big distance. Seven doesn't give you a random deck.
NORA: Fair. Seven is where the steep drop ends and the tail begins. Between five and eight shuffles the distance falls from ninety-two percent to seventeen. From seven on, each extra shuffle roughly halves it. Seven is the knee of the curve, not perfection. The asymptotic theorem puts the cutoff at three halves log base two of n shuffles.
DANIEL: Which for fifty-two cards is about eight and a half.
NORA: About that. The asymptotics locate the window. The exact numbers show you what it looks like at fifty-two.
DANIEL: Does the cycle have cutoff?
NORA: No, and there's a clean test. For reversible chains, cutoff requires the relaxation time to be much smaller than the mixing time. On the cycle both are of order n squared, so there's no cutoff. Diffusion forgets gradually. On the hypercube, many independent directions forget at once, and that's what makes it sudden.

## Running the theory backwards
DANIEL: So far you hand me a chain and I ask for its equilibrium. MCMC flips that.
NORA: Exactly. Now you're handed the target, pi. Say a Bayesian posterior, known only up to a normalizing constant that's a high-dimensional integral you can't compute. You design a chain whose stationary law is pi, run it, and the ergodic theorem turns one long trajectory into averages.
DANIEL: How do you design a chain for pi without knowing its normalization?
NORA: Metropolis–Hastings. From x, propose a point y from some kernel q. Accept it with probability the minimum of one and a ratio: pi of y times q of y x, over pi of x times q of x y. Otherwise stay put. Pi only enters through a ratio, so the normalizing constant cancels.
DANIEL: Why is pi stationary?
NORA: Detailed balance, in one line. The flow from x to y is pi of x times q of x y times the acceptance probability. Work it out and it's the minimum of pi of x q of x y and pi of y q of y x. That's symmetric in x and y.
DANIEL: But detailed balance only buys invariance.
NORA: Right. You also need irreducibility, so the proposal must reach everywhere pi lives, and aperiodicity, which comes free if proposals are sometimes rejected. And a classic trap: with an asymmetric proposal, drop the Hastings correction, the ratio of the q's, and the chain can still converge. To the wrong law.
DANIEL: This algorithm came out of physics.
NORA: Metropolis and coauthors, in nineteen fifty-three, computing an equation of state.
DANIEL: Here's the practical question. How do I know my chain has converged?
NORA: You don't. No diagnostic computed from the output can prove convergence. A chain trapped in one mode of a bimodal posterior looks perfectly stationary, and the escape time grows exponentially in the height of the barrier. Running several chains from spread-out starts and comparing them helps, but if every chain is stuck in the same mode, they all agree.
DANIEL: A bottleneck. The narrow passage between two wells.
NORA: Yes, and a bottleneck in the state space means a small spectral gap. Bias and variance are also separate questions. The mixing time controls the bias after burn-in. The gap controls the variance of the averages. A Gibbs sampler on a two-dimensional Gaussian with correlation zero point nine nine, updating one coordinate at a time, has an autocorrelation time of about a hundred for the first coordinate. A million steps buy you the precision of about ten thousand independent samples.
DANIEL: And the diffusion version, the one I care about.
NORA: Overdamped Langevin. The drift is minus the gradient of U, the noise is root two times a Brownian motion, and the target pi is proportional to e to the minus U. Its generator is self-adjoint in L two of pi, and its Fokker–Planck equation is the Wasserstein gradient flow of relative entropy with respect to pi.
DANIEL: The continuum version of reversible MCMC. What happens when you discretize it?
NORA: A cautionary tale. The plain Euler scheme, called ULA, the unadjusted Langevin algorithm, has the wrong stationary law. Target a standard Gaussian with step size one half, and the chain's stationary variance is four thirds, not one. The fix is MALA. Use the Euler step as a proposal, and accept or reject it with Metropolis–Hastings. Now the chain is exactly pi-invariant, and the discretization bias is gone.
DANIEL: So the scheme is its own Markov chain, with its own equilibrium, and Metropolis corrects it.
NORA: Which is where we started. A numerical scheme is a Markov chain, and its stationary law isn't the PDE's unless you make it so.
DANIEL: Let me return to the philosophy. In MCMC, randomness is a tool for computing a deterministic integral. In the heat equation, it's a representation of a deterministic solution. Same thing?
NORA: I think it's the same thing seen from two ends. An expectation is an integral, and a Markov chain is a recipe for integrals over paths. When the state space is small, you solve the linear system, and the randomness is optional. When it's enormous, like a posterior in a thousand dimensions, you can't write the matrix down, but you can still take one step. Then randomness is how you integrate. Which side you compute on depends on the dimension.

## Wrap-up
DANIEL: Let's land it. Three things to remember.
NORA: One. P minus the identity is a generator. Hitting probabilities and expected hitting times solve discrete Dirichlet and Poisson problems with a maximum principle, and fair gambler's ruin gives exactly the Brownian answer. On infinite spaces, "minimal solution" is your condition at infinity.
DANIEL: Two.
NORA: Equilibrium is about currents. Stationary means divergence-free current. Detailed balance means zero current, and detailed balance is self-adjointness in L two of pi.
DANIEL: Three.
NORA: The spectral gap is a Poincaré constant. It gives you the slowest rate, not the mixing time. When many modes are equally slow, as on the hypercube, you pick up a log and a cutoff. Seven shuffles is the knee of that curve.
DANIEL: And a question to walk away with.
NORA: For reversible chains, the product condition, relaxation time much smaller than mixing time, is necessary for cutoff. For birth–death chains it's also sufficient. In general it isn't. So what structure actually forces a chain to forget all at once? There are many examples. I don't know a single criterion that covers them all.
DANIEL: The notes behind this episode are in the Markov chains chapter of the probability tour. The basics note has the dictionary between chains and PDE. Random walks on lattices and graphs has Pólya and the resistors, and the mixing times note has the hypercube and the shuffle numbers. There's also a companion essay, The discrete heat equation, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time you shuffle a deck, count to seven.
