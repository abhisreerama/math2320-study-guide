# Day 24: Preview: a series solution by matching coefficients

2027-01-06 | Preview | 45 minutes: 30 commute + 15 desk

## Objective
Derive a simple coefficient recurrence and use an initial value to start it.

## Explanation
To solve by a power series, suppose the unknown function is a sum with unknown coefficients. Differentiate that series term by term inside its convergence interval, substitute it into the differential equation, and match coefficients of equal powers. The resulting recurrence links one coefficient to earlier ones.

For y prime equal to y, write y as a zero plus a one times x plus a two times x squared, and so on. The derivative begins with a one, then two a two times x, then three a three times x squared. Matching constant terms says a one equals a zero. Matching x terms says two a two equals a one. Each next coefficient is the preceding one divided by the next positive integer.

The initial value at zero supplies a zero. If that initial value is two, every coefficient follows: two, two, one, one third, and so on. The pattern is the series of two times e to the x. In other problems the series may describe a solution that is not one of the elementary functions you know.

Index shifting is a compact way of aligning powers in general sums. It can be confusing initially, so expand the first few terms explicitly before using sigma notation. You must compare the coefficient of x with the coefficient of x, not with a neighboring power.

For a normalized second-order linear equation, an ordinary point is one where its coefficient functions are analytic. That setting supports the ordinary power-series approach near the point. Singular-point methods are later course work, not part of this preview. Your goal is to understand how the differential equation determines coefficients, not to master every convergence theorem today.

## Key formulas
$$
y=\sum_{n=0}^{\infty}a_nx^n,\qquad y'=\sum_{n=0}^{\infty}(n+1)a_{n+1}x^n
$$

$$
y'=y\ \Longrightarrow\ a_{n+1}=\frac{a_n}{n+1}
$$

## Worked example
Find the terms through $x^3$ for $y'=y$, $y(0)=2$.

1. $a_0=2$ and $a_{n+1}=a_n/(n+1)$.
2. $a_1=2$, $a_2=1$, $a_3=1/3$.
3. $y=2+2x+x^2+x^3/3+\cdots$.

## Avoid this error
Match the same powers, not the same coefficient subscripts.

## Oral retrieval
**What does the initial value y of zero determine in a Maclaurin solution?**

The constant coefficient a zero.

**What must be aligned before comparing two series?**

Equal powers of the independent variable.

**Why does a factor of n plus one appear in the derivative coefficient?**

Differentiating the next power lowers its exponent by one and brings its original exponent down as a factor.

**Why expand several terms before using sigma notation?**

It makes the index shift visible and helps prevent comparing different powers by mistake.

**Why are factorials in Taylor coefficients?**

Repeated differentiation of powers creates factorial factors, and the coefficients compensate for them.

**Which coefficient equals the initial position in a pure sine-cosine solution centered at zero?**

The cosine coefficient, because cosine of zero is one and sine of zero is zero.

## Textbook orientation
Chapter 6, solutions about ordinary points

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
