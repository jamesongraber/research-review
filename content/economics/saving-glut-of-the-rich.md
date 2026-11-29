---
title: "The saving glut of the rich and the natural rate of interest"
tags: [inequality, interest-rates, non-homothetic-preferences, heterogeneous-agents, secular-stagnation]
created: 2026-11-29
related: [bewley-huggett-aiyagari, pareto-tails-of-wealth, econ-vocabulary-for-mfg]
source: "Background for the Mean Field episode on wealth tails and interest rates (2026-11): does inequality move the equilibrium interest rate of a heterogeneous-agent economy?"
---

## Article

Since about 1980, real interest rates in advanced economies have fallen while debt has risen. Mian, Straub and Sufi (MSS) argue that a large part of both comes from rising inequality: the rich save a larger share of their income, so shifting income towards them raises desired saving, and the interest rate has to fall to absorb it. The argument needs one thing that standard macro models lack, namely saving that is a **luxury**.

### The facts

The **natural rate of interest** $r^*$ is the real rate consistent with output at potential. Estimates of it (e.g. Laubach–Williams) have fallen since the 1980s. In the US, household plus government debt rose by almost 100 percentage points of GDP after 1980, and real returns on financial assets fell by 3 to 5 points (MSS, *QJE* 2021, Figure I).

