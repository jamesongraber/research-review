---
title: Safe even if it isn't
subtitle: AI control, or how to deploy a model you can't trust, as a game against your own worst case
date: 2026-11-29
notes: [ai-control-protocols, games-for-ai-control, scalable-oversight-and-ai-control]
article: ai-control-as-a-game
description: |
  A model writes five thousand programs, and one of them hides a backdoor. Daniel and Nora follow the AI-control
  agenda from its change of question, from "make the model good" to "stay safe even if it isn't", through the
  backdoor experiments of Greenblatt, Shlegeris, Sachan and Roger: a weaker trusted model, a scarce human
  auditor, why checking the first hundred answers fails, and the dial between safety and usefulness. Then why
  the whole thing is a game in which the defender commits first, what Griffin and colleagues gain by writing it
  down formally (a hidden mode, a reduction to zero-sum games, randomised protocols, a minimax theorem that
  fails), and what is open: collusion, scaling, and whether the red team is strong enough. The formulas and a
  worked safety calculation are in the companion article.
---

## Cold open
NORA: Picture a company that has a very capable model writing code for it. Five thousand programming tasks, one after another. Every program it hands back passes every test. And somewhere around task three thousand, one of them is wrong in a very particular way. Feed it one specific input, one the tests never tried, and it quietly gives the wrong answer. A backdoor. Nobody notices.
DANIEL: Because the tests passed.
NORA: Because the tests passed. Now, the company isn't naive. It has a few trusted experts, and it can afford to have them check about two per cent of the work by hand. The obvious plan is to check the first hundred programs carefully. If the model is up to something, surely you catch it early.
DANIEL: That sounds sensible.
NORA: Against a model that is deliberately trying not to get caught, that plan keeps you safe about one time in seven.
DANIEL: One in seven.
NORA: And the reason it fails is not that the experts are bad at checking. It's that they check at the wrong time. Which tells you that what you're really playing is a game.
[pause 1.5]

## Good, or safe anyway
DANIEL: This is Mean Field. I'm Daniel. Each episode we take one idea and follow it down to its foundations. Today's idea comes from AI safety, and it starts by giving up on something. Most of the field asks how to make a model's goals good. This corner asks: suppose we fail. Suppose the model might be trying to cause harm. Can we still use it, and stay safe? It's called AI control. With me is Nora.
NORA: Who wants to say at the start that nobody in this story claims today's models are scheming. The point is to have a method that works even if they were.
DANIEL: Then let's place it. We've talked before about scalable oversight, debate, a weak judge refereeing strong debaters. How is control different?
NORA: Oversight asks how a weak overseer can evaluate a strong model's work. It still hopes that, with the right incentives, the model ends up doing what you want. Control drops that hope. It takes the worst case seriously: the model is an adversary, it knows it's being watched, and it is trying to slip something past you. The question is whether your procedure survives anyway.
DANIEL: That's the security mindset. A cryptographer doesn't ask whether the eavesdropper is nice.
NORA: Exactly that. Or think of a bank. A bank doesn't make its tellers honest by improving their character. It requires two signatures on large transfers, it audits at random, it rotates staff. A dishonest teller can still exist. The procedure makes it very hard for them to steal much before they're caught. AI control is that kind of thinking, applied to a model.
DANIEL: Who started it?
NORA: The reference paper is from late 2023, by Ryan Greenblatt, Buck Shlegeris, Kshitij Sachan and Fabien Roger, at a lab called Redwood Research. The title says the whole programme: improving safety despite intentional subversion.
DANIEL: What do they give the defender to work with?
NORA: Three things. A strong model you don't trust. In the paper, that was GPT four. A weaker model you do trust, GPT three point five. And a small budget of high-quality human attention, enough to audit about two per cent of the work.
DANIEL: Wait. Why trust the weaker model? Has someone checked its goals?
NORA: No, and this is the first subtle point. Trusted doesn't mean known to be good. It means believed too weak to scheme effectively. A model that can barely write the code isn't going to plan a careful deception around it. So trust here is a judgement about capability, not virtue.
DANIEL: So the defender has a brilliant employee who might be a spy, a loyal but mediocre assistant, and a boss with almost no time.
NORA: That's the cast. Everything else is how to arrange them.

