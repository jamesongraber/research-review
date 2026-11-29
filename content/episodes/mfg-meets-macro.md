---
title: The economists got there first
subtitle: Mean field games meet macroeconomics, from a continuum of worried savers to the "monster equation"
date: 2026-11-29
notes: [econ-vocabulary-for-mfg, bewley-huggett-aiyagari, master-equation-and-rational-expectations, infinite-horizon-vs-steady-state]
article: mfg-meets-macro
description: |
  Daniel and Nora tell the story of how macroeconomists built stationary mean field games a decade before
  the name existed, and what happened when the two literatures met. What an economist means by
  "equilibrium" (a fixed point, not a steady state), the economists' own genealogy through games with a
  continuum of players, and the Bewley–Huggett–Aiyagari model of households saving against bad luck. Why the
  interest rate must sit below the rate of impatience, why the borrowing limit is a state constraint and
  piles up an atom of people at the wall, and why an infinite horizon does not make a problem stationary.
  Then aggregate shocks, the distribution as a state variable, Krusell and Smith's shortcut, and Moll's
  argument that the master equation, the "monster equation", is something no real household could solve.
  The formulas are in the companion article.
---

## Cold open
NORA: Here's a story about a gift that came back. In the mid nineteen eighties and early nineties, three economists, Bewley, Huggett and Aiyagari, wrote down a model of a whole economy of households. Each household saves to protect itself against bad luck. Each one solves a dynamic programming problem, taking the interest rate as given. And the interest rate is whatever makes the savings of the entire population add up.
DANIEL: An optimal control problem coupled to the distribution of the players. That's a mean field game.
NORA: It's a stationary mean field game, more than a decade before Lasry and Lions gave the subject its name. Economists had been solving them for years. Then the mathematicians arrived, and they brought a present: the master equation, a Bellman equation on the space of probability measures, for when the whole economy is hit by shocks at once.
DANIEL: And the economists were grateful.
NORA: Some of them. In twenty twenty-six Benjamin Moll, one of the economists who did the most to bring the mathematics over, published a paper calling it the monster equation. His argument was that no real household could possibly be solving it, so perhaps the model shouldn't ask them to.
[pause 1.5]

