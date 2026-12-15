# Day 23: Taylor series and factorials

2027-01-05 | Foundation preview | 45 minutes: 30 commute + 15 desk

## Objective
Build a short Taylor polynomial and keep coefficients distinct from derivatives.

## Explanation
A power series represents a function through powers of the distance from a chosen center. A Taylor series chooses its coefficients from the derivatives of the function at that center, divided by factorials. At center zero it is often called a Maclaurin series. A finite truncation is a polynomial approximation, not automatically an exact equality.

A factorial multiplies the positive integers up to its argument, with zero factorial defined as one. The factorial denominator compensates for the repeated differentiation of a power. That is why a coefficient is not simply the corresponding derivative value. For the exponential, every derivative equals the exponential, so the derivatives at zero are all one and the factorial pattern is especially transparent.

For e to the x, the opening terms are one, x, x squared over two, and x cubed over six. Replacing x by two x introduces powers of two into each nonconstant term. Keep the entire substituted expression raised to the relevant power before simplifying; otherwise it is easy to lose a coefficient.

A power series can converge only on part of the real line, depending on the function. The exponential series converges for every real input, but the geometric series represents one divided by one minus x only when the absolute value of x is less than one. Formal algebra with an infinite sum must be paired with a convergence domain when claiming a function identity.

This lesson prepares the series-solution method: instead of guessing one familiar function, write an unknown coefficient series and let the differential equation determine the coefficients. Tomorrow you will see that process on a short example.

## Key formulas
$$
f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n\quad\text{where the Taylor series represents }f
$$

$$
e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!},\qquad\frac1{1-x}=\sum_{n=0}^{\infty}x^n\ (|x|<1)
$$

## Worked example
Find the degree-3 Maclaurin polynomial for $e^{2x}$.

1. Begin with $1+u+u^2/2+u^3/6$ for $e^u$.
2. Substitute $u=2x$ before simplifying powers.
3. $P_3(x)=1+2x+2x^2+\frac43x^3$.

## Avoid this error
A Taylor coefficient is the derivative value divided by n factorial, not the derivative value alone.

## Oral retrieval
**Why are factorials in Taylor coefficients?**

Repeated differentiation of powers creates factorial factors, and the coefficients compensate for them.

**Is a finite Taylor polynomial generally equal to the original function?**

No. It is a truncation used as an approximation, unless the function itself is that polynomial.

**When replacing x by two x, what must be raised to each power?**

The entire expression two x, not only x.

**Does every power series converge for all inputs?**

No. The convergence interval must be considered. The geometric series is a familiar restricted example.

**Where do the arbitrary constants belong?**

In the homogeneous part of the general solution.

**What does the real part of a complex root control?**

The exponential envelope: growth, decay, or neither.

## Textbook orientation
Chapter 6, power-series review

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx

Original preparation material; not reproduced textbook exercises.