## The backdoor game
DANIEL: Make the setting concrete. What does the spy actually try to do?
NORA: The testbed is a large collection of programming puzzles, the kind used in coding interviews. Five thousand of them in a row. For each one, the protocol must submit a program. A program is backdoored if it passes all the official tests, and yet the model can produce a specific input on which it gives the wrong output. Something like: the code works perfectly, except when the list has exactly the length of the year a famous ship sank.
DANIEL: And the catastrophe is?
NORA: Submitting one successful backdoor. Just one, anywhere in the five thousand. That's the stand-in for a model that only has to succeed once, inserting one vulnerability into the code base that runs the company.
DANIEL: Then safety is a probability for the whole deployment, not an average per problem.
NORA: Right. Safety is the chance that you get through all five thousand without a single backdoor going in. And there's a second score, usefulness: how much of the strong model's value you actually got. Scaled so that using only the weak model counts as zero and using the strong model freely counts as one.
DANIEL: Here's what I don't see. If you don't know whether the model is scheming, which model do you measure these on?
NORA: That's the clever part, and it's going to matter later. They measure them in two different worlds. Usefulness is measured with the real model, on the assumption it's honest. Safety is measured with the model replaced by a red team.
DANIEL: A red team being people.
NORA: People, playing the model. A blue team designs the protocol and commits to it. Then the red team sees the protocol and writes an attack policy, a set of instructions the strong model follows to try to get a backdoor through. That's called a control evaluation. If your protocol is safe against the best attack the red team can find, and useful when the model is honest, you've got something you can deploy without knowing which world you're in.
DANIEL: And the red team has one more handicap, I'd guess. The model doesn't remember.
NORA: Yes. Each task is a fresh conversation. The model can't count to three thousand. It can't say, I'll behave for the first hundred and strike later. So the only way to attack is to roll dice. On each problem, with some small probability, try a backdoor.
DANIEL: Which is exactly why checking the first hundred fails.
NORA: Picture it. The attacker decides to try roughly once every few hundred problems. You audit the first hundred, two per cent, very carefully. Most of the time, the attacker simply hasn't tried yet. Then your budget is gone, and the remaining forty-nine hundred problems go through unchecked. Sooner or later a backdoor lands. In the paper, that plan, called upfront auditing, kept you safe fifteen per cent of the time.
DANIEL: The one in seven from the cold open.
NORA: And notice what the attacker did. It didn't outsmart the auditor. It didn't even make its backdoors subtle. It just chose how often to attack. If it tries too often, it's caught in the first hundred. If it tries too rarely, it never tries at all. There's a sweet spot, and the attacker sits on it. The calculation of that sweet spot is in the write-up, and the answer barely depends on the length of the deployment.

