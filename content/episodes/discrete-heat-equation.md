---
title: Will the drunkard get home?
subtitle: Markov chains as a heat equation you can compute by hand, from a gambler's luck to seven shuffles
date: 2026-11-28
notes: [markov-chain-basics, hitting-times-and-harmonic-functions, moran-fixation-probability, stationary-distributions-and-ergodic-theorem, mixing-times-and-spectral-gap, random-walks-on-lattices-and-graphs, continuous-time-markov-chains, markov-chain-monte-carlo]
article: discrete-heat-equation
description: |
  Daniel and Nora tell the story of Markov chains as the PDE world in miniature. Why a random walker always
  finds its way home on a city grid but may be lost for good in three dimensions. Why a gambler's chances
  behave like the temperature in a rod, and why bold play beats timid play at roulette. How a circuit of
  resistors hides the geometry of a random walk. What "equilibrium" means when probability is still flowing
  in circles. Why a deck of cards becomes random almost all at once, around seven shuffles. And how Markov
  chain Monte Carlo runs the whole theory backwards. The formulas are in the companion article.
---

## Cold open
NORA: Picture a man who has had far too much to drink, trying to get home through a city laid out on a perfect grid. At every corner he picks one of the four directions at random. No memory, no plan. Here's the surprising part. He gets home. Not probably. Certainly, if you're willing to wait.
DANIEL: However far away he starts?
NORA: However far. Now give him wings. A drunk bird, flapping off each second in a random direction: north, south, east, west, up or down. The bird makes it back to its nest only about a third of the time. Two times out of three, it never returns.
DANIEL: So one extra dimension is the difference between home and lost forever.
NORA: Probabilists have a saying for it. A drunk man will find his way home, but a drunk bird may get lost forever. You'll often see it credited to the mathematician Shizuo Kakutani, though nobody seems quite sure where it started. The theorem behind it is better documented. George Pólya proved it in nineteen twenty-one. By the end I'd like you to feel why two is the borderline, and to watch the same answer fall out of a circuit of resistors.
[pause 1.5]

## The random walk hiding in the heat equation
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora, a mathematician who has worked across probability, PDE, economics and biology. Today's subject is Markov chains, and I want to test a claim I keep hearing: that a Markov chain is the world of partial differential equations in miniature. Nora, is that a theorem or a slogan?
NORA: First, what a Markov chain is, because the idea is very plain. A system sits in one of a list of states: a street corner, a gambler's bankroll, the order of a deck of cards. At each tick it jumps to a new state at random, and the odds depend only on where it is now, not on how it got there. The past matters only through the present.
DANIEL: Memoryless wandering.
NORA: Yes. And here's the moment that made the slogan literal for me. Take the heat equation on a grid and solve it with the simplest explicit scheme, the one everyone writes on a whiteboard. Each new temperature is a weighted blend of the old temperature at that point and at its neighbours. Now push the time step right up to the edge of stability. At exactly that edge, the point's own old value drops out, and the new temperature is simply the average of its neighbours.
DANIEL: And an average of the neighbours is...
NORA: A random walk. Read the weights as probabilities: step to each neighbour with equal chance. The numerical scheme and the drunkard are the same object.
DANIEL: So the stability condition is really the condition that the weights can be read as probabilities.
NORA: For this scheme, exactly. Take a smaller time step and you still have a chain, a lazy walker who sometimes stays put. Take a larger one and the centre weight turns negative, the update stops being an average, and the scheme blows up. More generally, any explicit scheme whose weights are nonnegative and add up to one is a Markov chain in disguise. Kushner and Dupuis built a whole method for Hamilton–Jacobi–Bellman equations on this: the scheme is a controlled random walk, and its value function is your numerical answer.
DANIEL: That's home territory for me. Monotone schemes are the ones you can prove converge to viscosity solutions.
NORA: And it's the same monotonicity. The property that makes the convergence proof work is the property that lets you read the scheme as a random walk.
DANIEL: Let me push on the philosophy, though. The heat equation is deterministic. So is the scheme. Where does randomness come in, and does it do any work?
NORA: It does work, but not in the equation. Any averaging operator can be read as an expectation. The temperature at a point after a hundred steps is the average starting temperature wherever a walker released from that point ends up after a hundred steps. That's only a change of language, but it gives you new moves. You can stop a walker the first time it touches the boundary. You can run two walkers side by side and wait for them to meet. The randomness isn't in the equation. It's in the proof.
DANIEL: And the rest of the dictionary?
NORA: Expected values evolve by a backward heat equation. The distribution itself evolves by a discrete Fokker–Planck equation. Nearly every object in parabolic and elliptic PDE has a twin here, and on a finite state space you can compute each one by hand.
DANIEL: Which is also what a mean field game looks like when the players have only finitely many states.
NORA: Exactly. But today I want to stay with the simplest chains, because each of them comes with a story.

