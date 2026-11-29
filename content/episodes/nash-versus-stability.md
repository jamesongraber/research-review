---
title: The equilibrium that runs away
subtitle: Nash versus stability in game theory, evolutionary biology and mean field games, and why being an equilibrium is not the same as being found
date: 2026-11-29
notes: [gradient-play-stability, nash-stability-across-literatures, potential-games, replicator-dynamics, evolutionarily-stable-strategies, replicator-kl-lyapunov, singular-strategies-branching]
article: nash-versus-stability
description: |
  Daniel brings a definition he would have proposed himself: call a Nash equilibrium stable if the players'
  own gradient flow is attracted to it. Nora shows that it is an old idea with a long history, and that the
  two halves are logically independent: a unique Nash equilibrium that learning runs away from, and a point
  learning converges to where one player sits at the bottom of his own valley. Rosen's monotonicity
  condition, hills and whirlpools (potential and Hamiltonian games), oscillating GANs, and learning rates
  that flip stability. Then the biologists' folk theorem, where stability does imply Nash and why, the ESS,
  and adaptive dynamics, where both failure cells have names: the Garden of Eden and the branching point.
  Finally the one condition that works for every dynamic at once, and the open question of what a
  repelling equilibrium would look like on the space of measures. The formulas are in the companion article.
---

## Cold open
NORA: Here's a game I like to give people. Two players, each holding a dial. Each one pays a price for turning their own dial far from zero. But each is rewarded for turning it the same way as the other player, and that reward is strong. Ask either player for their best reply and you get the same answer: set your dial to twice whatever the other one shows.
DANIEL: Twice the other. So if you show one, I show two, and then you show four.
NORA: And the only place where both are content at once is zero. Zero is the unique Nash equilibrium, and at zero each player is strictly at the top of their own hill. Nobody gains by moving alone. Now let them learn in the most natural way there is. Each one nudges their own dial a little in whichever direction improves their own payoff right now. Start them a hair away from zero and they never come back. They run away from it together, faster and faster.
DANIEL: The unique equilibrium, and learning flees from it.
NORA: And there's a mirror image. A different game where learning converges beautifully to a single point. When you look at that point, one of the players is sitting at the bottom of a valley. Given what the other player is doing, it's the worst position available to him. And he stays there.
[pause 1.5]

## Two questions about a resting point
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora. Today's topic is the gap between being an equilibrium and being stable. Game theorists, machine learning people, evolutionary biologists and mean field game theorists all ran into it separately, named it differently, and don't entirely agree about it. And I'll confess I came in with a definition of my own. Nora, here's what I'd have proposed. Take a game where each player chooses a point in a continuous space. Let each player follow the gradient of their own payoff in their own variable. Call a Nash equilibrium stable if it's a stable rest point of that flow.
NORA: That's a good idea, and an old one with a long history. But let's separate the two halves first, because the whole episode lives in the space between them. A Nash equilibrium is a static statement. It says that no player can do better by changing their own strategy while everyone else stays put. It's a fixed point of the best-reply map. It says nothing at all about how anybody got there.
DANIEL: Whereas stability needs a dynamic.
NORA: And you have to choose one, which is already a warning sign. You chose the simplest. Each player looks at their own payoff, takes the slope only in their own variable, and moves uphill. Stack all those individual slopes into one vector field on the joint space of strategies. Rosen wrote about exactly this object in Econometrica in nineteen sixty-five, and called it the pseudo-gradient.
DANIEL: Why pseudo?
NORA: Because in general it is not the gradient of anything. Each player climbs their own hill, but the hills move whenever anybody else moves. The flow has several names: gradient play, individual gradient ascent, naive learning.
DANIEL: And did Rosen find conditions under which it works?
NORA: He did. He called his hypothesis diagonal strict concavity. In words, take any two strategy profiles. Look at how the pseudo-gradient changes from one to the other, and compare that with how the profile itself changed. The condition says those two changes always point in opposing directions. Under that condition there's exactly one Nash equilibrium, and gradient play converges to it from anywhere.
DANIEL: That's a monotone operator. The negative of the field is strictly monotone. And that's the Lasry–Lions condition. I'd recognize it in the dark.
NORA: It's the finite-player ancestor of the Lasry–Lions condition, and it plays the same two roles: uniqueness, and convergence of learning. Hold onto that, because it's where we'll end up. The proof is a single line. Monotonicity says the field always has a component pointing back toward the equilibrium, so the distance to the equilibrium can only shrink. It's in the article.
DANIEL: So when Rosen's condition holds, my definition is harmless.
NORA: When it holds, every equilibrium is stable because there's only one and it attracts everything. The interesting question is what happens when it fails.

