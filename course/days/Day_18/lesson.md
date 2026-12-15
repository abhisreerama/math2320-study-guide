# Day 18: Second-order equations and characteristic roots

2026-12-31 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Turn a constant-coefficient second-order equation into a quadratic and use two initial conditions.

## Reference

A second-order linear homogeneous equation with constant coefficients can often be solved by trying an exponential. Differentiating e to the r x multiplies it by r; differentiating again multiplies it by r squared. Substituting the trial function lets the nonzero exponential factor out, leaving a polynomial equation in r called the characteristic equation.

For two distinct real roots, each root gives an exponential solution. A linear combination of those two independent solutions forms the general solution on the interval of interest. A second-order equation normally requires two independent conditions to determine the two constants. Initial position and initial velocity are a familiar physical example.

Your diagnostic factoring skill is directly useful here. The quadratic with roots two and three corresponds to exponentials e to the two x and e to the three x. The new work is not factoring; it is translating roots into functions and using conditions on both y and y prime.

When a quadratic has a negative discriminant, its roots are complex. The symbol i satisfies i squared equals negative one. For example, r squared plus four equals zero gives roots plus and minus two i. These will lead to real sine and cosine solutions in the next dedicated second-order lesson; no complex arithmetic beyond this recognition is required today.

Keep the method's assumptions clear. This characteristic-polynomial shortcut is for the constant-coefficient homogeneous equations covered here. It does not apply unchanged to an arbitrary variable-coefficient equation. Before constructing the quadratic, inspect the form of the original equation.

## Formulas

$$ay''+by'+cy=0\ \Longrightarrow\ ar^2+br+c=0$$

$$r_1\ne r_2\in\mathbb R:\quad y=C_1e^{r_1x}+C_2e^{r_2x}$$

## Worked example

Solve $y''-3y'+2y=0$, $y(0)=3$, $y'(0)=4$.

1. $r^2-3r+2=(r-1)(r-2)=0$, so $y=C_1e^x+C_2e^{2x}$.
2. $C_1+C_2=3$ and $C_1+2C_2=4$.
3. $C_2=1$, $C_1=2$, hence $y=2e^x+e^{2x}$.

## Avoid

Do not use the condition on y prime directly in the formula for y; differentiate first.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