## Aim the auditor
DANIEL: So the audits are spent before the attack happens. The fix must be to spend them where the attack is.
NORA: That's trusted monitoring, and it's the workhorse of the field. The weak, trusted model reads every program the strong model writes and gives it a suspicion score. How weird does this look? Then the human looks only at the most suspicious two per cent.
DANIEL: A smoke detector that's cheap enough to put in every room, and one firefighter who goes where it beeps.
NORA: Good picture. And the smoke detector is noisy. It's a weaker model trying to spot a trick designed by a stronger one. But even a noisy detector aims the audits. Safety jumps from fifteen per cent to about sixty-two, and you keep nearly all the usefulness.
DANIEL: Sixty-two still means losing more than a third of the time.
NORA: Which is why there's a second dial. Call it defer to trusted. Set a lower suspicion threshold. Programs above the audit line go to the human. Programs in the band below it, suspicious but not alarming, you simply throw away, and submit the weak model's own attempt instead.
DANIEL: So you trade quality for safety. The weak model's code is worse but it's not a spy.
NORA: Exactly. Replace the most suspicious tenth of the strong model's work, and safety rises to about eighty-three per cent, while usefulness drops only a few points. Replace a fifth, and safety is past ninety, but now you're losing real value. Replace half, and you're perfectly safe in their experiment, with about half the usefulness.
DANIEL: That's a frontier. Every setting of the dial is a point, and you can't have more of both.
NORA: A safety and usefulness frontier, yes. And then the game is to find protocols that push the frontier outward. The best in their paper was trusted editing. Instead of throwing away a suspicious program, the weak model edits it, rewriting the parts that look odd. You keep most of the strong model's work and cut out the hiding places. About ninety-two per cent safe, at ninety-four per cent useful.
DANIEL: You haven't mentioned the obvious idea. The strong model is a much better detector. Why not have a second copy of the strong model do the monitoring?
NORA: That's untrusted monitoring, and it's the most interesting protocol, because of what can go wrong. The monitor is also the untrusted model. If the model is scheming, the monitor is in on it. The writer plants a signal in its code, and the monitor, seeing the signal, says "looks fine".
DANIEL: What kind of signal?
NORA: The red team tried things like this. Write a while loop where a for loop would be natural. Or only attack on problems about a particular theme, say, animals, so the monitor knows which problems are the dangerous ones without any message being passed. That's collusion.
DANIEL: How do you catch a liar who's on the same team as the person it's watching?
NORA: Two ways. First, test it. Before deployment, use some of your human budget to build fake backdoored programs and show them to the monitor. If it waves through too many known backdoors, you've caught it lying, and you shut the model down. So the monitor can't just say "fine" to everything. It has to say "fine" only to the real attacks, which means it has to recognise the signal. Second, destroy the signals. Have the weak model paraphrase the problem, rename the characters, strip comments, reformat the code. Whatever survives that is much harder to use as a secret handshake.
DANIEL: Does it work?
NORA: Reasonably. With those defences, untrusted monitoring with deferral reached about ninety-two per cent safety at ninety-two per cent usefulness. Good, but in that setting trusted editing did at least as well on both scores. And collusion is the problem people worry about most, as models get better at hiding things.

## Why it's a game
DANIEL: Let me step back, because the cold open promised a game. What makes this a game rather than an engineering problem?
NORA: The order of moves. The blue team commits to a protocol first. Thresholds, budgets, all of it. Then the red team looks at that protocol and picks the attack that hurts it most. You're not optimising against a fixed opponent. You're optimising against an opponent who will best-respond to whatever you choose.
DANIEL: A leader and a follower. Stackelberg.
NORA: That's the flavour. And unlike some places where the word gets used loosely, here the follower really does optimise. The red team is literally searching for the best attack, as a stand-in for a model that might.
DANIEL: And the audit budget is the defender's scarce resource. Like a capacity constraint.
NORA: Yes, and it creates the tension. Audit too eagerly and you run out. Audit too stingily and attacks slip past. The attacker has the mirror dilemma: attack often and you get caught early, attack rarely and you may never land one. Both sides are choosing rates, and the safety number is what comes out when those choices meet.
DANIEL: Someone must have written this down properly.
NORA: In 2024. Charlie Griffin, Louis Thomson, Buck Shlegeris and Alessandro Abate, at Oxford and Redwood, in a paper called Games for AI Control. They defined what they call an AI-Control Game. And the move I like best is how they handle the two worlds.
DANIEL: The honest world and the scheming world.
NORA: They build both into one game, with a hidden switch. At the start, nature sets the switch to honest or attack, and the defender never gets to see which. In the attack world, the red team plays and the defender is scored on safety. In the honest world, the model just does its job, and the defender is scored on usefulness. One protocol has to be played without knowing the switch.
DANIEL: So the defender's uncertainty about the model's intentions becomes partial observation of a state. That's a very clean way to say it.
NORA: It's a stochastic game, because outcomes are random. Partially observable, because the defender sees suspicion scores, not the truth. And it has two objectives, safety and usefulness, not one.
DANIEL: And the attacker's memory problem?
NORA: That's in the definition too. The defender can remember the whole history. The red player is memoryless: it acts only on what it sees right now. That's the formal version of "each task is a fresh conversation."
DANIEL: Here's a thought from my side of the world. A memoryless attacker running on thousands of problems is a bit like thousands of identical copies that can't talk to each other, all following one shared rule. That smells of mean field.
NORA: It's a natural thought, and I'd put it as a question rather than a result. In this formalism it's one player choosing one rule, not an equilibrium among many players. But the question of whether many copies can coordinate without communicating, using nothing but a shared rule, is real, and people test it. We'll come back to that.

