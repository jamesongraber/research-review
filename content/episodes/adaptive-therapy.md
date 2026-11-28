---
title: Keeping the enemy's enemy alive
subtitle: Adaptive therapy, containment, and what "optimal" means when the tumour evolves back
date: 2026-11-28
notes: [adaptive-therapy-origins, adaptive-therapy-control, tumour-containment-theory, adaptive-therapy-dynamic-programming, extinction-therapy-two-strikes, multidrug-adaptive-scheduling, adaptive-therapy-trials-evidence, pre-existing-resistance, stackelberg-evolutionary-games, cancer-somatic-evolution]
article: adaptive-therapy
description: |
  Why killing as many cancer cells as possible can be the wrong goal. Daniel and Nora follow adaptive
  therapy from competitive release in ecology to a comparison theorem, an exit-time Hamilton–Jacobi–Bellman
  equation, two-strike extinction and multidrug cycles. Then they read the prostate-cancer trial evidence
  with its caveats intact, and find that the real argument is about the objective functional.
---

## Cold open
NORA: Here's a sentence that sounds like malpractice. For some tumours, part of the doctor's job is to keep cancer cells alive.
DANIEL: That does sound like malpractice.
NORA: And yet there's a theorem behind it. In an idealised model, under one hypothesis that I'll state precisely later, holding the tumour at a steady size beats every other dosing schedule at delaying progression. And the most aggressive schedule, maximum dose all the time, is the worst one.
DANIEL: The worst. Not just suboptimal.
NORA: The worst, for that criterion. And here's the part I like. The first clinical trial built on this idea used a rule that already gave patients about half the standard amount of drug. It stopped treatment once a blood marker had halved. When the same group later refitted their model to the trial's own patients, the model said they had still treated too hard. They had killed too many of the cells that were protecting the patient.
DANIEL: Protecting the patient from what?
NORA: From the other cancer cells.
[pause 1.5]
DANIEL: This is Mean Field. I'm Daniel. Each episode we take one idea and follow it down to the mathematics underneath. Today it's adaptive therapy: the idea that in cancer treatment, maximising the kill can be the wrong goal. With me is Nora, who has worked across probability, PDE, economics and biology, and who has apparently made her peace with keeping tumours alive.
NORA: Some tumours. Under some hypotheses. We'll get to which ones.

## Competitive release
DANIEL: Let's start with the biology, because I want to know what object we're controlling. What is a tumour, for the purposes of this conversation?
NORA: A population under Darwinian selection. Cells vary, daughters inherit the variation, and some variants divide faster or die slower. That's somatic evolution, selection inside one body. The variation that matters for us is drug sensitivity: call the cells sensitive or resistant.
DANIEL: And the resistant ones appear because of the drug?
NORA: That's the common picture, and for large tumours it's mostly wrong. The classical calculation is Luria and Delbrück's, carried over to tumours by Goldie and Coldman. If each division makes a resistant mutant with small probability mu, a tumour of N cells has gone through about N divisions, so the chance that there's no resistant cell at all is about e to the minus mu N.
DANIEL: And N is enormous.
NORA: A cubic centimetre of tumour is about a billion cells. So mu N can easily be much bigger than one, especially since many different mutations can confer resistance. The resistant cells are almost surely there before you start. Treatment doesn't cause resistance. It reveals it.
DANIEL: Reveals it how? If they're already there, why aren't they running the show?
NORA: Because they're rare, resistance often carries a fitness cost so they grow a bit slower without the drug, and above all because they're competing with the sensitive cells for space and resources. Now give the maximum tolerated dose, which oncologists call M T D. You wipe out the sensitive cells. The space they occupied is suddenly free, and the resistant clone expands into it at close to its full growth rate.
DANIEL: That's an ecology term, isn't it. Competitive release.
NORA: Exactly, and it came over from ecology and pesticide resistance. Spray a field, kill the susceptible pests, and the resistant ones inherit the field. In 2009 Gatenby and colleagues brought the idea into oncology and named the strategy adaptive therapy. Their slogan was treatment for stability rather than treatment for cure. Hold the tumour burden steady, keep the sensitive cells around, and let them suppress the resistant ones for you.
DANIEL: So the sensitive cells are a drug you don't have to give.
NORA: That's a nice way to put it. They're an inhibitor of the resistant clone, and they're free.
DANIEL: Let me push on the ethics straight away. You're telling a patient: we could shrink this, and we're choosing not to.
NORA: It's a fair worry, and there are two answers. First, the idea is only interesting where cure isn't realistically on the table. With many targeted drugs the familiar pattern is dramatic shrinkage followed by a resistant relapse. Second, the claim is that the patient goes longer before treatment fails. Shrinkage is a means, not the goal. If shrinkage makes the relapse come sooner, it's the wrong means.
DANIEL: "If" is doing a lot of work there.
NORA: It's doing all the work. Which is why we need a model. The 2009 paper had simulations and one experiment, ovarian tumours in mice, where a stabilising schedule beat fixed dosing. In 2016 a breast cancer study in mice went further: in some animals the dose could be lowered step by step, even withdrawn, with the tumour still controlled.

