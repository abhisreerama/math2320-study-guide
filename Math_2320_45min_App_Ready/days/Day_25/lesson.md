# Day 25: Laplace transforms and improper integrals

2027-01-07 | Preview | 45 minutes: 30 commute + 15 desk

## Objective
Understand the transform as a weighted improper integral and use three basic pairs.

## Explanation
A Laplace transform converts a function of time into a function of a new variable, usually called s. It is defined by integrating the time function multiplied by an exponential weighting factor over nonnegative time. The infinite upper limit makes this an improper integral, which must be interpreted as a limit.

For a decaying exponential, integrate to a finite upper limit first, then take that limit to infinity. Whether the exponential decays after weighting depends on s. The transform of e to the a t is one over s minus a when s is greater than a. The denominator and the convergence restriction both come from the weighted integral.

Three basic transform pairs are enough for this preview: the constant one becomes one over s; time t becomes one over s squared; and e to the a t becomes one over s minus a. The transform is linear, so constants and sums can be handled term by term when the transforms exist on a common domain.

The power of the method appears when transforming derivatives. A first derivative becomes s times the transform of the original function minus its initial value. Thus a differential equation becomes an algebraic equation in the transformed unknown. The initial condition is built into the algebra rather than applied only at the very end.

Do not treat s as time or assume the transform is simply the original function with its variable renamed. It is a different function created by an integral. Today learn the dictionary and the initial-value term; tomorrow will use them in a complete short example.

## Key formulas
$$
\mathcal L\{f(t)\}=F(s)=\int_0^\infty e^{-st}f(t)\,dt
$$

$$
\mathcal L\{1\}=\frac1s,\quad\mathcal L\{t\}=\frac1{s^2}\ (s>0)
$$

$$
\mathcal L\{e^{at}\}=\frac1{s-a}\ (s>a),\qquad\mathcal L\{y'\}=sY-y(0)
$$

## Worked example
Find $\mathcal L\{e^{2t}\}$ and state its real-s convergence domain.

1. The integrand is $e^{-st}e^{2t}=e^{-(s-2)t}$.
2. For $s>2$, the improper integral is $1/(s-2)$.
3. For real $s\le2$, this defining integral does not converge.

## Avoid this error
The transform of y prime is sY minus the initial value, not simply sY.

## Oral retrieval
**What makes the Laplace definition an improper integral?**

Its upper limit is infinity, so it must be evaluated as a limit of finite-interval integrals.

**Is s simply another name for time?**

No. It is the new transform variable.

**What information accompanies s times Y when transforming y prime?**

Subtract the initial value y of zero.

**Why include a convergence restriction?**

The weighted integral may converge only for part of the s domain; the formula is not valid as that integral everywhere.

**What must be aligned before comparing two series?**

Equal powers of the independent variable.

**Where do the arbitrary constants belong?**

In the homogeneous part of the general solution.

## Textbook orientation
Chapter 7, transform definition and basic pairs

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