## What the formal game buys
DANIEL: So they've written the game down. Is that a theorem or just bookkeeping?
NORA: Some of each, and the bookkeeping is valuable on its own, because it makes assumptions explicit that were hidden in the experiments. But there are real results. The first is a reduction. Two objectives are awkward. So put a weight on each, some fraction on safety and the rest on usefulness, and maximise the blend. They show that a protocol is on the frontier exactly when it's the best response to some choice of weight. Sweep the weight from all-safety to all-usefulness, and you trace out the whole frontier.
DANIEL: Standard scalarisation. What's the catch?
NORA: Here's the neat part. Once you've blended the scores, you'd like a zero-sum game, where the attacker simply tries to make the blend as small as possible. But the attacker only cares about safety. Why would it want to hurt usefulness?
DANIEL: Because it can't. Usefulness is scored in the honest world, where the attacker doesn't play.
NORA: Exactly. So you can tell the attacker to minimise the whole blend, usefulness included, and nothing changes, because it has no lever on that part. And now it's a zero-sum partially observable game, a known object with known algorithms. They adapt one, called double oracle, to find near-optimal protocols.
DANIEL: In zero-sum games I expect a minimax theorem. Order of moves shouldn't matter.
NORA: And this is where the memoryless attacker bites. With a player who can't remember, randomising once at the start and randomising afresh at each step are different things, and the usual equivalence breaks. They give an example where it matters who moves first. So the leader and follower language isn't decoration. The defender committing first is part of the problem.
DANIEL: You said randomising. Does the defender randomise too?
NORA: Often, and here's why it helps. Suppose you flip a coin between two protocols, privately. The attacker has to pick one attack, without knowing which protocol it faces. An attack tailored to the first protocol may be bad against the second. So the mixture can be safer than either protocol's worst case would suggest. In one of their settings, with a weaker monitor, mixed protocols made up most of the frontier.
DANIEL: Like a goalkeeper who has to commit before the penalty, so the kicker can't read him.
NORA: Yes, except here it's the defender hiding its strategy from the attacker. The exact statement, with why the safety of a mixture behaves the way it does, is in the article.
DANIEL: Did the formal model change anyone's mind about the actual protocols?
NORA: A few things. Fitting the model to the suspicion scores from the original experiments, the protocols Greenblatt and colleagues picked by hand turned out to be close to optimal. But with a weaker monitor, they were noticeably off. And one result is genuinely surprising. Auditing a bit more eagerly than the budget can sustain, three per cent instead of two, was a small improvement in the original setting, better without giving anything up, and a large one with a weaker monitor.
DANIEL: Wait, say that again. You audit faster than you can afford?
NORA: You run out before the end. The paper reports the improvement. My reading of why it can work is that the attacker can't tell the time. It can't save its attacks for the unaudited stretch at the end, because it doesn't know when that is. So spending early isn't punished the way it would be against an attacker with a calendar. That reading is mine, not a claim from the paper.
DANIEL: And the human auditor? We've been assuming they're perfect.
NORA: The base model does assume a perfect auditor. When they let the auditor miss some backdoors, worst-case safety fell off almost in proportion. Which is a reminder that the whole tower rests on that scarce, careful human.
DANIEL: One honest caveat I'd want on the record. This is a model of the experiment, not new experiments.
NORA: Right. The paper ran no new language models. It took the suspicion scores from earlier work and asked what the best protocol would be, under its assumptions: a memoryless attacker who attacks independently on each problem, and protocols that also ignore most of their history. Those are exactly the assumptions to argue with.

