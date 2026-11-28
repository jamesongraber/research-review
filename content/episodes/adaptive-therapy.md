---
title: Keeping the enemy's enemy alive
subtitle: Adaptive therapy, or why killing as many cancer cells as possible can backfire
date: 2026-11-28
notes: [adaptive-therapy-origins, adaptive-therapy-control, tumour-containment-theory, adaptive-therapy-dynamic-programming, extinction-therapy-two-strikes, multidrug-adaptive-scheduling, adaptive-therapy-trials-evidence, pre-existing-resistance, stackelberg-evolutionary-games, cancer-somatic-evolution]
article: adaptive-therapy
description: |
  A farmer sprays a field and hands it to the resistant pests. Daniel and Nora follow that idea, competitive
  release, from ecology into cancer treatment: why resistant cells are already there before the first dose,
  why their only brake is their sensitive neighbours, and why "hold the tumour steady" is a theorem under one
  clear hypothesis. Then the doctor as a leader in a game against an evolving opponent, the value function as
  a map of what is left to play for, two-strike extinction therapy borrowed from conservation biology, what the
  prostate-cancer trials do and do not show, and the open question of what "optimal" should even mean. The
  formulas are in the companion article.
---

## Cold open
NORA: Picture a farmer with a pest problem. He sprays. It works beautifully. Within days almost every insect is dead, and the field looks clean.
DANIEL: I can hear a "but" coming.
NORA: A few insects survived, because they happened to carry something that lets them shrug off the spray. Before, they were rare, crowded out by millions of ordinary insects competing for the same plants. Now the competition is gone, and the whole field is theirs. Next season the farmer sprays again, and nothing happens.
DANIEL: So he didn't create the resistant pests. He cleared the ground for them.
NORA: Exactly. Now swap the field for a tumour, the spray for a cancer drug, and the farmer for an oncologist giving the highest dose a patient can tolerate. That's the worry behind today's episode. And here's the detail that hooked me. The first clinical trial built on this worry gave patients about half the usual amount of drug. Later, the same team fitted their model to those patients. And the model said: you still treated too hard.
DANIEL: Too hard. With half the drug.
NORA: With half the drug. They had killed too many of the cells that were protecting the patient.
DANIEL: Protecting the patient from what?
NORA: From the other cancer cells.
[pause 1.5]

## The field after the spraying
DANIEL: This is Mean Field. I'm Daniel. Each episode we take one idea and follow it down to its foundations. Today's idea sounds like malpractice: for some cancers, part of the doctor's job may be to keep cancer cells alive. It's called adaptive therapy. With me is Nora, who has worked across probability, PDE, economics and biology.
NORA: And who would like to add, before anyone writes in: some cancers, under some hypotheses. We'll be precise about which.
DANIEL: Then start with the object. What is a tumour, for this conversation?
NORA: A population under Darwinian selection. Cells divide, and sometimes mutate when they do. Daughters inherit the change. Some changes let a cell divide faster or die slower, so its descendants take over. All of Darwin, running inside one body. Biologists call it somatic evolution. For today, the variation that matters is whether a cell is sensitive to the drug or resistant to it.
DANIEL: And the drug is what makes cells resistant.
NORA: That's the natural picture, and for a large tumour it's mostly wrong. In 1943 Luria and Delbrück asked whether bacteria become resistant to a virus because they meet it, or whether resistant mutants are already there, by chance. Their test was the jackpots. Grow many separate cultures and count the resistant bacteria in each. If resistance is a response, every culture gets roughly the same small number. If mutations happen at random during growth, a culture where one happened early has had generations to multiply it, so a few cultures have enormous counts and many have almost none. Uneven counts mean resistance was there before the challenge.
DANIEL: And this carries over to tumours?
NORA: In 1979 Goldie and Coldman made exactly that argument for cancer. And the numbers are brutal. A cubic centimetre of tumour holds about a billion cells. Every division is another lottery ticket for a resistance mutation, and often many different mutations would do. With that many tickets, the chance that nobody has won is tiny. So the resistant cells are almost surely there before the first dose. Treatment doesn't cause resistance. It reveals it.
DANIEL: Then why aren't they already in charge?
NORA: For the same reasons the resistant insects weren't. They're rare. Resistance sometimes carries a cost, so they may grow a little slower without the drug. And above all they're competing with a huge crowd of sensitive cells for space and resources. Now give the maximum tolerated dose, what oncologists call MTD. The sensitive crowd dies, the space opens up, and the resistant clone expands into it. Ecologists call this competitive release.
DANIEL: When did oncology start taking the ecology seriously?
NORA: The name adaptive therapy comes from Gatenby and colleagues, in 2009. Their slogan was treatment for stability rather than treatment for cure. Hold the tumour steady, keep the sensitive cells around, and let them hold back the resistant ones for you. The paper was mostly simulations, plus one experiment in mice carrying human ovarian tumours, where a stabilising schedule beat fixed dosing. In 2016 a breast cancer study in mice went further: in some animals the dose could be lowered step by step, even withdrawn, with the tumour still under control.
DANIEL: I have to push on the ethics. You're telling a patient: we could shrink this, and we're choosing not to.
NORA: It's the right worry, and there are two answers. First, the idea is only on the table where cure realistically isn't, where the expected story is shrinkage and then resistant relapse. Second, the goal is for the patient to go longer before treatment fails. Shrinkage is a means. If it brings the relapse sooner, it's the wrong means.
DANIEL: That "if" is carrying a lot of weight.
NORA: All of it. Which is why we need mathematics, and not just a story about insects.

