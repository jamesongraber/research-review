---
title: Which equilibrium?
subtitle: Trembling hands, rare mistakes, learning and vanishing viscosity, four ways of choosing among equilibria and what they have in common
date: 2026-12-07
notes: [stag-hunt-risk-dominance, ess-refinements, stochastic-stability, adaptive-learning-e-stability, gradient-play-stability, nash-stability-across-literatures, entropy-solutions-physical-entropy, euler-shock-entropy-selection, discounted-stationary-mfg]
article: which-equilibrium
description: |
  A model with several equilibria has not finished its job. Daniel and Nora start with Rousseau's stag hunt,
  where two equilibria pass every static test and yet a population that makes rare mistakes spends almost all
  its time at one of them. Then four literatures that each had to choose: game theorists with trembling
  hands, perfect and proper equilibria and the ESS; evolutionary theorists with basins, risk dominance,
  stochastic stability and the one-third rule; gas dynamicists with shocks, where the conservation laws
  allow a jump and its reverse and the second law keeps only one; and macroeconomists with E-stability,
  learnable sunspots and escapes. The common recipe is to put back something the model left out, let it
  vanish, and keep what survives, and the answer depends on what you put back. The formulas are in the
  companion article.
---

## Cold open
NORA: Two hunters are waiting in the forest for a stag. It takes both of them to bring it down, and each has to stay at their post. Then a hare runs past. Either hunter can catch the hare alone, and a hare is a decent dinner. But if one of them goes after it, the stag gets away and the other hunter goes home with nothing.
DANIEL: That's Rousseau.
NORA: The Discourse on Inequality, seventeen fifty-five. Now look at it as a game. If we both hunt the stag, neither of us wants to change. If we both chase hares, neither of us wants to change either. Two equilibria, and both are strict: any change of mind costs you something. They pass every static test that game theory has ever devised.
DANIEL: And everyone prefers the stag.
NORA: Everyone prefers the stag. Now take a large population playing this game over and over. Let them respond sensibly to what the others are doing, and let each of them make a mistake once in a long while. Ask where that population spends its time. The answer is that it is hunting hares, almost always. The better the players get at not making mistakes, the closer that comes to always.
DANIEL: So the theory says there are two answers, the dynamics say there's one, and it's the one nobody wanted.
[pause 1.5]

## The unfinished model
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora. Today's question is short: when a model has several equilibria, which one do you get? Last time we talked about Nash and stability we ended on exactly this, and promised it its own episode. Nora, start with why it's a real problem and not just an embarrassment.
NORA: It is an embarrassment, and it's a useful one. An equilibrium concept is supposed to be a prediction. If it hands you two answers, the model hasn't finished its job. Something that matters has been left out. So every field that meets multiplicity ends up doing the same thing: it adds a second principle to choose among the first principle's answers. That's called equilibrium selection, or in game theory, refinement.
DANIEL: And today is a tour of the second principles.
NORA: Four of them, from four communities that mostly didn't talk to each other. Game theorists, who perturbed the players. Evolutionary theorists, who looked at populations with noise. People in gas dynamics and conservation laws, who had the problem a century earlier and solved it with the second law of thermodynamics. And macroeconomists, who asked whether anyone could learn their way to the equilibrium.
DANIEL: Let me guess the thread. I'm a PDE person. When a problem has too many solutions, my reflex is to regularize. Add a small parameter that makes the problem well posed, solve it, and send the parameter to zero. Whatever survives the limit is the solution I meant.
NORA: That reflex is the thread. Nearly everything today has that shape. Put back something the idealized model threw away: mistakes, noise, friction, a finite number of players, a history. Let it become small. Keep what survives. The interesting part is that the survivor depends on what you put back.
DANIEL: Then let's see the first one.