"The Saving Glut of the Rich" (MSS, NBER WP 26941, 2020, revised 2025) traces household saving through the financial system using tax records from 1963 to 2019. Saving by the top 1% surged after the 1980s, on a scale comparable to the "global saving glut" (Bernanke's term for foreign saving flowing into the US). It mostly financed borrowing by the non-rich before 2008 and government debt after, rather than new investment. *Indebted Demand* summarizes the period 1998–2016 like this: the top 1% saved 6–8% of national income a year, the next 9% saved 2–4%, and the bottom 90% saved between $-4\%$ and $0\%$.

### Why homothetic models say inequality is neutral

Straub (job-market paper 2017, revised 2019) shows that in many standard models consumption is **linear in permanent income**. This includes precautionary-saving models of the Aiyagari type, which are famously concave in current income or liquid wealth. The reason is scale invariance. With CRRA utility and income risk proportional to permanent income, doubling a household's permanent income and wealth doubles its optimal consumption in every state. Redistributing permanent income therefore leaves aggregate saving, and so $r$, unchanged.

In PSID data Straub estimates the elasticity of consumption with respect to permanent income at about **0.7**. A household that always earns twice as much spends about 70% more, not 100% more, so saving rates rise with permanent income. His quantitative model has non-homothetic preferences. In it, the rise in permanent-income inequality since the 1970s lowers the real rate by about one percentage point through 2017, roughly a third of the decline (2017 draft figures).

Auclert and Rognlie ("Inequality and Aggregate Demand", NBER WP 2018) make the complementary point. Inequality that comes from more dispersion in fixed effects has small long-run effects in their model. Inequality that comes from more income risk can have large ones, through precautionary saving.

### Indebted demand

The *QJE* model has two dynasties, borrowers and savers. Each agent dies at rate $\delta$ and has log utility with a warm-glow bequest:
$$
\int_0^\infty e^{-(\rho+\delta)t}\Big\{\log c_t+\tfrac{\delta}{\rho}\,v(a_t)\Big\}\,dt,\qquad \eta(a) := a\,v'(a)\ \text{(per capita)}.
$$
Here $v = \log$ gives $\eta\equiv1$, which is the homothetic case. MSS read an increasing $\eta$ as a reduced form for motives that matter more for the rich: bequests, status, late-life medical costs, or wealth held illiquidly, for example in a business, and so saved "by holding". The saver's Euler equation is $\dot c/c = r-\rho-\delta+\frac{\delta}{\rho}\frac{c}{a}\eta(a)$, and in a steady state $c = ra$. That gives the **long-run saving supply schedule**
$$
r = \frac{\rho+\delta}{1+\frac{\delta}{\rho}\,\eta(a)} .
$$
It is flat at $r = \rho$ when $\eta\equiv1$. It slopes **down** if and only if $\eta$ is increasing, i.e. wealthier agents have a higher marginal propensity to save (Proposition 1). Borrowers are held at a collateral constraint, which gives a downward-sloping debt demand $d = \ell/r$. The steady state is the unique intersection of the two curves.

- **Indebted demand** (Proposition 3). At fixed $r$, a permanent transfer $dx$ from borrowers to savers, such as higher debt service, cuts borrowers' spending one for one. Savers raise theirs by less, so aggregate spending falls if and only if $\eta'>0$, and the interest rate must fall for the goods market to clear.
- **Inequality** (Proposition 4). A larger income share for savers lowers the long-run $r$ and raises household debt. In the homothetic model, neither moves.
- **Financial deregulation** (Proposition 5). A higher $\ell$ also lowers $r$ and raises debt.
- **Debt trap.** If demand is indebted enough, the natural rate falls below its effective lower bound. The result is a stable liquidity-trap steady state. Debt-financed stimulus works only in the short run, and MSS argue that escape needs redistribution (such as wealth taxes) or a reduction in the structural sources of inequality.

### Inequality versus demographics

At Jackson Hole in 2021, MSS used SCF+ data for 1950–2019 to argue that rising income inequality, rather than the ageing of the baby boom, is the more important force behind the decline in $r^*$. Their discussant, Guvenen, noted that the data test the first two links, from inequality to saving, and that the last link, from saving to $r^*$, rests on their model.

### Where Aiyagari stands

In [Bewley–Huggett–Aiyagari](#/note/bewley-huggett-aiyagari), precautionary saving already pushes $r$ below $\rho$. But the precautionary motive fades with wealth, so individual saving supply schedules flatten at the top and never slope down. MSS (footnote 29) note that nothing in Aiyagari's model makes them turn down. Whether inequality moves $r$ is therefore a question about the shape of saving at the top, which is also the part of the distribution that [random growth](#/note/pareto-tails-of-wealth) is meant to explain.

## Cards

Q: What is "indebted demand" (Mian–Straub–Sufi)?
A: Large debt burdens lower aggregate demand, and hence the natural rate, because debt service transfers income from borrowers, who cut spending one for one, to savers, who spend less than one for one out of a permanent transfer.
See: Indebted demand

Q: In MSS the saver's steady-state saving supply is $r = (\rho+\delta)/(1+\frac{\delta}{\rho}\eta(a))$. When does it slope down in wealth?
A: Iff $\eta(a) = a v'(a)$ is increasing, i.e. wealthier agents have a higher marginal propensity to save. Homothetic ($v = \log$, $\eta\equiv1$) gives the flat schedule $r = \rho$.
See: Indebted demand

Q: Why do homothetic models, Aiyagari's included, predict that permanent-income inequality does not move $r$?
A: Scale invariance: with CRRA utility and income risk proportional to permanent income, consumption and wealth are linear in permanent income, so redistributing it leaves aggregate saving unchanged.
See: Why homothetic models say inequality is neutral

Q: What does Straub's estimated elasticity of consumption to permanent income, about $0.7$, mean?
A: A household that permanently earns twice as much spends about 70% more, not 100% more. Saving rates rise with permanent income, which rejects linearity (neutrality).
See: Why homothetic models say inequality is neutral

Q: What is a "debt trap" in MSS?
A: A stable steady state where indebted demand has pushed the natural rate below its effective lower bound. Debt-financed stimulus helps only temporarily; escape needs redistribution or less structural inequality.
See: Indebted demand

Q: Who saved and who dissaved in the US, 1998–2016, according to MSS?
A: Top 1%: 6–8% of national income a year. Next 9%: 2–4%. Bottom 90%: between $-4\%$ and $0\%$. The rich largely lent to the non-rich and to the government.
See: The facts

Q: Auclert–Rognlie: when does rising income inequality have large long-run effects on demand and rates?
A: When it comes from higher income risk (via precautionary saving). When it comes from wider dispersion in fixed effects, the long-run effects in their model are small.
See: Why homothetic models say inequality is neutral

Q: Why can't the precautionary motive alone make saving supply slope down at the top, as MSS need?
A: It fades as wealth grows, so saving schedules flatten for the rich. A downward slope needs saving to be a luxury (non-homotheticity), e.g. a bequest motive with $\eta$ increasing.
See: Where Aiyagari stands

## Quiz

Q: In the homothetic benchmark of *Indebted Demand*, a rise in the savers' share of income…
- [x] leaves the long-run interest rate and household debt unchanged
- [ ] lowers the long-run interest rate and raises debt
- [ ] raises the long-run interest rate
- [ ] pushes the economy into a debt trap
E: With homothetic savers the long-run supply schedule is flat at the saver's discount rate, and debt demand does not depend on income shares (Proposition 4).
See: Indebted demand

Q: At a fixed interest rate, a permanent transfer from borrowers to savers lowers aggregate spending if and only if…
- [ ] savers are more patient than borrowers
- [x] savers spend less than one for one out of it, i.e. $\eta$ is increasing
- [ ] borrowers are at their borrowing constraint
- [ ] the transfer is temporary
E: Borrowers cut spending one for one. The sign of the total is the sign of savers' marginal propensity to save out of permanent income, which is positive exactly when $\eta'>0$.
See: Indebted demand

Q: According to "The Saving Glut of the Rich", the surge in top-1% saving mainly financed…
- [ ] new business investment
- [ ] accumulation of foreign assets
- [x] borrowing by the non-rich and by the government
- [ ] new housing construction by the rich
E: Tracing saving through the financial system, MSS find it mostly financed household debt before 2008 and government debt after, rather than investment.
See: The facts