## The only brake
DANIEL: So what's the simplest picture in which the story is actually true?
NORA: Two kinds of cells in one tumour, sensitive and resistant, sharing the same limited space. Both grow when there's room and slow down when it's crowded, and everyone feels the crowding. The drug kills sensitive cells and does nothing whatsoever to resistant ones.
DANIEL: Then what slows the resistant cells down?
NORA: That's the heart of adaptive therapy. Nothing in your pharmacy touches them. The only thing that slows them is crowding, and the crowd is made of sensitive cells, the very cells you're deciding whether to kill. So the resistant cells have exactly one brake: their sensitive neighbours.
DANIEL: So every sensitive cell you kill is your own foot coming off the brake.
NORA: That's the picture. And look at what it does to the hypothesis. If the cells don't compete, if a resistant cell grows just as fast whether it's crowded or not, there's no brake at all, and adaptive therapy has no rationale. The idea stands or falls on competition. Not on resistance being costly. On competition.
DANIEL: And the goal, exactly?
NORA: Time until treatment fails, meaning the tumour grows past the largest size you're willing to tolerate. Here's a neat argument. While you stay under that ceiling, the crowd can only be so big, so the brake can only be pressed so hard. The resistant cells keep growing at some minimum pace, however you dose. And once they alone fill the tolerable size, you've failed. So there's a hard limit on how long any schedule at all can last.
DANIEL: A bound every policy obeys.
NORA: And one policy nearly reaches it. It's called containment. Let the tumour grow to the largest size you'll tolerate, then give just enough drug to hold it there. That keeps the crowd as big as it's allowed to be, so the brake is pressed as hard as it can be, for as long as there are sensitive cells left. In an illustrative example with made-up numbers, maximum dose gets a bit over half of the best possible time, and containment gets within a whisker of the limit. Unless you tolerate a very big tumour, it buys time rather than forever. The numbers and the formula for the limit are in the write-up.
DANIEL: Now the question I always ask. Is "containment is best" a theorem or a slogan? So far you've shown me one toy.
NORA: It's a theorem, from Viossat and Noble in 2021. The growth laws can be quite general. The drug slows sensitive cells and leaves resistant ones alone. And one hypothesis carries everything: more sensitive cells never make resistant cells grow faster. That's competition, said as carefully as it can be said.
DANIEL: And the proof?
NORA: It's a race. Picture two copies of the same tumour, one under containment and one under any other schedule you like. Watch the resistant cells in each. Suppose the two counts were ever about to meet. At that moment the contained tumour is held at its full size, and the other is no bigger, so the contained one has at least as many sensitive cells. More brake. So its resistant cells can't be growing faster, and its count can never overtake the other.
DANIEL: That's a comparison principle. A first-touching argument, the same move as in a maximum principle.
NORA: Exactly that, for ordinary differential equations. No Hamiltonian anywhere. The resistant cells are always fewest under containment, so it outlasts every other schedule. And maximum dose, in its idealised form, is the worst schedule for this goal.
DANIEL: How big is the gain?
NORA: This is where it turns counterintuitive. The gain is large when resistance is rare and when the tumour is already crowded, close to the biggest it could get. In one of their models, containment lasts nearly one and a half times as long in a modest case, and nearly three times as long when resistance is much rarer.
DANIEL: That's backwards from instinct. The big tumour is the one you'd hit hardest.
NORA: And the theorem says the big tumour is where the crowding is strongest. Crowding is the brake.
DANIEL: So where does it break?
NORA: Here's the honest catch. Sensitive cells don't only suppress resistance. They also produce it, because every sensitive division is another chance of a resistant mutant. Hansen, Woods and Read worked out that trade-off in 2017, for an infection, but the mathematics is the same. There's a balance point. When resistant cells are already common enough, the sensitive cells' suppression outweighs the mutants they make, so keep them. When resistant cells are rarer than that, the sensitive cells are a net liability, and hitting hard makes sense. Neither strategy is the default. And again, no cost of resistance was needed.

