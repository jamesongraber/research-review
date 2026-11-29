---
title: Fat tails and the price of money
subtitle: Why wealth has a Pareto tail, why the textbook story for it is too slow, and how the saving of the rich pulls down interest rates
date: 2026-11-29
notes: [pareto-tails-of-wealth, saving-glut-of-the-rich, bewley-huggett-aiyagari, heavy-tailed-and-stable-laws]
article: wealth-tails-and-interest-rate
description: |
  Daniel and Nora follow the top of the wealth distribution from Pareto's straight lines to the interest
  rate. Why random multiplicative growth plus a stabilizer (death, a floor, a steady income) produces a power
  law, and why the canonical Aiyagari model cannot produce one from wage risk alone (Stachurski and Toda),
  while risky returns can (Benhabib, Bisin and Zhu). Then Gabaix, Lasry, Lions and Moll's discovery that
  random growth adjusts far too slowly, with a half-life of decades set by a spectral gap, and slower
  still in the tail, and their fixes: high-growth types and "superstar" shocks. Finally Mian, Straub and
  Sufi's saving glut of the rich: who saves, who borrows, why homothetic models say inequality cannot move
  the interest rate, and why it can when saving is a luxury. The formulas are in the companion article.
---

## Cold open
NORA: Here's a puzzle about speed. Since the late nineteen seventies, the share of American income going to the very top has risen fast, within a few decades. Economists had a good model for why the top of the distribution looks the way it does. Then four people, Gabaix, Lasry, Lions and Moll, asked that model a simple question. If you change its parameters, how long does the distribution take to catch up?
DANIEL: And?
NORA: In their calibration the answer was a half-life of about twenty years for the bulk of the distribution. For the very top it was more like a century. The model could explain how unequal the economy was. It could not explain how quickly it became that way.
DANIEL: So the story of where the rich come from was right about the shape and wrong about the clock.
NORA: And as it turns out, what the rich do with their money also helps set the interest rate everyone else pays.
[pause 1.5]

## Pareto's straight line
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora, a mathematician who has worked across probability, PDE, economics and biology. A few episodes ago we built the economists' model of a whole population of worried savers, the Bewley, Huggett and Aiyagari model, and we spent most of our time at the bottom of the distribution, at the borrowing limit. Today we go to the other end, the top, and then we ask what the top does to the interest rate. Nora, where does the story start?
NORA: With Vilfredo Pareto, in the eighteen nineties. He had tax data on incomes, and he made a plot that every economist now knows. For each income level, count the people who earn more than that. Then plot the logarithm of that count against the logarithm of the income. He got something close to a straight line, and the slope was about one and a half in his data, country after country.
DANIEL: A straight line on a log-log plot is a power law. The number of people above a level falls off like a power of the level.
NORA: Exactly. That's Pareto's law, and the slope is called the tail exponent. The thing to remember is that a smaller exponent means a fatter tail, so more mass far out. Some economists prefer to talk about its reciprocal, which they call top inequality, so that bigger means more unequal.
DANIEL: I want to push on that straight line straight away. We did an episode's worth of heavy tails in the probability series, and the warning there was that a lognormal with a large spread also looks straight on a log-log plot over a few decades.
NORA: That warning is right, and it's worth keeping. A log-log plot alone is weak evidence. What makes economists believe the Pareto description of the top is a second property, which is self-similarity. Take the richest one percent. Now take the richest tenth of them, the top one in a thousand. Under a Pareto tail, the fraction of the top one percent's wealth held by that smaller group is the same as the fraction of the top tenth of a percent's wealth held by the top hundredth of a percent. The same ratio at every scale.
DANIEL: A fractal. Zoom into the top and it looks like the top.
NORA: And the ratio tells you the exponent. For American wealth, the exponent is somewhere around one and a half to one point seven. That means the top tenth of a percent holds a bit under half of all the wealth of the top one percent. A tenth of the people, nearly half the money, and then again inside that group, and again.
DANIEL: Wealth or income? Pareto had income.
NORA: Both have Pareto upper tails, but wealth is much more concentrated. Wealth has the fatter tail. That gap between them is a clue, and we'll need it.