## Nash without stability, stability without Nash
DANIEL: Then let's make my definition precise and see what breaks.
NORA: Ratliff, Burden and Sastry did that, in a conference paper in twenty thirteen and a journal paper in twenty sixteen. A differential Nash equilibrium is a point where each player's own slope vanishes and each player's own payoff is strictly concave in their own variable. So every player sits at a strict local maximum of their own payoff, holding the others fixed. A stable differential Nash equilibrium is one where, in addition, the linearized gradient play is attracting. All the eigenvalues of its Jacobian have negative real part. The control people call that a Hurwitz matrix.
DANIEL: That's my definition, word for word.
NORA: It is. Now look at what that Jacobian is. It's a matrix of blocks. On the diagonal, each player's own curvature: how my slope changes when I move. Off the diagonal, the cross effects: how my slope changes when you move. The Nash condition looks only at the diagonal blocks. The stability condition looks at the eigenvalues of the whole matrix. And the matrix isn't symmetric. It isn't the Hessian of any function.
DANIEL: And for a non-symmetric matrix, a negative diagonal tells you nothing about the spectrum.
NORA: Nothing in general. So the two conditions are logically independent. Neither implies the other. That's why I'd resist calling stability a refinement of Nash. If you want the refinement, you have to ask for both at once: Nash, and stable.
DANIEL: Show me with the cold open.
NORA: The first game. Each player's own curvature is negative, so each is at the top of their own hill. But the cross effects are strong and have the same sign in both directions. Picture both players turning their dials up together by the same small amount. My own penalty pulls me back a little. But your move raises my slope by twice as much. So on net I want to go further, and the same is true for you. Moving together along the diagonal is a runaway direction. The Jacobian has a positive eigenvalue.
DANIEL: And zero really is the only Nash equilibrium?
NORA: Each wants to be twice the other, and those two reply rules cross only at zero. Unique, strict in each player's own variable, and unstable.
DANIEL: And the mirror image.
NORA: In the second game player one's own payoff is convex. He'd like to be far from zero, so zero is the bottom of his valley. Left alone, he'd climb away from it in either direction. But player two reacts to him strongly. When player one drifts up, player two swings hard the other way, and player two's position enters player one's slope in a way that pulls him back down. Both eigenvalues come out negative. Everything converges to zero.
DANIEL: That's an inverted pendulum stabilized by feedback. Player two is acting as the controller.
NORA: That's exactly the picture. And at the resting point player one is at the worst position available to him. Any move, in either direction, would make him better off.
DANIEL: Is it some weaker kind of equilibrium, then?
NORA: No. He gains from moving alone. It isn't Nash in any sense. And these aren't curiosities. Mazumdar, Ratliff and Sastry showed in twenty twenty that gradient learning can converge to points that aren't Nash at all, and can be repelled from points that are.
DANIEL: Let me play devil's advocate. Who cares about a stable point that isn't an equilibrium? It's not a solution of the game.
NORA: Anyone who actually runs the algorithm. In machine learning the dynamic is the method. If your training procedure is gradient play, the place it stops is the answer you get, whether or not it's an equilibrium of the game you wrote down.