## The doctor moves first
DANIEL: Let me step back. There's a doctor making choices and a tumour responding. People like to call that a game. Is it?
NORA: The pitch was made to clinicians in 2019, by a group that included Gatenby. It rests on an asymmetry. The doctor is the only player who thinks. The tumour doesn't plan; it evolves. But the doctor moves first and the tumour responds. That's a leader and a follower, a Stackelberg game, named after an economist who studied a market with one leading firm and others that react. And there's a pointed corollary. A fixed dose until the disease progresses means reacting after the fact. You've handed the lead to the tumour.
DANIEL: But the follower doesn't optimise anything. Isn't this just control of a dynamical system in a game-theory costume?
NORA: For a dose that changes over time, honestly, yes. The game language earns its keep in a simpler setting, where the doctor picks one steady dose and the tumour settles into an equilibrium, including how resistant its cells become. Compare three doctors. The first gives the maximum dose. The second tunes the dose but treats the tumour's resistance as fixed. The third tunes it knowing resistance will evolve in response. That's the leader. The leader can't do worse than the second doctor, by construction, and the whole difference between them comes down to one question: how much resistance does the dose breed?
DANIEL: Does that matter in practice?
NORA: In a worked example from 2025, with a quality-of-life score that penalises tumour size, resistance and the drug itself, the leader beat the second doctor, who beat maximum dose. The leader also used the lowest dose and ended with the least resistance.
DANIEL: In mean field games, M F G, you'd call the doctor a major player and the cells a crowd of minor ones.
NORA: It's the natural object, and a first mean field game of that kind for adaptive therapy appeared only in 2026. But keep your skepticism. Cells under selection aren't optimising agents. The follower is a population dynamic, not a crowd of rational players.
DANIEL: Then what about the part of my world that does apply? Dynamic programming.
NORA: Gladly. Gluzman, Scott and Vladimirsky, in 2020, took a model with three kinds of tumour cells that cooperate and cheat over shared resources. Left alone, the mix of cell types cycles round and round. Treat, and you can push it toward one of two endings: recovery, or failure. And they solved for the value function.
DANIEL: I'd like the listener to picture the value function rather than write it down.
NORA: Think of a map. Each point is a possible state of the tumour, a particular mix of cell types. The height there is the price of the best possible treatment from that state: the drug you'll still need, plus a charge for every day it takes. Recovery is sea level. Failure is a cliff of infinite height, because you've forbidden it. The charge for days matters, by the way. Count only drug, and you can always do slightly better by going slightly slower, so no best policy exists. And the doctor's rule is to read the map: wherever you stand, look at the slope and ask whether pushing downhill is worth the drug.
DANIEL: For the time-to-failure goal from earlier, I suppose the map would read as the time you have left, if you play well from here.
NORA: That's a good way to put it. A map of how much time you have left.
DANIEL: And what does the map tell you to do?
NORA: Something no clinician would guess. All or nothing: full dose, or none. The map is divided by switching curves, so one patient's best path can go on, off, and on again. From one starting point, maximum dose reaches recovery quickly but burns a lot of drug. The best policy takes about six times as long, at less than half the cost. And the region of states that maximum dose can never cure is much larger than the region the best feedback writes off.
DANIEL: Does the map have creases? I'd bet on creases.
NORA: You'd win. The value function isn't smooth. There are ridgelines where two quite different treatment paths are exactly as good. Near them, if you follow Pontryagin's necessary conditions along a single path instead, you can land on either of two candidate answers depending on your starting guess, and one is strictly worse.
DANIEL: Which a viscosity-solutions person would predict. The non-uniqueness of candidate paths is the crease in the value function.
NORA: The same story you know from Hamilton–Jacobi equations, in a cancer model. And the rigorous theory for this kind of problem, with a forbidden failure set, hasn't been written down. A gap with your name on it.
DANIEL: Has anyone computed the best schedule for the model behind the actual clinical protocol?
NORA: Yes, and it's humbling. Cunningham and colleagues took the prostate model that inspired the first trial and computed the best dosing, with a cap on how large the tumour may get. The best plan usually wasn't on-off at all. It was a dose that starts low and rises steadily. In ten thousand virtual patients, maximum dose broke the cap in every one, the trial's on-off rule in nearly nine out of ten, and the best rising-dose rule in about a third.
DANIEL: So the clinical rule isn't optimal even for the model that motivated it. Noted.

