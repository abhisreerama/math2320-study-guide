# Day 25: Laplace transforms and improper integrals

2027-01-07 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Understand the transform as a weighted improper integral and use three basic pairs.

## Reference

A Laplace transform converts a function of time into a function of a new variable, usually called s. It is defined by integrating the time function multiplied by an exponential weighting factor over nonnegative time. The infinite upper limit makes this an improper integral, which must be interpreted as a limit.

For a decaying exponential, integrate to a finite upper limit first, then take that limit to infinity. Whether the exponential decays after weighting depends on s. The transform of e to the a t is one over s minus a when s is greater than a. The denominator and the convergence restriction both come from the weighted integral.

Three basic transform pairs are enough for this preview: the constant one becomes one over s; time t becomes one over s squared; and e to the a t becomes one over s minus a. The transform is linear, so constants and sums can be handled term by term when the transforms exist on a common domain.

The power of the method appears when transforming derivatives. A first derivative becomes s times the transform of the original function minus its initial value. Thus a differential equation becomes an algebraic equation in the transformed unknown. The initial condition is built into the algebra rather than applied only at the very end.

Do not treat s as time or assume the transform is simply the original function with its variable renamed. It is a different function created by an integral. Today learn the dictionary and the initial-value term; tomorrow will use them in a complete short example.

## Formulas

$$\mathcal L\{f(t)\}=F(s)=\int_0^\infty e^{-st}f(t)\,dt$$

$$\mathcal L\{1\}=\frac1s,\quad\mathcal L\{t\}=\frac1{s^2}\ (s>0)$$

$$\mathcal L\{e^{at}\}=\frac1{s-a}\ (s>a),\qquad\mathcal L\{y'\}=sY-y(0)$$

## Worked example

Find $\mathcal L\{e^{2t}\}$ and state its real-s convergence domain.

1. The integrand is $e^{-st}e^{2t}=e^{-(s-2)t}$.
2. For $s>2$, the improper integral is $1/(s-2)$.
3. For real $s\le2$, this defining integral does not converge.

## Avoid

The transform of y prime is sY minus the initial value, not simply sY.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