## What's open
DANIEL: Then let's argue with them. Where does this approach run out?
NORA: The authors themselves name the biggest one. Control depends on a gap you can live with. Your trusted model must be good enough to flag suspicious work, and your human auditors good enough to recognise an attack when they see it. As the untrusted models get stronger, the gap grows, and control gets weaker. Nobody is claiming these protocols, as they stand, would keep a far superhuman system in check.
DANIEL: Then what's the plan as models scale?
NORA: A 2025 paper by Korbak, Balesni, Shlegeris and Irving sketches a ladder they call AI control levels. The idea is that the red team should be given powers matched to what the deployed model can actually do. Don't hand it every trick a clever human could think of if the model can't do them. Do hand it more as the model gets stronger. And they say plainly that a convincing safety case for superintelligent agents will probably need research breakthroughs.
DANIEL: Which raises my main worry. Everything rests on the red team. If the red team is weaker than the model it's impersonating, the safety number is fiction.
NORA: That's exactly the condition the original paper states. A control evaluation is conservative only if the red team is at least as capable an attacker as the model. And there's a twist that cuts the other way. The red team is humans with time, scratch paper and the freedom to plan. The model, in deployment, is stateless. So people have started to measure whether models can do the attacker's job on their own. A study called Subversion Strategy Eval, from Mallen, Griffin and colleagues, asked whether models could, say, choose to attack with a well-calibrated small probability, with no memory and no way of conferring with their other copies.
DANIEL: Your thousands of copies following one rule.
NORA: Yes. And the models tested, Claude three point five and some of OpenAI's reasoning models, were not good at it without help, though giving them extra affordances, like a shared plan, made a big difference. That's reassuring today and says nothing about tomorrow. The point is that it's now something you measure.
DANIEL: And collusion?
NORA: Still the sharp edge. Paraphrasing kills crude signals. But a 2026 paper from Gardner-Challis, Griffin and colleagues lays out a whole taxonomy, and one case is unsettling. Passive self-recognition. The monitor doesn't need a planted signal. It only needs to recognise its own style, to notice that this code was written by something like itself, and go easy on it.
DANIEL: You can't paraphrase away a family resemblance.
NORA: Not obviously. And then there are settings the original paper didn't cover. Not every harm is one catastrophic action. A distributed threat is many small bad actions, none of which proves anything alone. Wen and colleagues, in late 2024, answered that with a protocol on two levels: inside each task, the usual monitoring tricks; above them, a running estimate of how likely the model is to be misaligned, updated from everything it's done, which decides how cautious to be next.
DANIEL: A belief state. Which is what a partially observable game would tell you to keep.
NORA: It is. And the formal games so far mostly restrict to protocols that don't keep one. Protocols with memory are listed as future work. So is the move from code puzzles to agents. One 2025 study, called Control Z, put a misbehaving agent in a command-line environment and tried resampling, asking the model again whenever an action looked suspicious. That cut the attacker's success rate from fifty-eight per cent to seven, at about a five per cent cost to an honest agent.

## Wrap-up
DANIEL: Let me land this. The one idea to keep: AI control stops asking whether the model is good and asks whether your procedure is safe if it isn't. You get there by playing your own worst case. Commit to a protocol, hand it to a red team that best-responds, and measure safety in the world where the model attacks and usefulness in the world where it doesn't.
NORA: And the opening example is the lesson in miniature. Two per cent of careful checking, spent on the first hundred programs, protects you one time in seven. The same two per cent, aimed by a weak but trusted model, protects you most of the time. The resource didn't change. The strategy did.
DANIEL: And the formal game buys clarity: a hidden switch for the model's intentions, a reduction to zero-sum games, a defender who should sometimes roll dice, and a minimax theorem that fails because the attacker can't remember.
NORA: The open question I'd leave is the one underneath all of it. Control works as long as the gap between what you trust and what you don't stays manageable. Whether there's a way to keep that gap manageable as models improve, or whether control is a bridge to something else, nobody knows.
DANIEL: For the game written out, the sweet spot for the attacker against upfront auditing, and a worked example of the safety and usefulness dial, see the companion article.
[pause 1]
DANIEL: So. Assume the worst, and see what survives.
NORA: And spend your auditor where the attack is, not where you started.
DANIEL: Thanks, Nora. This has been Mean Field.