## Containment as a theorem
DANIEL: Okay. Give me the simplest model that makes the point.
NORA: Two populations, sensitive and resistant, n S and n R, with total burden n. A dose u between zero and one, where one is the maximum dose. Each type has its own net growth rate, r S or r R, both feel the same crowding, beta times the total burden, and the drug adds a death rate delta times u to the sensitive cells only.
DANIEL: Competitive Lotka–Volterra, with a control acting on one species.
NORA: Yes. And two identities fall out that tell you most of the story. First, differentiate the log of the ratio, resistant over sensitive. The crowding term cancels, because both types feel the same crowding. What's left is the difference of the growth rates, r R minus r S, plus delta times the dose.
DANIEL: So the composition is driven by the dose alone.
NORA: The dose alone. Drug pushes the tumour toward resistance. Treatment holidays push it back toward sensitivity, if resistance is costly. Second identity: the per-capita growth rate of the resistant cells is r R minus beta times the total burden. The dose doesn't appear.
DANIEL: Because the drug doesn't touch them.
NORA: Right. So your only lever on the resistant cells is the total burden, which means how many sensitive cells you leave alive. If beta is zero, if there's no competition, you have no lever at all, and adaptive therapy has no rationale.
DANIEL: That's a clean hypothesis to attack. If the cells don't compete, the whole thing collapses.
NORA: Yes. And notice the hypothesis is competition, not a cost of resistance. The cost turns out to be optional.
DANIEL: What's the objective?
NORA: Time to treatment failure: the first time the burden exceeds a critical size, call it n crit. Suppose n crit is below the resistant cells' own carrying capacity, r R over beta. Then while the burden stays under n crit, the resistant cells grow at a rate of at least r R minus beta times n crit, which is positive. And once they reach n crit on their own, you've failed, whatever the sensitive cells are doing.
DANIEL: So there's an upper bound on the time to failure that holds for every policy.
NORA: Yes. The time to failure is at most one over that slowest growth rate, times the log of n crit over the initial resistant population. The policy that nearly attains it is containment: let the tumour grow to n crit, then give just enough drug to hold it there. That keeps the resistant cells growing at their slowest possible rate, until the sensitive cells run out and the dose needed to hold the line exceeds the maximum.
DANIEL: Numbers?
NORA: Made-up parameters, purely illustrative. Sensitive cells grow at rate point three, resistant at point two, critical size one hundred, starting from ninety sensitive cells and one resistant. Maximum dose fails at about twenty-seven time units. A simple on-off rule, stop at half the starting size and resume at the starting size, fails at about thirty-four and a half. Containment lasts about forty-five. The bound is about forty-six.
DANIEL: So containment nearly saturates the bound, and M T D gets a bit over half of it. But containment only slows resistance down.
NORA: In this regime, yes. Holding the model tumour forever needs a critical size at least as large as the resistant carrying capacity, which means tolerating a big tumour.
DANIEL: Now, is "containment is optimal" a theorem or a slogan? So far it's one toy model.
NORA: It's a theorem, from Viossat and Noble in 2021, and the argument is lovely because it's pure ODE comparison. No Hamiltonian anywhere. The growth rates are general functions; the drug slows sensitive cells and doesn't affect resistant ones at all. And one hypothesis carries everything: the resistant growth rate is nonincreasing in the number of sensitive cells. More sensitive cells, slower resistant growth.
DANIEL: The competition hypothesis, stated as monotonicity.
NORA: Exactly. Compare ideal containment, which holds the total at its starting value, with any other dose path before that path progresses. At a first time where the two resistant populations touch, containment's total is the starting value and the other's is at most that. So containment has at least as many sensitive cells, and by the hypothesis its resistant cells grow no faster at that instant. Its resistant curve can never cross above the other.
DANIEL: A first-touching-time argument. That's a maximum principle in disguise.
NORA: It's the comparison principle for ODEs, yes. Resistant cells are pointwise fewest under containment, and containment only progresses once its own resistant cells fill the whole tolerated burden. So it outlasts every other policy, and ideal maximum dose is the worst one for that criterion.
DANIEL: How big is the gain?
NORA: In their Gompertz model you can say it in closed form. Let x be the log of the starting burden over the starting resistant count, divided by the log of the carrying capacity over the starting burden. Containment progresses at time x over rho, where rho is the growth constant. Ideal maximum dose progresses at the log of one plus x, over rho. The ratio is x over the log of one plus x, and rho drops out.
DANIEL: And x is large when?
NORA: When resistance is rare, and when the tumour is already close to its carrying capacity. At x equal to one, containment buys about one point four four times as long. At x equal to five, about two point eight. So containment pays most for a large tumour with rare resistance.
DANIEL: Which is backwards from clinical instinct. A big tumour is the one you'd hit hardest.
NORA: That's the counterintuitive bit. A big tumour is crowded, and crowding is exactly what suppresses the resistant clone.
DANIEL: Where does it break?
NORA: The obvious place is that sensitive cells don't only suppress resistance. They also produce it, by mutation. Hansen, Woods and Read wrote down that trade-off in 2017, for an infection, but the mathematics is the same. Setting suppression equal to mutational input gives a balance threshold on the resistant density. Above it, keep the sensitive cells. Below it, they're a net liability.
DANIEL: So that's the case for hitting hard: remove the sensitive cells before they can manufacture resistance.
NORA: That's the logic of aggressive treatment. In their analysis neither policy is a universal default; it depends on the tolerable burden, the current resistant density, and that threshold.