## Trembling hands
NORA: The game theorists started with a complaint about Nash equilibrium. Nash asks that my strategy be a best reply to yours. It says nothing about what happens if you do something you weren't supposed to do. So some Nash equilibria rest on threats or choices that only make sense if nobody ever slips.
DANIEL: And Selten's answer was to make people slip.
NORA: Selten's trembling hand. Imagine every player intends a strategy, but their hand shakes, so every available action gets played with some tiny positive probability. An equilibrium is called perfect if it's still a best reply against some sequence of those shaky opponents, as the shaking dies away. It survives small mistakes.
DANIEL: Some sequence. Not every sequence.
NORA: Some sequence, and that matters, hold onto it. Myerson then noticed that not all mistakes are equally plausible. A mistake that costs you a great deal should be much rarer than one that costs you little. Build that into the trembles and you get proper equilibrium. Every proper equilibrium is perfect, and every perfect equilibrium is Nash.
DANIEL: Where does the biologists' notion sit? The evolutionarily stable strategy.
NORA: Above both. That's a result van Damme recorded in nineteen eighty-seven. Take the evolutionarily stable strategy of Maynard Smith and Price, view it as a symmetric equilibrium of a two-player game, and it is proper, hence perfect, hence Nash. And the intuition is nice. A mutant invading a population and an opponent's hand trembling are the same kind of event. Both push the profile a little away from where it was. The evolutionarily stable strategy asks that the resident win strictly against any such push.
DANIEL: Strictly. So it's a stronger demand than surviving trembles.
NORA: Much stronger, and you can see it in the silliest game there is. Give everyone a payoff of zero whatever happens. Then everything is a best reply to everything, trembles included. Every strategy is perfect and proper. But nothing is evolutionarily stable, because no resident ever strictly beats an invader. Perfection asks that mistakes don't strictly hurt you. Evolutionary stability asks that invaders be strictly punished.
DANIEL: There's a geometric consequence hiding there. If the resident strictly beats every nearby alternative, there can't be another equilibrium nearby.
NORA: Right. An evolutionarily stable strategy is isolated. If a game has a whole continuum of equilibria, you can have perfect and proper equilibria all along it, and not one point of it is evolutionarily stable.
DANIEL: Fine. Now bring this machinery to the forest. Stag, or hare?
NORA: And here's the disappointment. Both are strict equilibria. A strict equilibrium survives any tremble, any reasonable ranking of mistakes, any small invasion. So both are perfect, both are proper, both are evolutionarily stable.
DANIEL: The whole ladder of refinements, and it says nothing.
NORA: It does what it was built for. Refinements delete equilibria that are defective. They can't choose between two equilibria that are both sound. For that you have to do something Selten's trembles don't do. You have to let the mistakes accumulate.