## The gambler's luck is a temperature
DANIEL: Give me a story, then. Where does a chain start to look like an elliptic problem?
NORA: In a casino. A gambler walks in with fifty dollars and wants to leave with a hundred. She bets a dollar at a time on a fair coin and stops at a hundred or when she's broke. What's her chance of leaving rich?
DANIEL: By symmetry, a half.
NORA: Right. Now ask for her chance from every possible bankroll. Take forty dollars. After one bet she has forty-one or thirty-nine, with even odds. So her chance from forty is the average of her chances from the two neighbouring bankrolls.
DANIEL: The average of the neighbours again.
NORA: Again. A function whose value everywhere is the average of its neighbours is called harmonic. It's what temperature does in a rod at equilibrium, with one end held hot and the other cold. Here the ends are fixed too: certain success at a hundred dollars, certain failure at zero. So the gambler's chance is the steady temperature of that rod. A straight line. From forty dollars, forty percent.
DANIEL: That trick of looking one step ahead. Is that the whole method?
NORA: Very nearly. Probabilists call it first-step analysis. Ask instead how long the game lasts on average, and the same trick hands you a Poisson problem instead of a Laplace problem. From fifty dollars, the fair game lasts two thousand five hundred bets on average. These aren't approximations to the Brownian answers. They're exact, because a discrete second difference is exact on straight lines and parabolas.
DANIEL: Now make the casino behave like a casino.
NORA: American roulette, betting on red. You win each bet a little less than half the time, about forty-seven percent. Same gambler, same fifty dollars, same goal. Betting one dollar at a time, her chance of reaching a hundred is about half a percent.
DANIEL: Half a percent? From a game that's only slightly unfair?
NORA: Half a percent. Bet ten dollars at a time and it climbs to about thirty-seven percent. Put the whole fifty on a single spin and it's forty-seven.
DANIEL: But every bet loses the same amount per dollar on average. Why should the size of the stake matter?
NORA: Because the stake decides how many steps the house edge gets to act. Think of the edge as a steady headwind and the luck as gusts. Over many small bets the wind keeps pushing, while the gusts mostly cancel each other out. One bold bet gives the wind a single chance. So in a game tilted against you, bold play beats timid play. The full table is in the article.
DANIEL: Good advice. But when I have harmonic functions, I want a maximum principle.
NORA: You get one, with the proof you already know. At an interior peak, the value is the average of the neighbours and none of them is higher, so they all sit at the peak too. Walk toward the boundary and the peak spreads all the way out. So on a finite set, the boundary values pin the solution down.
DANIEL: What if the bank has no upper limit?
NORA: Then it gets instructive. Give her a game tilted in her favour, with no target, playing until she's broke, if ever. Her chance of ruin is still an average of its neighbours, and ruin at zero is still certain. But now two different solutions fit. One says she's ruined for sure. The other says her chance of ruin fades as her bankroll grows.
DANIEL: And the truth?
NORA: The fading one. The true probability is the smallest nonnegative solution. That word "smallest" is quietly doing the job of a boundary condition at infinity, just as you'd need one for an exterior problem.
DANIEL: You promised me some biology.
NORA: Evolution is a gambler too. Take a population of fixed size, the Moran process. At each step one individual reproduces, with odds favouring the fitter type, and a random individual dies to make room. The number of mutants wanders up and down like a bankroll, and both ends, none and all, are absorbing. So without new mutations the population always ends up all one type, even when the deterministic replicator equation predicts a stable mixture. Chance destroys coexistence.
DANIEL: And a single mutant's chance of taking over is the gambler's chance of breaking the bank.
NORA: Exactly that. With no selection, a lone mutant's chance is one in the population size, because every individual is equally likely to become everyone's ancestor. That's the yardstick: selection favours a type when it beats those odds. And small populations can be stark. In a four-player Stag Hunt, a lone stag hunter earns nothing, never reproduces, and has exactly zero chance of taking over.