## The value function
DANIEL: I want to go where I live. You've given me comparison arguments. Where's the Hamilton–Jacobi–Bellman equation, the H J B?
NORA: Pontryagin first, briefly. In the toy model the dose enters linearly, so the Hamiltonian is linear in the dose, and the sign of a switching function decides: full dose or nothing, bang-bang, unless the switching function vanishes on an interval, which is a singular arc. With the burden constraint you also get boundary arcs, where the burden sits exactly on the constraint. That boundary arc is containment.
DANIEL: And the dynamic-programming side?
NORA: The cleanest example is Gluzman, Scott and Vladimirsky, 2020. A game between three tumour cell types, with the simplex reduced to a square. One coordinate, p, is the fraction of glycolytic cells, which the drug targets. Untreated, in their regime, the system cycles. The process stops when p gets small, which is recovery, or close to one, which is failure.
DANIEL: An exit-time problem.
NORA: Yes. The cost is the integrated dose plus a time penalty sigma, with zero terminal cost on recovery and plus infinity on failure. So the value function solves a first-order exit-time H J B: the minimum over doses of the gradient of the value function dotted with the vector field, plus the dose, plus sigma, equals zero. Zero boundary data on the recovery set, plus infinity on the failure set.
DANIEL: Why the time penalty?
NORA: Without it, minimising total drug has no minimiser. You can always do slightly better by going slightly slower. The infimum isn't attained.
DANIEL: Of course. And the dose enters affinely, so the minimiser sits at a corner.
NORA: Bang-bang again, but now as a feedback law. You treat at full dose exactly when the marginal value of pushing p down exceeds the marginal cost of drug. The square is partitioned by switching curves, and a single optimal trajectory can cross them several times: on, off, on.
DANIEL: What does it buy you?
NORA: From one starting state in their paper, maximum dose recovers in total time about one point eight, at a cost of about five and a half. The optimal policy takes about eleven and a half time units but costs about two and a quarter. Far slower, far less drug. And the set of states that are incurable under maximum dose is much larger than the set incurable under the optimal feedback.
DANIEL: And the punchline about Pontryagin?
NORA: The value function isn't smooth. It has shocklines, where the gradient jumps. From a point on one of them, two different optimal trajectories have exactly the same cost. And from a nearby point, if you solve the Pontryagin system numerically, you land on one of two locally optimal extremals depending on your initial guess, and one of them is strictly worse.
DANIEL: That's exactly what a viscosity-solutions person would predict. Non-uniqueness of extremals is the shock structure of the value function.
NORA: The same story you know from Hamilton–Jacobi equations, showing up in a cancer model. And here's an open problem with your name on it: existence and uniqueness for that state-constrained exit-time problem, with infinite boundary data, hasn't been written down.
DANIEL: Noted. Is there a stochastic version?
NORA: Two of the same authors, with Wang, in 2024, made the dynamics stochastic and changed the objective: maximise the probability of succeeding within a budget of drug plus time. The remaining budget becomes a third state variable, and you get a degenerate second-order equation, parabolic only in the budget direction. It matters. From one state, the deterministic optimum succeeds within budget about half the time; the threshold-aware policy, about sixty-four per cent.
DANIEL: So "optimal" depends heavily on whether you optimise a mean or a probability.
NORA: Hold on to that; it comes back. One more result here, because it matters clinically. Cunningham and colleagues solved the Pontryagin problem on the actual three-type prostate model behind the first trial, with a cap on total burden. The optimum usually wasn't on-off at all. It was a dose that starts low and rises monotonically, a titration. On ten thousand virtual patients, maximum dose breached the cap in every single one. The trial's on-off rule breached it in about eighty-nine per cent. The best titration rule, in about thirty-four per cent.
DANIEL: So the clinical rule isn't optimal even for the model that motivated it.
NORA: Right. Keep that in mind when we get to the trial.

