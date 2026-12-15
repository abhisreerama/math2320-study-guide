# Day 09: Partial fractions and algebraic restrictions

2026-12-22 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Break a simple rational expression into terms that integrate or invert easily.

## Reference

Partial fractions breaks a rational function into simpler fractions. The point is to replace a complicated denominator with pieces whose integrals you already know. Later, the same algebra will help convert a Laplace-transform expression back into a function of time.

Start by factoring the denominator. For distinct linear factors, assign an unknown constant over each factor. Multiply the proposed decomposition by the entire denominator to clear fractions, then determine the constants. Substituting roots of the denominator into this polynomial identity is legal after denominators have been cleared; you are solving an algebraic identity, not evaluating the original undefined rational function there.

Once the coefficients are known, integrate each simple reciprocal with a logarithm. Keep absolute-value bars when the linear factor can be negative. The result is valid on intervals that do not cross a zero of the original denominator. An initial value selects an interval containing its starting input.

If the numerator's degree is at least as large as the denominator's, polynomial division usually comes first. Repeated factors and irreducible quadratic factors require additional types of terms; they are outside today's limited practice. You do not need every partial-fractions case to obtain a useful head start.

Be careful with signs. A negative coefficient in a decomposition may look odd even when the original expression is positive on some interval. Verify the decomposition by recombining the fractions. This algebraic check is usually faster than redoing the entire integration.

## Formulas

$$\frac{1}{x(x+1)}=\frac{1}{x}-\frac{1}{x+1}$$

$$\int\frac{1}{x-a}\,dx=\ln|x-a|+C$$

## Worked example

Decompose and integrate $1/[x(x+1)]$.

1. Write $1/[x(x+1)]=A/x+B/(x+1)$.
2. Clear denominators: $1=A(x+1)+Bx$, so $A=1$, $B=-1$.
3. The integral is $\ln|x|-\ln|x+1|+C$ on intervals avoiding $0$ and $-1$.

## Avoid

Denominator zeros remain excluded even when you use them to solve the cleared polynomial identity.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx
