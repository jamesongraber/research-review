---
title: A society of copiers
subtitle: Growth as a mean field game of ideas, from Fréchet frontiers to a traveling wave of knowledge
date: 2026-11-29
notes: [lucas-moll-knowledge-diffusion, idea-search-and-growth]
article: ideas-and-growth
description: |
  Daniel and Nora ask how an economy can grow forever when nobody invents anything and everyone simply copies
  the best idea they have seen. Lucas and Moll's model of people dividing their time between working and
  learning from each other, written as a mean field game whose forward equation is a Boltzmann equation.
  Why sustained growth needs a fat tail of good ideas already out there, and why the growth rate is the
  meeting rate divided by the tail index. Kortum's ideas as random draws and the extreme-value trichotomy
  behind the Fréchet frontier, Eaton and Kortum's workhorse, and Perla and Tonetti's laggards who drive
  growth. Then noise turns the model into a Fisher–KPP equation, recent theorems on its traveling waves, and
  the knowledge externality that makes the planner grow faster. The formulas are in the companion article.
---

## Cold open
NORA: Here is a thought experiment. Imagine a society where nobody ever invents anything. Not one new idea, ever. All anyone does is look around, notice somebody who does their job better, and copy them. Can that society grow forever?
DANIEL: It sounds like it should run out. Once everyone has copied the best person, there is nobody left to copy.
NORA: That's exactly right, if the best person exists. But suppose there is no best person. Suppose that however good the people you have met are, there is always someone a little further out, rarer but better. Then the copying never stops, and the whole society can grow at a steady rate forever.
DANIEL: So growth depends on the far tail of the distribution of talent.
NORA: It depends on almost nothing else. And when you add a little noise to the model, the economy turns into a travelling front, governed by an equation written in nineteen thirty-seven to describe a gene spreading through a population.
[pause 1.5]

## A society of copiers
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora, a mathematician who has worked across probability, PDE, economics and biology. Today's topic is economic growth, which I know almost nothing about, told through a model that turns out to be a mean field game. Nora, start with the question. Why is growth a puzzle at all?
NORA: Because it's so steady. Income per person in the United States and other rich countries has grown at about two percent a year, give or take, since the Second World War. That's a remarkably regular fact. And the textbook story says it can't come from piling up machines. Each extra machine adds less than the one before, so accumulation alone eventually stalls. Something has to keep improving how well we use what we have. Economists call that technology, or knowledge, or simply ideas.
DANIEL: And ideas don't run into diminishing returns the same way.
NORA: An idea isn't used up when you use it. If I learn a better way to do my job, you can learn it from me and I still have it. That observation drives a whole family of growth models. Today's is one of the most striking: Lucas and Moll, in the Journal of Political Economy in twenty fourteen. Robert Lucas, a Nobel laureate in macroeconomics, and Benjamin Moll.
DANIEL: Tell me the model.
NORA: A continuum of people, each with a productivity, a number that says how good they are at producing things. Each person has one unit of time and splits it. Part of it they spend working, and their output is their productivity times the fraction they work. The rest they spend searching: talking to people, looking around, meeting others.
DANIEL: And what happens in a meeting?
NORA: You observe the productivity of a randomly chosen other person. If theirs is higher than yours, you adopt it. If it's lower, you keep yours. So your productivity at any moment is simply the best one you have ever seen. Knowledge is never lost, and nothing new is ever invented.
DANIEL: Is the meeting symmetric? Does the person I learn from learn from me too?
NORA: No, and that's deliberate. Meetings are one-sided. The person you observe might not even be searching. They're just being looked at.
DANIEL: Where's the trade-off?
NORA: Searching costs you output today. Meetings arrive at a rate that increases with the time you spend searching, but with diminishing returns: the first bit of searching is very productive, the last bit much less so. And there's one assumption worth noticing. The first sliver of search time is assumed to be infinitely valuable at the margin, so everyone searches at least a little, even the best people.
DANIEL: And the least productive?
NORA: They search full time. Their output is small, so the opportunity cost of searching is small, and almost everyone they meet is better than they are. Lucas and Moll's numerical solutions show exactly that picture: the least productive search full time, the most productive work almost full time.