## Hills and whirlpools
DANIEL: Is there a geometric way to see the two failures?
NORA: There's a lovely one, from Balduzzi and coauthors at the International Conference on Machine Learning in twenty eighteen. Split the Jacobian into its symmetric part and its antisymmetric part. The symmetric part is hills. The antisymmetric part is whirlpools. Now look at the two pure cases.
DANIEL: Start with hills.
NORA: When the antisymmetric part vanishes, you have a potential game. Monderer and Shapley made that precise in nineteen ninety-six: a single function captures every player's incentive to deviate. Whenever any one player changes strategy, their gain is exactly the change in that one function. In the smooth case, gradient play is then simply gradient ascent of the potential.
DANIEL: So stability means a strict local maximum of the potential.
NORA: A nondegenerate one. And a strict maximum of the potential is in particular a maximum in each player's own coordinate. So in a potential game, stable implies Nash. One direction is repaired.
DANIEL: But not the other.
NORA: Not the other. A point can be a maximum along each coordinate axis separately and still fail to be a maximum. It can be a saddle.
DANIEL: Every calculus student meets that function. Peaked along both axes, and a valley floor rising along the diagonal.
NORA: And here's the punchline. The runaway game from the cold open is a potential game. Its cross effects are equal, so the field is a gradient. Its instability isn't rotation at all. It's a mountain pass where every coordinate direction looks like a summit, and the diagonal is a ramp up.
DANIEL: So each player is on top of their own hill, and the hill they share is a saddle. Now whirlpools.
NORA: When the symmetric part vanishes, Balduzzi's group calls it a Hamiltonian game. The simplest example: two players with numbers, where one wants to match the other's sign and the other wants to mismatch it. A continuous matching pennies. Gradient play goes around in circles. The length of the field is conserved along trajectories, so the orbits are circles around the equilibrium. It never converges and it never leaves.
DANIEL: The field is a skew operator, so it conserves a quadratic quantity, like a Hamiltonian flow conserving energy. The name fits.
NORA: And this is what kept the people training generative adversarial networks, G A Ns, up at night. A generator and a discriminator play something close to a zero-sum game. In twenty seventeen, Mescheder, Nowozin and Geiger, and separately Nagarajan and Kolter, used the imaginary parts of the Jacobian's eigenvalues to explain why GAN training oscillates. The rotational part is precisely what Balduzzi's group designed their Symplectic Gradient Adjustment to correct.
DANIEL: From the monotone-operator side, this is familiar. Strongly monotone gives exponential convergence. Merely monotone allows exactly this cycling. And the fixes are averaging the iterates, or extragradient steps.
NORA: That's the variational-inequality view. For concave games, a Nash equilibrium is the solution of a variational inequality for the pseudo-gradient, and you inherit that whole toolkit.
DANIEL: Here's what I want to know. Is stability a property of the game?
NORA: No, and this is the cleanest lesson of the whole subject. Let each player learn at their own speed. That multiplies the Jacobian by a diagonal matrix of learning rates. With two players, each choosing one number, it can't change the verdict at a differential Nash point. That's a two-line argument in the article. With three players it can. There's an example in the notes where the equilibrium is stable when everyone learns at the same rate. Make the third player a hundred times faster, and it becomes unstable.
DANIEL: Same game, same equilibrium, different verdict.
NORA: And it gets worse if you change the dynamic itself. Best response, fictitious play and no-regret dynamics can disagree about the same game. So "stable", with no dynamic named, isn't a well-defined property of an equilibrium.

## The biologists' folk theorem
DANIEL: Biologists were asking about stability long before machine learning existed. Did they hit the same wall?
NORA: They hit a different one, and the difference is the most instructive thing in this episode. Evolutionary game theory throws away rational players. You have a large population. Each individual is programmed with a pure strategy, meets others at random, and earns a payoff that counts as fitness. Strategies reproduce in proportion to fitness. The resulting flow on the frequencies is the replicator dynamics, and its rule is simple. A strategy's share grows exactly when it does better than the population average.
DANIEL: And what's the relation to Nash there?
NORA: There's a result people call the folk theorem of evolutionary game dynamics. Hofbauer and Sigmund surveyed it in the Bulletin of the American Mathematical Society in twenty oh three, and Sandholm's twenty ten book has it too. Three parts. Every Nash equilibrium is a rest point. Every strict Nash equilibrium is asymptotically stable. And every stable rest point is a Nash equilibrium.
DANIEL: The third clause is the one that failed for gradient play.
NORA: And here it holds. Take Hawk and Dove. Animals contest a resource. Hawks escalate, Doves retreat, and a fight costs more than the prize is worth. Now take a population that is entirely Doves. It's a rest point, trivially, because there are no Hawks to grow. But it isn't Nash. A lone Hawk among Doves takes everything without a fight.
DANIEL: So the rest point is a fake equilibrium.
NORA: A fake that the dynamics expose immediately. Sprinkle in a tiny share of Hawks and they outperform the average, so they grow. The replicator dynamics test every alternative strategy at a tiny share. If any alternative is a better reply, its share grows, and the rest point is unstable. So a stable rest point has no better reply available, which is the definition of Nash.
DANIEL: So "my own payoff goes up" is built into the dynamic. In gradient play the cross effects could override a player's own incentive. Here, how a rare strategy grows depends only on how it does against the current population.
NORA: That's the right reading. A rare invader is too rare to change the environment it's being tested in, so nobody's reaction enters at first order.
DANIEL: What about the other direction, Nash but unstable?
NORA: That survives. The Stag Hunt has a mixed equilibrium that repels. And rock, paper, scissors is the famous case. The equilibrium plays each with probability one third. The orbits are closed loops around it, so it's stable in the weak sense but never attracts. And look at the payoff matrix: a win against a loss, a loss against a win. It's antisymmetric.
DANIEL: The whirlpool again. A Hamiltonian game, in biology.
NORA: The same structure. And it's fragile. If a win is worth more than a loss costs, the orbits spiral in to the equilibrium. If a loss costs more, they spiral out toward the boundary, cycling ever closer to pure rock, then pure paper, then pure scissors.
DANIEL: Where does the evolutionarily stable strategy fit? The E S S.
NORA: Maynard Smith and Price defined it in nineteen seventy-three, as a static condition. A rare mutant must do strictly worse against the resident population than the resident does against itself. If it ties, there's a tiebreaker: the resident must do better against the mutant than the mutant does against its own kind. Taylor and Jonker proved in nineteen seventy-eight that an ESS is asymptotically stable under the replicator dynamics. The converse fails, though you need at least three strategies to see it.
DANIEL: So the logic runs the other way from mine.
NORA: Exactly the other way. The biologists chose a static condition designed to guarantee dynamic stability. You took Nash and added stability as an extra axiom. And for an interior ESS there's a Lyapunov function that will make you smile: the relative entropy of the equilibrium with respect to the current state.
DANIEL: The Kullback–Leibler divergence as a Lyapunov function. That's an entropy method.
NORA: And what makes it decrease is a negative definiteness condition on the payoff matrix. File that away. It's the monotonicity again, coming in through the back door.

