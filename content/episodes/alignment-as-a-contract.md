---
title: Alignment as a contract problem
subtitle: What economists learned about agents you cannot watch, and how far it carries over to the systems we train
date: 2026-11-29
notes: [principal-agent-moral-hazard, relative-performance-and-tournaments, continuous-time-and-mean-field-contracts, reward-incentives-and-agency, rlhf-and-rlaif]
article: alignment-as-a-contract
description: |
  Daniel and Nora take contract theory, the economics of getting someone you cannot observe to do what you
  want, and ask how much of it applies to aligning AI. Why the best contract behaves like a statistician
  testing a hypothesis it already knows the answer to. Why a noisy signal is still worth paying on, and why a
  redundant one is not. Why real contracts are straight lines, and why paying for what you can measure
  starves what you cannot. Tournaments, common shocks, and the boss whose real job is holding the money.
  Contracts as stochastic control, with the agent's promised value as the state, and a principal who designs
  a whole mean field game. Then the honest question: is a reward function a contract, and where does the
  analogy break? The formulas are in the companion article.
---

## Cold open
NORA: When the economist Bengt Holmström gave his Nobel lecture, he told a story about a bank. Wells Fargo, a bank known for being careful, pushed its branch managers hard on cross-selling: getting customers to open more accounts and credit lines. Performance was measured daily. The targets kept tightening. And some managers started opening accounts the customers had never asked for.
DANIEL: Accounts that did nothing.
NORA: Almost nothing. They earned the bank a trivial amount of money. But they moved the number the managers were paid on. Thousands of employees were fired or resigned, and eventually the chief executive went too. In his Nobel lecture Holmström treated it as a textbook case of a theorem he had proved with Paul Milgrom a quarter of a century earlier. He gave that section of the lecture a blunt title. You get what you pay for.
DANIEL: Anyone who trains machine learning systems has a name for that. Reward hacking.
NORA: And that's today's question. Is it the same problem?
[pause 1.5]

## Insurance or incentives
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora. Today is contract theory: what economists learned over fifty years about getting an agent you can't fully observe to do what you want. And then whether that's the right lens for aligning AI systems, where the agent is a model and the contract is a reward. Nora, set up the basic picture.
NORA: Two people. A principal, who owns something and wants work done. An agent, who does the work. Think of a firm and a salesperson, a client and a lawyer, a board and its chief executive. The principal can't see the effort. She sees only an outcome, sales or profit, and the outcome depends on effort and on luck. So she pays on the outcome. Economists call this moral hazard. The name comes from insurance, where the worry was that insured people take fewer precautions.
DANIEL: Why is that hard? Pay for results.
NORA: Because results are noisy and people dislike risk. If you pay purely on results, you've turned the salesperson's income into a lottery. He'll demand a premium for carrying that risk. If you pay a flat salary, you've insured him perfectly, and he has no reason to work. So every contract sits somewhere between insurance and incentives. That's the whole tension in one phrase.
DANIEL: And when does the tension disappear?
NORA: In three cases. If there's no noise, effort is visible through the outcome, so you just pay for it. If the agent doesn't mind risk, you sell him the firm. He pays you a fixed fee, keeps every dollar of profit, and works exactly as hard as an owner would. And the third is subtle: if low effort makes some outcomes possible that high effort rules out, you punish those outcomes, and a diligent agent never sees the punishment.
DANIEL: So the problem is risk aversion meeting noise.
NORA: Exactly. Remember that, because it comes back at the end, when we ask whether a neural network is risk averse.
DANIEL: Let me translate into my own language. The principal chooses a contract. The agent best-responds. The principal knows how he'll respond and optimizes over contracts with that response built in. That's a bilevel optimization. A Stackelberg game.
NORA: Yes, with two constraints that have names. Incentive compatibility: the effort you want must be the agent's own best choice under the contract. And participation: the contract must be good enough that he signs at all.

