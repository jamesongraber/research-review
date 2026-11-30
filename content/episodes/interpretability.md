---
title: Opening the black box
subtitle: Mechanistic interpretability, or what it would mean to read a neural network, and how far anyone has got
date: 2026-11-29
notes: [features-and-superposition, circuits-and-probing, attention-query-key-value, transformer-token-lanes, residual-and-dense-connections, scalable-oversight-and-ai-control]
article: interpretability
description: |
  A language model is made to believe it is the Golden Gate Bridge, by turning one knob inside it, and
  finding that knob took a dictionary of millions of entries. Daniel and Nora follow mechanistic
  interpretability from neurons that respond to cat faces and car fronts, to the hypothesis that concepts
  are directions, to superposition: why a network packs more concepts than it has dimensions, what sparsity
  and almost-orthogonal directions have to do with it, and the phase changes and polytopes of a toy model.
  Then sparse autoencoders and their troubles, circuits and induction heads, a small transformer that
  discovers the Fourier transform, the logic of patching, probes and steering, and Anthropic's attribution
  graphs. Throughout: what is a theorem, what is an experiment, and what is still a hope. The geometry, the
  toy model and the logic of patching are worked out in the companion article.
---

## Cold open
NORA: In 2024, researchers at Anthropic made a version of their chatbot that believed it was the Golden Gate Bridge. Ask it what it was, and it would tell you it was the bridge. Talk to it about other things, and the bridge kept turning up in its answers.
DANIEL: Someone trained it on bridge facts.
NORA: Nobody trained it on anything. They had found, inside the model, one direction in its internal activity that lit up whenever the Golden Gate Bridge came up. They pinned the model's activity along that direction at ten times the largest value it reached on ordinary text, and the model's whole sense of itself bent around it.
DANIEL: So they found the bridge knob.
NORA: They did. But here's what I want you to sit with. To find knobs like that one, they had to build dictionaries with as many as thirty-four million entries. Because when you look at the model's actual neurons, one at a time, there is no bridge neuron. There's hardly a neuron for anything.
[pause 1.5]

## Neurons that mean too much
DANIEL: This is Mean Field, long conversations about the mathematics underneath economics, biology and machine learning. I'm Daniel, and with me is Nora. Today, mechanistic interpretability: the attempt to open a trained network and read what it's doing. I'll admit where I'm coming from. I have a set of notes that treat a transformer as a system of interacting particles. Each token is a point moving through the layers, and attention pulls the points toward one another. It's a beautiful picture of the dynamics. It says nothing at all about meaning. So, Nora, what would it even mean to read one of these things?
NORA: Let's start where the field started, with neurons in image classifiers. In 2020 a group led by Chris Olah, writing in an online journal called Distill, went through a vision network called Inception almost neuron by neuron. And a lot of it was beautiful. There were curve detectors, built in one layer out of smaller curves in the layer before. There was a car detector, assembled from a window detector, a car-body detector and a wheel detector just below it.
DANIEL: Parts assembled into wholes. That's the textbook story about deep networks.
NORA: And they wrote down three claims, which they themselves called speculative. Features are the fundamental unit of a network, and they correspond to directions. Features are wired together by the weights into circuits. And analogous features and circuits show up again and again across different models. They called that universality.
DANIEL: Calling your own claims speculative is honest. What spoiled the picture?
NORA: Neurons like one they describe in the same paper, which responds to cat faces, to the fronts of cars, and to cat legs. People call such neurons polysemantic: one neuron, several unrelated meanings. And in language models, polysemantic neurons aren't the exception. They're the rule.
DANIEL: So if neurons aren't the units, what is?
NORA: Directions. The working assumption is called the linear representation hypothesis, and it has two parts. First, the activity inside the network can be broken into separately understandable features. Second, each feature is an arrow in the space of activations. How strongly the concept is present is how far you go along its arrow, and several concepts present at once simply add.
DANIEL: Linear in what, though? Whether a sentence is about the bridge can't be a linear function of the words.
NORA: Right, and that's the important distinction. The features themselves are wildly nonlinear functions of the input. What's linear is only the way they're stored: once computed, they're added together as arrows.
DANIEL: And why would the arrows line up with neurons at all?
NORA: Sometimes there's a reason. A neuron sits right after a nonlinearity that acts on each coordinate separately, and that singles out the coordinate axes. People say that layer has a privileged basis. But the main highway of a transformer, the residual stream, the running vector that each token carries from layer to layer, has nothing like that. Rotate it however you like, undo the rotation in the next set of weights, and you have exactly the same model.
DANIEL: That part I recognize from the particle picture. The tokens are points in space, and nothing in the dynamics cares about the coordinate axes. Asking what coordinate seven of the residual stream means is like asking what the x axis of a fluid means.
NORA: Exactly. In that space, the only directions that can mean anything are the ones you go out and find.
DANIEL: Is the linear hypothesis a theorem?
NORA: No, it's empirical. There's good evidence: arithmetic with word embeddings, simple linear readouts that work, and the steering you heard in the cold open. And there are documented exceptions. Some language models store the days of the week and the months of the year on a circle, and use the circle to do arithmetic that wraps around. That's a genuinely two-dimensional feature, not an arrow. So: a strong working hypothesis, with known exceptions.

