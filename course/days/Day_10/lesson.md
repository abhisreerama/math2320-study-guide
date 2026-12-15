# Day 10: Separable equations: your first full solving method

2026-12-23 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Solve a separable first-order initial-value problem and verify it.

## Reference

A separable equation can be arranged so that all dependence on the unknown function is with dy and all dependence on the independent variable is with dx. After that rearrangement, each side can be integrated. This is your first general differential-equation solving method beyond integrating a given rate directly.

Before dividing by a function of y, check its zeros. Those values may be constant equilibrium solutions, and dividing can remove them from the algebra. Then work on an interval where the division is valid. Integrate both sides and combine the arbitrary constants into one constant.

For a rate proportional to y, division by y produces one over y on the left. Its integral is a logarithm. Exponentiating turns the logarithmic relation into an exponential family. The new multiplicative constant can absorb a sign, and the zero solution should be checked separately when it was excluded during division.

An initial value then identifies a particular member of the family. The answer must satisfy both the differential equation and the initial condition. With a positive proportionality constant and a positive initial value, the solution grows. With a negative proportionality constant, it decays toward zero in forward time.

The underlying reason exponentials appear is the rule you repaired on Day 1: differentiating an exponential returns a constant multiple of the same function. Today connects that derivative fact to a systematic solution process. Do not skip the separation and integration steps merely because you can guess the result.

## Formulas

$$\frac{dy}{dx}=g(x)h(y)\ \Longrightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx$$

$$y'=ky\ \Longrightarrow\ y=Ce^{kx}$$

## Worked example

Solve $y'=3y$, $y(0)=2$.

1. For $y\ne0$, separate: $dy/y=3\,dx$.
2. Integrate: $\ln|y|=3x+C_1$, hence $y=Ce^{3x}$.
3. Apply $y(0)=2$: $C=2$, so $y=2e^{3x}$.

## Avoid

Dividing by y without checking y=0 can discard a valid equilibrium solution.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