## A Boltzmann equation for knowledge
DANIEL: Now I want to see the mean field game. Each person optimizes, given everyone else's productivities.
NORA: Yes. Each person solves a dynamic programming problem: how much time to spend searching, taking as given the whole distribution of productivity, now and in the future. That's a Hamilton–Jacobi–Bellman equation, H J B, in time and productivity. And then everyone's search choices drive the evolution of the distribution. That's the forward equation. Lucas and Moll say explicitly that the pair is a mean field game in the sense of Lasry and Lions.
DANIEL: But the forward equation isn't a Fokker–Planck equation, is it? Nobody is drifting or diffusing.
NORA: No. In the original model, productivity changes only by jumps, and every jump is caused by an encounter between two people. Someone below meets someone above and jumps up to them. So the density at a given level gains people who were below it and met someone exactly there, and loses people who were there and met someone higher. Lucas and Moll call it a Boltzmann equation, and later mathematicians treated it as a Boltzmann mean field game.
DANIEL: So it's kinetic theory. Molecules colliding, except that in each collision the slower particle simply takes the faster one's velocity.
NORA: And the faster one doesn't even notice. That's a good picture. The operator is quadratic in the density, just like a collision operator, and it conserves mass: nobody is born or dies.
DANIEL: And the Hamiltonian? In the mean field games I know, it depends on the gradient of the value function and on the distribution, usually in a separate cost term.
NORA: Here it's less tidy. The value of searching is the expected gain from meeting someone better: an average, over everyone above you, of how much more their productivity is worth than yours. So the Hamiltonian involves the value function at other productivity levels, which makes it nonlocal, and it involves the distribution inside that same average. The coupling isn't a separate cost you can isolate. It's woven into the Hamiltonian itself.
DANIEL: Which means the usual monotonicity toolbox doesn't apply off the shelf.
NORA: Not in its textbook form, at least. Keep that in mind, because the well-posedness of this system turns out to be genuinely hard, and much of what's known is very recent.

## The ceiling problem
DANIEL: Back to the cold open. You said growth needs a tail.
NORA: Think about the very best person in the economy at the start. In this model nobody can ever exceed them, because all you can do is copy. So if the initial distribution has a highest productivity, a ceiling, everyone eventually piles up near the ceiling and growth stops.
DANIEL: That seems fatal for a growth model.
NORA: It would be, so Lucas and Moll assume there is no ceiling. They assume the initial distribution has a Pareto tail, a power-law tail: the fraction of people above any level falls off like a power of that level, so there are always rarer and better people further out. They put it in words I like: the stock of good ideas waiting to be discovered is inexhaustible. And they show that the condition their construction of steady growth needs is exactly a Pareto tail in the initial distribution.
DANIEL: And what does sustained growth look like? A steady state can't be the right notion, since everything is rising.
NORA: The economists' notion is a balanced growth path. Every quantile of the productivity distribution grows at the same constant rate. The median grows at two percent, the top one percent grows at two percent, the bottom decile grows at two percent. The shape of the distribution, relative to its own scale, never changes.
DANIEL: That's a travelling wave in the logarithm of productivity. A fixed profile sliding to the right at constant speed.
NORA: Exactly that. And the speed of the wave, the growth rate, has a beautifully simple form. It's the average rate at which people meet each other, divided by the tail index of the Pareto tail.
DANIEL: Say why.
NORA: Look only at the far right tail, the people above some very high level. That group gains members when anyone below meets one of them, and at that height almost everyone is below. So the size of the group grows at the average meeting rate. But a power-law tail that's multiplied by a growing factor is the same as a power-law tail that has been shifted. So multiplying the tail is moving it, and how far it moves depends on how steep the power is. The steeper the tail, the slower it moves. The derivation is in the article.
DANIEL: So a fatter tail gives faster growth, for the same amount of searching.
NORA: Yes. And there's a striking number. In their illustration, with a tail index of two and growth of two percent, the average person observes about one other productivity every twenty-five years.
DANIEL: I want to push on this. Isn't assuming the Pareto tail just assuming the answer? The growth was sitting in the initial condition all along.
NORA: That's the sharpest criticism of the model, and it's been made by economists too. In the noiseless version the long-run growth rate is set by a property of the initial data, the tail index, which nobody chose. Hold on to the objection. The fix comes when we add noise, and it's the most beautiful part of the story.