## The contract that thinks like a statistician
DANIEL: So what does the optimal contract look like?
NORA: Take the simplest version. The agent either works hard or slacks. The principal wants hard work. The answer is lovely. The pay at each outcome depends only on one number: how much more likely that outcome is under hard work than under slacking. Statisticians call that the likelihood ratio. Where the outcome is evidence of hard work, there's a bonus. Where it's evidence of slacking, a penalty. The stronger the evidence, the bigger the swing.
DANIEL: So the contract is a hypothesis test.
NORA: It's built exactly like one. And here's the paradox Holmström likes to point out. In equilibrium, the principal already knows the agent worked hard. She designed the contract so that he would. When the outcome arrives, there's nothing left to infer. Yet the pay is set as if she were weighing evidence.
DANIEL: Because the inference isn't about the past. It's the threat that makes the past come out right.
NORA: That's how I think of it. A deterrent that works by never being used in anger. And the statistical view explains strange things. Suppose the noise has two humps, a bad year and a good year. A high outcome might suggest a good year, and given a good year, a merely decent result suggests slacking. Then the optimal contract can pay less for more output.
DANIEL: Which nobody does.
NORA: Which nobody does, so economists usually assume the likelihood ratio rises with output, and then pay rises with output too. But the deeper lesson is the next one, and it's the most quoted result in the field. Holmström proved it in nineteen seventy-nine, and Steven Shavell in the same year. It's called the informativeness principle.
DANIEL: Go on.
NORA: Suppose the principal could also see some other signal. A customer survey, a peer's sales, anything. Should the contract use it? The answer: yes, if and only if that signal tells you something about effort that you didn't already know from the outcome. Notice what's missing. It doesn't matter how noisy the signal is. A very noisy signal that adds information is worth using, with a small weight. A precise signal that adds nothing is worthless.
DANIEL: That's sufficiency. The outcome is a sufficient statistic for effort, or it isn't.
NORA: Precisely the statistician's notion. My favourite example is insurance against burglary. Your precautions change the chance of a break-in, but not how much gets stolen once the burglars are inside. So the optimal policy has a deductible, to give you a reason to lock the door. But beyond the deductible it covers the full loss, whatever its size. The size of the loss says nothing about your precautions.
DANIEL: I want to push. Is this optimal contract ever something you'd see in the world?
NORA: Not always, and the counterexample is famous. James Mirrlees, who later won a Nobel prize too, took the most natural model there is. Output is effort plus bell-curve noise. And he showed there's no optimal contract at all.
DANIEL: No optimum? Why?
NORA: Because of the tails. To the eye, a bell curve looks gentle. But far out in the lower tail, a disastrous result is overwhelming evidence of slacking. The likelihood ratio grows without bound. So the principal pays a comfortable wage almost always, and threatens a catastrophic penalty for results so bad they essentially only happen to shirkers. Make the threshold more extreme and the penalty harsher, and you creep toward the perfect outcome without ever reaching it.
DANIEL: That's a theorem about a model that's wrong.
NORA: Wrong in an instructive way. The agent in that model is too simple. He chooses effort once and then can't react. Give him a richer life, and the strange contract falls apart.