## Growth with a floor
DANIEL: So why would anything produce a power law? A Gaussian I understand. Add up lots of small independent things. What do you add up to get Pareto?
NORA: You multiply instead of adding. Here is the oldest idea in the field, usually credited to Gibrat. Suppose your wealth grows by a random percentage each year, and the percentage doesn't depend on how rich you already are. A small fortune and a large fortune face the same odds of growing by ten percent. That's Gibrat's law.
DANIEL: Then the logarithm of wealth just adds up independent increments. A random walk in log wealth. The central limit theorem gives a lognormal.
NORA: Right, and that's the problem. Nobody has ever stopped that random walk. Its spread keeps growing forever. Every year the lognormal gets wider, and there's no stationary distribution at all. Proportional growth on its own gives you ever-increasing inequality, not a shape that stays put.
DANIEL: So something has to hold it back.
NORA: Something has to hold it back, and every theory of the top has some such stabilizer. There are a few standard choices. One is death. People die at some rate, and their place is taken by newcomers who start from an ordinary level. Another is a floor, a reflecting barrier below which you can't fall. A third is a steady trickle of income that's added on rather than multiplied, so that small fortunes don't shrink to nothing. Champernowne in the nineteen fifties and Herbert Simon at about the same time each wrote down versions of this. And in nineteen seventy-three Kesten proved the clean probabilistic theorem behind the third version.
DANIEL: What does Kesten's theorem say, in words?
NORA: Picture a quantity that each period gets multiplied by a random factor and then has a random amount added. On average the multiplication shrinks it. But not always. Every so often the factor is bigger than one and it grows. Kesten showed that this mixture, contraction on average with occasional expansion, forces a power-law tail in the long run, and the exponent is set by the balance between how often and how strongly the factor exceeds one.
DANIEL: Why a power and not something faster?
NORA: Think about how you get very rich in such a world. You need a run of lucky multiplications. The chance of a run of a given length falls off exponentially in the length. But the wealth you end up with grows exponentially in the length too. Exponentially rare, exponentially large. Put the two together and you get a power law.
DANIEL: That's the same argument as for exponential growth stopped at an exponential time. Like a population that grows until some random event ends it.
NORA: It's exactly that argument. And for you the cleanest picture is a Fokker–Planck equation. Write the dynamics in log wealth. You have drift, diffusion, and people being removed at a constant rate and reinjected at a fixed starting point. The stationary density, away from the reinjection point, decays exponentially in log wealth. An exponential tail in the logarithm is a power tail in the wealth itself. The rate of that exponential decay is the Pareto exponent, and it comes from a quadratic equation. It's worked out in the article.
DANIEL: Which way do the parameters push it?
NORA: Holding the other things fixed, the tail gets fatter when growth rates are more spread out or higher on average, and thinner when people are replaced more quickly. And here's where a famous economic argument fits in. In a simple model of wealth, the relevant growth is the return on wealth, after tax, minus the growth rate of the economy, minus what people consume. If the return on wealth pulls further ahead of growth, the tail fattens.
DANIEL: That's Piketty's argument about the return on capital and growth.
NORA: Yes. Economists call it an amplifier. A given amount of randomness in returns gets turned into much more inequality at the top when that gap is wide.

## What the Aiyagari model can't do
DANIEL: Let me bring in the model we already know. Bewley, Huggett, Aiyagari. A continuum of households, uninsurable income shocks, one safe asset, a borrowing limit, and the interest rate set by market clearing. Last time we found an atom of hand-to-mouth households at the wall. Does that model have a Pareto tail at the top?
NORA: That's a lovely question, because the answer is a theorem, and the answer is no. Stachurski and Toda proved it in twenty nineteen. Take the canonical model: households live forever, the only asset is risk-free, and everyone has the same constant discount rate. Then wealth inherits the tail of income. If labour income is light-tailed, and in these models it usually is, then wealth is light-tailed too. No Pareto.
DANIEL: Why? There's randomness, and there's a floor.
NORA: Remember the other result from last time. In a stationary equilibrium the interest rate sits below the rate of impatience, because precautionary saving pushes it down. Now think about a very rich household in that world. Its income risk hardly matters any more relative to its wealth, so the precautionary motive has faded. What's left is impatience beating the interest rate. So a rich household runs its wealth down.
DANIEL: In Kesten's language, the multiplier on wealth stays below one for the rich.
NORA: That's the heuristic, though their proof is more careful than that. There's never that occasional expansion that a power tail needs. Wealth is just income being saved and slowly spent, so it can't be more extreme than income.
DANIEL: But we said wealth has the fatter tail in the data.
NORA: Which is why the theorem is so useful. It tells you that matching the top requires leaving the canonical model, and it tells you which doors are open. You can let people die, so fortunes restart. You can let discount rates differ. Or you can make the return on saving risky.
DANIEL: Which door do economists walk through?
NORA: The most influential answer is risky returns. Benhabib, Bisin and Zhu showed that if the return on your wealth is itself random, idiosyncratically, the way an entrepreneur's return on her own business is, then the wealth distribution has a Pareto right tail. And they argue it's that capital income risk, not risk in wages, that drives the top. In Kesten's picture, a risky return is exactly the factor that is sometimes greater than one.
DANIEL: So the rich are, in this view, people whose returns were lucky for a long time.
NORA: In this family of models, yes. Lucky returns, compounded, with death or some other force pulling the distribution back. And that's a satisfying story of the shape. The trouble came when someone asked about the timing.

