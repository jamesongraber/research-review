---
title: Learning to be rational
subtitle: What replaces rational expectations in a mean field game, and whether agents who learn as they go ever find the equilibrium
date: 2026-11-29
notes: [learning-without-replays, adaptive-learning-e-stability, moll-ryzhik-learning-mfg, discounted-stationary-mfg]
article: learning-without-rational-expectations
description: |
  Last episode ended with a question: what happens when the players in a mean field game don't know the true
  flow of measures? Daniel and Nora start with a cobweb market that naive forecasting destroys and patient
  averaging rescues. Then why fictitious play is a Groundhog Day model of learning, the three ways to learn in
  calendar time, and the economists' answer: perceived and actual laws of motion, the T-map, anticipated
  utility and temporary equilibrium. Why the E-stability clock is a change of variables and not a replay, and
  why it is so slow. Constant gain, beliefs that never settle, and Cho, Williams and Sargent's rare escapes.
  Then Moll and Ryzhik's learning mean field game, why its finite-dimensional slow variable makes a theorem
  look reachable, why Lasry–Lions monotonicity gives neither uniqueness nor learnability once agents
  discount, and why misspecified learners end at a Berk–Nash equilibrium rather than Nash. The formulas are
  in the companion article.
---

## Cold open
NORA: Picture a market for a crop that takes a year to grow. Every spring, each farmer decides how much to plant, based on the price they expect at harvest. When the harvest comes in, the price is whatever clears the market. A big harvest means a low price. A small harvest means a high one.
DANIEL: So the price depends on what everyone expected it to be.
NORA: That's the whole story. Now give the farmers the simplest possible rule: expect this year's price to be last year's. Last year was expensive, so everyone plants a lot. The glut crashes the price. So next spring everyone plants very little, and the price soars. If farmers respond to prices more strongly than buyers do, the swings grow every year. The market tears itself apart.
DANIEL: The cobweb.
NORA: The cobweb, one of the oldest pictures in economics. Now change one thing. Instead of trusting last year, each farmer averages every price she has ever seen, and revises that average a little each year. Same farmers, same crop, same market whose swings were exploding. And now the price settles. It settles exactly at the rational-expectations price, the one a farmer who knew the whole model would have forecast.
DANIEL: Nobody told them the model.
NORA: Nobody told them anything. They found it by being patiently wrong.
[pause 1.5]

## Two clocks
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora. Last time we ended on a question. Every standard mean field game assumes rational expectations: the backward equation uses the true future of the distribution. With aggregate shocks, Moll called that the monster equation, because no household could possibly be solving it. So today: what replaces it? And if agents learn as they go, do they ever end up where the rational model said they would? Marcet and Sargent's phrase for that is learning to be rational. Nora, where do we start?
NORA: With the learning theory mean field games people already have. Fictitious play, in the work of Cardaliaguet and Hadikhanloo, among others. Everyone optimizes against a belief about the flow of the population. Then the belief is updated toward the average of the flows seen so far, everyone optimizes again, and so on. Under conditions, it converges to the equilibrium.
DANIEL: So the equilibrium is learnable. Problem solved?
NORA: As mathematics, it gives a good notion of a stable equilibrium. As a story about people, look at what it needs. It has two clocks. One is real time, inside the game, from the start to the horizon. The other counts rounds of learning. And the convergence happens in the rounds. So the population lives through its entire history, start to finish, then starts over with better beliefs, and lives it again.
DANIEL: Groundhog Day.
NORA: Exactly that. Now take a firm in a growth model, maximizing profit over its whole life. It doesn't get to replay the twentieth century. It gets one history. Whatever learning happens has to happen along that history, in calendar time. The learning clock has to be the real clock.
DANIEL: So what are the options with one clock?
NORA: Roughly three routes. The first weakens anticipation. In a quasi-stationary mean field game, studied by Mouzouni, agents assume at each instant that the world will stay as it is now. They optimize for that frozen world, watch it move, and optimize again. The forward-forward games of Gomes and coauthors are similar in spirit: both equations run forward from the initial data, so agents know the past but not the future.
DANIEL: No terminal condition anywhere.
NORA: None, which makes them pleasant to compute. But both are myopia. A firm that always assumes its environment is frozen isn't really maximizing lifetime profit. It's the opposite failure from Groundhog Day. One replays the future endlessly. The other never looks at it.
DANIEL: Second route?
NORA: Keep the full lifetime problem, but take away information. Agents can't see some hidden state, say the state of one large player, so they estimate it and update by Bayes' rule. Caines and Kizilkale did this in linear-quadratic games with one major player and many minor ones. That's genuine learning in calendar time. But notice what is learned: a hidden state, or an unknown parameter. Given what they can see, the agents still have rational expectations. They know the model. They just don't see all the dice.
DANIEL: That's not what Moll is asking for.
NORA: No. The third route is the economists' own: adaptive learning. Agents don't know the model. They have a forecasting rule, they act on it, and they revise it as data arrive, along the one history there is. That's where we'll spend the episode.