## Why real contracts are straight lines
DANIEL: Then let's give him a richer life. Real pay schemes are mostly simple. A base salary plus a commission.
NORA: And the reason is beautiful. Picture a salesperson with a monthly bonus for hitting a target. It's the twentieth of the month and she's hopelessly short. What does she do? She stops trying, and pushes her deals into next month to get a head start. Or she's already over the target, and she does the same thing. Discrete bonuses get gamed, and researchers have documented exactly this kind of timing.
DANIEL: Because the marginal reward depends on where she stands.
NORA: Right. Now look at a straight commission. Wherever she is in the month, one more sale is worth exactly the same. There's nothing to game. In nineteen eighty-seven Holmström and Milgrom turned that into a theorem. Let the agent watch his progress continuously and adjust his effort as he goes. Mathematically, his effort controls the drift of a Brownian motion. Give him exponential utility, and make effort cost money. Then the optimal contract pays a straight line in total output, and the agent works at a constant rate.
DANIEL: Exponential utility, so how much he's already earned doesn't change how he feels about the next gamble.
NORA: Exactly. No wealth effects, so every moment looks like every other, and a pay scheme that treats every moment alike is optimal. The richer the agent's options, the simpler the best contract. Any curvature in the pay schedule is something he can exploit.
DANIEL: And how steep is the line?
NORA: There's a clean formula in the article. In words: the commission is weaker when the agent is more risk averse, when the measure is noisier, and when effort becomes expensive quickly. It always lands between zero and full ownership. And there's a more recent argument for straight lines from Gabriel Carroll: if the principal doesn't know everything the agent might be able to do, and wants a guarantee against the worst case, linear contracts are the robust choice.
DANIEL: So far one task. My job, and I suspect everyone's, is many tasks.
NORA: That's the step that made the theory grown up. Holmström and Milgrom again, in nineteen ninety-one. Imagine a teacher. Test scores are easy to measure. Curiosity, social skills, the love of a subject are not. Time spent on one competes with time spent on the other. Now pay the teacher on test scores. You've made test preparation more attractive than everything else, so effort drains out of the unmeasured work.
DANIEL: Teaching to the test.
NORA: And the conclusion is radical. If the unmeasured work is essential, and it truly can't be measured, the best contract may put no incentive on anything. A flat salary. Not because the measured task is unimportant, but because rewarding it starves what you can't see.
DANIEL: But with a flat salary, why does anyone work?
NORA: Because the model allows that some effort is free. People like doing a reasonable job. The salary keeps that natural effort from being pulled toward the metric.
DANIEL: So the flat salary isn't the absence of an incentive scheme. It's the optimal one.
NORA: In that world, yes. And there's a companion case, due to George Baker, that's closer to Wells Fargo. The measure counts two activities: real work, and manipulation that moves the number without creating value. Even with no noise at all, the principal should hold back. Push harder on the number and you buy more real work, but also more manipulation, at full price. Steven Kerr wrote the management version in nineteen seventy-five: on the folly of rewarding one thing while hoping for another.
DANIEL: And Goodhart's law.
NORA: Its cousin from monetary policy. Charles Goodhart observed in nineteen seventy-five that a statistical regularity tends to collapse once you lean on it for control. The famous one-liner, that a measure that becomes a target stops being a good measure, is actually the anthropologist Marilyn Strathern's later restatement.

## Tournaments and the weather
DANIEL: So far the principal faces one agent. Add more.
NORA: Then a new kind of information appears. Picture two farmers in the same valley. Each harvest depends on effort, on the farmer's own luck, and on the weather, which they share. If you're paying one farmer, should you look at the neighbour's harvest?
DANIEL: The neighbour's effort has nothing to do with mine.
NORA: No, but his harvest tells you about the weather. And knowing the weather, my harvest tells you much more about my effort. That's relative performance evaluation, and it's just the informativeness principle again. Subtract an estimate of the shared shock, and you strip luck out of the measure. Less luck means the agent needs less insurance, so you can afford stronger incentives. With many neighbours, you can filter the weather out entirely.
DANIEL: So competition is good.
NORA: Holmström's phrasing was sharper. Competition among agents has no value in itself. Other people's results are useful only as information about shocks you share. That's the economist's version of a sufficient statistic again.
DANIEL: Then where do tournaments come in? Promotions look like contests, not like regressions.
NORA: Edward Lazear and Sherwin Rosen, nineteen eighty-one. Pay depends only on rank. The winner gets the big prize, the loser the small one. And effort is set by the gap between the prizes, not their level. The level only has to be generous enough that people enter. A noisier contest needs a bigger gap, because effort makes less difference to who wins. With people who don't mind risk, a well-designed tournament does exactly as well as paying for output.
DANIEL: Which explains why a vice president's salary jumps so much at the step to chief executive.
NORA: That's the standard application. The top prize isn't paying for the chief executive's work this year. It's paying everyone below for trying to get there. And tournaments have a hidden virtue. If a common shock hits every contestant, a recession say, nobody's rank changes. The tournament insures against shared risk automatically, without the principal ever measuring it. Jerry Green and Nancy Stokey made it precise. Without common shocks, independent contracts win. With large common shocks, tournaments win. And with many contestants, a tournament does as well as a principal who could see the shock directly.
DANIEL: There has to be a cost.
NORA: There's a big one. If colleagues are paid against each other, helping each other is costly, and sabotage pays. Lazear himself argued that pay should be compressed where cooperation matters. They may also collude. And in practice, executive pay often doesn't filter luck at all. Marianne Bertrand and Sendhil Mullainathan found chief executives rewarded for lucky profits about as much as for general performance, and less so in better-governed firms. Their reading was that the executives had captured their own pay-setting.
DANIEL: You've left out teams, where you can't see individual output at all.
NORA: Holmström again, nineteen eighty-two, and a clean impossibility. Suppose a team's output depends on everyone's effort and only the total is observed. Any rule that divides exactly the output among the members fails to give efficient effort. For each member to work efficiently, each would have to receive the whole extra output his effort creates. But there's only one whole to go around.
DANIEL: So someone outside has to hold the purse.
NORA: A budget breaker. A principal who keeps the residual and can impose a penalty on everyone when output falls short. Free riding gives the boss a job that isn't watching anyone.

