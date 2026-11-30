---
title: Racing to the precipice
subtitle: The game theory of AI development, from a race where safety is a handicap to the question of what can be verified
date: 2026-11-29
notes: [ai-race-models, commitment-and-verification-in-ai-governance, stag-hunt-risk-dominance, stochastic-stability, two-strategy-games]
article: racing-to-the-precipice
description: |
  Several teams race to build a powerful AI, and caution slows you down. Daniel and Nora take apart the model
  of Armstrong, Bostrom and Shulman: why more teams and more enmity drain safety, why the cost of your own
  recklessness is diluted while its benefit is not, and the strange result that information about
  capabilities makes the race more dangerous, together with the later paper that reversed it. Then the question
  underneath every "race to the bottom": is it a Prisoner's Dilemma or a Stag Hunt? Risk dominance and the
  dilemma zone of an evolutionary AI-race model, commitment and why it has to be conditional, verification as
  something that changes the game, the test-ban treaty that banned only what could be checked, compute as
  uranium and where that analogy breaks, and if-then commitments. The close is an open question: what a race
  among a continuum of developers would look like as a mean field game. The formulas are in the companion
  article.
---

## Cold open
NORA: Here's a result I still find hard to accept. Take a handful of teams racing to build a powerful AI. Each can go faster by cutting corners on safety. Now do something that sounds obviously good. Give every team accurate information: how capable it is, and how capable its rivals are. No secrets, no bluffing.
DANIEL: Fewer surprises. Fewer panicked moves. That should help.
NORA: In the model I'm thinking of, it makes things worse. The safest world in that model is the one where nobody knows anything. Not even about themselves.
DANIEL: Ignorance is safer than knowledge.
NORA: In that model. And the better story is what happened when other people built richer models and checked. Because part of the answer flipped.
[pause 1.5]

## A race with a cliff at the end
DANIEL: This is Mean Field. I'm Daniel. Each episode we take one idea and follow it down to its foundations. Today it's races. Not the hundred metres. Races where the prize goes to whoever finishes first, and where going faster means taking risks that land on everyone. The example is the development of advanced AI. With me is Nora.
NORA: And I want to say up front what kind of episode this is. It's about models. Small, stylised games that people have written down to think about competition and safety. They don't tell you what any particular company or government intends, and they don't tell you what to do. They tell you which forces push which way, and which intuitions survive being made precise.
DANIEL: Fair. So where does it start?
NORA: With a short paper from the Future of Humanity Institute at Oxford, by Stuart Armstrong, Nick Bostrom and Carl Shulman. It circulated as a technical report in 2013 and came out in the journal AI and Society in 2016. The title is Racing to the precipice.
DANIEL: Which tells you how they think the race ends.
NORA: It tells you what they're worried about. Picture several teams, each trying to build the first truly powerful AI. Each team has some underlying capability. Call it talent, ideas, hardware. And each team chooses how careful to be. Careful means slower. In the model, safety is literally a handicap. Your score in the race is your capability, minus your caution, and the highest score wins.
DANIEL: So caution costs you time and nothing else.
NORA: Nothing else. No budget, no salaries. Just time. Then comes the cliff. Whoever wins builds the AI, and the winner's own level of caution decides how it goes. Fully careful, it's fine. Completely careless, it's a disaster. In between, it's a gamble, with odds set by how careful the winner was.
DANIEL: Only the winner's caution matters?
NORA: Only the winner's. If you lose, your caution made no difference to the outcome. Which is part of why caution is a hard sell.
DANIEL: And what do the teams want?
NORA: Each team most wants to build a safe AI itself. Worst is a disaster, for anybody. Somewhere in between is a rival building a safe AI. How far in between is a dial the authors call enmity. At zero enmity, you don't care who wins, as long as it's safe. At full enmity, a rival's safe AI is as bad for you as a catastrophe.
DANIEL: That's a strong word for a parameter.
NORA: It is. Think of it as how private the prize is. Two groups in the same collaboration have low enmity. Two rivals who each believe the winner gets to set the rules for everyone have high enmity.
DANIEL: And I'd guess there's a third dial. How much the race is decided by skill.
NORA: Yes. Compare the spread in capabilities with what you can gain by cutting corners. If teams differ enormously in skill, shaving a little caution won't change who wins, so nobody bothers. If they're all roughly equal, a little recklessness is decisive.