## Why the bird gets lost
DANIEL: Back to the drunkard and the bird. Why should dimension decide whether you come home?
NORA: First, turn "coming home" into something you can count. Each time the walker leaves home, it has the same chance of ever coming back, because the walk has no memory and each return is a fresh start. If return isn't certain, the number of visits home is like flipping a coin until the first tails: finite on average. If return is certain, the visits never stop. So the question is whether the expected number of visits home is finite.
DANIEL: The expected number of visits. That's the Green's function at the origin.
NORA: Yes, the heat kernel at the origin, added up over all time. Now picture the cloud of places the walker might be. It spreads by the familiar diffusive law: four times the time buys you twice the distance. Your chance of being at home is roughly one share among however many sites the cloud covers. On a line, the cloud covers only a short stretch, the chance fades slowly, and the visits pile up without limit. In the plane, the cloud is a disc whose area grows in step with time, and the chance of being home fades like the terms of the harmonic series.
DANIEL: Which diverges, but only just.
NORA: Only just. The drunkard keeps coming home, but the visits accumulate painfully slowly, like a logarithm. In space, the cloud is a ball whose volume outruns time, the chance fades faster, and the total number of visits stays finite.
DANIEL: Where does the bird's one third come from?
NORA: In three dimensions you can compute the expected number of visits home, counting the start. It's about one and a half. Since the visits behave like those coin flips, one and a half visits on average means a return chance of about one in three. That's the bird.
DANIEL: Is this about grids or about dimension? What if he cuts diagonally across blocks?
NORA: Nothing changes. Any walk in the plane with no drift, steps that aren't too wild, and genuine use of both directions comes home. Local details wash out. What matters is how the room grows far away. Brownian motion has the same dichotomy: in PDE language, the Newtonian potential only decays at infinity from dimension three up.
DANIEL: Now the resistors.
NORA: My favourite dictionary in the subject. Build the grid out of wire, with an identical resistor on every edge. Hold one junction at one volt and another at zero, and let the current settle. Kirchhoff's laws say that at every other junction, the voltage is the average of its neighbours' voltages.
DANIEL: Harmonic again.
NORA: Harmonic, with the same boundary values as a hitting probability. So the voltage at any junction is exactly the chance that a walker starting there reaches the one-volt point before the zero-volt point. Voltage is probability. And the chance that a walker escapes from home to far away is governed by how easily current flows from home out to infinity. The walk is recurrent exactly when the total resistance to infinity is infinite.
DANIEL: So the drunkard comes home because the plane is a bad conductor.
NORA: And you can see it without computing anything. Draw square rings around home, one inside the next, and short out each ring with a perfect conductor, which can only help the current. Now the current must cross from ring to ring through bands of wires in parallel. The number of wires in a band grows only in proportion to the ring's size, so its resistance shrinks only in proportion. The bands are in series, so their resistances add up like the harmonic series again. Infinite. The drunk man comes home.
DANIEL: And in space?
NORA: In space the rings become spherical shells, and their area grows like the square of the radius, much faster. Send a current outward and it spreads so thin that the energy it burns on the way to infinity is finite. Finite energy means finite resistance. The bird's world conducts too well. There's room for the current, and the bird, to get away.
DANIEL: A pretty analogy. Does it buy anything?
NORA: A lot. Resistance becomes the hidden geometry of the graph. The expected round trip between two points is proportional to the resistance between them. And since adding wires can only lower resistance, you can compare walks on messy graphs by comparing circuits, without solving anything.