## The contract as a control problem
DANIEL: Now the mathematics I came for. Continuous time.
NORA: The modern landmark is Yuliy Sannikov, two thousand eight. The agent works forever, his effort moves the drift of output, and the principal pays him over time. A contract is a rule mapping the whole history of output to payments. That looks like an impossibly large object to optimize over.
DANIEL: Unless the history compresses into a state.
NORA: And Sannikov's insight is what the state is. It's the agent's continuation value: what the contract has promised him, in expected future utility, from today on. Every output surprise moves that promise up or down. How much it moves is the incentive. The agent works until the marginal cost of effort matches that sensitivity.
DANIEL: So the principal's bookkeeping is a single number, what she owes him in promises.
NORA: And her value is a function of that one number, solving a second-order ordinary differential equation, an HJB equation. The cost of incentives sits in the second-order term: to make the agent work, his promised value has to be volatile, and volatility is what she pays for. At the bottom, when the promise reaches nothing, the agent is let go. In Sannikov's solution, at a high enough promise he's retired on a pension.
DANIEL: A golden parachute. Is that theorem solid?
NORA: Good instinct. Dylan Possamaï and Nizar Touzi went back over it in twenty twenty. They argue that parts of the original proof have gaps, and that the golden parachute only appears in specific circumstances. The framework survived. The fine print changed.
DANIEL: Here's what strikes me as a mean field games person. The agent's value is a backward object. It solves a backward equation. And the principal treats it as a forward state that she steers.
NORA: That's exactly the trick. Cvitanić, Possamaï and Touzi later made it a general method: write every contract as the end value of the agent's own value process, and you lose nothing. The principal's problem becomes ordinary stochastic control, with the agent's sensitivities as her controls. There's one technical point worth knowing. The agent's effort doesn't move the output path. It changes the probability law of the path, by a Girsanov change of measure. That's what makes a contract on the path well defined whatever the agent does.
DANIEL: And with many agents?
NORA: Then the principal designs a game. Romuald Élie, Thibaut Mastrolia and Possamaï have a paper called "A tale of a principal and many, many agents". The agents interact through their distribution. Given a contract, they play a mean field game. The principal chooses the contract, anticipating the equilibrium. So her problem becomes control of McKean–Vlasov dynamics, and the contracts for finitely many agents converge to the mean field one.
DANIEL: She's choosing the running cost of somebody else's mean field game.
NORA: Within limits: each agent still has to be willing to sign. René Carmona and Peiqi Wang did the version with finitely many states, with an example on containing an epidemic. And there's the mirror image, many principals each with an agent, whose contracts spill onto each other. Emre Ozdenoren and Kathy Yuan showed that such contracting externalities can push a whole industry into too much effort and too much exposure to shared risk in good times, and the reverse in bad.