## Two strikes
DANIEL: Everything so far gives up on cure. Is there a version of this thinking that still aims to win outright?
NORA: There is, and it borrows from another corner of ecology: how species go extinct. Gatenby, Zhang and Brown made the argument in 2019, drawing on conservation biology and on the extinctions humans have caused. Species rarely vanish from a single blow. Something first knocks the population down and breaks it into fragments. Then, while it's small, scattered and genetically depleted, other blows finish it off. A hard winter, a disease, plain bad luck in who survives to breed.
DANIEL: First strike, second strike.
NORA: Exactly. For cancer it reverses the usual practice. Normally you switch drugs when the first stops working. They say switch during the response, while the tumour is still shrinking, and keep striking even when there's nothing left to detect. Childhood leukaemia is cited as the precedent.
DANIEL: Is that a model or a metaphor?
NORA: The 2019 paper is explicitly verbal. No equations, no parameters. And the mathematics has to change, because a smooth deterministic model never reaches zero. The population gets small, but never exactly none. Extinction is an event with a probability. You need a model in which cells are counted one by one, and births and deaths are random.
DANIEL: So containment and extinction don't even live in the same kind of mathematics.
NORA: That's the deep point. One maximises a time in a deterministic world. The other maximises a probability in a random one. The first real theory of two strikes came this year, from Patil, Ahmed, Viossat and Noble. They computed the chance that the tumour dies out once the second drug arrives, using evolutionary rescue theory: the chance that some resistant lineage establishes itself and rescues the tumour.
DANIEL: And when should you switch?
NORA: Close to the low point, the smallest size the tumour would reach if you kept giving the first drug. And if you can't find it exactly, err late rather than early.
DANIEL: Why late? Instinct says hit them while they're reeling.
NORA: It's a race. The cells that resist the second drug, the one you haven't used yet, are still being killed by the first, so every extra day thins them out. Meanwhile a few cells may become resistant to both. In the cases they studied, the thinning wins. A sobering detail: the best moment to switch typically comes when the tumour is probably too small to see. With their default parameters, it works for tumours up to about seven million cells, for a ninety-five per cent chance of extinction. Small next to a billion. But orders of magnitude beyond what one drug alone can cure. And no cost of resistance is needed.
DANIEL: Did the mathematics agree with the verbal theory?
NORA: No, and I love that it didn't. The earlier work said strike well before the low point. The new analysis says at it. They traced the disagreement to an assumption. The earlier model had a strong Allee effect, where a population that becomes sparse starts shrinking on its own, even if its cells are resistant. Build that in, and early strikes look better. Nobody knows how strong the effect is in real tumours. So it's a question about something measurable, not a matter of taste.
DANIEL: Here's what strikes me. Containment wants the tumour big, because crowding is the brake. Extinction wants it small, because bad luck only matters for small populations.
NORA: And nobody has written the single problem in which contain and extinguish are two regimes of one strategy, with the boundary between them computed. It's one of the best open problems in the area, and it isn't academic. Hansen and Read point out that you have to choose up front, because a failed attempt at cure can leave a resistant population too large to contain. With several drugs it only gets harder: every extra drug doubles the on-off combinations, and no real feedback rule for many drugs has been computed.