## How safety drains away
DANIEL: Then let's play it. What do the teams do?
NORA: Start with the simplest case. Nobody knows anybody's capability, including their own. That sounds odd, but the authors argue it isn't far from reality. You know your resources. You don't know how hard the problem is. So each team picks one level of caution, and in equilibrium they all pick the same one.
DANIEL: And to find it, you ask whether anyone wants to shade a bit.
NORA: Exactly. Suppose I'm a little less careful than everyone else. Two things change. I'm a little more likely to win. And if I win, my AI is a little more dangerous. The equilibrium is where those two balance.
DANIEL: So far, so textbook.
NORA: Here's what makes the result. Ask how each side depends on the number of teams. The gain from cutting a corner is a better chance of winning, and how much better turns out not to depend on how many rivals there are. The cost is extra danger, but I only pay it in the world where I win. With five teams, I win a fifth of the time. So four times out of five, my recklessness costs me nothing, because someone else's AI decides the outcome.
DANIEL: The cost of risk gets diluted, and the benefit doesn't.
NORA: That's the paper in one sentence. So the more teams, the less caution in equilibrium. In this simplest version it's very clean. Caution falls in proportion to the number of teams, falls in proportion to enmity, and rises in proportion to how much skill matters.
DANIEL: Give me numbers.
NORA: Full enmity, and a race where skill and corner-cutting count about equally. Two teams settle at half caution. A coin flip between fine and disaster. Five teams settle at a fifth. Four chances in five of disaster.
DANIEL: That's brutal.
NORA: It's a toy, and the numbers depend entirely on the made-up dials. But look at what helps. Halve the enmity, and two teams in that same race go all the way to full caution. If the prize is shared, nobody wants to gamble for it.
DANIEL: And making skill matter more?
NORA: That helps in every version of the model. If talent decides the race, recklessness buys little. The authors suggest this is one place to act: favour research directions where cutting corners doesn't help you win.
DANIEL: How do they imagine the teams actually reach the equilibrium? Nobody sits down and solves for a fixed point.
NORA: They describe a ratchet. Each team trims its precautions slightly, the others respond by trimming theirs, and so on, until nobody gains from trimming further. A race to the bottom in small steps, each one locally reasonable.
DANIEL: That's a dynamic story told about a static equilibrium. As someone who works on evolution equations, I'd want to see the dynamics.
NORA: You'd be right to. The paper doesn't model them. It's a one-shot game. The ratchet is a motivation, not a theorem.

## The curse of knowing
DANIEL: Now the cold open. Information makes it worse.
NORA: They compare three worlds. Nobody knows anything. Each team knows its own capability but not the others'. And everyone knows everyone's.
DANIEL: Start in the middle.
NORA: With private knowledge, teams behave differently depending on what they know about themselves. A strong team can afford caution, because it will probably win anyway. A weak team's only path to victory is to gamble. So in equilibrium, caution rises with capability. The weak teams skimp.
DANIEL: And the danger comes when a weak team wins.
NORA: Right. And for a weak team to win, every team has to be weak, because the strongest one usually wins. That's rare when capabilities are spread out.
DANIEL: And with full information?
NORA: Then everyone knows who's ahead and by how much. The only thing that matters is the gap between the leader and the runner-up. The leader keeps as much caution as it can afford while staying out of reach. A big gap, and it can be very careful. A small gap, and the runner-up is breathing down its neck, so the leader has to cut corners to stay ahead.
DANIEL: So the danger is a close race at the top.
NORA: And here's the comparison. With private information, a dangerous outcome needs all the teams to be weak at once. With public information, it only needs the top two to be close. Two teams being close is far more likely than all of them being weak. So when skill matters a lot, the risk with public information dies away much more slowly.
DANIEL: And no information at all?
NORA: Safest of the three, always, in this model. The authors call it an information hazard. We'd be better off not knowing.
DANIEL: I'm skeptical. In the no-information world, nobody knows they're ahead. A strong team that would have been careful is being reckless, because it fears rivals that may not exist.
NORA: That's the right instinct, but it cuts the other way here. With no information, everyone is uniformly moderate. Information sorts the teams, and sorting creates desperate ones. A weak team that knows it's weak. A leader who knows its lead is thin.
DANIEL: You promised me a flip.
NORA: In 2024, Nicholas Emery-Xu, Andrew Park and Robert Trager published a richer model of international technology races. They pointed out that revealing capabilities does two things. If you learn you're far apart, competition relaxes. If you learn you're close, it intensifies. And in their model, public information was generally less risky than private. The exception was a highly decisive race, where a small lead almost guarantees victory.
DANIEL: So the famous counterintuitive result is model-dependent.
NORA: The ranking of public against private is. What survives is the mechanism. Information matters through what it reveals about gaps, and a close race is a dangerous race. That shows up again and again. A related paper, by Eoghan Stafford, Robert Trager and Allan Dafoe, found that a laggard who is close behind and facing a bitter rival may cut corners, while a weaker laggard holds off until it catches up. They also found something any engineer would recognise. Make a risky technology safer, and the gain can be eaten up by people taking more risk with it.
DANIEL: Risk compensation. Better brakes, faster driving.
NORA: That's the classic picture.