## Two words for one fixed point
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora, a mathematician who has worked across probability, PDE, economics and biology. Today we're crossing a border I've stood at for years: mean field games, M F G, on one side, and macroeconomics on the other. Nora, when an economist and I talk, we use the same equations and still seem to misunderstand each other. Why?
NORA: Because you start from different ends. You start from a system of PDEs and ask whether it's well posed. An economist starts from an equilibrium concept. Agents optimize while taking something as given: prices, or the distribution of everyone else, or other people's strategies. And that something is itself produced by everyone's optimization.
DANIEL: So equilibrium means a fixed point.
NORA: A fixed point of a best-response map. That's the first trap. You hear "equilibrium" and think of a rest point of an ODE, something that doesn't move. To an economist a dynamic equilibrium can be a whole time path, with prices rising and falling and people's fortunes changing. It's an equilibrium because everyone's expectations about that path are borne out by it.
DANIEL: When do the two meanings coincide?
NORA: Only after the economist writes the model recursively and then imposes stationarity on purpose. That's an extra assumption, and we'll come back to how much it hides.
DANIEL: Where does the fixed point idea come from, historically?
NORA: The classic version is Arrow and Debreu's competitive equilibrium. A list of prices, one for every good, such that when every consumer and every firm optimizes at those prices, every market clears at once. Supply meets demand everywhere simultaneously. Now squint at it. Each agent solves an optimization problem against a field it takes as given. Then you aggregate everyone's choices, and the aggregate has to regenerate the field.
DANIEL: That's exactly the mean field game loop. Solve the Hamilton–Jacobi–Bellman equation against a flow of measures, push the measure forward with the resulting feedback, and demand that you get the same flow back.
NORA: The prices play the role of the mean field. Arrow–Debreu is the finite-agent, static ancestor of what you do.
DANIEL: Do economists know that, or is it something mathematicians say to flatter them?
NORA: They have their own genealogy, and it's worth knowing because it's how they'll place your work. In nineteen sixty-four Aumann studied markets with a continuum of traders, so that no single trader can move a price. In nineteen seventy-three Schmeidler proved that equilibria exist in games with a continuum of players, what are called nonatomic games. In nineteen eighty-four Mas-Colell restated it for anonymous games, where your payoff depends on your own action and on the distribution of everyone else's.
DANIEL: Negligible players optimizing against a distribution.
NORA: Exactly. So an economist will tell you that a mean field game is the dynamic, stochastic-control version of nonatomic game theory. That's the right framing to use when you talk to them.
DANIEL: And when they write down the dynamic part?
NORA: You'll recognize the equation immediately, wearing different clothes. The state is wealth. The control is consumption. The drift is income, plus interest earned on wealth, minus what you consume. There's a discount rate, which measures impatience. It's a stationary discounted Hamilton–Jacobi–Bellman equation. The economist's version is written in the article.
DANIEL: What do they impose at infinity?
NORA: A transversality condition. It's their name for the growth condition you'd put on the value function to rule out explosive paths. And when there are many types of agent, the whole object, policy functions plus a law of motion for the distribution such that individual optimization and aggregate consistency hold together, is called a recursive competitive equilibrium. That's their name for the solution of the mean field game system.
DANIEL: So it's mostly a dictionary.
NORA: Mostly. Policy function means optimal feedback. The law of motion of the distribution is the Fokker–Planck equation. Market clearing is the consistency condition. Idiosyncratic shocks are your individual noise, aggregate shocks are your common noise. And a representative agent is the degenerate case where the distribution is a single point. Everyone is the same person.
DANIEL: Is there anything in the dictionary that doesn't translate?
NORA: Calibration. Economists choose parameters so the model matches averages in real data: how much wealth the top ten percent hold, how much people save. That's how they validate a model, in the role that a well-posedness theorem plays for you. An economist can be quite relaxed about whether a solution is unique if the calibrated model matches the data. A mathematician can be quite relaxed about data if the theorem is sharp. Each side finds the other's priorities a little strange.

## A continuum of worried savers
DANIEL: So tell me the model from the cold open, the one that came first.
NORA: Begin with the textbook model that came before it. The hello world of macroeconomics is the Ramsey, Cass and Koopmans growth model. One planner, or one representative household, chooses how much of the economy's output to consume and how much to save as capital. It's a deterministic control problem, and its steady state is a saddle point in the plane of capital and consumption.
DANIEL: A single agent. No mean field.
NORA: None. And the real business cycle models of the eighties added random shocks to the whole economy but kept that single representative agent. So for a long time the workhorse models of macroeconomics had nobody in them but one person.
DANIEL: Which can't say anything about inequality.
NORA: Or about anything that happens because people differ. Bewley, Huggett and Aiyagari changed that. Picture a continuum of households who are identical at birth. Same preferences, same prospects. But each one gets its own random history of income. One is laid off this year, another gets a raise. Economists say they're identical ex ante and heterogeneous ex post. Same odds, different luck.
DANIEL: Can they insure each other? If everyone faces independent risks, a big enough insurance pool cancels them out.
NORA: That's exactly what the model forbids. Insurance markets are incomplete. You can't buy a policy against losing your job. The only thing you can do is save, in one safe asset, and run your savings down when times are bad. That's called self-insurance. And there's a limit on how much you can borrow.
DANIEL: So each household is solving a control problem with a random income, and a constraint on how low its wealth can go.
NORA: Yes. And the households' choices add up. Their savings, aggregated over the whole wealth distribution, determine the interest rate, and the interest rate feeds back into everyone's savings decision. That's the fixed point.
DANIEL: And no shock hits everyone at once?
NORA: No aggregate shock. In your language, no common noise. Individual fortunes churn, but the population is so large that the luck averages out, and the distribution of wealth evolves deterministically.
DANIEL: What's the difference between the three names?
NORA: Mostly what clears the market. In Huggett's version there's no production. Households receive endowments and trade a bond among themselves, and the bond is in zero net supply: every lender's asset is some borrower's debt. So the equilibrium interest rate is the one at which total wealth across the population adds up to zero. In Aiyagari's version the asset is productive capital, owned by the households and rented to firms. Total wealth is the capital stock, and the interest rate is what capital earns at the margin.
DANIEL: So in Aiyagari the price is a function of the first moment of the distribution.
NORA: Of the mean of wealth, yes. Hold onto that, because it's why these models are tractable. The coupling runs through a few numbers, not the whole measure.