## The best of many draws
DANIEL: Where did the Pareto tail come from, historically? Lucas and Moll didn't invent the idea of ideas as draws.
NORA: No. The ancestor is Samuel Kortum, in Econometrica in nineteen ninety-seven. He had a puzzle. American research employment had grown by nearly five percent a year since the early fifties, yet the number of patents stayed roughly flat, and so did productivity growth. More and more researchers, the same number of breakthroughs.
DANIEL: Ideas getting harder to find.
NORA: That's his explanation, and the way he formalized it is lovely. Each idea is a random draw: a technique for producing some good, with a random efficiency. The technology frontier for a good is the best technique found so far. As research accumulates you've made more draws, so a new draw is less likely to beat the current best. Patents become rarer per researcher.
DANIEL: So productivity is the expected maximum of a growing number of random draws. That's extreme value theory.
NORA: It's exactly extreme value theory, and Kortum used the classical trichotomy. If the draws have a power-law tail, the maximum has a Fréchet distribution, and productivity grows like a power of the stock of research. If the draws have an exponential tail, the maximum is Gumbel, and productivity grows only like the logarithm of the research stock. If the draws are bounded, the maximum is Weibull, and productivity approaches a ceiling.
DANIEL: And only one of those gives steady growth.
NORA: Only the power law. If research grows at a constant rate and productivity is a power of research, productivity grows at a constant rate. Kortum proves that only draw distributions in the Fréchet domain of attraction do this. So steady growth forces a fat tail on the distribution of ideas. And then there's a twist: to keep research growing forever, you need a growing population of researchers. So in his model, long-run growth is ultimately tied to population growth.
DANIEL: And the Fréchet distribution itself has a Pareto right tail, I assume.
NORA: It does. Fréchet frontier and Pareto tail are two views of the same fact. That's why the two names keep appearing together in this literature.
DANIEL: You mentioned Eaton and Kortum. That's trade, isn't it?
NORA: It's the workhorse model of international trade. Each country's efficiency at producing each good is a Fréchet draw, with one parameter for how advanced the country is overall, and one, shared by all countries, for how dispersed efficiencies are. The magic is that the Fréchet family is stable under taking maxima. The best of several Fréchet draws is again Fréchet. So the probability that a given country is the cheapest supplier of a good to another country comes out in closed form. That made the model estimable, and it became a standard tool.
DANIEL: And how do we get from there to Lucas and Moll?
NORA: Through Alvarez, Buera and Lucas, and a paper by Lucas alone in two thousand nine. They kept the draws but changed where they come from. Instead of drawing from some outside distribution of possible techniques, you draw from the people around you. Discovery became diffusion. And once nothing new is discovered, the population's own right tail has to do all the work that Kortum's search distribution did.

## Laggards and thresholds
DANIEL: You said there was a companion paper.
NORA: Perla and Tonetti, "Equilibrium Imitation and Growth", in the same issue of the Journal of Political Economy as Lucas and Moll. It's a cleaner, starker version of the same idea. Time is discrete. Each period a firm either produces, or gives up that period's output to copy a randomly chosen producing firm.
DANIEL: All or nothing, rather than a fraction of time.
NORA: Yes, and that makes it solvable in closed form. The optimal rule is a threshold, like a reservation wage in job search. Firms below a cutoff search; firms above produce. So each period the distribution gets chopped off from below: the laggards leave the bottom and reappear somewhere above. Their slogan is that the least productive firms are vital for growth, because their risky search is what spreads technology.
DANIEL: And the tail?
NORA: If the initial distribution is Pareto, everything is self-similar. A Pareto distribution chopped off below any level is again Pareto, just rescaled. So the cutoff grows by the same factor every period, a constant fraction of firms searches, and the economy grows at a constant rate. They also show Pareto is the only starting distribution that gives a balanced growth path.
DANIEL: Why is Pareto so special for the incentive to search?
NORA: Because of what you expect to find. For a Pareto distribution, the average of everyone above any cutoff is a fixed multiple of the cutoff. The gain from searching is always the same proportion of where you stand. That scale invariance is what keeps the incentive constant as the economy grows.
DANIEL: And for a thin tail?
NORA: The average of everyone above a high cutoff is barely above the cutoff. The gain from searching shrinks relative to the output you give up, and search dies out. Perla and Tonetti prove it: start from a distribution with finite support, or a normal, a lognormal, an exponential, and growth converges to zero. And if growth stays bounded away from zero forever, the initial distribution must have been a power law, and growth converges to the Pareto rate with the same tail.
DANIEL: Lognormal? I'd have thought a lognormal was heavy-tailed enough.
NORA: It's heavy-tailed in the probabilist's sense, it has no exponential moments. But it's not a power law. Relative to the cutoff, its upper tail thins out, and that's the property that matters here.
DANIEL: That's a nice correction to my instincts. Does the equilibrium grow at the right rate?
NORA: No. A planner grows faster, always. Firms don't account for the fact that when they adopt a better technology, they improve the pool that everyone else draws from. And there's a subtler effect: each firm would rather wait and let others push the distribution up first, because copying later gets you a better draw. Their closed forms make the gap explicit, and it widens with inequality. The two formulas are in the article.