## What the trials show
DANIEL: Let's get to patients. What actually happened in the clinic?
NORA: The flagship is a prostate cancer study published in 2017 by Zhang, Cunningham, Brown and Gatenby. The men had metastatic castration-resistant prostate cancer, meaning it had spread and kept growing with testosterone suppressed, and they took a drug called abiraterone. What you can measure is a blood marker, P S A, prostate-specific antigen, which roughly tracks the number of tumour cells. The rule was a thermostat. Stop the drug once the marker falls below half its starting level. Restart when it climbs back.
DANIEL: A thermostat isn't an optimal control.
NORA: No. It's a threshold rule, chosen because it's practical, motivated by a model whose competition strengths were set by judgement, not measured. In the first report, ten of eleven men were still on the trial. The typical time to progression hadn't been reached, so it was reported as at least twenty-seven months. And on average they'd had less than half the standard amount of drug.
DANIEL: About half the usual drug. The cold open.
NORA: And the least controversial part. The 2022 update compared seventeen men treated adaptively with sixteen from the same period who had also responded and then stayed on standard dosing. Median time to progression, thirty-three and a half months against about fourteen. Median survival, fifty-eight and a half months against about thirty-one.
DANIEL: Those are huge differences. What's the catch?
NORA: Several. It wasn't randomised. To enter, a man's marker had to have already fallen by at least half, so the group was selected for responders. A critique by Mistry pointed out that the usual measures of how ill patients were at the start weren't reported for either group, so you can't adjust for them, and that comparing with a big earlier trial, whose patients hadn't been pre-selected that way, is invalid. Its conclusion: evidence that adaptive therapy beats continuous therapy doesn't exist yet.
DANIEL: And treating too hard?
NORA: Refitting their model to the trial's patients, the team found that sensitive cells suppress resistant ones about six times as strongly as the reverse, where they had assumed about two to one. Their simulations then said a shallower trigger, stopping after only a twenty per cent fall, would have done better, and waiting for an eighty per cent fall would have done worse.
DANIEL: Which is the containment prediction. Less killing, more brake. But the number carrying that conclusion was estimated from the very outcomes it's being used to explain.
NORA: That's the problem. It was also held the same for every patient, though the outcome is very sensitive to it. The journal's referees raised exactly that. The authors agreed it probably varies between patients, and defended one shared value as a necessity. And everything is seen through one number in the blood. Which features of a tumour you can even recover from that one reading, under on-off treatment, nobody has worked out.
DANIEL: So is the theory falsifiable, as practised?
NORA: The core hypothesis is. If extra sensitive cells don't slow the resistant ones, containment loses its reason to exist, and that's a claim about how cells interact, testable in principle without any trial. What's weak is fitting individual patients. One prostate model, calibrated on repeated marker readings from seventy patients, predicted each patient's resistance with about eighty-nine per cent accuracy on patients left out of the fit. But a prediction is not a randomised comparison.
DANIEL: Is there a randomised comparison?
NORA: The first is called ANZadapt. Phase two, eighty-four men, randomised between adaptive and continuous hormone treatment, started in November 2022. As far as the sources go, no result has been reported. And one cautionary tale. An adaptive trial in thyroid cancer that had spread was suspended, partly because a patient developed symptoms, and partly because the marker became unreliable when the tumour was large.
DANIEL: Which is exactly where containment deliberately keeps you.
NORA: Exactly. Both ways containment can go wrong showed up in one trial.