## More ideas than dimensions
DANIEL: Back to the neuron that likes cat faces and car fronts. Why would training ever produce that?
NORA: The best answer anyone has is called superposition, and the cleanest demonstration is a 2022 paper from Anthropic, Toy Models of Superposition, by Nelson Elhage and colleagues. Imagine a world with many features, each of which is rarely present. Say twenty features, and the network has to squeeze them through five dimensions and then reconstruct them on the other side.
DANIEL: Then it keeps the five most important ones and throws the rest away. That's principal components.
NORA: That's exactly what happens if the network is purely linear. But give it one nonlinearity at the end, a rectifier that clips negative values to zero, and make the features rare enough, and it does something else. It stores more than five features, at angles that aren't quite perpendicular.
DANIEL: But then they interfere. Reading off one feature, you pick up a little of the others.
NORA: Yes, and that's the whole trade-off: the benefit of representing one more feature against the cost of interference. Sparsity changes the price. Interference only costs you when two features are active at the same time. If each feature is on one time in a hundred, two particular features are on together about one time in ten thousand. And the rectifier filters. Negative crosstalk gets clipped to zero for free, and a small threshold can remove small positive crosstalk.
DANIEL: So the network is betting that coincidences are rare.
NORA: That's a good way to say it. And high-dimensional geometry makes room for the bet. In three dimensions you can only have three mutually perpendicular directions. But if you allow directions that are almost perpendicular, within a small angle, the number you can fit grows exponentially with the dimension. Allow a modest tolerance, and in a space of a few thousand dimensions the count is already enormous.
DANIEL: Concentration of measure. Two random directions in high dimension are almost orthogonal. That's the lemma of Johnson and Lindenstrauss.
NORA: The paper points to exactly that, and to compressed sensing: if you know a signal is sparse, you can recover it from far fewer measurements than its length. Superposition is a network doing compressed sensing on its own concepts.
DANIEL: Theorem or slogan?
NORA: Both, in layers. The geometry is a theorem. That a network trained by gradient descent actually exploits it is an empirical finding, shown cleanly in toy models. That large language models are full of it is a hypothesis, though a well-supported one.
DANIEL: The description promised phase changes.
NORA: Take the smallest case. Two features, one dimension. There are three natural options. Ignore the second feature. Give it the dimension and ignore the first. Or store both as an antipodal pair: one feature points along the line, the other points the opposite way. With the rectifier, when only one feature is on, you read it back perfectly, and the other reads as negative and gets clipped to zero. It only fails when both are on together.
DANIEL: Which wins?
NORA: It depends on how sparse the features are and how important the second one is, and the boundaries are sharp. The losses of the competing solutions cross, so the optimal configuration jumps. A first-order phase transition, in a model you could draw on a napkin. The little calculation for when the antipodal pair wins is in the write-up.
DANIEL: And with more features?
NORA: It gets prettier. With many equally important features, the number of dimensions per feature isn't smooth as you increase sparsity. It sticks at one, then at one half, where everything is in antipodal pairs. Look at individual features and they cluster at particular fractions: three quarters, which is a tetrahedron, four features in three dimensions; two thirds, a triangle; two fifths, a pentagon; three eighths, a square antiprism.
DANIEL: A square antiprism. That's a solution of the Thomson problem, electrons repelling on a sphere.
NORA: Exactly the analogy they draw. With equal features, the loss behaves like a repulsion energy for points on a sphere. And the authors compare the distinct configurations to the many phases of ice.
DANIEL: But it's a toy.
NORA: It's a toy, and the authors say plainly that it's unclear what carries over to real networks. What it offers is a radical picture: the network we actually observe is a compressed projection of a much larger, sparser, cleaner network, and a polysemantic neuron is the shadow that projection casts.