## The clock is too slow
DANIEL: This is the cold open. Gabaix, Lasry, Lions and Moll. Two of those names I know from mean field games.
NORA: Lasry and Lions, yes, writing with two economists, in Econometrica in twenty sixteen, in a paper called The Dynamics of Inequality. Their thought experiment is simple. Start the economy in a stationary Pareto state. Then change a parameter, say, make income growth riskier. The model has a new stationary state with a fatter tail. How fast does the distribution get there?
DANIEL: That's a question about the rate of convergence of a Fokker–Planck equation to equilibrium.
NORA: It's exactly that, and that's what makes the paper a joy for a PDE person. They measure distance in total variation, and the rate is the spectral gap of the forward operator. In the simplest version, with death and reinjection but no floor, the answer is startlingly clean. The rate of convergence is the death rate. Nothing else.
DANIEL: Not the volatility? Not the drift?
NORA: Not on average across the distribution. Here's the intuition. Every individual is doing a random walk in log wealth. Random walks don't forget where they started. What erases the initial condition is death, replacing someone whose history carries the old distribution with a newcomer at the standard starting point. So the distribution forgets its past exactly as fast as people are replaced.
DANIEL: And how fast is that?
NORA: For income, they take an expected working life of about thirty years. That gives a half-life of around twenty years. With a floor added, there's an extra term from the drift and the volatility, and in that case high inequality goes with slow convergence. In fact the half-life grows like the square of top inequality. For wealth, with a plausible spread of returns, their half-life came out at about a quarter of a century.
DANIEL: Twenty-odd years for half the adjustment. And the data moved within a few decades.
NORA: And that's the average. It gets worse at the top. If you look at how fast the tail converges, rather than the bulk, it's slower still. In their income calibration, the average income takes about forty years to cover half the distance. The highest moments they could measure took about a century.
DANIEL: Why would the tail be slower than the bulk?
NORA: Because to change the tail, you need people to get far out, and getting far out takes a long run of good draws. When the parameters change, the first thing that happens is that the whole distribution slides outward, keeping its old shape. The tail exponent doesn't move at all at first. The fattening of the tail is the very last thing to happen.
DANIEL: Let me play devil's advocate. Maybe the data are wrong, or maybe the rise in top inequality was just slow and we're impatient.
NORA: They take that seriously. Their claim is quantitative: calibrated to micro data on how individual incomes move, the model's speed is roughly an order of magnitude too slow to match the observed rise. You can argue about the data, but the gap is large.
DANIEL: One thing I'd want to check. Jumps. Real income has big sudden changes, a promotion or a business sale. Doesn't adding jumps speed things up?
NORA: Good instinct, and it's wrong in an instructive way. They add jumps and find the average speed is unchanged, and the speed in the tail actually gets lower. Jumps help you describe individual data. They don't help the clock.