## Dilemma or stag hunt
DANIEL: Let me pull back to game theory I know. People say "race to the bottom" and mean a Prisoner's Dilemma. Is it one?
NORA: Sometimes. And I think that's the most important question in the whole subject. Strip it down to two developers, each choosing to be cautious or to race. It's a Prisoner's Dilemma if racing pays more whatever the other does. Even if my rival is cautious, I do better by racing, because winning is worth more to me than a shared safe outcome.
DANIEL: And then mutual caution can never be an equilibrium.
NORA: Not without changing the payoffs. But there's another possibility. Suppose that if my rival is cautious, I'd rather be cautious too. The gain from pulling ahead is modest, and a reckless race would be terrible for both of us. What I fear is being careful while my rival races. That's a Stag Hunt.
DANIEL: Rousseau's hunters. The stag needs both of you. The hare you can catch alone.
NORA: And in a Stag Hunt, mutual caution is already an equilibrium. The problem isn't temptation. It's trust.
DANIEL: Which one is AI?
NORA: Nobody knows, and it may differ by actor and by period. The political scientist Robert Jervis used exactly these two games in 1978, for the security dilemma between states. He listed what makes cooperation easier: small gains from exploiting the other side, small losses from being exploited, big gains from cooperating, big losses from mutual defection, and expecting the other side to cooperate. In 2019, Amanda Askell, Miles Brundage and Gillian Hadfield gave essentially the same list for AI developers. High trust, shared upside, low exposure, low advantage, shared downside.
DANIEL: And enmity, in the precipice model, sits on that "low advantage" knob. How much it's worth to you that you won rather than someone else.
NORA: That's a fair reading, and it's mine as much as theirs. Low enmity pushes toward a Stag Hunt.
DANIEL: But a Stag Hunt still has its bad equilibrium. Everyone chasing hares.
NORA: And here's where evolutionary game theory says something sharp. Of the two equilibria, which one does a population drift to in the long run, with a little noise? Not the one everyone prefers. The risk-dominant one. The one that's the better bet when you're unsure what the other side will do. If racing is the safer bet against an unpredictable rival, noisy long-run dynamics settle on racing, even though everyone would rather be cautious.
DANIEL: Stochastic stability. The equilibrium with the bigger basin is the one that's harder to leave.
NORA: Exactly that. And there's a paper that makes it concrete for AI. The Anh Han, Luís Moniz Pereira, Francisco Santos and Tom Lenaerts, in 2020, built an evolutionary model of an AI race. A population of developers who copy whoever is doing better, choosing safe or unsafe development. Unsafe is faster but risks a setback. When the prize is close and winner-take-all, they found three regimes. If unsafe play is very likely to end in disaster, safety wins on its own. If it's unlikely, unsafe development is actually better for everyone, and regulating it would do harm. And in between there's a band where everyone would be better off safe, but the dynamics select unsafe play.
DANIEL: A dilemma zone.
NORA: Their phrase. Its lower edge is where safety becomes collectively better. Its upper edge is where safety becomes risk-dominant. The gap between the two is the whole problem in one picture. And they report that the band widens when more players race.
DANIEL: I like that they keep the low-risk case. Sometimes racing is fine.
NORA: That's what keeps the analysis honest. These models don't say "always regulate". They say what the payoffs would have to be for intervention to help.