## The long run belongs to the hare
DANIEL: Then let's put a population in the forest.
NORA: Start with no noise at all. A large population, a fraction hunting stag, and strategies that do better than average grow. That's the replicator dynamics from last time. With the usual payoffs, three for a shared stag, two for a hare, nothing for waiting alone, the tipping point is at two thirds. If more than two thirds of the population hunts stag, stag hunting spreads to everyone. Below two thirds it collapses to hare.
DANIEL: Why so lopsided?
NORA: Because the hare pays the same whatever anyone else does. Stag only becomes the better bet when you're quite sure of your partner. So hare has the bigger basin of attraction, two thirds of the line against one third.
DANIEL: But that's not a selection. The deterministic dynamics just tell me the answer depends on where I start.
NORA: Exactly, it's a statement about history. It does give us a name, though. Harsanyi and Selten called the equilibrium with the larger basin risk dominant. Equivalently, it's the best reply when you think your partner is a coin flip. The equilibrium everyone prefers is called payoff dominant. And the two notions are logically independent. In our forest, stag is payoff dominant and hare is risk dominant.
DANIEL: So now add the mistakes.
NORA: Nineteen ninety-three. Kandori, Mailath and Rob in one paper, Peyton Young in another. A finite population. Each period people play a best reply to what the population is doing, except that each of them, independently, with a tiny probability, does the wrong thing. Now nothing is absorbing. From all stag you can get to all hare and back, if enough people err at once. It's a Markov chain with a unique stationary distribution, and you ask where that distribution sits as the mistake probability goes to zero.
DANIEL: And the answer is in how many simultaneous mistakes each escape needs.
NORA: That's the whole argument. To tip a hare population over to stag, you need two thirds of the population to err in the same period. To tip a stag population over to hare, you need only one third. Each extra simultaneous mistake multiplies the probability by a tiny number. So one escape is astronomically rarer than the other, and as mistakes become rare, the population is found at hare essentially all the time. The states that keep positive weight in that limit are called stochastically stable, and here there's exactly one: the risk dominant equilibrium.
DANIEL: This is large deviations. It's a particle in a double well with small noise. The invariant measure concentrates in the well that's harder to climb out of, and the time between escapes is exponential in the barrier.
NORA: It's precisely that picture, with the number of mistakes playing the role of the barrier height. And notice what kind of selection it is. It isn't a statement about where you start. Wait long enough and the starting point is forgotten. The noise has vanished from the answer, and it's still the thing that decided it.
DANIEL: A viscosity that goes to zero and leaves its fingerprint. Does it depend on the noise model?
NORA: The fine print does. Take the biologists' version, the Moran process: a finite population, one birth and one death at a time, fitness depending only weakly on the game. Now you can ask two different questions. Is a single stag hunter, dropped into a hare population, more likely to take over than a neutral mutant would be? Or: is stag more likely to take over hare than hare is to take over stag?
DANIEL: Those sound like the same question.
NORA: They have different answers. Nowak, Sasaki, Taylor and Fudenberg showed in two thousand and four that the first holds exactly when the tipping point is below one third. That's the one third rule. The second holds when the tipping point is below one half, which is risk dominance again. And the notes record a trap here: people often state the one third rule as the comparison between the two strategies. It isn't. One third is the comparison with a neutral mutant.
DANIEL: So there's a strip between a third and a half where a strategy is favored over its rival and still does worse than neutral.
NORA: Yes. And one more piece of fine print: order of limits. At a fixed population size, with rare mutations, both equilibria keep some weight. The weights are in the ratio of the two takeover probabilities. It's only as the population grows that this ratio blows up and one state takes everything. The exact formulas are in the write-up.
DANIEL: So three criteria, basin size, mutual takeover, long-run occupation, and in this little game they all point at the hare.
NORA: All at risk dominance, against payoff dominance. Which is a question Nash, perfection and evolutionary stability could not even pose.