## Two strikes and many drugs
DANIEL: Everything so far gives up on cure. Is there a version that doesn't?
NORA: Yes, and it pulls the other way. Extinction therapy, or two-strike therapy. Gatenby, Zhang and Brown argued in 2019 from conservation ecology: species rarely go extinct from one cause. A first strike shrinks and fragments the population, and a second strike finishes it while it's small and exposed to bad luck. Clinically that means switching drugs during the response, not at progression, and continuing even with no detectable disease.
DANIEL: Is that a model or a metaphor?
NORA: The 2019 paper is explicitly verbal. No equations, no parameters. And the mathematics has to change, because a deterministic ODE never reaches zero. Extinction is an event with a probability. You need a branching process or a birth–death process.
DANIEL: So containment and extinction don't even live in the same formalism.
NORA: Exactly. The first analytical theory is Patil, Ahmed, Viossat and Noble, 2026. Four subpopulations: sensitive, resistant to either drug, resistant to both. The first strike runs as an ODE; from the switch onward they compute the extinction probability with evolutionary rescue theory. It's built from factors of the form e to the minus: the chance that a single lineage establishes, times the expected number of lineages that could rescue the tumour.
DANIEL: Poisson again, like Luria–Delbrück.
NORA: Same structure. And the main result is clean. The best time to switch is close to the nadir, the smallest size the tumour would reach if you kept giving the first drug. If you can't locate it exactly, err late.
DANIEL: Why late?
NORA: It's a race. During the extra time, the cells resistant to the second drug, which you haven't given yet, are still being killed by the first one. In the cases they study, that decay outweighs the build-up of doubly resistant mutants. Again, no cost of resistance is needed. With their default parameters it works for tumours up to about seven million cells, for a ninety-five per cent chance of extinction. Small, but orders of magnitude beyond single-strike cure.
DANIEL: Did that agree with the verbal theory?
NORA: No. Gatenby and colleagues in 2020 said strike well before the nadir. Patil and colleagues trace the disagreement to assumptions: the earlier model had an Allee effect, where growth turns negative at low density even for fully resistant cells. Nobody knows how strong Allee effects are in real tumours. So it's a parameter question, not a matter of taste.
DANIEL: Here's what strikes me. Containment wants the burden high, because competition is strongest when it's crowded. Extinction wants it low, because accidents only matter when the population is small.
NORA: And nobody has written down a single control problem in which those are two regimes, with a computed boundary between them. A controlled density-dependent branching process, say, or large deviations for the controlled ODE. That's one of the best open problems in this whole area. And it matters, because, as Hansen and Read point out, you have to choose up front. A failed attempt at cure can leave a resistant population too large to contain.
DANIEL: What about more than one drug?
NORA: With n drugs there are two to the n on-off combinations at every decision. West and colleagues, in 2020, worked on the replicator simplex for the three prostate cell types, where each treatment gives a different vector field. They look for evolutionary cycles, schedules that bring the composition back to where it started. And two treatments define an absorbing region you can't leave without a third.
DANIEL: Is that optimal control?
NORA: No, and they say so. The cycles are found by inspection, nothing is optimised, and because it's all in relative frequencies, tumour volume is thrown away. Frequencies alone can't tell you whether a cycle is tolerable. A feedback law over those two to the n choices, with volume included, hasn't been computed.

