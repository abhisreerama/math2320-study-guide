# Day 26: Preview: solve an IVP with Laplace transforms

2027-01-08 | Preview | 45 minutes: 30 commute + 15 desk

## Objective
Transform a short initial-value problem, solve for Y, and invert simple fractions.

## Explanation
The Laplace workflow has four steps: transform the differential equation, insert the initial values through the derivative formulas, solve algebraically for the transformed unknown, and invert using familiar transform pairs. The final object is a function of time again, not an expression in s.

For a first-order equation, the derivative transform introduces one initial value. A second derivative would introduce both the initial function value and initial derivative value. This is one reason transforms are convenient for initial-value problems, especially when inputs later become discontinuous or piecewise specified.

After solving for Y, the algebraic expression may need partial fractions before its inverse is recognizable. This is the same decomposition skill you practiced earlier. A term with denominator s corresponds to a constant. A term with denominator s plus a positive constant corresponds to a decaying exponential.

For y prime plus y equal to two with zero initial value, the transformed equation is s Y plus Y equals two over s. Solving gives two divided by s times s plus one. Decompose it into two over s minus two over s plus one. The inverse is two minus two e to the negative t, matching the first-order linear method.

The agreement between methods is a useful check, not a reason one method is pointless. Different forms of forcing make different tools convenient. Today the example is deliberately simple so that the transform steps remain visible rather than hidden in long algebra. Repairing first-order basics still takes priority over this preview if needed.

## Key formulas
$$
\mathcal L\{y'\}=sY-y(0)
$$

$$
\mathcal L\{y''\}=s^2Y-sy(0)-y'(0)
$$

$$
\frac{2}{s(s+1)}=\frac2s-\frac2{s+1}
$$

## Worked example
Solve $y'+y=2$, $y(0)=0$, using Laplace transforms.

1. $(sY-0)+Y=2/s$, so $Y=2/[s(s+1)]$.
2. Partial fractions give $Y=2/s-2/(s+1)$.
3. Invert: $y(t)=2-2e^{-t}$.

## Avoid this error
Do not stop at Y(s); the solution requested is usually y(t).

## Oral retrieval
**What should you solve for before taking an inverse transform?**

The transformed unknown Y as an explicit algebraic expression.

**Why might partial fractions be needed?**

To turn a rational expression into simple pieces with known inverse transform pairs.

**What does a denominator of s plus two suggest?**

A time-domain exponential with exponent negative two t, up to its numerator constant.

**Where should the final answer live?**

In the original time variable, with the initial conditions and differential equation satisfied.

**What makes the Laplace definition an improper integral?**

Its upper limit is infinity, so it must be evaluated as a limit of finite-interval integrals.

**Why are factorials in Taylor coefficients?**

Repeated differentiation of powers creates factorial factors, and the coefficients compensate for them.

## Textbook orientation
Chapter 7, inverse transforms and derivatives

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