DANIEL: Is there a standard result about where the interest rate ends up?
NORA: It's the cleanest piece of economics in the model. In a stationary equilibrium, the interest rate is strictly below the discount rate, the rate of impatience.
DANIEL: Why does that need proving? I'd have guessed they'd be equal.
NORA: In the world without risk, they would be. Think of Ramsey's household. If the interest rate exceeds your impatience, waiting pays, so you postpone consumption and your wealth grows forever. If it's below, you'd rather consume now, so you run your wealth down. The only interest rate at which a patient household stands still is the one exactly matching its impatience.
DANIEL: And risk breaks the tie.
NORA: Risk adds a motive. When your income is uncertain and you can't insure it, you save extra, not because waiting pays but because a cushion protects you. That's precautionary saving. So at the interest rate that would have kept you still in a world without risk, you now save more than you'd need to stay still. Your wealth drifts up without bound.
DANIEL: For every household?
NORA: In the aggregate, yes. Total asset supply blows up as the interest rate climbs toward the discount rate. So no stationary distribution can exist there, and the equilibrium rate has to sit strictly below. Households are, in a sense, collectively over-saving relative to the frictionless world, and the price of saving falls to compensate.
DANIEL: For me that's a statement about whether the Fokker–Planck equation has an invariant probability measure. Above some threshold the mass escapes to infinity.
NORA: That's exactly how to read it. Economists phrase it as asset supply diverging. You'd phrase it as loss of tightness. Same phenomenon. The textbook argument is sketched in the article.
DANIEL: There's something I want to understand. Why did economists care so much about building this model? A representative agent is so much easier.
NORA: Because there are questions you simply can't ask without a distribution. How much of the economy's wealth is held by the top? How does a tax on capital change the shape of that distribution, not just its average? Who is close to the borrowing limit when a recession hits, and how does that change how the economy responds? A representative agent has no top, no bottom, and nobody near a limit.