## What the trials show
DANIEL: Let's get to patients. What actually happened in the clinic?
NORA: The flagship is Zhang, Cunningham, Brown and Gatenby, 2017, in Nature Communications. Metastatic castration-resistant prostate cancer, and the drug abiraterone. The biomarker is P S A, prostate-specific antigen, which roughly tracks the total number of tumour cells. The rule: stop abiraterone once P S A falls below half of its pre-treatment baseline, and restart when it climbs back to baseline.
DANIEL: That's a thermostat, not an optimal control.
NORA: It's a fixed threshold rule on one scalar measurement, chosen because it's practical. It was motivated by a three-type competition model whose competition coefficients were set from inequalities and expert judgement, not measured. In the interim report, ten of eleven patients were still on trial. Median time to progression hadn't been reached, so it was reported as at least twenty-seven months. And the average cumulative dose was forty-seven per cent of standard care.
DANIEL: Less than half the drug. That alone sounds like a win.
NORA: The dose reduction is the least controversial part. Then the 2022 update, in eLife, compared seventeen adaptive patients with sixteen contemporaneous patients on standard care. Median time to progression, thirty-three and a half months against about fourteen. Median overall survival, about fifty-eight and a half months against about thirty-one.
DANIEL: Those are huge differences. What's the catch?
NORA: Several. It's not randomised. Entry required an earlier P S A decline of at least fifty per cent, so the cohort was pre-selected for responders. A critique by Mistry pointed out that baseline prognostic factors weren't reported for either group, so you can't adjust for them, and that comparing with a large phase three cohort of treatment-naive patients is invalid. Its conclusion: evidence of superiority over continuous therapy doesn't exist yet.
DANIEL: And the thing from the cold open.
NORA: Right. Refitting their model to the trial data, the sensitive cells suppress the resistant cells about six times as strongly as the reverse, where the pre-trial model had assumed about two to one. Their simulations then said a shallower trigger, stopping after only a twenty per cent decline, would have done better, and waiting for an eighty per cent decline would have done worse.
DANIEL: Which is the containment prediction.
NORA: It is. But put your skeptic's hat on.
DANIEL: Gladly. The coefficient that carries the conclusion was estimated from the outcome it's being used to explain.
NORA: That's the problem. It was also held identical across patients, although the outcome is very sensitive to it. The eLife referees said so, and the authors agreed the ratio probably varies, while defending global estimation as a necessity. And the only observable is one number, P S A. Which parameters you can even identify from one such trajectory under on-off control hasn't been worked out.
DANIEL: So is the theory falsifiable, as practised?
NORA: The core hypothesis is. If extra sensitive cells don't slow resistant growth, containment loses its rationale, and that's a claim about how cells interact, testable in principle without any trial. What's weak is the patient-level fitting. A prostate model calibrated to repeated P S A from seventy patients reported about eighty-nine per cent accuracy predicting each patient's resistance, under cross-validation. But that's prediction, not a randomised comparison.
DANIEL: Is there a randomised comparison?
NORA: The first is ANZadapt: phase two, eighty-four patients, randomised between adaptive and continuous abiraterone or enzalutamide, started in November 2022. As far as I know, no result has been reported yet. And one cautionary tale: an adaptive trial in metastatic thyroid cancer was suspended, partly because a patient became symptomatic, and the biomarker proved unreliable at high burden.
DANIEL: Which is exactly the regime containment deliberately puts you in.
NORA: Exactly. Both failure modes containment risks showed up in one trial.