## A jump and its reverse
DANIEL: You said the gas dynamics people had this problem a century earlier.
NORA: They did, and I think it's the cleanest selection story in mathematics. Compressible gas, one dimension, the Euler equations. Conservation of mass, momentum and energy. Smooth solutions break down, so you have to allow jumps. Riemann studied discontinuous solutions in eighteen sixty. Rankine, in eighteen seventy, and Hugoniot, in the late eighteen eighties, wrote down what conservation demands across a jump.
DANIEL: The jump conditions. Fluxes in equal fluxes out.
NORA: And here's the trouble. Those conditions are symmetric in the two sides. If a jump from one state to another satisfies them, so does the same jump run backwards. Take air coming in at Mach two. Conservation allows a shock where it slams down to subsonic speed, the density goes up by a factor of about two and two thirds, and the pressure by four and a half. It equally allows the reverse: slow, dense, high-pressure gas that spontaneously leaps to Mach two and thins out.
DANIEL: An expansion shock. Which nobody has ever seen.
NORA: Because the second law forbids it. Compute the entropy of the gas on each side. Across the compression shock it goes up. Across the reverse it goes down by the same amount. So the second law keeps one and throws out the other, and what happens instead of an expansion shock is a smooth fan.
DANIEL: Let me say that in game language, because I think it's exact. The jump conditions are the equilibrium conditions. They're static, they're symmetric, and they admit too much. Entropy is the refinement.
NORA: That's how I think of it. And then the mathematicians abstracted it. Lax and Oleinik in the nineteen fifties, and Kruzhkov in nineteen seventy for a single conservation law in several space dimensions. Kruzhkov's entropy solutions exist, they're unique, and two of them never drift apart. And for most of those equations there's no gas and no thermodynamics at all. Burgers' equation, traffic flow. The word entropy stays, and the convexity and dissipation stay. The physics doesn't.
DANIEL: This is something I've wondered about. Is the entropy condition a law, or a recipe?
NORA: In gas dynamics it's a law. Everywhere else it's a recipe, and the recipe is your reflex from earlier. Add a little viscosity to the equation. Now solutions are smooth and unique. Send the viscosity to zero. The limit is the entropy solution. Arguably that's the more basic characterization, and it needs no physics.
DANIEL: And that's where viscosity solutions of Hamilton–Jacobi equations get their name. The vanishing viscosity method, not entropy.
NORA: Crandall and Lions, nineteen eighty-three. And in one space dimension the two theories are literally the same statement: a function is the viscosity solution of the Hamilton–Jacobi equation exactly when its derivative is the entropy solution of the corresponding conservation law. In higher dimensions that dictionary breaks, because the gradient solves a system. But the logic carries over: vanishing viscosity selects the stable branch.
DANIEL: So Selten's trembling hand is vanishing viscosity for games. Theorem or slogan?
NORA: Slogan, and here's where it strains. In Kruzhkov's world the limit is unique. In Selten's it isn't. Remember, perfect means there's some sequence of trembles that supports you. Different trembles support different equilibria, which is why Myerson had to start ranking them. And even on the PDE side the answer depends on what you add. Regularize a conservation law with a little dispersion instead of a little viscosity and you generally get a different limit, full of oscillations.
DANIEL: So the selected solution isn't a property of the equation alone. It's a property of the equation and the ghost of whatever you removed.
NORA: Which is the honest way to say it. The second law earns its authority from physics. In a game, you have to argue for your noise.

## Can anyone learn it?
DANIEL: The fourth community. Macroeconomists.
NORA: Their models have rational expectations: everyone's forecast of the economy is correct, given that everyone acts on that forecast. That's a fixed point, the same fixed point as a mean field game equilibrium. And such models can have many of them. Including sunspot equilibria, where some irrelevant variable matters only because everybody believes it does.
DANIEL: And the selection principle?
NORA: Ask whether anyone could learn it. Marcet and Sargent, and then the Evans and Honkapohja book, built this up. Give agents a forecasting rule with parameters, and let them re-estimate it as data arrive, like econometricians. Their beliefs drive their actions, their actions generate the data, and so there's a map from believed parameters to actual ones. An equilibrium is a fixed point of that map. It's called E-stable if beliefs that start nearby drift back to it. We did the mechanics in an earlier episode.
DANIEL: So E-stable equilibria are the learnable ones, and that's the cut.
NORA: That's the cut, and it's been used for decades to choose among rational expectations equilibria. It's the macro cousin of asking a Nash equilibrium to be stable under a learning flow. And it inherits every warning from that episode. Stability depends on the learning rule. In gradient play, even changing the players' relative learning speeds can flip the verdict. And a learning flow can come to rest where there's no equilibrium at all.
DANIEL: Does learnability at least kill the sunspots? That would be the sales pitch.
NORA: No, and that's the surprise. Woodford showed in nineteen ninety that agents can learn to believe in sunspots. If their forecasting rule includes the irrelevant variable, learning can converge to an equilibrium where it really does matter. So the principle selects, but not always what you hoped it would select.
DANIEL: Is there anything it must rule out? Could every equilibrium be learnable?
NORA: Not if there's more than one. There's a counting argument from topology I love. Suppose the belief map sends a ball into itself. Count its fixed points with signs, and the total has to be one. Every E-stable fixed point counts plus one. So if they were all E-stable, there would be exactly one of them. The moment you have several equilibria, at least one is unlearnable.
DANIEL: In one dimension that's just a graph crossing the diagonal. The crossings have to alternate.
NORA: Stable, unstable, stable. Like the forest: stag, tipping point, hare.
DANIEL: But then learning has the same weakness the replicator had. Two learnable equilibria, and which one you reach depends on where your beliefs started.
NORA: Unless there's noise that never dies. If agents discount old data, every shock keeps moving their beliefs by a fixed small amount, forever. Beliefs then hover in a band around a learnable equilibrium. And once in a very long while, an unlucky run of shocks carries them out of the basin.
DANIEL: Double well again.
NORA: Double well again. The standard example is Cho, Williams and Sargent, Escaping Nash Inflation, two thousand and two. A government learns about the trade-off between inflation and unemployment. The average dynamics pull it to a high-inflation outcome. But rare runs of data convince it the trade-off can't be exploited, and it escapes toward low inflation, until the average dynamics pull it back. So stable under learning and where the economy spends its time are two different questions.
DANIEL: Which is the stochastic stability question from the forest, asked about beliefs.

