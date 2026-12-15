# Day 17: Euler steps and numerical approximation

2026-12-30 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Compute two Euler steps and explain why a step-size check matters.

## Reference

Euler's method advances from one point to the next using the slope given by the differential equation. The change in the dependent variable is approximately slope times step size. Add that change to the current value, and advance the independent variable by the same step size.

The slope must be evaluated at the current point, including the current approximate y value. Reusing the original y at every step would create a different and usually incorrect calculation. A small table with the step number, x, y, and slope keeps the update order clear.

The method uses a tangent-line approximation over each step. A curved solution does not exactly follow that straight line, so error is introduced. Under ordinary smoothness and stability conditions, reducing the step size improves accuracy, but a smaller step is not an unconditional cure for every problem. Stiff or unstable numerical situations require more care than this preview covers.

For y prime equal to y, starting at one, a step size of one tenth first gives one point one. The next slope is then one point one, not one. The next approximate value is one point two one. The exact value at two tenths is e to the one fifth, slightly larger. This comparison separates the exact solution from a numerical estimate.

More advanced methods improve how the slope is sampled. Improved Euler methods combine slope information, and Runge-Kutta methods use several evaluations per step. You are not being asked to memorize those formulas today. The head start is understanding the repeated update and checking whether changes in step size materially change the answer.

## Formulas

$$x_{n+1}=x_n+h,\qquad y_{n+1}=y_n+h f(x_n,y_n)$$

## Worked example

Use Euler with $h=0.1$ for $y'=y$, $y(0)=1$, through $x=0.2$.

1. $y_1=1+0.1(1)=1.1$ at $x_1=0.1$.
2. $y_2=1.1+0.1(1.1)=1.21$ at $x_2=0.2$.
3. The exact value is $e^{0.2}\approx1.22140$; Euler undershoots here by about $0.01140$.

## Avoid

Do not reuse the original slope or original y after advancing to a new point.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/EulersMethod.aspx