## The wall at the borrowing limit
DANIEL: Let's talk about that limit, because a boundary is where I start paying attention. Is it a reflecting wall? Do households bounce off it?
NORA: That's the natural guess for a PDE person, and it's wrong. The borrowing limit isn't a Neumann condition and it isn't a reflecting boundary. It's a state constraint. Your wealth is simply not allowed to go below it, and the household's optimal saving at the limit has to be zero or positive. The drift never points out of the domain.
DANIEL: In viscosity language, the Hamilton–Jacobi–Bellman equation holds in the constrained sense, and at the boundary that becomes an inequality on the slope of the value function.
NORA: Exactly. Economically, the inequality says: at the wall, the value of one more dollar of wealth is at least the pleasure of consuming that dollar right now. If it weren't, you'd want to borrow more, and you can't. The precise condition is in the article.
DANIEL: And what does the population look like near the wall?
NORA: Here's the part I love. Take the version where income switches randomly between a low and a high level. A household with low income dissaves. It runs its wealth down at a strictly positive rate, so it reaches the borrowing limit in finite time. Then it sits there, consuming its income, until its luck changes and income jumps back up.
DANIEL: And wealth has no diffusion of its own.
NORA: None. The randomness is all in the income jumps. Between jumps, wealth moves deterministically. So there's nothing to smear the households out, and they pile up. The stationary wealth distribution has an atom at the borrowing limit: a positive fraction of the whole population sitting exactly at the wall.
DANIEL: A Dirac mass in the stationary measure. That's not something I'd get from a nondegenerate diffusion.
NORA: And it's not a mathematical curiosity. Those are the households living hand to mouth, with no cushion at all. Give a household at the wall an unexpected cheque and it has every reason to spend it at once, because it was already wishing it could borrow.
DANIEL: You mentioned the version where income switches between two levels. Who wrote it that way?
NORA: Achdou, Han, Lasry, Lions and Moll, in the Review of Economic Studies in twenty twenty-two. It's the paper that joined the two literatures. It writes the Huggett and Aiyagari models in continuous time, explicitly as a Hamilton–Jacobi–Bellman equation coupled to a Kolmogorov forward equation, with the borrowing limit as a state constraint, and it gives finite-difference schemes to solve them.
DANIEL: Two of the founders of mean field games, writing with economists.
NORA: And Moll's lecture notes became the economists' own way in to the machinery. Here's the funny consequence. The stationary case is now so standard in heterogeneous-agent macroeconomics that new papers rarely cite Lasry and Lions at all.
DANIEL: That sounds like an injustice.
NORA: I'd call it a victory. A tool stops being cited when it becomes the furniture. Nobody cites Itô for using Itô's formula. And this framework is now the base for the Hank models, heterogeneous-agent New Keynesian models, which add sticky prices and monetary policy on top. That's what many monetary economists work on today.

## A steady state is a choice
DANIEL: Let me come back to the word stationary. Economists compute these steady states constantly. What exactly are they claiming?
NORA: Something more interesting than "nothing happens". In a stationary equilibrium, prices and the whole cross-sectional distribution are constant in time, while every individual moves around underneath. Your wealth keeps changing as your income jumps. Mine does too. But the histogram of wealth across the population never changes.
DANIEL: Individual mobility with aggregate constancy.
NORA: That's the phrase. And it's a substantive, testable claim about an economy. Hopenhayn's model of firms has the same structure: firms are born, grow, shrink and die, and the distribution of firm sizes stays fixed. The firms come and go. The shape stays.
DANIEL: Why do they want it?
NORA: Three reasons. They calibrate to long-run averages in data. They compare steady states across policies, say, how the stationary wealth distribution changes under a capital tax. And a steady state is the point they linearize around when they study fluctuations. All three rest on one assumption: that the transients have died out. That's a turnpike assumption.
DANIEL: Here's my skeptical question. The problem is posed on an infinite horizon with discounting. Doesn't an infinite horizon just mean the stationary problem?
NORA: It's a very natural conjecture, and it rests on a hidden assumption. The infinite-horizon discounted mean field game is an initial-value problem. The distribution starts from a given initial condition and runs forward. The value function has a condition at infinity, boundedness, instead of a terminal condition. Under Lasry–Lions monotonicity that problem has a unique solution, and the solution is a trajectory. It's stationary only if the initial distribution already happens to be a stationary one.
DANIEL: So imposing stationarity is imposing a special initial condition.
NORA: Precisely. And a modeler who cares about growth or development has no reason to want that. The whole point of a growth model is the transition.
DANIEL: Now here's what bothers me. I'd expect monotonicity to give uniqueness for the stationary problem too.
NORA: It doesn't, once there's discounting. Under monotonicity the discounted stationary problem can have several solutions. In the ergodic problem, with no discount, the usual Lasry–Lions argument closes and you get uniqueness. With a discount, an extra term appears that has no partner in the forward equation, and the argument stalls. The computation is in the article.
DANIEL: But then I have a contradiction. A unique infinite-horizon solution, and several steady states.
NORA: No contradiction. Each steady state is the unique infinite-horizon solution for its own initial condition: start exactly there and you stay there. The initial-value problem fixes where you start and asks for boundedness at infinity. The stationary problem throws away where you start and demands time-invariance instead. Monotonicity proves uniqueness for the first and says nothing about the second.
DANIEL: And economically, several steady states mean what?
NORA: Path dependence. If the initial-value problem is uniquely solvable but there are several steady states, then where you end up in the long run, if you settle at all, depends on where you started. There are basins of attraction. Economists call it hysteresis: two economies with identical fundamentals end up in different long-run states because they started in different places. That's the structure of poverty traps and development traps, in the work of Azariadis and Drazen, and of Matsuyama.
DANIEL: And it survives monotonicity, which is usually the tool that kills multiplicity.
NORA: That's the surprise. Monotonicity tames the trajectory. It doesn't tame the menu of places the trajectory might go.