## Perceived and actual
DANIEL: Then let's be careful. What does an adaptive learner actually carry around?
NORA: A perceived law of motion. Economists say P L M. It's a forecasting model, say a regression of the price on whatever the agent observes, with a few parameters. The agent acts optimally as if that model were true. Everyone does the same, and their actions produce prices. Those prices follow some actual law of motion, the A L M.
DANIEL: And if I fit the perceived model to the actual data?
NORA: You get new parameters. So there is a map, from the parameters people believe to the parameters their beliefs produce. It's called the T-map. A rational-expectations equilibrium is a fixed point of it: beliefs that, once acted on, generate exactly the world they describe.
DANIEL: In my language, the belief is a parametric guess about the flow of the mean field, or about the prices it determines. The actual law is what the Fokker–Planck equation does when everyone optimizes against that guess. And the fixed point is a mean field game equilibrium.
NORA: Provided the class of guesses contains the equilibrium. Hold onto that proviso. It comes back at the end.
DANIEL: Who chooses the regression?
NORA: The modeler, which surprises people. It isn't estimated from any real economy. Evans and Honkapohja, whose book is the standard reference, call the guiding rule the cognitive consistency principle: agents should be roughly as sophisticated as the economists studying them. So you hand them the regressions an econometrician would run. The usual default is the functional form of the equilibrium itself. Then the perceived model is exactly right at the equilibrium, and the only question is whether they find it.
DANIEL: So it's a stability question, not an identification question.
NORA: Exactly. Data come in afterwards, as discipline. Applied work tunes the forecasting model so that model expectations match survey expectations. That's calibration, not derivation.
DANIEL: Something here bothers me. The agent optimizes as if its current belief were permanent, and next period it changes its mind. Isn't that incoherent?
NORA: It's a famous incoherence, and it has a name. Kreps called it anticipated utility, in nineteen ninety-eight. At each date the agent solves its whole lifetime problem as if its current beliefs were true forever. Then it updates, and solves again. A fully Bayesian agent would carry its entire posterior as a state variable, hedge against not knowing the parameters, and perhaps experiment to learn faster. The anticipated-utility agent does none of that.
DANIEL: Why would anyone accept it?
NORA: Because every date becomes an ordinary problem with known parameters. And because it answers the objection that learners must be myopic. The objective really is a lifetime one. The only thing ignored is the agent's own future learning. Cogley and Sargent use it extensively.
DANIEL: And the idea that expectations are just part of the specification, rather than an equilibrium object. Is that new?
NORA: It goes back to Hicks, in nineteen thirty-nine, and Grandmont formalized it as temporary equilibrium. Expectations are primitives, functions of what has been observed. At each date only today's markets have to clear. Plans for the future needn't be consistent with each other, or ever carried out. Then today's price joins the history, forecasts are revised, and tomorrow there is a new temporary equilibrium. Rational expectations is the special case in which those forecasting functions happen to be right.
DANIEL: So in mean field games terms, the backward equation runs against a forecast of the future distribution, and nobody insists the forecast equals what happens.
NORA: That's the translation. And the quasi-stationary game from a minute ago is a temporary equilibrium with the laziest forecast of all: things stay as they are.

