# Day 04: Substitution and logarithmic integrals

2026-12-17 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Recognize the derivative-over-function pattern and carry out a substitution.

## Reference

Integration by substitution reverses the chain rule. Instead of asking how an outside operation changes, you identify an inner expression and use it as a new variable. The goal is not to make the problem look different; it is to replace a complicated expression and its matching differential with a simpler integral.

Your diagnostic gap was an integral with two x in the numerator and x squared plus one in the denominator. The numerator is exactly the derivative of the denominator. Naming the denominator u makes its differential two x times dx. Both the numerator and dx are replaced together. The remaining integral is one over u with respect to u, which gives the logarithm of the absolute value of u plus a constant.

A constant mismatch can be repaired. With x rather than two x in the numerator, factor out one half to build the needed differential. A variable mismatch is different: you cannot declare an arbitrary extra x to be a constant. A proposed substitution must account for every remaining factor and differential.

The general derivative-over-function pattern produces log absolute value of the denominator, on an interval where it is nonzero. When the denominator is always positive, as x squared plus nine is, the absolute-value bars are unnecessary. Do not omit the integration constant for an indefinite integral.

The final check is especially valuable: differentiate your proposed antiderivative. If it returns the original integrand, the method and multiplier are consistent. This gives you a way to catch a missing factor without looking at an answer key.

## Formulas

$$u=g(x),\qquad du=g'(x)\,dx$$

$$\int\frac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C$$

## Worked example

Evaluate $\int x/(x^2+1)\,dx$.

1. Set $u=x^2+1$, so $du=2x\,dx$ and $x\,dx=du/2$.
2. The integral becomes $\frac12\int du/u$.
3. The result is $\frac12\ln(x^2+1)+C$.

## Avoid

If du requires 2x dx but the integral has x dx, the missing factor must be compensated.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