## What equilibrium means
DANIEL: Let's talk about the long run. Everyone says "equilibrium", and I suspect they don't all mean the same thing.
NORA: At least three. It's cleanest in continuous time, where the chain jumps at random moments instead of on a clock. Then the distribution obeys the master equation, which reads like an accountant's ledger: the probability of a state changes by what flows in, minus what flows out. Gain minus loss.
DANIEL: A conservation law.
NORA: Exactly, with a current of probability along every edge. Now the three meanings come apart. Stationary means nothing piles up anywhere: inflow balances outflow at every state. Detailed balance is much stronger: the current is zero along every single edge. That's thermodynamic equilibrium. And in between are steady states where probability circulates around loops.
DANIEL: Give me a picture of the in-between.
NORA: A roundabout. Cars enter and leave each stretch at the same rate, so a snapshot looks frozen. But traffic is flowing around the circle the whole time. A walker on a ring who only ever steps clockwise is exactly that. Its long-run distribution is perfectly even, but play the film backwards and it runs counterclockwise. You can tell which way time is going.
DANIEL: And detailed balance is when you can't tell.
NORA: Yes. A chain in detailed balance looks the same run forwards or backwards. For a PDE person, the clean translation is that the operator is self-adjoint in the right weighted space. Kolmogorov also gave a lovely test: go around any loop of states, and the odds of going round one way must match the odds the other way.
DANIEL: That sounds like a curl-free condition.
NORA: It is one. Under detailed balance, the tilt of every jump comes from a potential, the logarithm of the equilibrium probabilities. For diffusions it's the same story. Reversible means the drift points straight downhill on a potential landscape. Add a swirl on top, and you can keep the equilibrium but lose reversibility.
DANIEL: Gradient flows on one side, circulation on the other. Hold that thought. My skeptical question first. The chain never stops moving. In what sense is anything at rest?
NORA: The path never rests. The distribution does. And there's a beautiful example of how far apart those are, the Ehrenfest urn. Two urns, some balls between them. At each step you pick a ball at random and move it to the other urn. It's a toy model of gas leaking between two halves of a box, and it's in detailed balance. No arrow of time anywhere in the rules.
DANIEL: Then where does the arrow of time come from?
NORA: From waiting times. Kac proved a wonderfully simple fact: the rarer a state is in the long run, the longer the average wait to return to it, in exact proportion. Start with ten balls all in one urn. The average wait to see that again is about a thousand steps. The balanced state, five and five, comes back in about four. Now imagine every molecule of a room full of gas instead of ten balls.
DANIEL: The return is guaranteed, and absurdly far away.
NORA: That was Kac's answer to an old objection against Boltzmann, Zermelo's recurrence paradox: a closed system must eventually come back near where it started. It must. Recurrence is a theorem. Irreversibility is a statement about time scales.
DANIEL: Does the distribution always settle down?
NORA: Not without hypotheses, and the counterexample is tiny. A switch that flips every second. In the long run it's on half the time, so the even split is its equilibrium. But if you know it started on, you know exactly where it is at every later second. It never settles. That's periodicity.
DANIEL: And when there are no such traps, why does it settle?
NORA: One of the most charming proofs in probability, due to Doeblin. Start one walker wherever you like, and a second one already in equilibrium. Let them wander independently until they meet, then tie them together. After that you can't tell them apart, so the distance from equilibrium is at most the chance they haven't met yet. And two flipping switches that start out of step? They never meet. They stay out of phase forever.
DANIEL: Which is why continuous time never has the problem.
NORA: Right. Random waiting times smear the rhythm out. A PDE person's intuition is continuous-time intuition, so it never learns to check.