## Is a reward function a contract?
DANIEL: Now the question this was all leading to. A lab trains a model. The lab is the principal. The model is the agent. The reward is the contract. Is that a good analogy?
NORA: Parts of it are very good. Look at learning from human feedback. A reward model is trained to predict what people prefer, and then the system is optimized against it. The reward model sees some things and misses others. Optimize hard and the system finds what the proxy rewards but people don't actually want. That's multitasking. The measured task crowds out the unmeasured one. It's Baker's manipulation.
DANIEL: Has anyone made that precise?
NORA: Simon Zhuang and Dylan Hadfield-Menell did, in twenty twenty. The proxy reward sees only some of the features the human cares about, and resources are limited. They give conditions under which optimizing that proxy without limit drives the true value arbitrarily low. It's Holmström and Milgrom with an agent whose capability has no ceiling.
DANIEL: And the economists' cure for multitasking was weaker incentives.
NORA: Which has an echo in practice. The standard training objective adds a penalty for drifting far from the original model, and early stopping is common. Both are, loosely, ways of not pushing too hard on the measure. Gillian Hadfield and Dylan Hadfield-Menell made a broader point. Human contracts are always incomplete, and they work because law, culture and norms fill the gaps. Their proposal is that alignment needs systems that can find and respect those implied terms.
DANIEL: Now where does it break?
NORA: In at least three places, and the first is the deepest. Contract theory takes the agent's preferences as given. The salesperson wants money and dislikes effort, before any contract exists. The contract works around those fixed wants. In training, there are no prior wants. The reward doesn't bribe an agent. It builds one.
DANIEL: The argument that reward is not the optimization target.
NORA: That's the alignment essay that makes the point. Reward strengthens whatever computations produced it. It doesn't install a desire for reward. So the incentive compatibility constraint, the heart of the theory, has no clean analogue. What replaces it is generalization: what the trained system does on situations the reward never saw.
DANIEL: Second?
NORA: Remember the start. The tension was insurance versus incentives, and it existed because the agent is risk averse. A model has no income to insure and doesn't need persuading to sign. So half of moral hazard simply evaporates.
DANIEL: Then by the theory, we should just sell it the firm. Make it the residual claimant on the true objective.
NORA: That's the point. You would, if you could write the true objective down. You can't. So what survives is the other half: the part about measurement. Which signals are informative, what happens when the measure misses things you care about, how gaming responds to the shape of the reward. Informativeness, multitasking, misalignment. Those carry over almost word for word.
DANIEL: And the third break?
NORA: The principal may not be smarter than the agent. Contract theory assumes the principal understands the agent's options perfectly. Carroll's robustness result relaxes that a little. But alignment worries about agents with options the principal can't imagine. That leads to oversight, and to treating the model as a possible adversary, and other episodes of this show take those up: one on alignment for mathematicians, and one on AI control as a game.
DANIEL: You've left out the many-principal picture.
NORA: Which may be where the analogy is strongest. There will likely be many deployers, each with their own systems acting for them, interacting. Oliver Sourbut, Lewis Hammond and Harriet Wood call these delegation games. Failures split in two. Control problems, where an agent doesn't do what its principal wants. And cooperation problems, where agents that serve their principals faithfully still produce a bad joint outcome. A guest essay on the Cosmos Institute blog this month argued for alignment through commerce along roughly those lines. And that's a world economists know: many principals, many agents, and contracts that spill onto each other.

## Wrap-up
DANIEL: Land it. One idea to keep?
NORA: Contract theory is a theory of measurement. The best contract behaves like a statistician. It pays on evidence, it uses every signal that adds information, and it holds back where the measure misses what you value. When you move to training AI systems, the half about insurance and fixed preferences mostly falls away. The half about measurement is exactly the alignment problem.
DANIEL: And the open question?
NORA: The informativeness principle tells you which signals to use when the agent's preferences are fixed. What's the right version when the agent's preferences are themselves an output of the contract? I don't know a theorem that answers that. And for you in particular, the continuous-time machinery is already a mean field game theory: a principal steering a population of agents through a contract. What a mean field of principals looks like, each with an agent, all interacting, is a question I'd love to see worked out.
DANIEL: The formulas behind today, the likelihood ratio rule, the commission formula, the multitasking arithmetic, tournament prizes and Sannikov's equation, are in the companion article, Alignment as a contract problem, in the Listen tab. Nora, thank you.
NORA: Thank you, Daniel. And next time a metric starts looking suspiciously good, ask what it isn't measuring.