## When the whole economy shakes
DANIEL: So far luck has been private. Now let the whole economy be hit at once: a recession, a financial panic.
NORA: An aggregate shock. In your language, common noise. And now everything changes, because the distribution itself becomes random. Without aggregate shocks, the path of the wealth distribution is deterministic, so a household only needs to know the future path of the interest rate, which is just a function of time. With aggregate shocks, the future distribution depends on which shocks arrive. And the interest rate is a functional of the distribution.
DANIEL: So to forecast the interest rate, I need to forecast the distribution.
NORA: You need to forecast the whole cross-section of everyone's wealth. Which means the distribution is now part of your state. Your value depends on your own wealth and income, on the aggregate shock, and on the entire probability measure describing everyone else. The Bellman equation becomes a PDE on the space of measures.
DANIEL: The master equation.
NORA: The name and the formalism came from the mean field games literature, from Cardaliaguet, Delarue, Lasry and Lions, and they migrated into economics only recently. Moll is quite explicit about that lineage.
DANIEL: Let me name the assumption that's doing the work. Why does the household need to forecast correctly at all?
NORA: Rational expectations. The idea goes back to Muth in nineteen sixty-one: agents' beliefs about the things they forecast coincide with the model's own predictions. Nobody is systematically fooled. And here's what I want a mean field games person to notice. That assumption is built into every standard mean field game, without ever being named.
DANIEL: Because each player optimizes against the true flow of measures.
NORA: The true flow, or with common noise its true conditional law. The forward-backward structure you know so well is rational expectations. The backward equation uses the future of the distribution as if it were known, and the forward equation guarantees that the future it used is the one that happens.
DANIEL: I've never heard it put that way, and now I can't unhear it. So how did economists solve these models before the master equation arrived?
NORA: With a beautiful shortcut, from Krusell and Smith in nineteen ninety-eight. They took Aiyagari's model and added aggregate shocks. Then, instead of letting households forecast the whole distribution, they let households forecast prices from just a few moments, typically mean capital, using a simple rule: next period's capital is a straight-line function of this period's, on a log scale, with coefficients that depend on the aggregate state.
DANIEL: And the coefficients come from where?
NORA: From a fixed point again. Guess the rule, solve every household's problem, simulate the economy, fit the rule to the simulated path, and repeat until the rule you assumed is the rule the economy produces. And the striking finding was that the fit was very good. Mean capital alone predicted prices almost perfectly. They called it approximate aggregation.
DANIEL: In my language that's a finite-dimensional closure of the master equation. Replace the measure by its first moment and hope the error is small.
NORA: Exactly that.
DANIEL: What are the other escapes?
NORA: Linearize. Treat the aggregate shock as small and expand around the steady state. Or use what economists half jokingly call an MIT shock: a single surprise that nobody saw coming and that everyone believes will never happen again. After it hits, the economy follows a deterministic path back, and you're solving a time-dependent mean field game without common noise.
DANIEL: Both of which lose something.
NORA: Both lose the aggregate nonlinearities. And for some questions the nonlinearity is the whole point. A financial crisis is not a small wiggle around a steady state.

