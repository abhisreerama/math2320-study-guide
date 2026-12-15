# Day 14: Linear equations: normalize first, then solve

2026-12-27 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Handle a non-unit leading coefficient and a simple variable integrating factor.

## Reference

A common error occurs before the integrating-factor formula is even used: reading the coefficient of y from an equation whose y-prime coefficient is not one. Normalize first by dividing the entire equation by the leading coefficient, on an interval where that coefficient is nonzero. Only then identify p and q.

For two y prime plus four y equal to eight, the standard form is y prime plus two y equal to four. The integrating factor is therefore e to the two x, not e to the four x. Division changes the right side as well as the coefficient of y.

Variable coefficients can still be linear. In x times y prime plus y equal to x squared, working for positive x allows division by x. The coefficient p is one over x. An integrating factor is x on that positive interval because the exponential of log x is x. The transformed left side is the derivative of x times y.

You can sometimes recognize the product derivative immediately. That recognition is a shortcut, not a replacement for understanding the normalization and domain restrictions. For positive x, integrating the transformed equation and dividing by x produces an explicit formula with a constant divided by x. Apply an initial condition at a nonzero input inside the chosen interval.

For the core desk assignment, keep the sequence organized: normalize, identify p, integrate p, multiply, integrate the equation, divide, and apply the initial value. If you stall, use the hint rather than spending the whole block on the first algebra line.

## Formulas

$$a(x)y'+b(x)y=c(x)\ \Longrightarrow\ p(x)=\frac{b(x)}{a(x)}\quad(a(x)\ne0)$$

$$x>0:\quad e^{\int dx/x}=x$$

## Worked example

Solve $xy'+y=x^2$, $y(1)=1$, on $x>0$.

1. Normalize: $y'+(1/x)y=x$, with integrating factor $\mu=x$.
2. $(xy)'=x^2$, so $xy=x^3/3+C$.
3. $y=x^2/3+C/x$ and $1=1/3+C$, giving $y=x^2/3+2/(3x)$.

## Avoid

Dividing only the y-prime term does not normalize an equation; divide every term.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