DANIEL: So what fixes the clock?
NORA: You have to break Gibrat's law, the assumption that growth rates don't depend on who you are or how big you already are. They propose two ways. The first is type dependence. Suppose some people are, for a while, in a high-growth state. A founder in the early years of a company that's taking off. Then at some rate they drop back into the ordinary state.
DANIEL: A mixture of two populations, each with its own random growth.
NORA: Yes, and now the dynamics have two time scales. The high-growth part of the population adjusts quickly, and the high-growth types are the ones most likely to be found at the top. So when something changes, the top can respond fast, while the bulk still takes its slow twenty years.
DANIEL: And the second?
NORA: Scale dependence. Imagine a shock that hits everyone in the economy, but whose effect on your income grows with how high your income already is. If something raises the rewards at the top, the people at the top gain more than in proportion. They call these superstar shocks.
DANIEL: Why is that fast? Each person still moves continuously.
NORA: Because it doesn't need anyone to diffuse anywhere. It rescales the whole upper tail at once. If the shock changes, the tail exponent changes instantly. Infinitely fast adjustment, in their phrase. For a microfoundation they use an assignment model of chief executive pay, from Gabaix and Landier: the most talented managers are matched to the largest firms, and if the largest firms get larger, pay at the very top rises disproportionately. There's also evidence that top incomes are more exposed to booms and busts than ordinary incomes, which is the signature of this kind of shock.
DANIEL: And for wealth?
NORA: The analogues are some investors having persistently higher returns, superstar investors if you like, or the saving rates of the very rich shifting relative to everyone else's.
DANIEL: That last one is interesting, because it sounds like a different story. Not how fortunes grow, but how much of their income the rich choose to keep.
NORA: It is a different story, and it's the bridge to the second half of the episode. The top of the distribution doesn't just have a shape. It saves. And how much it saves turns out to matter for the price of money.

## The saving glut of the rich
DANIEL: Let's make it concrete. Who actually saves in an economy like the United States?
NORA: Mian, Straub and Sufi have spent several years on exactly that. Their working paper is called The Saving Glut of the Rich. The phrase is a play on the global saving glut, Bernanke's name for the flood of foreign saving into America in the two thousands. Their method traces household saving through the financial system using tax records going back to the nineteen sixties. Who ends up holding what, and who owes it.
DANIEL: And?
NORA: Saving by the top one percent surged after the nineteen eighties, on a scale comparable to that global glut. In a summary they give for roughly the twenty years up to twenty sixteen, the top one percent saved around six to eight percent of national income every year. The next nine percent saved two to four. The bottom ninety percent saved about nothing, or less than nothing.
DANIEL: Then where did all that saving go? Into new factories?
NORA: That's the striking finding. Mostly not into investment. Before the financial crisis it mostly financed borrowing by the non-rich, mortgages and consumer debt. After the crisis it mostly financed government debt. The rich, in effect, lent to everyone else.
DANIEL: So the debt of the bottom ninety percent is, to a large extent, an asset of the top one percent.
NORA: That's their picture. And it's the setup for their theory. Over the same forty years, debt rose by almost a hundred percentage points of output, and real interest rates fell by three to five points. Rising inequality, rising debt, falling rates. They argue it's one phenomenon.

