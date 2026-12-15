# Day 16: Picard iteration and local existence

2026-12-29 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Compute the first two Picard approximations and distinguish a local guarantee from a global claim.

## Explanation
An initial-value problem can be rewritten as an integral equation: the current value equals the starting value plus the accumulated rate since the starting input. This is the same fundamental-theorem idea you used when integrating a known rate. The difference is that the rate now depends on the unknown function itself.

Picard iteration begins with a simple guess, often the constant initial value. Insert that guessed function into the right side of the integral equation, perform the integral, and obtain an improved function. Insert the new function into the same right side for the next approximation. Each iteration produces a whole function, not merely one numerical point.

For y prime equal to y with starting value one at zero, the initial guess is one. The first approximation is one plus x. The second is one plus x plus x squared over two. Continuing gives more terms of the exponential series. Today two iterations are enough to understand the mechanism; the series interpretation returns later.

A standard sufficient condition for local existence and uniqueness is that the right side f and its partial derivative with respect to y are continuous in a rectangle around the initial point. The conclusion concerns a sufficiently small interval near that point. It does not say every solution exists for all time. A failed sufficient condition also does not, by itself, prove that no solution or no unique solution exists.

Keep two roles separate: Picard is an iterative construction with theoretical importance, while Euler's method tomorrow advances numerical point values. Their shared theme is approximation, but the objects being approximated and the steps are different.

## Key formulas
$$
y(x)=y_0+\int_{x_0}^{x}f(t,y(t))\,dt
$$

$$
y_{n+1}(x)=y_0+\int_{x_0}^{x}f(t,y_n(t))\,dt
$$

## Worked example
For $y'=y$, $y(0)=1$, start with $y_0(x)=1$ and compute two Picard iterates.

1. $y_1(x)=1+\int_0^x1\,dt=1+x$.
2. $y_2(x)=1+\int_0^x(1+t)\,dt=1+x+x^2/2$.
3. Each iterate equals $1$ at $x=0$.

## Avoid this error
Do not reuse the new approximation inside its own defining integral; each step uses the previous function.

## Oral retrieval
**Does one Picard update produce a single point or a function?**

A function, obtained by inserting the previous approximation into an integral equation.

**Why does the starting value stay correct in each iterate?**

At the initial input, the definite integral has identical limits and is zero.

**What does a local existence and uniqueness guarantee mean?**

There is one solution on some sufficiently small interval around the initial point under the stated sufficient conditions.

**Does failure of a sufficient condition prove failure of uniqueness?**

No. The theorem may be inconclusive; the actual problem needs further analysis.

**Can an equation be both separable and linear?**

Yes. The categories can overlap; choose a method that is efficient and reliable.

**What must be done before identifying p?**

Divide by the coefficient of y prime so that its coefficient is one.

## Textbook orientation
Chapter 1 IVPs; supplemental Picard lesson from the course description

Optional reference: https://mathbooks.unl.edu/DifferentialEquations/firstlook06.html

Original preparation material; not reproduced textbook exercises.
