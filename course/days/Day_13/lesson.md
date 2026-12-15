# Day 13: First-order linear equations and the integrating factor

2026-12-26 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Understand why an integrating factor creates a product derivative, then solve a basic linear IVP.

## Reference

Some first-order equations are not immediately separable but are linear. Put the equation in standard form with the coefficient of y prime equal to one. The remaining coefficient of y is p of x, and the right side is q of x. That normalization must happen before you choose the integrating factor.

The integrating factor is an exponential of an integral of p. Its purpose is structural: after multiplying every term by this factor, the two terms on the left become the derivative of the product of the integrating factor and y. This works because the derivative of the integrating factor equals p times the factor itself.

You can now integrate both sides once, solve for y, and apply the initial condition. The arbitrary constant is required when integrating the transformed equation. An arbitrary multiplicative constant in the integrating factor itself is unnecessary; any convenient nonzero constant multiple would lead to the same solution family.

For y prime plus two y equal to six, the integrating factor is e to the two x. Multiplication produces the derivative of e to the two x times y. Integrating the right side gives three e to the two x plus a constant. Dividing by the integrating factor gives a constant steady value plus a decaying exponential.

This method brings together the product rule, exponential chain rule, integration, and initial values. That is why those foundation skills received extra attention. Memorizing the formula alone is less useful than understanding the product derivative it is designed to create.

## Formulas

$$y'+p(x)y=q(x),\qquad \mu(x)=e^{\int p(x)dx}$$

$$(\mu y)'=\mu q,\qquad y=\frac{\int\mu q\,dx+C}{\mu}$$

## Worked example

Solve $y'+2y=6$, $y(0)=1$.

1. $p=2$, so $\mu=e^{2x}$. Multiplying gives $(e^{2x}y)'=6e^{2x}$.
2. Integrate: $e^{2x}y=3e^{2x}+C$, hence $y=3+Ce^{-2x}$.
3. $1=3+C$, so $y=3-2e^{-2x}$.

## Avoid

You must multiply every term by the integrating factor, including the right side.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