## A dictionary for the residual stream
DANIEL: If that picture is right, you'd want to undo the projection.
NORA: That's dictionary learning, and the tool is the sparse autoencoder. You collect the model's internal activity on lots of text. Then you train a second, small network to rewrite each activation vector as a combination of many more directions than there are dimensions, with a penalty that makes most of the coefficients zero. Each direction is an entry in the dictionary. The hope is that each entry is a feature.
DANIEL: In my world that's choosing a frame. Fourier modes, wavelets, an overcomplete system in which your signals are sparse.
NORA: That's the right analogy, with one twist. In PDE the operator usually tells you the natural basis. Here nothing does. The dictionary is learned from data. In 2023 two groups did this for language models: Hoagy Cunningham and colleagues, and a team at Anthropic led by Trenton Bricken in a paper called Towards Monosemanticity. Bricken's team took a tiny transformer with a single layer, whose feed-forward block had five hundred and twelve neurons, and decomposed it mainly into about four thousand features, which were much easier to interpret than the neurons.
DANIEL: And then they scaled it.
NORA: In 2024, Scaling Monosemanticity. Same idea, applied to the middle of the residual stream of a production model, Claude Three Sonnet, with dictionaries of one million, four million and thirty-four million entries. They found abstract features that work across languages, and some that matter for safety: deception, sycophancy, security holes in code. And the bridge.
DANIEL: Now I'll be the skeptic. How do you know an entry is a feature of the model, and not a feature of your autoencoder?
NORA: That's the right question, and it has several uncomfortable answers. First, the reconstruction isn't perfect. The largest Sonnet dictionary explained at least about two thirds of the variance. A group at OpenAI led by Leo Gao spliced a sixteen-million-entry reconstruction into G P T four, in place of the real activity, and the model performed like one trained with a tenth of the compute. Whatever the dictionary misses, the model was using.
DANIEL: And second?
NORA: Dead entries. In the thirty-four million dictionary, about two thirds of the entries never fire. Third, feature splitting. Make the dictionary bigger, and one feature splits into several finer ones. Fourth, absorption: when features form a hierarchy, the general feature fails to fire exactly where a more specific one swallows it.
DANIEL: So the dictionary depends on its size. There's no canonical list.
NORA: Which is awkward if you want "the" features of a model. Maybe a feature is less like an object and more like a family, seen at different resolutions.
DANIEL: Like coarse-graining. What you call a particle depends on your scale.
NORA: And the most sobering result is a practical one. In 2025, the interpretability team at Google DeepMind tried detecting harmful intent in prompts unlike anything in the training data. Detectors built on dictionary features did worse than a plain linear readout of the raw activity. They announced they were deprioritizing that line of research.
DANIEL: So the dictionary is a microscope, but maybe not a tool.
NORA: That's roughly where things stand. It seems best at showing you things you didn't know to look for. For a concept you already have in mind, simpler methods often do as well or better.