## Arriving versus staying
DANIEL: You said biologists hit a different wall. So far they seem to have avoided mine.
NORA: Within the replicator dynamics, yes, because the strategies are fixed and invaders are tested whole. Now let the strategy be a continuous trait instead: body size, or an allocation fraction. Evolution proceeds by rare mutations of small effect. A mutant either invades the resident population or dies out. That's adaptive dynamics. The key object is invasion fitness: the growth rate of a rare mutant with one trait, in a population of residents with another.
DANIEL: A payoff with two arguments: the mutant's trait and the resident's.
NORA: And the trait drifts in the direction in which mutants can invade. Dieckmann and Law wrote that drift down as the canonical equation in nineteen ninety-six. It's gradient play for a population with a single trait: climb the slope of invasion fitness, evaluated at the resident. The landscape moves as the resident moves.
DANIEL: So the same wall should appear.
NORA: It does, and the biologists made it into vocabulary. At a point where the drift stops, there are two questions. Does evolution get there? Eshel called that convergence stability, in nineteen eighty-three. And once it's there, can any nearby mutant invade? That's evolutionary stability, the continuous-trait version of the ESS. Evolutionary stability is about the mutant's own curvature, the analogue of Nash. Convergence stability also involves the mixed effect of the resident's trait on the mutant's slope. That mixed term separates them, exactly as the off-diagonal blocks did for gradient play.
DANIEL: Four combinations, then.
NORA: And Geritz, Kisdi, Meszéna and Metz classified them in nineteen ninety-eight. Both stable: a continuously stable strategy, a C S S, where evolution arrives and stays. Neither: a repeller. Uninvadable but repelling: they called it a Garden of Eden. A paradise you can never reach.
DANIEL: That's Nash without stability. And the fourth cell?
NORA: Convergence stable but invadable: an evolutionary branching point. The population converges to it, and once there, mutants on either side can invade. The population splits into two types that diverge.
DANIEL: So the cell that economists treat as a pathology, stable but not an equilibrium, is a mechanism in biology.
NORA: It's how a single population becomes two. The standard example is Dieckmann and Doebeli, nineteen ninety-nine. Individuals compete hardest with those most similar to them, and resources are spread around a single peak. If competition is narrower than the spread of resources, the population climbs to the peak, and then crowding at the peak makes being different in either direction pay. The clustering itself creates the pressure that splits the cluster. That deserves its own episode.
DANIEL: Let me ask why, though. The replicator dynamics got stable-implies-Nash for free. The canonical equation didn't. What's the difference?
NORA: The replicator dynamics test whole alternatives. The canonical equation, like gradient play, only feels a local slope. Whether the resident sits at a peak or in a dip of the mutant's fitness landscape is a curvature fact, a second-order fact. And the dynamic mixes that curvature with how the landscape shifts when the resident itself moves.
DANIEL: First-order dynamics can't see second-order conditions without contamination from the cross terms.
NORA: That's a good slogan, and I think it's the honest one.