## Do the principles agree?
DANIEL: Let me line them up. Tremble the players and take a limit: perfect and proper. Put noise in a finite population and take a limit: stochastic stability. Put viscosity in the equation and take a limit: entropy solutions. Run a learning dynamic and keep what attracts: E-stability. When do these agree?
NORA: Sometimes trivially. If the game is monotone, in the sense of Rosen or of Lasry and Lions, there's one equilibrium and nothing to select. In the forest, the population-based criteria agree on risk dominance, and the static refinements abstain. But you can already see daylight between them. The one third rule and the one half rule differ. And deterministic dynamics select by where you start, while noisy dynamics select by which state is hardest to leave. In a simple coordination game those happen to rank the equilibria the same way. Nothing says they must in general.
DANIEL: And in mean field games? That's where I'd want to use this.
NORA: Then the candidates are all on the table at once. A mean field game without monotonicity can have several equilibria. We saw that even a monotone one can, in the stationary problem with a discount, and there the counting argument makes learnability a genuine cut. You could select by learning. You could select by a vanishing regularization, in the spirit of entropy solutions. You could go back to finitely many players, where noise and finiteness are restored, and ask what the limit remembers. Which of these agree, and which is the right model for a given application, is, as far as I know, mostly open.
DANIEL: It's also not purely a mathematical question. The gas has the second law. A market doesn't.
NORA: That's the point I'd most like people to keep. A selection principle is a claim about what the idealized model left out. For a gas it's dissipation, and nature settles the matter. For hunters, or households, or cells, you have to say what the missing ingredient is, mistakes, mutation, learning, finiteness, and defend it.

## Wrap-up
DANIEL: Let's land it. One idea to keep.
NORA: Multiple equilibria mean the model is unfinished. Selection finishes it by restoring something small that was idealized away, and then letting it vanish. What survives carries the fingerprint of what you restored. Viscosity gives one answer and dispersion another. One kind of tremble supports one equilibrium and another kind a different one. Rare mistakes in a population pick the equilibrium that's hardest to leave, which need not be the one everybody prefers.
DANIEL: And the wrong turns?
NORA: Three. Expecting refinements to choose between two sound equilibria, when all they do is discard defective ones. Reading a bigger basin as a selection, when without noise it's only a statement about history. And reading learnable as selected. Several equilibria can be learnable, sunspots among them, and the noisy long run can still prefer one.
DANIEL: And a question to walk away with.
NORA: Take one model with several equilibria and run every principle on it. Trembles, vanishing noise, learning, the limit from finitely many players. Where do they agree, and when they disagree, what is each one seeing that the others miss? The two-strategy coordination game is the one place where we can do the whole calculation by hand, and that's in the article.
DANIEL: The definitions of perfect and proper, the mistake counting, the one third rule with its finite-population corrections, the Mach two shock with its entropy check, and the fixed-point count are in the companion article, Which equilibrium, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And if you're ever in that forest: it isn't that the stag is a bad idea. It's that the hare is harder to talk people out of.