## How a model copies
DANIEL: Features are the nouns. Where are the verbs?
NORA: Circuits. The key paper is a 2021 framework from Anthropic for transformer circuits. It treats the residual stream as a shared channel. Every layer reads from it and adds its own output back in. So what comes out at the end is the original embedding together with everything that every layer added, and you can expand that into separate paths through the model.
DANIEL: That's the residual expansion. Each block is the identity plus a correction, and when you multiply them out you get a collection of paths. My notes on skip connections have it for gradients.
NORA: Same algebra, used for meaning instead of gradients. And each attention head splits into two pieces. One decides where to look, the query-key part. The other decides what to carry once it has looked, the output-value part.
DANIEL: Routing and payload. I have a note on that. One decides who talks to whom, the other decides what they say.
NORA: Then they studied models made only of attention, no feed-forward blocks. With zero layers, the model can only learn which word tends to follow which. With one layer, a bit more, things they call skip trigrams. With two layers something qualitatively new appears, because a head in the second layer can use what a head in the first layer wrote. They call that composition. And the most important thing it builds is the induction head.
DANIEL: Which does what?
NORA: Suppose the text contains a made-up name. Professor Quillfeather walked in, and many sentences later, the word Professor again. A good model predicts Quillfeather. Here's how. A head in the first layer, a previous-token head, writes into each position a note saying what the word before it was. So the position of Quillfeather now carries the note "the word before me was Professor". At the latest Professor, the induction head searches for any position whose note says "the word before me was Professor", finds Quillfeather, and copies it forward.
DANIEL: A lookup by key, built from two heads in sequence. And nothing in it knows about that name.
NORA: Which is why it matters. It works for things never seen in training. It's a primitive form of learning from context. In 2022, Catherine Olsson and colleagues found that induction heads appear suddenly during training, at the same moment the model's ability to learn from context jumps. You can see it as a bump in the loss curve. The causal evidence is strong in small attention-only models, and only correlational in big ones.
DANIEL: Another phase change.
NORA: Another one. And my favourite circuit. In 2023 Neel Nanda and colleagues trained a small transformer to add numbers on a clock, modular addition. It memorized first and generalized much later, which people call grokking. Then they reverse-engineered it. It represents each number as a collection of waves, uses trigonometric identities to combine them, and turns addition into rotation around a circle.
DANIEL: It discovered the Fourier transform. For a translation-invariant problem, that's the natural basis. The characters of the cyclic group.
NORA: The right basis, found by gradient descent, and fully understood. That's what a complete explanation looks like.
DANIEL: And the honest caveat?
NORA: These are small models, on tasks chosen because they're clean. Nobody has a complete circuit for anything a frontier model does.

## Cutting wires
DANIEL: Then how do you know a circuit story is true, and not a just-so story?
NORA: You intervene. The basic tool is activation patching. Take a sentence like "When Mary and John went to the store, John gave a drink to", and the model says Mary. Make a minimally corrupted version, say with different names. Run both and record everything inside. Then take the activity of one component from one run and paste it into the other.
DANIEL: A lesion experiment, but surgical, and reversible.
NORA: And it runs in two directions that answer different questions. Paste clean activity into the corrupted run, and if the right answer comes back, that component is enough to carry the information. That's sufficiency. Paste corrupted activity into the clean run, and if the answer breaks, the component was needed. That's necessity.
DANIEL: And those differ.
NORA: They can differ completely. If a component needs two inputs both present, an "and", restoring one of them does nothing. If either input suffices, an "or", breaking one does nothing. And networks have backups. Knock out one head, and another picks up the slack.
DANIEL: Redundancy defeats the lesion. Neuroscientists know that problem well.
NORA: Using patching, Kevin Wang and colleagues mapped the circuit for that Mary and John task in G P T two small. Twenty-six attention heads, in seven classes.
DANIEL: Twenty-six heads to pick a name.
NORA: And then there's a way to turn a circuit story into a real test, called causal scrubbing, from Redwood Research. Your hypothesis says certain internal activity doesn't matter, or depends only on some property of the input. So swap that activity for activity from other inputs that your hypothesis says are equivalent. If you're right, performance shouldn't drop.
DANIEL: That's a proper test. The hypothesis implies an invariance, and you check the invariance.
NORA: And a cautionary tale about what locating something buys you. One group localized stored facts to the feed-forward blocks in the middle layers. Then Peter Hase and colleagues found that where a fact seemed to live didn't predict the best place to edit it. Knowing where isn't knowing how to change it.
DANIEL: What about the cheap tools? I hear "probes" everywhere.
NORA: A probe is a simple classifier, usually linear, trained to read some property off the activity. It's useful, and it has pitfalls. If a probe can read something, that shows the information is there, not that the model uses it. A probe that's too powerful can learn the task by itself, so you compare it against a control task with random labels. And the frame matters. A model trained only on sequences of moves in the board game Othello seemed to need a nonlinear probe to read the board. Then a follow-up found a linear representation, as soon as you asked "is this square mine or my opponent's" instead of "black or white".
DANIEL: It keeps the board from the point of view of the player to move. The coordinates of the observer.
NORA: And they could change its moves by pushing along those directions. That's the other cheap tool, steering. Take the difference between the internal activity for "love" and for "hate", add it into the residual stream, and the text shifts. The most striking case is refusal. In a 2024 study of thirteen open chat models, refusal was controlled by a single direction. Remove it, and the model stops refusing harmful requests. Add it, and it refuses harmless ones.
DANIEL: That's useful and alarming at once.
NORA: Both. It suggests that safety training can install something shallow: one switch, which anyone with access to the weights can turn off.