## One condition for every dynamic
DANIEL: We've learned that stability depends on the dynamic, and even on the learning rates. Is there any notion that doesn't?
NORA: Yes, if you're willing to make it a property of the game rather than of the equilibrium. Hofbauer and Sandholm defined stable games in the Journal of Economic Theory in twenty oh nine. The payoff field of the population has to be monotone, in the decreasing sense. Shift the population from one state to another, and the payoffs, on net, move against the shift. Strategies become relatively less attractive as more of the population crowds into them.
DANIEL: Congestion, in other words.
NORA: Congestion is the typical example. And for stable games, many standard evolutionary dynamics converge globally to the set of Nash equilibria, all at once. You don't have to pick your dynamic, because the game makes the choice not matter.
DANIEL: So the same inequality appears three times. Rosen's diagonal strict concavity for players with continuous strategies. Hofbauer and Sandholm's stable games for populations. Lasry and Lions for mean field games.
NORA: Three faces of one condition. And in mean field games it buys you the same two things. Uniqueness of the equilibrium, and convergence of learning schemes. Cardaliaguet and Hadikhanloo brought fictitious play to mean field games in twenty seventeen and proved it converges for potential games with congestion-type couplings. Pérolat and coauthors proved convergence of online mirror descent under monotonicity. Potential mean field games are the symmetric case: the hills without the whirlpools, where the equilibrium is the optimality condition of a planner's problem.
DANIEL: Then under monotonicity the whole gap closes. What about mean field games without it?
NORA: That's the open part. Without monotonicity you can have several equilibria. What has no good theory yet, as far as I'm aware, is the failure mode: a mean field game equilibrium that is perfectly legitimate, a solution of the forward-backward system, and yet repels the natural learning flow. That's the stable-versus-Nash gap on the space of probability measures, the Wasserstein space.
DANIEL: Which raises the question of which learning flow is natural. Fictitious play? Mirror descent? Something an economist would believe?
NORA: Which is the same lesson as before. You have to name the dynamic. Macroeconomists faced the same issue with expectations. Their version is called E-stability: a rational expectations equilibrium counts only if least-squares learners would find it. It's another literature that bolted stability onto equilibrium, and it's a story for another episode.
DANIEL: So let me ask the title question directly. Why do these literatures disagree?
NORA: Because each one chose a different thing to be primary. In biology the dynamic is primary. Selection is the physics, and Nash is a derived notion. The replicator's structure, testing invaders at a small share, then gives stable-implies-Nash. In economics Nash is primary, a fixed point of rational best replies, and a dynamic is a story about how players might have got there. So stability becomes an extra axiom. In machine learning the dynamic is the algorithm you actually run, and the equilibrium is sometimes secondary. And in mean field games, equilibrium with rational expectations is the core object, learning is a recent addition, and monotonicity happens to be the condition under which the question disappears.
DANIEL: And whenever there's more than one equilibrium, a further question appears: which one gets picked.
NORA: Equilibrium selection, yes. That's a different question from today's, and it has its own episode coming.

## Wrap-up
DANIEL: Let's land it. If I keep one idea from today?
NORA: Being an equilibrium is a statement about each player's own direction. Being stable is a statement about the whole coupled flow. The cross effects, how my incentive changes when you move, are what separate them. The replicator dynamics close one direction, because invaders are tested directly against the current population. Monotonicity closes both directions, for every reasonable dynamic at once.
DANIEL: And the wrong turns?
NORA: Three. Treating stability as a refinement of Nash, when neither implies the other in general. Treating stability as a property of the game, when it's a property of the game and the learning rule together, down to the learning rates. And assuming the coordinate-wise picture is the whole picture, when a point can be a summit in every player's own direction and still be a saddle.
DANIEL: And a question to walk away with.
NORA: What is a stable differential Nash equilibrium for a mean field game? You'd linearize some learning flow on the space of measures around an equilibrium, and ask whether it attracts. Then you'd look for an equilibrium that solves the system but repels the flow, the mean field version of the runaway dials. I don't know of a clean example, and I'd love to see one.
DANIEL: The two games from the cold open, with their eigenvalues, Rosen's one-line proof, the learning-rate example, the linearization that makes the replicator folk theorem work, and the three faces of monotonicity side by side, are in the companion article, The equilibrium that runs away, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time someone tells you an equilibrium is stable, ask them: stable under what?