## Seven shuffles
DANIEL: Now, how fast. My PDE instinct says there's a spectral gap, the distance to equilibrium decays exponentially, end of story.
NORA: That's the first answer, and often it's right. The spectral gap is the decay rate of the slowest mode, the last ripple to flatten out. In PDE terms it's the best constant in a Poincaré inequality: a measure of how fast heat spreads. Think of heat on a ring of sites. The slowest mode is one long wave around the ring. Double the ring and it takes four times as long to fade, the diffusive scaling, and the distance to equilibrium drains away smoothly. Here the gap tells the whole story.
DANIEL: When doesn't it?
NORA: Picture a row of a thousand coins, all heads. At each step you pick one coin at random and toss it again. Equilibrium is every pattern equally likely. The gap says the slowest mode fades on a time scale of a thousand steps, one per coin. But the row isn't really mixed until around three and a half thousand. And it looks nothing like gentle decay. For the first two thousand steps or so, the distance from randomness hardly moves. Then it falls, fairly abruptly, and the bigger the row, the more abrupt the fall.
DANIEL: Why does the gap get it wrong?
NORA: Because the gap sees only the slowest mode. Here there are a thousand modes at the slowest rate, one per coin, and starting from all heads every one of them is excited and has to die down. A coupling shows the same thing. Run two rows of coins with the same choices. Once a coin has been picked, the two rows agree there forever. So they match completely once every coin has been touched. That's the coupon collector's problem: the last few stickers in an album take ages. It overestimates by about a factor of two, but it finds the extra logarithm that the gap misses.
DANIEL: So the probabilistic argument sees the dimension, and the spectral one doesn't.
NORA: Exactly. And that sudden drop has a name, cutoff. The distance stays near its maximum, then collapses in a window that's short compared with the whole run. The coins have it. Random swaps of pairs of cards have it. And so does the most famous example of all.
DANIEL: Shuffling a deck.
NORA: Shuffling a deck. The standard model of a riffle shuffle is named for Gilbert, Shannon and Reeds. In nineteen ninety-two, Bayer and Diaconis worked out exactly how far a fifty-two card deck is from random after each shuffle, measured by total variation: the largest difference in probability you could detect between your deck and a truly random one. After five shuffles it's still above ninety percent. After six, about sixty. After seven, about a third. After that, each shuffle roughly halves what's left.
DANIEL: Let me push. A third is a long way from random. Is "seven shuffles" a theorem or a slogan?
NORA: Fair push. Seven doesn't make the deck random. Seven is the knee of the curve, where the cliff ends and the slow tail begins. And the asymptotic theory for very large decks places the cliff at about eight and a half shuffles for fifty-two cards, not seven. The asymptotics tell you where the cliff is. Only the exact numbers tell you what it looks like for a real deck. They're tabulated in the article.
DANIEL: Does the ring have a cutoff?
NORA: No, and there's a clean reason. For a reversible chain to have cutoff, the slowest mode has to fade much faster than the whole mixing time. On the ring those two times are comparable, so it forgets gradually. With the coins, many independent directions forget at once, and that's what makes it sudden.

