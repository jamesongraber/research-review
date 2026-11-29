---
title: How opinions move
subtitle: Consensus, polarization and persuasion, from a committee of averagers to a judge who knows she is being played
date: 2026-11-29
notes: [degroot-consensus, bounded-confidence-models, kinetic-opinion-models, bayesian-persuasion, markov-chain-basics, stationary-distributions-and-ergodic-theorem, wright-fisher-and-kimura-diffusion, attention-clustering-theorems]
article: how-opinions-move
description: |
  Daniel and Nora follow opinions through four models, each a step further from pure mechanism. DeGroot's
  committee of averagers, where opinion is a random walk read backwards, consensus needs a little
  self-confidence, and influence is the stationary distribution. Golub and Jackson's answer to when such a
  crowd is wise, and why persuasion bias makes connections matter more than accuracy. Bounded confidence,
  where pure compromise splits a population into camps, and the two R puzzle of why the camps end up twice
  the confidence range apart. Toscani's gas of opinions, whose Fokker–Planck limit turns consensus or
  polarization into a single ratio and turns out to be the Wright–Fisher diffusion in disguise. And Kamenica
  and Gentzkow's prosecutor, who cannot lie, cannot hide evidence, faces a judge who knows his every move,
  and still raises the conviction rate from thirty to sixty percent. The formulas are in the companion article.
---

## Cold open
NORA: Picture a courtroom. The judge knows the statistics: seven defendants out of ten who come before her are innocent. She wants to convict the guilty and acquit the innocent, nothing more. The prosecutor wants convictions, full stop. He can't lie. He can't hide evidence. All he can do is choose which investigation to run, and the judge sees exactly which investigation he chose and exactly what it found.
DANIEL: So she knows the game is tilted in his favour.
NORA: She knows every detail of it. And with the best investigation he can design, she ends up convicting six defendants out of ten.
DANIEL: When seven out of ten are innocent.
NORA: When seven out of ten are innocent. Nobody is fooled, and nobody is irrational. And yet the prosecutor has moved her a long way. That's where we'll end up today. To get there we'll watch opinions move in three other ways: by averaging, by ignoring people who are too far away, and by the random jostling of a crowd.
[pause 1.5]

## A committee of averagers
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora, a mathematician who has worked across probability, PDE, economics and biology. Today: how opinions move through a population. Consensus, polarization and persuasion. Nora, I want to come back to that judge, but where does the story start?
NORA: With a committee. In nineteen seventy-four the statistician Morris DeGroot asked a simple question. A group of experts each holds an opinion about some unknown quantity, and they have to act as one. How do they get to a common view? His answer, which has antecedents in the social psychologist John French in the nineteen fifties, is that everybody averages. Each member decides how much to trust each of the others. Then every member replaces their opinion by the trust-weighted average of everyone's opinions. And they do it again. And again.
DANIEL: A linear iteration. The same stochastic matrix applied over and over.
NORA: Yes, and here's the picture I find most useful. Take one member, call her Alice. Put a walker on Alice. The walker picks one of the people Alice trusts, with probability equal to her trust in them, and walks over. Then from that person, the same again. After ten rounds of averaging, Alice's opinion is the average of the original opinions over wherever that walker might be standing after ten steps.
DANIEL: So an opinion is an expectation over a random walk. The update is the backward equation of a Markov chain.
NORA: Exactly. Averaging is a discrete heat equation on the network of trust. Opinions are temperatures, and heat flows along the trust links.
DANIEL: Then I know what happens. If the network is connected, the temperature evens out.
NORA: Almost. You need two things. Connected in the strong sense: everyone can reach everyone by following trust. And no periodicity. Picture two people who each trust only the other, and give no weight at all to themselves. Every round they swap opinions. Forever.
DANIEL: The chain has period two, so its powers never settle down.
NORA: Right. Give either of them even a sliver of self-confidence and the oscillation dies. Then the group reaches consensus.
DANIEL: Consensus on what, though? Not the plain average, I assume.
NORA: That's the interesting part. The consensus is a weighted average of the starting opinions, and the weights come from the same random walk. Run the walker for a very long time and it spends a certain fraction of its time at each person. That fraction is that person's share of the final agreement. Call it their influence. In the language of Markov chains, it's the stationary distribution.
DANIEL: Which solves its own fixed point equation.
NORA: And the equation reads, in words: you are influential if you are trusted by influential people. Sociologists call that eigenvector centrality. Google's PageRank is the same object for web pages.
DANIEL: Give me a case I can picture.
NORA: Three people in a row. The one in the middle listens equally to herself and both neighbours. Each person at an end listens equally to herself and to the middle. The middle person ends up with three sevenths of the influence, and each end with two sevenths. In general, when trust is mutual and everyone weights their contacts equally, influence is simply proportional to how many contacts you have.
DANIEL: So in the averaging world, a voice moves a crowd by being central, not by being right.
NORA: Hold onto that, because the next question is whether that's a problem.