## A front made of ideas
DANIEL: You promised that noise would rescue us from assuming the tail.
NORA: Here's the idea. Add a little randomness to everyone's productivity, independently: experimentation, small innovations, small setbacks. In the logarithm of productivity, that's a Brownian motion on top of the jumps. Achdou, Buera, Lasry, Lions and Moll wrote that version down in twenty fourteen. And now look at the special case where the meeting rate doesn't depend on search effort at all.
DANIEL: Then nobody's choice matters, and the distribution evolves on its own.
NORA: And the fraction of people above each level satisfies exactly the Fisher–KPP equation. Kolmogorov, Petrovsky and Piskunov, and Fisher, in nineteen thirty-seven, for an advantageous gene spreading through space. Diffusion from the noise, and logistic growth from the meetings.
DANIEL: Now I'm home. Fisher–KPP fronts. And there's a selection problem: travelling waves exist for every speed above a minimal one. Which speed does the solution pick?
NORA: It depends on the initial data, and that's the whole point. If the initial data decay fast enough, say they have bounded support, the solution converges to the wave with the minimal speed. The front is pulled by its leading edge, and the speed is fixed by the diffusion and the growth rate alone. If instead the initial data have a slowly decaying exponential tail, the front can go faster, and the tail sets the speed.
DANIEL: And an exponential tail in the logarithm of productivity is a Pareto tail in productivity itself.
NORA: So the two cases are the economics. With noise, a thin-tailed economy, even one with a ceiling, still grows forever, at the minimal speed. The noise keeps creating new frontier, a little at a time, and copying spreads it. A fat-tailed economy can grow faster, at a speed it inherited. And the noiseless Lucas–Moll model is the degenerate case where the minimal speed is zero, so only the inherited speeds remain.
DANIEL: That answers my objection. The tail assumption was standing in for a missing source of new ideas.
NORA: That's how I'd put it. And it's been the subject of real theorems. With search effort, the equation is no longer plain KPP. The reaction term becomes nonlocal, because the rate at which you meet better people depends on everyone's search choices, and those come from the Bellman equation. The economists conjectured that the long-run growth path is the analogue of the minimal-speed wave, with the average meeting rate playing the role of the KPP growth rate.
DANIEL: Is that proven?
NORA: Two groups proved versions of it. Papanicolaou, Ryzhik and Velcheva, in Nonlinearity, for one particular search technology and a large enough discount rate. And Porretta and Rossi, in the Annales de l'Institut Henri Poincaré, under quite general assumptions. They construct the critical wave with exactly the conjectured relation between speed and average meeting rate.
DANIEL: And the faster waves?
NORA: Porretta and Rossi find a whole family of them too, but with a surprise: there's an upper limit on the speed. Plain KPP has waves of every speed above the minimum. Here the coupling to the value function caps the speed. There's also a floor, and it has an economic meaning. The critical wave has a Pareto tail, and its tail index has to exceed one, or total output would be infinite.
DANIEL: So the wave has to be thin enough for the economy to be finite, and fat enough to keep growing.
NORA: That's a fair summary. And there's another condition I like: the discount rate must exceed the growth rate. If people discounted the future more slowly than the economy grows, the value of a career would be infinite. That's familiar to economists from much simpler growth models, and here it falls out of the PDE.
DANIEL: What's still open?
NORA: Plenty. Porretta and Rossi say plainly that the full picture isn't understood. They don't know whether the critical wave is unique. And the question economists care most about, whether an economy started from an arbitrary initial distribution actually converges to the balanced growth path, is open for the full system. Proving existence of a travelling wave is one thing. Showing that the forward-backward system selects it, over a long horizon, is another.
DANIEL: That's the turnpike question again. Does the transition settle down, and onto which path?
NORA: The same question, wearing a growth economist's clothes.