## The clock in the proof
DANIEL: Back to the farmers. Why did averaging rescue a market that naive forecasting destroyed?
NORA: Look at how big a step each rule takes. The naive farmer throws away her old belief and jumps all the way to the latest observation. The averaging farmer has seen, say, twenty prices. When the twenty-first arrives, it is one data point among twenty-one, so her belief moves by a twenty-first of the surprise. That is where the standard learning gain comes from: one over the number of observations. It's nothing but the sample mean, written recursively.
DANIEL: So the steps shrink like the reciprocal of time.
NORA: And here's the twist. The data don't ignore her. The price depends on what everyone believed. So the sample mean is chasing a target that moves with it, and that's why convergence needs a condition at all.
DANIEL: This is stochastic approximation.
NORA: It is, and Ljung's ODE method is the key. With shrinking steps the noise averages out, and the beliefs follow a deterministic flow: at each moment, the belief moves toward what that belief would produce. The rest points of the flow are the equilibria. An equilibrium is called E-stable, E for expectations, if it is a stable rest point. The E-stability principle says that this is what decides whether real-time least-squares learning converges to it.
DANIEL: And the condition?
NORA: With one parameter, the T-map must have slope less than one at the equilibrium. Beliefs must feed back into outcomes less than one for one. With several parameters it's a condition on eigenvalues, which is in the article.
DANIEL: Then I can tell the cobweb story as numerical analysis. The naive farmer is solving that flow with one giant explicit step, of size one. Of course it blows up when the feedback is strong. The averaging farmer takes smaller and smaller steps, so eventually only the continuous flow matters, and the continuous flow is stable.
NORA: That's exactly it. The naive rule needs the feedback to be smaller than one in size, of either sign. Least squares only needs it to be below one. And in the cobweb, a higher expected price raises supply, which lowers the actual price. The feedback is negative. So least squares always converges, however violently the naive farmers would oscillate.
DANIEL: Now here's what I really want to ask. That flow runs in its own time. Isn't that fictitious play's second clock, sneaking back in through the proof?
NORA: It's the best question in the subject, and the answer is no. With the standard shrinking gain, the flow's time is just the logarithm of calendar time. It's a change of variables, not a replay. The agents live one history, and the proof measures that history on a logarithmic clock. Fictitious play puts the second clock into the model. Adaptive learning keeps it in the proof.
DANIEL: But a logarithmic clock is slow.
NORA: Very slow, and you can hear the price. Exponential convergence on the logarithmic clock is only polynomial in real time. Then add shocks. Each one enters with a small weight, but they accumulate, and averaging noise can never beat the central limit rate: run a hundred times longer, and the error shrinks only tenfold. If the feedback slope is below one half, that's exactly the rate you get. Between one half and one you still converge, but more slowly. Take a slope of plus eight tenths. Then running a thousand times longer makes the error only about four times smaller.
DANIEL: Learnable in principle, hopeless in practice.
NORA: Which is why E-stable is a weaker word than it sounds. It says where you are going, not when you will arrive.

## Beliefs that never settle
DANIEL: You've had the farmers weight a price from fifty years ago exactly like yesterday's. Nobody does that.
NORA: No, and economists know it. If you suspect the world drifts, you should forget old data. So you use a constant gain: every surprise moves your belief by the same small fraction, forever. That's least squares with exponential discounting of the past. A gain of one fiftieth gives a memory of about fifty periods. It also fits survey expectations better than the shrinking gain does.
DANIEL: But then the steps never shrink, and the noise never averages out.
NORA: Right. Without shocks, a constant gain actually converges faster, exponentially. With shocks, every period injects fresh noise at full size, and nothing damps it. So beliefs never settle. Their distribution settles, into a band around the equilibrium, and the band narrows as the gain goes to zero, though more slowly than the gain itself.
DANIEL: For a small gain that's a diffusion. A drift toward the equilibrium plus small noise. I can write down its Fokker–Planck equation.
NORA: You can, and in one dimension its invariant density is a Gibbs measure. There's a potential whose minima are the E-stable equilibria, and the density piles up there as the gain goes to zero. So E-stability still matters with constant gain. It tells you where beliefs spend their time.
DANIEL: And if the potential has several wells?
NORA: Then you're in Freidlin–Wentzell territory, or Kramers' formula in one dimension. Leaving a well takes a time exponentially long in the barrier height divided by the noise. Exponentially long, but finite, so escapes recur. And they follow the most likely exit path, so they have a predictable shape. Economists found a beautiful example: Cho, Williams and Sargent, Escaping Nash Inflation, in two thousand two.
DANIEL: Tell it.
NORA: A government is learning the Phillips curve, the trade-off between inflation and unemployment, with a constant gain. The mean dynamics lead it to a self-confirming equilibrium with high inflation. They call it Nash inflation. But every so often, a rare run of shocks convinces the government that the trade-off can't be exploited after all, and it escapes toward the low-inflation outcome. Then the mean dynamics pull it back.
DANIEL: So the economy lives near one point, with recurring excursions of a predictable shape.
NORA: And that's the lesson. Stable under learning, and where the economy actually spends its time, can come apart.