## Is the crowd wise?
DANIEL: Is it?
NORA: Here's the hopeful version of the question. Suppose there is a true answer, and everyone starts with an independent noisy guess at it. Some guesses are too high, some too low. If the society simply took the plain average of everyone's first guesses, the law of large numbers would deliver the truth as the population grows. But a society of averagers doesn't take the plain average. It takes the influence-weighted average.
DANIEL: So the question is whether a weighted average still obeys a law of large numbers.
NORA: And in twenty ten Ben Golub and Matthew Jackson gave an answer that is beautifully clean. A large society of averagers converges to the truth if and only if the influence of its single most influential member shrinks to zero as the society grows.
DANIEL: That sounds close to a tautology. A weighted average of independent errors is small exactly when no weight is large.
NORA: It's one line of Chebyshev, yes. The content is in what it rules out. Take a star: one person in the middle, everyone else connected only to them. However large the star grows, the hub keeps a fixed share of the influence, so the hub's personal error never washes out. More generally, they show that any small group which gets a steady share of attention from everyone else destroys the wisdom of the crowd. They call these prominent groups.
DANIEL: A newsroom. A handful of celebrities.
NORA: That's the natural reading. And there's one more observation of theirs that I love. Whether the society gets the right answer has nothing to do with how fast it reaches agreement. A society can agree quickly on the wrong answer, or slowly on the right one.
DANIEL: Speed is the spectral gap. Wisdom is the size of the largest entry of the stationary distribution. Two different features of the same matrix.
NORA: Exactly that.
DANIEL: Let me play devil's advocate. Nobody behaves like this. A sensible person who hears the same rumour from three friends, who all got it from the same source, should count it once.
NORA: And an averager counts it three times. Peter DeMarzo, Dimitri Vayanos and Jeffrey Zwiebel gave that failure a name in two thousand three: persuasion bias. People don't discount information they've already heard as it echoes back to them through the network. And they showed it has teeth. In their model, how much you sway a group depends on how well connected you are, not only on how accurate you are. And opinions on many separate issues collapse onto a single left to right line.
DANIEL: That's a striking prediction. It sounds like politics.
NORA: It does. And whether real people are naive averagers is something you can test. In lab experiments on small networks, Chandrasekhar, Larreguy and Xandri estimated that only about one participant in ten in villages in India, and about half of a group of university students in Mexico, behaved like Bayesians. Most of the rest followed simple averaging-style rules.
DANIEL: So the naive model isn't a straw man. I'll keep that in mind for the end, when our judge is a perfect Bayesian.

## Listening only to the near
DANIEL: But averaging always ends in consensus, at least inside a connected group, and the world plainly doesn't. Where does lasting disagreement come from?
NORA: The simplest answer is that people stop listening to people who are too far from them. It's called bounded confidence. Everyone has a confidence range. Opinions within your range, you take seriously. Opinions outside it, you ignore.
DANIEL: So the trust weights depend on the opinions themselves. The model stops being linear.
NORA: And it stops being guaranteed to agree. There are two classic versions. In the Hegselmann–Krause model, made popular by a paper in two thousand two, picture a town meeting held every day. At each meeting everyone moves to the average of all the opinions within their range, all at once. In the Deffuant model, from Guillaume Deffuant, Gérard Weisbuch and colleagues in two thousand, people meet in random pairs. If the two are close enough, each moves part of the way toward the other. If not, they shrug and walk on.
DANIEL: And what do you see?
NORA: Start with opinions spread evenly along a line, from one extreme to the other. With a wide confidence range, everyone eventually agrees. With a narrow one, the line breaks up into clumps. Inside each clump, total agreement. Between clumps, silence. Narrow the range and you get more clumps. In Deffuant's model there's a nice rule of thumb from simulations: each camp swallows a stretch of opinion about two confidence ranges wide. So halve the range, and you double the number of camps.
DANIEL: Polarization out of pure compromise. Nobody ever moves away from anybody.
NORA: That's the part that surprises people. Every single interaction is conciliatory. The fragmentation comes entirely from who is willing to talk to whom.
DANIEL: How far apart do the camps end up?
NORA: Here's a puzzle that has stood for nearly twenty years. In Hegselmann–Krause there's an easy argument that the final camps are at least one confidence range apart. If two camps were closer, they'd still hear each other and keep moving. But in simulations with many people, the camps end up about twice that far apart. A little more, in fact, around two point two ranges. Vincent Blondel, Julien Hendrickx and John Tsitsiklis called it the two R conjecture, with R standing for the range.
DANIEL: Why twice?
NORA: Their explanation is a lovely thought experiment. Take two equal camps, a bit more than one range apart, so they can't hear each other. That's a perfectly good equilibrium. Now drop one tiny undecided person exactly halfway between them. That person is within range of both camps. Both camps hear them, so both lean a little toward the middle. Now the camps are closer, the gap falls below one range, they hear each other, and they merge.
DANIEL: So one small moderate destroys the equilibrium.
NORA: However small. They proved that two equal camps survive this test exactly when they're at least two ranges apart. And the intuition for the simulations is that when many people start spread out, a few stragglers are always left between camps as they form, playing the role of that tiny moderate.
DANIEL: Is the whole thing a theorem?
NORA: The stability statement is. That typical starting points actually end up in stable configurations is still a conjecture. A preprint from twenty twenty-five announces a proof in a weaker, averaged sense, and I haven't checked its details. As far as I know, the full statement is open.
DANIEL: I've seen clumps like this before, in the attention layers of transformers. Tokens collapsing into a few clusters that then merge very slowly.
NORA: Same family of dynamics: each agent attracted to the agents near it. And there too, the hard question isn't whether clusters form. It's which of the many possible cluster patterns the dynamics actually picks.

