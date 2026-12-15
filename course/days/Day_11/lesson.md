# Day 11: Separable equations: domains and equilibrium solutions

2026-12-24 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Keep lost equilibria and identify the solution interval containing the initial point.

## Reference

Separation still works when the time-dependent factor is not constant. For example, a rate equal to x times y produces a logarithm on the y side and an integral of x on the other side. The final exponential has a quadratic exponent. Your chain-rule work is exactly what is needed to verify it.

The solution interval matters. A formula with a denominator that becomes zero cannot define a solution through that point. When an initial condition is given, choose a connected interval containing the initial input and avoiding the singularity. An algebraic expression may make sense again on the other side, but that is not the same connected initial-value solution.

A simple example is a rate equal to y squared with initial value one at zero. Separation gives negative one over y equal to x plus a constant. Solving produces one divided by one minus x, which blows up at x equal to one. The solution exists on the maximal interval extending from negative infinity to one, not on all real inputs.

Equilibria are constant solutions. To find them for an autonomous equation, set the right side equal to zero and solve for the constant value. For y times one minus y, the equilibria are zero and one. You do not need the entire logistic solution to identify those stationary possibilities.

These checks guard against a common misconception: solving the algebra is not the whole task. The proposed function must be differentiable where it is used, must satisfy the equation, and must live on an interval compatible with its starting condition. Domain restrictions are part of the answer.

## Formulas

$$y'=xy\ \Longrightarrow\ y=Ce^{x^2/2}$$

$$y'=h(y),\qquad h(y_*)=0\ \Longrightarrow\ y=y_*$$

## Worked example

Solve $y'=y^2$, $y(0)=1$, and give its maximal interval.

1. For nonzero $y$, integrate $y^{-2}dy=dx$ to get $-1/y=x+C$.
2. At $x=0$, $y=1$, so $C=-1$ and $y=1/(1-x)$.
3. The maximal interval containing $0$ is $(-\infty,1)$. The separate equilibrium $y=0$ does not meet the initial value.

## Avoid

Checking only the formula but not its domain can turn a correct expression into an incorrect initial-value answer.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
