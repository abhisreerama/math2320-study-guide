# Day 13: First-order linear equations and the integrating factor

2026-12-26 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Understand why an integrating factor creates a product derivative, then solve a basic linear IVP.

## Explanation
Some first-order equations are not immediately separable but are linear. Put the equation in standard form with the coefficient of y prime equal to one. The remaining coefficient of y is p of x, and the right side is q of x. That normalization must happen before you choose the integrating factor.

The integrating factor is an exponential of an integral of p. Its purpose is structural: after multiplying every term by this factor, the two terms on the left become the derivative of the product of the integrating factor and y. This works because the derivative of the integrating factor equals p times the factor itself.

You can now integrate both sides once, solve for y, and apply the initial condition. The arbitrary constant is required when integrating the transformed equation. An arbitrary multiplicative constant in the integrating factor itself is unnecessary; any convenient nonzero constant multiple would lead to the same solution family.

For y prime plus two y equal to six, the integrating factor is e to the two x. Multiplication produces the derivative of e to the two x times y. Integrating the right side gives three e to the two x plus a constant. Dividing by the integrating factor gives a constant steady value plus a decaying exponential.

This method brings together the product rule, exponential chain rule, integration, and initial values. That is why those foundation skills received extra attention. Memorizing the formula alone is less useful than understanding the product derivative it is designed to create.

## Key formulas
$$
y'+p(x)y=q(x),\qquad \mu(x)=e^{\int p(x)dx}
$$

$$
(\mu y)'=\mu q,\qquad y=\frac{\int\mu q\,dx+C}{\mu}
$$

## Worked example
Solve $y'+2y=6$, $y(0)=1$.

1. $p=2$, so $\mu=e^{2x}$. Multiplying gives $(e^{2x}y)'=6e^{2x}$.
2. Integrate: $e^{2x}y=3e^{2x}+C$, hence $y=3+Ce^{-2x}$.
3. $1=3+C$, so $y=3-2e^{-2x}$.

## Avoid this error
You must multiply every term by the integrating factor, including the right side.

## Oral retrieval
**What must be done before identifying p?**

Divide by the coefficient of y prime so that its coefficient is one.

**What is the integrating factor designed to create?**

A derivative of a product, allowing the equation to be integrated directly.

**Why is there no need for an arbitrary constant in the chosen integrating factor?**

A nonzero constant multiple works equally well, so choose the simplest representative.

**Where must the integration constant still appear?**

When integrating the transformed equation to obtain the solution family.

**What should you write in an error log?**

The first incorrect step and the rule or check that corrects it, rather than only the final answer.

**What should be checked before dividing by a function of y?**

Its zeros, because they may give constant equilibrium solutions.

## Textbook orientation
Chapter 2, linear equations

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