## A gas of opinions
DANIEL: Now you're speaking my language. A population that large shouldn't be tracked person by person. I want a density, and an equation for it.
NORA: That's what the kinetic theorists did. In two thousand six Giuseppe Toscani took the pairwise picture literally. Opinions are like the velocities of molecules in a gas, and a conversation is like a collision. Each person moves a fraction of the way toward the other. That's compromise. And each also gets a small random kick, which he calls self-thinking: the news, a conversation somewhere else, second thoughts. Opinions live between two extremes, the rule is built so that nobody is ever kicked past an extreme, and people near the extremes are harder to move.
DANIEL: So it's a Boltzmann equation for the density of opinions.
NORA: Exactly that. And without the noise, it's a gas that cools. Every encounter shrinks the gap between the two people by a fixed fraction, the average opinion never changes, and the whole population collapses onto that average. It's a granular gas, losing a little energy in every collision until everything moves together.
DANIEL: And with the noise?
NORA: Then there's a contest. Compromise pulls everyone toward the mean. Noise spreads them out. Toscani takes a limit in which each encounter changes opinions only very slightly but there are very many encounters, with the noise shrinking at just the right rate compared with the compromise. Expand the collision operator to second order, and out comes a Fokker–Planck equation: a drift toward the mean opinion, and a diffusion that fades as you approach the extremes.
DANIEL: That's the grazing limit, the one that takes Boltzmann to Landau. Many small collisions instead of a few large ones.
NORA: Toscani compares it to the quasi-elastic limit for granular gases, but yes, that's the spirit. And the answer depends on a single number: the strength of the noise relative to the strength of compromise.
DANIEL: Which is what you'd expect. Rescale time, and only the ratio survives.
NORA: And the steady states are explicit, which is the part I like. If the diffusion dies off fast enough near the extremes, nobody ever ends up there. With a little noise you get one moderate peak in the middle. Turn the noise up past a threshold, and that single peak splits into two camps, one on either side of the centre, but still clear of the edges.
DANIEL: And if the diffusion dies off more slowly?
NORA: Then you get a shape you'll recognize, a beta distribution. In fact, after a change of variable, the equation is exactly the Wright–Fisher diffusion of population genetics, with mutation. Noise plays the role of genetic drift. Compromise plays mutation, always pulling back toward a fixed point. And as in genetics there's a threshold. Weak noise gives a bump in the middle. Strong noise gives a U shape, with the population piling up at both extremes.
DANIEL: So the same rule of conversation can produce consensus or polarization, and what decides it is one ratio, together with how people harden near the edges.
NORA: That's the moral. The formulas for both steady states, and where the thresholds sit, are in the article.
DANIEL: Does the machinery get used beyond opinions?
NORA: Toscani and his colleagues used the same tools for wealth: kinetic models of a market, where trades are the collisions, with steady states that have Pareto tails. There are kinetic models with strong opinion leaders, a second population that the followers are drawn toward. And Deffuant's model, on a fully mixed population, has its own Boltzmann-type rate equation, worked out by Ben-Naim, Krapivsky and Redner. Its solutions end as a few sharp spikes, with tiny minor clusters stranded between the big ones.
DANIEL: The stragglers again.
NORA: The stragglers again.

