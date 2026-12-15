# Day 04: Substitution and logarithmic integrals

2026-12-17 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Recognize the derivative-over-function pattern and carry out a substitution.

## Explanation
Integration by substitution reverses the chain rule. Instead of asking how an outside operation changes, you identify an inner expression and use it as a new variable. The goal is not to make the problem look different; it is to replace a complicated expression and its matching differential with a simpler integral.

Your diagnostic gap was an integral with two x in the numerator and x squared plus one in the denominator. The numerator is exactly the derivative of the denominator. Naming the denominator u makes its differential two x times dx. Both the numerator and dx are replaced together. The remaining integral is one over u with respect to u, which gives the logarithm of the absolute value of u plus a constant.

A constant mismatch can be repaired. With x rather than two x in the numerator, factor out one half to build the needed differential. A variable mismatch is different: you cannot declare an arbitrary extra x to be a constant. A proposed substitution must account for every remaining factor and differential.

The general derivative-over-function pattern produces log absolute value of the denominator, on an interval where it is nonzero. When the denominator is always positive, as x squared plus nine is, the absolute-value bars are unnecessary. Do not omit the integration constant for an indefinite integral.

The final check is especially valuable: differentiate your proposed antiderivative. If it returns the original integrand, the method and multiplier are consistent. This gives you a way to catch a missing factor without looking at an answer key.

## Key formulas
$$
u=g(x),\qquad du=g'(x)\,dx
$$

$$
\int\frac{g'(x)}{g(x)}\,dx=\ln|g(x)|+C
$$

## Worked example
Evaluate $\int x/(x^2+1)\,dx$.

1. Set $u=x^2+1$, so $du=2x\,dx$ and $x\,dx=du/2$.
2. The integral becomes $\frac12\int du/u$.
3. The result is $\frac12\ln(x^2+1)+C$.

## Avoid this error
If du requires 2x dx but the integral has x dx, the missing factor must be compensated.

## Oral retrieval
**What relationship makes a logarithmic substitution promising?**

The numerator matches, or is a constant multiple of, the derivative of the denominator.

**What does du replace?**

The derivative of the chosen inner expression multiplied by dx. It replaces a differential expression, not just a letter.

**Can a missing constant factor be repaired?**

Yes. Introduce and compensate for the constant. Do not invent a missing variable factor.

**How do you check an indefinite integral?**

Differentiate the proposed antiderivative and compare it with the original integrand.

**Why are there two terms in the product rule?**

Either factor can change while the other contributes its current value. Both contributions must be included.

**When the variable is in the exponent, do you use the ordinary power rule?**

No. For an exponential with base e, keep the exponential and multiply by the derivative of the exponent.

## Textbook orientation
Calculus bridge; prepares Chapter 2

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