## Running the theory backwards
DANIEL: So far you hand me a chain and I ask where it settles. Markov chain Monte Carlo, MCMC, flips that around.
NORA: Exactly. Now you're handed the equilibrium and asked to build a chain that settles there. Why? Because it's often a distribution you can describe but can't compute with. A Bayesian posterior, say. You know how plausible any parameter value is compared with any other, but the overall normalizing constant is an integral in a thousand dimensions that nobody can evaluate.
DANIEL: And the chain gets around the integral how?
NORA: The recipe goes back to Metropolis and his coauthors in nineteen fifty-three, physicists computing an equation of state. From where you are, propose a random move. If the new point is more probable, go. If it's less probable, go only sometimes, and the less probable it is by comparison, the less often you go. Otherwise stay put. Notice that you only ever compare two points. The unknown constant is shared by both, so it cancels.
DANIEL: Why does that land on the right distribution?
NORA: Detailed balance. The rule is rigged so that, in equilibrium, the flow from any point to any other is exactly matched by the flow back. Zero current on every edge. Lopsided proposals need an extra correction, the one Hastings is named for. Forget it, and the chain still converges. To the wrong answer.
DANIEL: The practical question. How do I know my chain has converged?
NORA: You don't. No test computed from the output can prove it. Picture a landscape with two deep valleys and a high ridge between them. A chain exploring one valley looks perfectly settled, and the time to cross the ridge grows exponentially with its height. Running several chains from scattered starts helps. But if they're all stuck in the same valley, they agree beautifully and they're all wrong.
DANIEL: A bottleneck. And a bottleneck should mean a small spectral gap.
NORA: Exactly. And slow mixing has two costs that people tend to blur: how long you wait before the samples can be trusted, and how much each extra sample is worth. A sampler that moves one coordinate at a time along a long, thin diagonal ridge just inches along. A million steps can be worth about ten thousand independent samples.
DANIEL: Now the diffusion version, the one I actually care about.
NORA: Langevin dynamics. Picture a ball rolling downhill through a landscape while being kicked at random. Shape the landscape so its valleys sit where the target probability is high, and the ball's long-run distribution is the target. And here's the thought you were holding. Its Fokker–Planck equation is a gradient flow of relative entropy in the Wasserstein geometry of optimal transport. Sampling, seen this way, is gradient descent on the space of probability measures.
DANIEL: And when I discretize it?
NORA: The opening theme comes back. The obvious Euler scheme, the unadjusted Langevin algorithm, is itself a Markov chain with an equilibrium of its own, and it isn't the target. On the standard bell curve, with a step size of one half, its variance comes out a third too large. The fix: use the Euler step only as a proposal, then accept or reject it with the Metropolis rule. Now the chain lands exactly on the target.
DANIEL: So a numerical scheme is a Markov chain, and its equilibrium isn't the PDE's unless you make it so.
NORA: Which is where we started.

## Wrap-up
DANIEL: Let's land it. If I keep one idea from today?
NORA: A Markov chain is a heat equation you can compute by hand. A scheme with positive weights is a random walk, a gambler's chances are a steady temperature, and the spectral gap is how fast heat spreads. And the probabilistic language earns its keep with new arguments: stop a walker at the boundary, let two walkers meet, collect every coupon.
DANIEL: And the hidden assumptions?
NORA: That's the other lesson. Every surprise today was a hypothesis the continuum quietly carries. A condition at infinity, picked out by the word "smallest". Periodicity, which continuous time never shows you. And dimension, hiding in the constants, so the gap alone misses the cliff.
DANIEL: And a question to walk away with.
NORA: Cutoff. We know many chains that forget all at once: the coins, random swaps of cards, the riffle shuffle. For reversible chains there's a necessary condition, that the slowest mode fades much faster than the whole mixing time. For chains that only step up or down by one, like the gambler's, that condition is also enough. In general it isn't. So what structure really forces a chain to forget all at once? I don't know a single criterion that covers all the examples.
DANIEL: The formulas behind today, the gambler's odds, the resistor argument, the shuffle numbers and the Metropolis rule, are in the companion article, The discrete heat equation, in the Listen tab. The notes themselves are in the Markov chains chapter of the probability tour. Nora, thank you.
NORA: Thank you, Daniel. And next time you shuffle a deck, count to seven. Then maybe add one more.