## Optimal for whom
DANIEL: Here's what bothers me most. Time to progression is convenient to optimise. Is it what the patient wants?
NORA: That's Mistry's second critique, and it's the one a control theorist should care about. Suppose every day with a big tumour carries some risk of dying, and the bigger the tumour, the bigger the risk. Then what matters isn't only when the tumour crosses a line. It's the risk you pile up along the way. Containment keeps the tumour big on purpose. Time to progression rewards that. Accumulated risk charges you for every day of it.
DANIEL: So one policy can win on one score and lose on the other.
NORA: In the same kind of two-cell toy model, with made-up numbers, an adaptive rule delayed crossing a threshold by nearly half. But a dozen time units in, the risk it had piled up was about five times larger, because maximum dosing first drives the tumour far below where it started.
DANIEL: So it doesn't refute containment. It says the ranking depends on the goal.
NORA: Exactly. And the field has optimised at least four goals on essentially the same models. Delay progression, and containment wins. Stay near a target state under a size cap, and you get the slowly rising dose. Maximise the chance of success within a budget of drug and time, and you get yet another rule, which in one study raised that chance from about half to nearly sixty-four per cent. Minimise accumulated risk, and continuous dosing can come out ahead.
DANIEL: Four goals, four answers. Is there a theorem that sorts them?
NORA: None. Nothing of the form: if the risk rises fast enough with tumour size, containment loses. That's a question about how the best policy moves when you change what you pay for, with the dynamics held fixed. And every one of these policies assumes you know the tumour's makeup exactly, when in the clinic you see one number in the blood. That version, where the doctor must infer the state while controlling it, is still open.
DANIEL: So, optimal for whom? The person counting months to progression, the person counting accumulated risk, or the patient, who may care most about how they feel from one week to the next?
NORA: The honest answer is that biology has supplied the dynamics, more or less. It hasn't told us what to optimise. That has to come from patients and doctors. What the mathematics can do is show how much the answer depends on the choice.

## Wrap-up
DANIEL: Let me land this. If there's one idea to keep, it's this. The drug can't touch the resistant cells. Their only brake is their sensitive neighbours. Kill too well and you take your own foot off the brake, and hand the field to the resistant clone.
NORA: And it's more than a story. Under one clear hypothesis, that more sensitive cells never speed up the resistant ones, holding the tumour steady beats every other schedule at delaying progression, and the all-out schedule is the worst. With the honest caveat that sensitive cells also make new resistant ones. The evidence in patients is promising and unsettled: one small study, not randomised, selected for responders, with its key number fitted after the fact, and a randomised trial that hasn't reported.
DANIEL: The open question I'll leave you with is the one we ended on. What should "optimal" even mean here? And its sharpest form, contain or extinguish, has to be decided before treatment starts, though nobody has written the problem in which that choice is computed rather than argued.
NORA: And for the machinery, the two-cell model, the limit on how long any schedule can last, the exact hypothesis of the theorem and the equation behind the map, see Daniel's companion article.
[pause 1]
DANIEL: So. Part of the doctor's job may be keeping some cancer cells alive.
NORA: Some of them. For as long as they're on your side.
DANIEL: Thanks, Nora. This has been Mean Field.