## Persuading a Bayesian
DANIEL: Everything so far has been mechanical. People average, or ignore each other, or get jostled. Nobody is trying to move anybody. Let's go back to the courtroom.
NORA: This is Emir Kamenica and Matthew Gentzkow, two thousand eleven, a paper called Bayesian Persuasion. There's a sender who wants to move a receiver's action, and a receiver who is a perfect Bayesian. The sender can't lie and can't hide results. What he can do is design the experiment: which witnesses to call, which forensic tests to run. He commits to the design, the receiver sees the design, and then the result comes out for everyone.
DANIEL: Then I'm skeptical from the start. If the judge is rational and knows the design, how can the prosecutor gain anything? Evidence can't push a rational person's belief in a predictable direction.
NORA: You've just stated the key fact, and it's exactly right. Before the evidence arrives, the judge's expected belief afterwards is the belief she holds now. Beliefs are a martingale. No experiment, however clever, can move her average belief at all. Economists call this Bayes plausibility. And Kamenica and Gentzkow show it's the only constraint: any spread of beliefs that averages back to the prior can be produced by some experiment.
DANIEL: So he can't move her beliefs on average. But what he cares about isn't her belief. It's her verdict.
NORA: That's the whole trick. Her verdict is a threshold. She convicts if guilt is at least as likely as innocence. Below the threshold nothing changes. She acquits whether she's at thirty percent or at zero. So the prosecutor wants to split her beliefs: push some of them up to sit exactly on the threshold, and let the rest fall all the way to zero, where they cost him nothing.
DANIEL: Walk me through the numbers.
NORA: Three defendants in ten are guilty. Design the investigation so that every guilty defendant produces a damning result, and so do three innocent defendants out of every seven. When the judge sees a damning result, guilt and innocence are now exactly equally likely, so she convicts. When she sees a clean result, she knows for certain the defendant is innocent. Damning results come up six times in ten. So she convicts six times in ten.
DANIEL: Against three in ten if the prosecutor simply revealed everything.
NORA: And none at all if he revealed nothing, because her prior says acquit. Notice two features. When she acquits, she's certain. When she convicts, she's exactly on the fence. Both turn out to be general properties of the best persuasion.
DANIEL: And the general answer?
NORA: Draw the sender's payoff as a function of the receiver's belief. Now take the smallest concave function that sits above that graph everywhere. In one dimension, picture a string pulled taut over the top of the graph. In more dimensions, a sheet stretched over it from above. The height of that roof at the prior is exactly the best the sender can do. It's called the concavification, a word economists took from Aumann and Maschler's work on repeated games with incomplete information.
DANIEL: The smallest concave function above an obstacle. Nora, that's an obstacle problem. Fully nonlinear, but an obstacle problem.
NORA: It is. Where the roof sits strictly above the graph, it's flat in some direction. Where it touches, it agrees with the graph. Adam Oberman has a paper deriving exactly this kind of equation for convex envelopes. And the martingale picture is the other face of the same thing: the sender is choosing the law of a belief martingale that starts at the prior, to make the expected payoff at the end as large as possible.
DANIEL: A control problem on the law of a martingale. I could have been doing economics all along.
NORA: Two quick consequences. If the sender's payoff is concave in the receiver's beliefs, he should reveal nothing. If it's convex, he should reveal everything. And one real surprise: making the sender's and receiver's interests more closely aligned can make the sender reveal less.

## Wrap-up
DANIEL: Let me try to put these together. In DeGroot's world people are moved without noticing. Influence is centrality, information gets counted twice, and a prominent few can pull a whole society away from the truth.
NORA: With bounded confidence, compromise itself produces camps, and the stragglers in between decide how far apart they end up. In the kinetic picture, consensus or polarization comes down to one ratio, noise against compromise.
DANIEL: And with Kamenica and Gentzkow, the listener knows everything, and is still moved.
NORA: But only in one way, and that's the idea I'd keep. No evidence, however cleverly designed, can move a rational listener's average belief. What a persuader moves is the spread of beliefs, and through it, any decision that depends on belief in a nonlinear way. Naive listeners can be moved on average. Rational ones only in distribution.
DANIEL: And a question to walk away with?
NORA: Two. The first is the two R conjecture: camps that end up twice the confidence range apart, proved for stable configurations, still not proved for where typical starting points actually go. The second is the bigger one. The experiments say real people are a mixture of averagers and Bayesians. We have clean theory at both ends, and for the averagers we even have the kinetic limit. Which of these, or what mixture, describes how real opinions move is a question the data have only begun to answer.
DANIEL: The formulas behind today are in the companion article, How opinions move, in the Listen tab: the random walk behind consensus, the Fokker–Planck limit and its two steady states, and the concave envelope with the courtroom worked out. Nora, thank you.
NORA: Thank you, Daniel. And the next time someone shows you evidence, ask who designed the experiment.
