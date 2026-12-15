# Day 05: Substitution with exponentials and initial values

2026-12-18 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Reverse the exponential chain rule and determine an integration constant.

## Reference

The same substitution idea applies when the outside function is exponential rather than logarithmic. An exponential whose exponent is x squared often suggests choosing that exponent as the new variable. If the rest of the integrand contains two x times dx, the chain-rule match is exact. Once the replacement is made, the integral of e to the u is e to the u plus a constant.

Linear exponents have a useful shortcut. To integrate e to the k x for nonzero constant k, divide by k. Differentiation multiplies by k, so integration must undo that multiplication. A negative k therefore gives a negative coefficient in the antiderivative. That does not mean the original exponential is negative.

An initial-value problem adds information that selects one member from the antiderivative family. First integrate. Then plug the specified input and output into the resulting formula and solve for the constant. Do not set the constant equal to the initial value automatically. That is true only when the rest of the formula vanishes at the initial input.

You already solved a power-rule initial-value problem in the diagnostic. Today extends that same reasoning to exponentials. The structure is unchanged: rate, family of functions, starting condition, particular function. Verification still has two parts. Its derivative must satisfy the rate equation, and its value at the specified input must match the given starting value.

A definite integral accumulates change between two inputs; an indefinite integral describes a family. In an initial-value solution you can alternatively write starting value plus an integral from the starting input to the current input. That form will return when you learn Picard iteration.

## Formulas

$$\int e^{kx}\,dx=\frac{1}{k}e^{kx}+C\quad(k\ne0)$$

$$\int g'(x)e^{g(x)}\,dx=e^{g(x)}+C$$

$$y(x)=y(x_0)+\int_{x_0}^{x}y'(t)\,dt$$

## Worked example

Solve $y'=2e^{2x}$, $y(0)=3$.

1. Integrate: $y=e^{2x}+C$.
2. Apply the initial value: $3=e^0+C=1+C$, so $C=2$.
3. The solution is $y=e^{2x}+2$.

## Avoid

For an exponential, e to the zero is one. Do not treat it as zero when finding C.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