## When saving is a luxury
DANIEL: Here's my skeptical question, and I think the Aiyagari model sharpens it. Moving income from poor to rich is just relabelling who owns what. Why should the total amount people want to save change?
NORA: In many standard models, it doesn't, and that's the point Straub made in a separate paper. In Aiyagari-type models with the usual preferences, consumption is linear in permanent income. So aggregate saving doesn't care how permanent income is distributed.
DANIEL: Linear? Those models are famous for concave consumption functions. Poor households near the wall behave very differently from rich ones.
NORA: Concave in current income and in cash on hand, yes. Not in permanent income. Here's why. Take a household and double its permanent income, its wealth, and the size of its income shocks, all together. With the standard utility functions, the doubled household's problem is just a rescaled copy of the original, so it consumes exactly double in every state. If everyone's behaviour scales that way, moving permanent income around between people leaves total saving unchanged.
DANIEL: That's homogeneity of the Bellman equation. If the Hamiltonian and the dynamics scale the right way, the value function inherits the scaling and the policy is homogeneous of degree one. A symmetry argument.
NORA: Exactly. Economists call these preferences homothetic, and the consequence is neutrality. Inequality in permanent income can't move the interest rate.
DANIEL: So the question becomes empirical. Do richer households save a larger fraction?
NORA: And Straub measured it. In American household panel data he estimates that a household that permanently earns twice as much spends only about seventy percent more, not a hundred percent. Saving rates rise with permanent income. Saving behaves like a luxury good, something you do disproportionately more of when you're rich. That rejects linearity.
DANIEL: Why would anyone save more when rich, beyond what scaling gives?
NORA: Plenty of reasons. Bequests, which seem to matter more for the rich. Status. Large expenses late in life. Wealth held in a business, which is saved simply by not selling it. Mian, Straub and Sufi put this in reduced form, as a taste for holding wealth whose strength grows with wealth.
DANIEL: And then?
NORA: Then the picture changes completely. In a homothetic world, there's a single interest rate at which a rich dynasty is content to keep its wealth constant, and it doesn't depend on how rich they are. With saving as a luxury, the richer they are, the lower the interest rate at which they're content to stand still. The savers' long-run supply curve slopes down.
DANIEL: So if you make the rich richer, the rate at which they stop accumulating falls.
NORA: And the market rate has to fall with it. They call the mechanism indebted demand. Suppose borrowers owe more, so they pay more interest to savers each year. Borrowers cut their spending one for one. Savers receive that money, but because they're on that downward-sloping curve, they spend less than all of it. Total spending falls. To clear the market, the interest rate has to fall.
DANIEL: And more inequality does the same thing.
NORA: Directly. In their model, raising the savers' share of income lowers the long-run interest rate and raises household debt. So does making it easier to borrow. In the homothetic version of the same model, inequality leaves the rate exactly where it was.
DANIEL: How far can that go?
NORA: All the way to the floor. Central banks can't push rates much below zero. If indebted demand pushes the natural rate below that floor, the economy is stuck in what they call a debt trap. It's a stable state. Cutting rates or borrowing more helps for a while, but the extra debt makes demand even more indebted later. Their argument is that escaping needs redistribution, or reducing the sources of inequality.
DANIEL: That's a strong policy conclusion. How confident are they about the size?
NORA: Straub's quantitative model attributes about one percentage point of the fall in rates, roughly a third of it, to rising inequality in permanent income. At a central bankers' conference in twenty twenty-one, the three of them argued that inequality matters more than the ageing of the population. But their discussant pointed out that the data test the link from inequality to saving, while the link from saving to the interest rate comes from their model. And Auclert and Rognlie add a useful distinction: in their model, inequality that comes from a wider spread of permanent incomes has small long-run effects, but inequality that comes from more income risk can have big ones, through precautionary saving.
DANIEL: Where does Aiyagari sit in all this?
NORA: In the Aiyagari model, precautionary saving already pushes the interest rate below impatience, so the bottom of the distribution matters for the rate. But at the top, the precautionary motive fades, and the supply curves of the rich flatten out. Nothing in that model makes them turn down. So the canonical model can't produce the effect Mian, Straub and Sufi are after, and, as we saw, it can't produce the Pareto tail either.
DANIEL: The same failure twice. The canonical model treats the rich as scaled-up versions of everyone else.
NORA: That's a good way to put it. Gibrat's law and homotheticity are both scale invariance. Breaking one gives you fast-moving tails. Breaking the other gives you an interest rate that depends on inequality.

## Wrap-up
DANIEL: Let's land it. If I keep one idea from today?
NORA: That the top of the distribution is where both the shape and the price come from. Random multiplicative growth with a stabilizer makes a Pareto tail, but in the canonical saving model wage risk alone can't, so you need risky returns or something like them. Random growth adjusts at a clock set by a spectral gap, decades in the bulk and longer in the tail, which is too slow for the data unless growth depends on type or scale. And if the rich save a larger share, inequality pulls down the interest rate.
DANIEL: And the wrong turns?
NORA: Three. Reading a straight log-log plot as proof of a power law. Assuming the model that explains the shape also explains its speed. And assuming that moving income between people is neutral, which is true only under scale invariance.
DANIEL: And a question to walk away with.
NORA: Can a single heterogeneous-agent model do both jobs at once? Produce a Pareto tail that can move as fast as the data, and saving at the top that slopes the right way, with the interest rate determined inside the model? And if so, how fast does the interest rate itself adjust when inequality rises? That's a question about the spectral gap of a coupled system, not of one Fokker–Planck equation, and I don't think it's well understood.
DANIEL: The tail exponent formula, the convergence rates and where they come from, the self-similarity of top shares, and the saving supply curve of Mian, Straub and Sufi are in the companion article, Fat tails and the price of money, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time someone shows you a straight line on a log-log plot, ask how long it took to get straight.