## Who is optimising what
DANIEL: Here's what bothers me most. Time to progression is a modelling convenience. Is it what the patient wants?
NORA: That's Mistry's second critique, and it's the one a control theorist should care about. Add a survival layer: the patient has a hazard of death that increases with tumour burden, and survival to time T is e to the minus the integrated hazard. Containment holds the burden high on purpose. Time to threshold rewards that. The cumulative hazard charges for every day spent there.
DANIEL: So the same policy can win on one functional and lose on the other.
NORA: In the same kind of two-type toy model, with illustrative parameters and a hazard proportional to burden, an adaptive rule delays reaching a threshold from twenty-nine to forty-two time units. But at time twelve its cumulative hazard is about five times larger, because maximum dosing first drives the burden far below its starting value.
DANIEL: So it doesn't refute containment. It says the ranking of policies is a functional of the objective.
NORA: Exactly. And the literature optimises at least four functionals on essentially one model: time to progression, distance to a target equilibrium under a burden cap, probability of success within a budget, and cumulative hazard. The optima differ. And there's no theorem of the form: if the hazard is convex in burden, containment is optimal, and if not, not.
DANIEL: So that's what "optimal" means when the model is uncertain. You're uncertain about the parameters and about the objective.
NORA: And about the state. Every H J B policy we discussed assumes you know the composition exactly. In practice you see one scalar marker, and no filtering formulation coupled to a cancer model has appeared. Meanwhile Phan and colleagues kept the on-off structure but optimised its two thresholds, with parameters fitted to thirty-two patients from the prostate cohort. The optimum: restart at ninety per cent of a threshold, stop at ninety per cent of the restart level. High-level, tight control.
DANIEL: The opposite of halving the marker.
NORA: The opposite. And they frame it as a Stackelberg game.
DANIEL: I'm suspicious of that framing. Is the tumour a player?
NORA: Fair suspicion. The pitch, made to clinicians in 2019, is that the physician is the only rational player and moves first, while the tumour responds by evolution. So the solution concept is Stackelberg, leader and follower, not Nash. A fixed dose until progression cedes leadership.
DANIEL: But if the follower doesn't optimise, isn't this just control of a dynamical system wearing a game-theory costume?
NORA: For a time-varying dose, yes. The follower is a known ODE, so the leader's problem is ordinary optimal control. The game language earns its keep in the static version, from Stein and colleagues in 2023. The leader picks a constant dose, and the tumour settles at an equilibrium with its resistance trait at an evolutionarily stable strategy. A naive leader gives maximum dose. A Nash leader optimises with the trait held fixed. A Stackelberg leader optimises along the whole curve of stable traits, anticipating how resistance responds to the dose.
DANIEL: And Stackelberg can't do worse, since the Nash point lies on that curve.
NORA: By construction. And comparing first-order conditions, the whole difference between the two is one term: the derivative of the equilibrium resistance level with respect to dose. How much resistance the dose breeds. In a worked example by Salvioli and colleagues, Stackelberg beats Nash beats maximum dose on a quality-of-life objective, with the lowest dose and the lowest resistance. At high doses the sensitive cells die out at equilibrium and the resistant burden grows: competitive release again, seen at equilibrium instead of in time.
DANIEL: And the mean field game version? Cells as a continuum of minor players, the physician as a major player. A mean field game, M F G.
NORA: That's the natural object, and the cancer literature didn't use that language until 2026, when a first Stackelberg mean field game for adaptive therapy appeared. Though honestly, cells following a gradient flow aren't playing a game in the M F G sense. The follower is a population dynamic, not a crowd of optimisers.
DANIEL: So what could a mathematician actually contribute? Not one who wants to become a biologist. One who stays a mathematician.
NORA: Quite a lot. Prove, under explicit hypotheses on the growth rates, when containment is a boundary arc and when a singular arc, low steady dosing, wins instead. Give existence and uniqueness for that exit-time H J B with infinite boundary data. Characterise controllable sets in three dimensions, where incurable regions are only seen numerically. Prove comparative statics across objectives. Formulate the partially observed problem. And write the one control problem that contains both containment and extinction.
DANIEL: Most of that is the toolkit of someone who does Hamilton–Jacobi equations for a living.
NORA: That's rather the point.

## Wrap-up
DANIEL: Let me try to land this. Three things to remember. First: the drug can't touch the resistant cells, so your only lever on them is how many sensitive cells you leave alive. Kill too well and you hand the tumour to the resistant clone. That's competitive release.
NORA: Second: containment is a theorem, not a slogan, under one monotone hypothesis. More sensitive cells, slower resistant growth. No cost of resistance required. And the gain is largest for big tumours with rare resistance.
DANIEL: Third: the clinical evidence is promising and not settled. One small, non-randomised prostate cohort, selected for responders, with the key competition coefficient fitted after the fact. The first randomised trial hasn't reported. And "optimal" depends on the objective. Time to progression, survival and probability of success can rank the same policies differently.
NORA: And the open question I'd leave you with: contain or extinguish. One strategy wants the burden high, the other wants it low, and nobody has written the single problem in which the choice between them is computed rather than argued.
DANIEL: To go deeper, the notes behind this episode are in the app: adaptive therapy origins, for the history; adaptive therapy as optimal control, for the toy model and the bound; containment theorems; H J B on the simplex; extinction therapy; and the trial evidence note, for the critiques.
[pause 1]
DANIEL: So. The doctor's job is to keep some cancer cells alive.
NORA: Some of them. For as long as they're on your side.
DANIEL: Thanks, Nora. This has been Mean Field.
