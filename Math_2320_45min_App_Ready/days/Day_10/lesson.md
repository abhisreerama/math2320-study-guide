# Day 10: Separable equations: your first full solving method

2026-12-23 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Solve a separable first-order initial-value problem and verify it.

## Explanation
A separable equation can be arranged so that all dependence on the unknown function is with dy and all dependence on the independent variable is with dx. After that rearrangement, each side can be integrated. This is your first general differential-equation solving method beyond integrating a given rate directly.

Before dividing by a function of y, check its zeros. Those values may be constant equilibrium solutions, and dividing can remove them from the algebra. Then work on an interval where the division is valid. Integrate both sides and combine the arbitrary constants into one constant.

For a rate proportional to y, division by y produces one over y on the left. Its integral is a logarithm. Exponentiating turns the logarithmic relation into an exponential family. The new multiplicative constant can absorb a sign, and the zero solution should be checked separately when it was excluded during division.

An initial value then identifies a particular member of the family. The answer must satisfy both the differential equation and the initial condition. With a positive proportionality constant and a positive initial value, the solution grows. With a negative proportionality constant, it decays toward zero in forward time.

The underlying reason exponentials appear is the rule you repaired on Day 1: differentiating an exponential returns a constant multiple of the same function. Today connects that derivative fact to a systematic solution process. Do not skip the separation and integration steps merely because you can guess the result.

## Key formulas
$$
\frac{dy}{dx}=g(x)h(y)\ \Longrightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx
$$

$$
y'=ky\ \Longrightarrow\ y=Ce^{kx}
$$

## Worked example
Solve $y'=3y$, $y(0)=2$.

1. For $y\ne0$, separate: $dy/y=3\,dx$.
2. Integrate: $\ln|y|=3x+C_1$, hence $y=Ce^{3x}$.
3. Apply $y(0)=2$: $C=2$, so $y=2e^{3x}$.

## Avoid this error
Dividing by y without checking y=0 can discard a valid equilibrium solution.

## Oral retrieval
**What makes an equation separable?**

It can be rearranged into a function of y times dy equal to a function of x times dx.

**What should be checked before dividing by a function of y?**

Its zeros, because they may give constant equilibrium solutions.

**Why does dividing by y often lead to exponentials?**

The integral of one over y is a logarithm; exponentiating the resulting relation produces an exponential.

**How many arbitrary constants are needed after integrating both sides of a first-order separable equation?**

One combined constant, because the two integration constants can be combined.

**Why factor the denominator first?**

Its factors determine the form of the simpler fractions.

**What counts as an independent checkpoint pass?**

A correct result and a defensible method without consulting the worked solution.

## Textbook orientation
Chapter 2, separable equations; Chapter 3 growth and decay

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