## The teacher you never paid
DANIEL: Let's come back to economics. Is the Lucas–Moll equilibrium efficient?
NORA: No, and the reason is the heart of the model. When I search and improve my productivity, I gain. But I also become a better person to be observed. Everyone who meets me later has a better draw. I get nothing for that. So I search less than would be best for society.
DANIEL: A knowledge spillover. You're a teacher nobody pays.
NORA: That's exactly the term that appears. Lucas and Moll set up a planner who directs everyone's time to maximize the discounted total output of the economy. That's a control problem whose state is the whole density, a mean field control problem. And they reduce it, as you would, to a Bellman equation for the marginal value to the planner of one more person at a given productivity, a derivative of the planner's value with respect to the density.
DANIEL: The flat derivative, in mean field control language.
NORA: Yes. And that marginal-value equation is the private Bellman equation plus exactly one extra term: the value you create for everyone below you who might meet you. Lucas and Moll call it the external benefit of search. It's the whole difference between the mean field game and the mean field control problem.
DANIEL: So the game and the planner differ only through what the individual can't see.
NORA: Right. And the planner makes everyone search more. Growth is higher, and output starts lower, because more time goes into learning. In an illustrative calculation in the working-paper version, growth went from two percent in equilibrium to about two point seven percent under the planner.
DANIEL: Seven tenths of a percent a year sounds small.
NORA: Compounded over a lifetime, it's enormous. Over fifty years, two percent growth multiplies output by about two point seven, and two point seven percent multiplies it by nearly four.
DANIEL: Can a government get there?
NORA: In the model, yes. A flat tax on income, which by itself doesn't distort the search decision, can pay for a subsidy to search time, rising with productivity. Lucas and Moll point out that this tax system is regressive. The most productive people have the most expensive time, so they need the biggest subsidy to search. They're careful to say the tax system has only one job here, encouraging learning, and that the usual concerns of tax policy have been set aside.
DANIEL: Is copying from a fixed pool the end of the story?
NORA: Far from it. König, Lorenz and Zilibotti let firms choose between imitation and in-house research. Firms near the frontier, who have few people left to copy, choose research and create new ideas. Firms far behind imitate. Even starting from identical firms, the long-run distribution is a travelling wave with Pareto tails. Nobody has to assume the tail. And Benhabib, Perla and Tonetti describe the same tension in a phrase: innovation stretches the distribution, adoption compresses it.

## Wrap-up
DANIEL: Let's land it. What's the one idea to keep?
NORA: That in a world where ideas spread by copying, long-run growth is a statement about tails. Without a source of new ideas, an economy grows forever only if the ideas already out there have no ceiling, and then the growth rate is the meeting rate divided by the tail index. Add a source of new ideas, noise or research, and the economy becomes a front that creates its own tail, like a Fisher–KPP wave pulled by its leading edge.
DANIEL: And the economics?
NORA: The equilibrium is a mean field game, the efficient allocation is a mean field control problem, and they differ by a single term, the value of being someone worth learning from.
DANIEL: And a question to walk away with?
NORA: Take an economy with an arbitrary initial distribution of knowledge, and let people optimize over an infinite horizon. Does it converge to a balanced growth path, and to which one: the critical wave, or a faster wave its initial tail allows? For plain KPP that question has a beautiful answer. For the coupled forward-backward system, as far as I know, it's open.
DANIEL: The equations behind today, the Boltzmann equation, why growth is the meeting rate over the tail index, the Fréchet calculation, Perla and Tonetti's two growth formulas and the KPP connection, are in the companion article, A society of copiers, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And the next time you learn something from a colleague, remember that you've just raised the growth rate a little, and that they weren't paid for it.