## The monster equation
DANIEL: Which brings us to the cold open. Moll's paper. What does it actually argue?
NORA: The title is "The Trouble with Rational Expectations in Heterogeneous Agent Models: A Challenge for Macroeconomics", in the Economic Journal in twenty twenty-six. The core argument is simple. Rational expectations in these models require households to forecast prices by forecasting the whole cross-sectional distribution. That means solving a Bellman equation whose state includes a probability measure. He calls it the master equation, and then, the monster equation. An extreme curse of dimensionality.
DANIEL: Hard for us, sure. But economists aren't claiming households literally solve PDEs. They claim households behave as if they did.
NORA: That's the classic defence, and it's exactly where he pushes. Frontier computational methods, the best that specialists with clusters can build, struggle with these equations. So it's implausible that real households and firms are solving them, even implicitly. His complaint is that the field spends enormous effort solving an unrealistically complex problem.
DANIEL: So the as-if defence fails when even the modelers can't do the as-if.
NORA: That's his point. And notice who it's aimed at. Not some economics-native competitor. It's aimed squarely at the apparatus that came from mean field games: common noise, the master equation, the whole extension past the stationary case.
DANIEL: That's the gift coming back. What does he want instead?
NORA: He lays out three criteria for a replacement. It should be computationally tractable. It should be consistent with evidence about what people actually expect, such as survey data. And it should have some immunity to the Lucas critique.
DANIEL: Remind me what the Lucas critique says.
NORA: That if you change policy, people's behaviour changes, because they see the new environment. So a model whose rules of behaviour are fixed will mispredict the effect of the very policy you're evaluating. In a model of beliefs, immunity means beliefs have to respond when the economic environment changes. You can't just freeze a forecasting rule and call it a model of expectations.
DANIEL: Which rules out the laziest alternatives. And the candidates?
NORA: Temporary-equilibrium approaches, survey expectations, least-squares learning, and reinforcement learning. And he and collaborators have started building them. Moll and Ryzhik wrote a paper called "Mean Field Games without Rational Expectations", and there's a follow-up on structural reinforcement learning for heterogeneous-agent macroeconomics. Where that leads is a whole episode of its own.
DANIEL: Then let me ask the meta question. Where does that leave mean field games in economics?
NORA: In three places. The stationary case, with only idiosyncratic risk, has been absorbed. It's standard. The Achdou, Han, Lasry, Lions and Moll paper is the established result, not the frontier. In the case with aggregate risk, the live debate isn't whether economists should use mean field games. It's whether the master-equation extension is the wrong direction, and what should replace rational expectations. And outside macro, applications keep going: spatial economics, the adoption of green technologies, price formation, systemic risk in finance.
DANIEL: So the honest message to an economist is not "here's a hammer".
NORA: It's "here's a question your field is actively asking, and it's a mathematical question." What happens when the players in a mean field game don't know the true flow of measures?

## Wrap-up
DANIEL: Let's land it. If I keep one idea from today?
NORA: That heterogeneous-agent macroeconomics is mean field games, found independently, with its own words. An equilibrium is a fixed point, not a rest point. Market clearing is your consistency condition. The borrowing limit is a state constraint, and it puts an atom of hand-to-mouth households at the wall. And rational expectations is the name for something your forward-backward system was assuming all along.
DANIEL: And the wrong turns?
NORA: Three. Reading equilibrium as steady state. Reading the borrowing limit as a reflecting wall. And reading an infinite horizon as a stationary problem, when it's an initial-value problem whose solution is a trajectory, unique under monotonicity even when the steady states are not.
DANIEL: And a question to walk away with.
NORA: If agents don't have rational expectations, if they learn as they go, does the economy they produce still follow the rational-expectations path from the same starting point? That splits in two. Does the rational path settle down at all, the turnpike question? And does the learning path shadow it? Economists, following Marcet and Sargent, call the second "learning to be rational". Neither question needs a steady state, and I don't think either is well understood for mean field games.
DANIEL: The equations behind today, the household's Bellman equation, the two market-clearing conditions, the state constraint and the atom, and the Lasry–Lions computation with a discount, are in the companion article, The economists got there first, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time an economist says "equilibrium", ask them which initial condition they threw away.