## Tracing a thought
DANIEL: Can anyone put the pieces together, features and circuits, in a real model?
NORA: The most ambitious attempt is Anthropic's circuit tracing work from 2025. They replace each feed-forward block with an interpretable stand-in, sparse features that read the stream at one layer and write into all the later ones. Then, for a single prompt, they draw a graph of which features push on which, and check the story by intervening on the real model.
DANIEL: What did they see?
NORA: On Claude Three Point Five Haiku, a few things. Ask for the capital of the state containing Dallas, and there's an internal step through Texas before Austin. Swap the Texas feature for California, and the answer becomes Sacramento. Ask for a rhyming couplet, and the model picks the rhyming word before it writes the second line. Suppress "rabbit", and it picks another rhyme. Insert "green", and it writes a line that ends in green.
DANIEL: A next-word predictor that plans ahead. That's a real finding.
NORA: As described by the stand-in model, yes. One more. Declining to answer turns out to be a default, and a feature for "I know this name" switches that default off. When it misfires on a name the model barely knows, you get a confident invention.
DANIEL: Now the fine print.
NORA: Their own fine print, which I respect. The method gave satisfying insight for about a quarter of the prompts they tried. Attention patterns are frozen, so the part where heads decide where to look is invisible. There are error terms they can't interpret. And it takes a few hours of human work to understand a prompt of a few dozen words.
DANIEL: A microscope with a quarter of the field in focus.
NORA: That's fair. So let's do the ledger for safety. Delivered: small models understood completely. Features in production models that genuinely steer behaviour. An auditing game in 2025, where Anthropic planted a hidden objective in a model and gave it to four teams who didn't know what it was. Three found it, using dictionary features among other tools, along with behavioural testing and searching the training data. And use in real pre-deployment audits. One system card from 2025 describes suppressing a model's internal sense that it's being tested, which is a story of its own, for our episode on scheming and evaluations.
DANIEL: And not delivered?
NORA: A complete explanation of any frontier-model behaviour. Any guarantee that you've found everything. And a reliable test that a model is not deceptive.
DANIEL: That's the asymmetry I'd expect. Finding a mechanism is an existence proof. Failing to find one proves nothing.
NORA: Exactly. Absence of a found mechanism is not evidence of absence. It's like testing a program: testing can show you a bug, but never that there are none.

## Wrap-up
DANIEL: Let's sort today's ideas the usual way. What were the theorems?
NORA: Only a few, and they're geometry. Exponentially many almost-orthogonal directions fit in high dimension. Sparse signals can be recovered from few measurements. And the exact calculations in the smallest toy model, where you can compute the loss of each candidate configuration and see where they cross.
DANIEL: The empirical findings?
NORA: Superposition in trained toy models, with its phases and polytopes. Dictionaries that turn polysemantic neurons into readable features, and their failures: dead entries, splitting, absorption, imperfect reconstruction. Induction heads and their sudden appearance. The Fourier circuit for modular addition. Single directions for refusal. Planning, seen in an attribution graph.
DANIEL: And the hopes?
NORA: That the linear picture holds well enough at scale. That a canonical set of features exists. And that understanding will someday give a guarantee, rather than a list of examples.
DANIEL: If I keep one idea?
NORA: A network is a compressed shadow of a much larger, sparser network, and interpretability is the attempt to decompress it, and then to check the decompression by cutting wires. Your particle picture tells you how the cloud of tokens moves. Interpretability asks what each direction in that cloud is about.
DANIEL: And an open question to walk away with.
NORA: Is "feature" a well-defined object at all? Bigger dictionaries split features into finer ones, and nobody knows whether there's a right resolution, or whether features are more like a scale-dependent description, the way a continuum is.
DANIEL: The geometry is in the companion article, Shadows of a larger network, in the Listen tab: why so many almost-orthogonal directions fit, when the antipodal pair beats a dedicated dimension, the sparse autoencoder objective, and the logic of patching. Nora, thank you.
NORA: Thank you, Daniel. And next time someone shows you a neuron with a name, ask how many other things it fires for.
