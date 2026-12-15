# Day 24: Preview: a series solution by matching coefficients

2027-01-06 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Derive a simple coefficient recurrence and use an initial value to start it.

## Reference

To solve by a power series, suppose the unknown function is a sum with unknown coefficients. Differentiate that series term by term inside its convergence interval, substitute it into the differential equation, and match coefficients of equal powers. The resulting recurrence links one coefficient to earlier ones.

For y prime equal to y, write y as a zero plus a one times x plus a two times x squared, and so on. The derivative begins with a one, then two a two times x, then three a three times x squared. Matching constant terms says a one equals a zero. Matching x terms says two a two equals a one. Each next coefficient is the preceding one divided by the next positive integer.

The initial value at zero supplies a zero. If that initial value is two, every coefficient follows: two, two, one, one third, and so on. The pattern is the series of two times e to the x. In other problems the series may describe a solution that is not one of the elementary functions you know.

Index shifting is a compact way of aligning powers in general sums. It can be confusing initially, so expand the first few terms explicitly before using sigma notation. You must compare the coefficient of x with the coefficient of x, not with a neighboring power.

For a normalized second-order linear equation, an ordinary point is one where its coefficient functions are analytic. That setting supports the ordinary power-series approach near the point. Singular-point methods are later course work, not part of this preview. Your goal is to understand how the differential equation determines coefficients, not to master every convergence theorem today.

## Formulas

$$y=\sum_{n=0}^{\infty}a_nx^n,\qquad y'=\sum_{n=0}^{\infty}(n+1)a_{n+1}x^n$$

$$y'=y\ \Longrightarrow\ a_{n+1}=\frac{a_n}{n+1}$$

## Worked example

Find the terms through $x^3$ for $y'=y$, $y(0)=2$.

1. $a_0=2$ and $a_{n+1}=a_n/(n+1)$.
2. $a_1=2$, $a_2=1$, $a_3=1/3$.
3. $y=2+2x+x^2+x^3/3+\cdots$.

## Avoid

Match the same powers, not the same coefficient subscripts.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