## A mean field game that learns
DANIEL: Now bring it home. What did Moll and Ryzhik do?
NORA: Their paper is called Mean Field Games without Rational Expectations, in Communications in Contemporary Mathematics this year. The idea that makes it work is structural: low-dimensional coupling. In many economic models, an agent's reward depends on the population only through a few numbers, prices. In Aiyagari's model, the interest rate, which depends on mean wealth.
DANIEL: So the agent has to forecast a few prices, not a probability measure.
NORA: Exactly, and that's what makes simple beliefs plausible. Take the simplest: agents believe the price will stay at their current estimate forever. They solve the stationary Bellman problem at that price, and act. The population moves by the Fokker–Planck equation, driven by policies built on the belief. But the price they actually observe comes from the actual distribution. Then they nudge their estimate toward what they saw.
DANIEL: So the forward equation uses the belief, but the observation uses the truth.
NORA: That mismatch is the whole model. One honest note. The paper works on a finite horizon, and it says plainly that its focus is modeling, not analysis. It proves nothing about long-run convergence, and doesn't conjecture anything either. To ask long-run questions you reformulate it with an infinite horizon and a discount, and that version is what I'll describe.
DANIEL: Then what does the long run look like?
NORA: Two speeds. The belief moves slowly, because of the shrinking gain. The distribution relaxes quickly. So freeze the belief at some price, and let the population settle to its stationary distribution under the policy for that price. Read off the price that distribution actually produces. That's a T-map, from prices to prices.
DANIEL: And its fixed points are prices that reproduce themselves. Stationary mean field game equilibria.
NORA: Exactly those. And E-stability is about the slope of that map at a fixed point.
DANIEL: Why should I believe a theorem is within reach? Two-timescale arguments in infinite dimensions are notoriously painful.
NORA: Because the slow variable isn't infinite-dimensional. It's a handful of prices. Ljung's method and Benaïm's stochastic approximation theory need a finite-dimensional slow variable, and here there is one. The distribution only has to be contracted, uniformly fast whatever the belief, which is an ergodicity statement, a spectral gap. You never have to follow it as a flow on Wasserstein space. If agents instead held a perceived master field, a belief about value as a function of the whole measure, the slow variable would be infinite-dimensional, and none of this machinery would apply.
DANIEL: So the same dimension count that makes the master equation a monster makes this learning problem tame.
NORA: That's how I'd put it.
DANIEL: And in Aiyagari's model, is the equilibrium E-stable?
NORA: Here's the heuristic. Suppose people believe the interest rate is high. They save more. More saving means more capital. More capital means a lower marginal product, so the actual interest rate comes out lower. The map slopes down. Negative feedback, like the cobweb, so the slope is below one, and the equilibrium is E-stable. That needs total asset supply to rise with the interest rate, which is an assumption, not a theorem.

## Monotonicity is not enough
DANIEL: In mean field games, when I want good behaviour, I reach for Lasry–Lions monotonicity. Surely a monotone game is learnable.
NORA: That was the natural conjecture: monotonicity plus uniform ergodicity, and constant-belief learning converges to the unique stationary equilibrium. It's false. We saw last time that with a discount, the Lasry–Lions argument for the stationary problem stalls, and monotone discounted games can have several stationary equilibria. The same idea produces examples in which the slope of the T-map is as large as you like. Then E-stability fails outright.
DANIEL: Several equilibria. Can't they all be learnable, each with its own basin?
NORA: No, and the reason is topology. Suppose the T-map sends a ball of prices into itself, with no fixed points on the boundary. Count the fixed points with their degree signs, and the total must be one, the same as for the identity. And every E-stable fixed point counts plus one.
DANIEL: So if they were all E-stable, there would be exactly one.
NORA: Exactly. Multiplicity forces at least one equilibrium that nobody can learn.
DANIEL: Does it run the other way? An unlearnable equilibrium forces a second one?
NORA: In one dimension, yes. If the map crosses the diagonal steeply from below, it has to cross back somewhere. In two or more dimensions, no. Two bad eigenvalues give a plus sign again, so an unlearnable equilibrium can be the only one there is. The proof takes a paragraph, and it's in the article.
DANIEL: But why can't monotonicity give a bound? It's such a strong hypothesis.
NORA: Count what it gives you. Linearize at an equilibrium, and monotonicity hands you one sign condition, on one scalar pairing. E-stability is a condition on the whole spectrum of a matrix. One inequality on a pairing can't bound an operator. Monotonicity constrains a pairing, not a magnitude, and the discount has already spoiled the pairing.
DANIEL: Is anything salvageable?
NORA: Conjecturally. With no discount, in the ergodic case, the duality closes, and the original conjecture might hold there. With a small discount the defect is small, so perhaps there's a threshold: monotone and patient enough implies unique and learnable. The threshold would depend on the spectral gap of the frozen population dynamics and on bounds for the coupling and the Hamiltonian. That's unproven. I find it a lovely candidate theorem, because the threshold would measure how impatient a population can be before it can no longer find its own equilibrium.
DANIEL: And when there are several equilibria, learning chooses among them.
NORA: Here it's a genuinely nontrivial selection principle, yes. But which equilibrium, and by whose criterion, is a story for another episode.

