# Day 09: Partial fractions and algebraic restrictions

2026-12-22 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Break a simple rational expression into terms that integrate or invert easily.

## Explanation
Partial fractions breaks a rational function into simpler fractions. The point is to replace a complicated denominator with pieces whose integrals you already know. Later, the same algebra will help convert a Laplace-transform expression back into a function of time.

Start by factoring the denominator. For distinct linear factors, assign an unknown constant over each factor. Multiply the proposed decomposition by the entire denominator to clear fractions, then determine the constants. Substituting roots of the denominator into this polynomial identity is legal after denominators have been cleared; you are solving an algebraic identity, not evaluating the original undefined rational function there.

Once the coefficients are known, integrate each simple reciprocal with a logarithm. Keep absolute-value bars when the linear factor can be negative. The result is valid on intervals that do not cross a zero of the original denominator. An initial value selects an interval containing its starting input.

If the numerator's degree is at least as large as the denominator's, polynomial division usually comes first. Repeated factors and irreducible quadratic factors require additional types of terms; they are outside today's limited practice. You do not need every partial-fractions case to obtain a useful head start.

Be careful with signs. A negative coefficient in a decomposition may look odd even when the original expression is positive on some interval. Verify the decomposition by recombining the fractions. This algebraic check is usually faster than redoing the entire integration.

## Key formulas
$$
\frac{1}{x(x+1)}=\frac{1}{x}-\frac{1}{x+1}
$$

$$
\int\frac{1}{x-a}\,dx=\ln|x-a|+C
$$

## Worked example
Decompose and integrate $1/[x(x+1)]$.

1. Write $1/[x(x+1)]=A/x+B/(x+1)$.
2. Clear denominators: $1=A(x+1)+Bx$, so $A=1$, $B=-1$.
3. The integral is $\ln|x|-\ln|x+1|+C$ on intervals avoiding $0$ and $-1$.

## Avoid this error
Denominator zeros remain excluded even when you use them to solve the cleared polynomial identity.

## Oral retrieval
**Why factor the denominator first?**

Its factors determine the form of the simpler fractions.

**What should you check before using ordinary partial fractions?**

Whether the rational expression is proper. If the numerator degree is at least the denominator degree, divide first.

**Why are excluded denominator zeros still important?**

They divide the domain into intervals and cannot be crossed by a formula that is undefined there.

**What is a quick check on the decomposition?**

Put the pieces back over a common denominator and compare with the original expression.

**What makes a useful choice of u?**

Differentiating u simplifies that factor, while the remaining factor can be integrated.

**Does a coefficient involving x automatically make an equation nonlinear?**

No. Coefficients may depend on x. Linearity concerns how y and its derivatives appear.

## Textbook orientation
Calculus bridge; supports Chapters 2 and 7

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx

Original preparation material; not reproduced textbook exercises.