## Trust, but check
DANIEL: So suppose we're in a Stag Hunt, or a Dilemma, and we'd like to get out. The classic answer is commitment.
NORA: Thomas Schelling's insight, from The Strategy of Conflict in 1960. The power to bind yourself can be an advantage. But you have to be careful which commitment. In a Prisoner's Dilemma, promising to be cautious no matter what is an invitation to be exploited. What changes incentives is a conditional commitment. I'll stay cautious as long as you do.
DANIEL: Which only works if I can see whether you do.
NORA: That's the point. Commitment and verification come as a pair. And verification does something I find beautiful. It doesn't just help you trust the other side. It changes the game you're playing.
DANIEL: How?
NORA: Imagine that if I race while you're cautious, there's some chance you catch me early. Early enough to start racing yourself. Then my temptation shrinks, because I might not get my head start. And your worst case improves, because you won't be left far behind. Turn up the chance of detection, and a Prisoner's Dilemma becomes a Stag Hunt. Turn it up further, and caution becomes the safer bet as well as the better one. There's a toy version with the two thresholds in the article.
DANIEL: And everything depends on "early enough".
NORA: Everything. Detection after the race is over is worth nothing. Nuclear safeguards have a name for this: breakout time. How long it would take a state to produce enough material for one weapon. Monitoring is valuable if it can see a breakout before it finishes.
DANIEL: Let's take the nuclear analogy seriously, then. People reach for it constantly.
NORA: The history is instructive. In the early nineteen sixties, the United States, Britain and the Soviet Union wanted to ban nuclear tests. A comprehensive ban stalled on verification. How many inspections on site? Could seismic stations reliably detect a test underground? What they signed in 1963 was the Partial Test Ban Treaty. It banned tests in the atmosphere, in space and under water. Underground tests stayed legal.
DANIEL: Because those were the ones you couldn't easily check.
NORA: Largely, yes. Agreements tend to cover what can be verified. A comprehensive ban was finally opened for signature in 1996, and it still hasn't entered into force.
DANIEL: So for AI, what plays the seismometer?
NORA: The leading proposal is compute. The chips and data centres used to train large models. A 2024 paper by Girish Sastry, Lennart Heim and many co-authors, called Computing Power and the Governance of AI, argues that compute is unusually governable. It's detectable, because big training runs need big data centres. It's excludable: you can control who gets it. It's quantifiable: you can count chips and operations. And it comes from an extremely concentrated supply chain, with only a handful of firms at critical steps.
DANIEL: Like uranium. A scarce physical input you can count.
NORA: They make exactly that comparison: training as enrichment. And they're careful about where it breaks. A trained model has far more uses than enriched uranium. Chips are where the work happens, not the material being worked on. And efficiency keeps improving. Every year, a given capability takes less compute, so a rule about compute may control when a capability spreads, rather than whether it does.
DANIEL: And unlike a warhead, a model can be copied.
NORA: Software is the deep difference. There's also a tension arms control has always had. Verification needs information, and the parties want to keep secrets. One idea from the nuclear world is the information barrier: a device that reveals one bit, compliant or not, and nothing else.
DANIEL: That's an information design problem. You choose what an experiment can reveal before anyone sees the result.
NORA: That's a nice way to see it, and I'd call it a reading rather than something these authors claim. They also list real risks of compute governance itself: privacy, economic costs, and concentration of power. It's a tool with its own failure modes.
DANIEL: You mentioned conditional commitments. Is there a modern version?
NORA: If-then commitments. Holden Karnofsky laid out the idea in a 2024 essay. If a model shows a particular dangerous capability, which he calls a tripwire, then specific safeguards must be in place, or development and deployment pause. Several developers have published frameworks in roughly this form.
DANIEL: What's the appeal, to a game theorist?
NORA: It can be agreed across disagreement. Someone who thinks the dangerous capability is two years away and someone who thinks it's twenty can sign the same rule, because it's triggered by the capability, not by a date. But notice what it conditions on. The state of the world, not the rival's behaviour. On its own, a tripwire doesn't change anyone's incentive to race. It does that only if it's reciprocal, or enforced, or verified. And it needs evaluations that can actually detect the capability, which is a story we tell in another episode.

## Wrap-up
DANIEL: Let me land this. The one idea to keep?
NORA: That "race to the bottom" is not one game. Whether competition destroys safety depends on things you can name. How much winning is worth privately. How much a disaster is shared. How much skill decides the race. How close the leaders are, and what everyone knows. And the tools differ. A Prisoner's Dilemma needs its payoffs changed. A Stag Hunt needs trust. Verification, if it comes early enough, can turn the first into the second.
DANIEL: And the precipice paper's lasting contribution?
NORA: The dilution argument. With many racers, the cost of your own recklessness falls mostly in worlds where someone else wins. That's why numbers hurt. And the information result, even where it doesn't survive, taught people to ask what information does to the gaps.
DANIEL: Here's the question I want to leave with. Everything today had a handful of players. What if there are many? A continuum of developers, each one small, each watching how everyone else's progress is distributed.
NORA: A mean field game.
DANIEL: It looks like one. Each developer controls its pace and its caution. The population's progress is a distribution moving forward in time. And your payoff depends on where you rank in that distribution.
NORA: I'd put it carefully, as a question and not a result. And there's a catch that's interesting in itself. In the precipice model, if you add teams and change nothing else, the risk of disaster climbs toward certainty, whatever you know. The winner-take-all limit is degenerate. To get a sensible continuum, you'd have to rescale something. Prizes that depend on rank instead of all going to the winner. Or a risk that depends on the whole population's caution, not only the winner's. Mean field contests with rank-based rewards do exist. Marcel Nutz and Yuchong Zhang studied one where players are ranked by when they finish. But a mean field version of the precipice model is, as far as I know, an open question.
DANIEL: So the open problem starts with finding the right scaling.
NORA: And then whether the curse of information has a mean field version, when what you know is the shape of the whole distribution.
DANIEL: The equilibrium formulas, a Stag Hunt table with the risk-dominance comparison, and a toy model of how verification changes the game are in the companion article.
[pause 1]
DANIEL: So. Name the game before you try to fix it.
NORA: And make sure you can see the other side's move in time.
DANIEL: Thanks, Nora. This has been Mean Field.