## Right about what you see
DANIEL: You told me to hold onto a proviso. The class of beliefs has to contain the truth.
NORA: Here's where it bites. Give agents a richer belief: the price follows a law of motion of its own, with parameters fitted by least squares. The paper itself points out the catch. The true price is not a Markov process. Only the whole distribution, together with any aggregate shock, is Markov, and the price is a nonlinear function of that. The beliefs are Markov in the price alone. So the class cannot contain the truth.
DANIEL: On purpose.
NORA: On purpose. That's precisely what avoids the master equation. But it means the limit, if there is one, isn't a rational-expectations equilibrium. Evans and Honkapohja call it a restricted perceptions equilibrium. Beliefs are the best forecast available within the agents' class. Their forecast errors are uncorrelated with what they use, but not with what they leave out.
DANIEL: Game theorists must have a name for that.
NORA: Two. Fudenberg and Levine's self-confirming equilibrium: beliefs agree with everything you see on the path you actually take, and may be wrong everywhere else. And for misspecified models, Esponda and Pouzo's Berk–Nash equilibrium, in Econometrica in twenty sixteen. Actions are optimal given beliefs, and beliefs are the model in your class closest to the truth those actions generate, closest in Kullback–Leibler divergence.
DANIEL: Why Berk?
NORA: Berk showed, in nineteen sixty-six, that a Bayesian with a misspecified model ends up concentrating on the models closest to the truth in exactly that sense. So agents are right about what they can see, wrong about the rest, and they never find out.
DANIEL: That's a fair description of most people.
NORA: And there's a stability theory for it too. Fudenberg, Lanzani and Strack, in Econometrica in twenty twenty-one, characterized which Berk–Nash equilibria are stable limits of learning. It's the same move as E-stability, made in the misspecified world.
DANIEL: So the honest expectation for Moll–Ryzhik learning?
NORA: That the limit, if there is one, is a Berk–Nash equilibrium. It coincides with the mean field game's Nash equilibrium only if the realized price path lies inside the class of beliefs.
DANIEL: Doesn't even the simplest belief have that problem? Prices constant forever. If the economy never settles, that belief is just wrong.
NORA: Yes. It looks safe because the limiting price would be constant. But that presumes the rational path settles down, the turnpike. Last time we saw that the infinite-horizon problem is an initial-value problem whose solution is a trajectory, not a steady state. If the rational price path never converges, agents who believe prices are constant are permanently misspecified. Berk–Nash again.
DANIEL: So the real question is the one we ended on last time. Start learners and rational agents from the same population. Does the learning path shadow the rational one?
NORA: And that looks less like an ODE-method argument than like a continuity estimate in beliefs, between two forward-backward systems with the same initial data. Which is to say, a PDE question.
DANIEL: And if agents disagree with each other?
NORA: Open. If agents hold different beliefs, the distribution lives on state and belief together, with beliefs transported by learning, and everything coupled only through prices. Does disagreement collapse to consensus, or persist? Persistent disagreement would be the interesting answer, because the expectations people report in surveys really do disagree.

## Wrap-up
DANIEL: Let's land it. One idea to keep.
NORA: Learning in calendar time doesn't require replaying the game. Agents forecast with a simple model, act on it as if it were true, and revise it from data along the one history there is. Whether that finds the equilibrium is a stability question about a finite-dimensional map, the T-map. And the slow clock lives in the proof, not in the model.
DANIEL: And the wrong turns?
NORA: Four. Reading fictitious play as a model of how people learn. Reading E-stable as fast, when on the logarithmic clock it's slow and noise caps it at the central limit rate. Reading monotonicity as a guarantee of learnability, when with a discount it gives neither uniqueness nor E-stability, and a degree count says that whenever there are several equilibria, one of them is unlearnable. And reading the limit as Nash. With misspecified beliefs, the natural limit is Berk–Nash.
DANIEL: And a question to walk away with.
NORA: Two, really. Is there a threshold of patience below which a monotone mean field game is both unique and learnable? And does a population of learners, started where the rational population starts, shadow it, or drift into a world it is permanently wrong about?
DANIEL: The cobweb's T-map, the rates on the logarithmic clock, the constant-gain band, the Moll–Ryzhik system and the degree count are in the companion article, The clock is in the proof, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time someone tells you an equilibrium is learnable, ask them which clock the learners live on.
