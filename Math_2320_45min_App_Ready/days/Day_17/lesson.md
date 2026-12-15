# Day 17: Euler steps and numerical approximation

2026-12-30 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Compute two Euler steps and explain why a step-size check matters.

## Explanation
Euler's method advances from one point to the next using the slope given by the differential equation. The change in the dependent variable is approximately slope times step size. Add that change to the current value, and advance the independent variable by the same step size.

The slope must be evaluated at the current point, including the current approximate y value. Reusing the original y at every step would create a different and usually incorrect calculation. A small table with the step number, x, y, and slope keeps the update order clear.

The method uses a tangent-line approximation over each step. A curved solution does not exactly follow that straight line, so error is introduced. Under ordinary smoothness and stability conditions, reducing the step size improves accuracy, but a smaller step is not an unconditional cure for every problem. Stiff or unstable numerical situations require more care than this preview covers.

For y prime equal to y, starting at one, a step size of one tenth first gives one point one. The next slope is then one point one, not one. The next approximate value is one point two one. The exact value at two tenths is e to the one fifth, slightly larger. This comparison separates the exact solution from a numerical estimate.

More advanced methods improve how the slope is sampled. Improved Euler methods combine slope information, and Runge-Kutta methods use several evaluations per step. You are not being asked to memorize those formulas today. The head start is understanding the repeated update and checking whether changes in step size materially change the answer.

## Key formulas
$$
x_{n+1}=x_n+h,\qquad y_{n+1}=y_n+h f(x_n,y_n)
$$

## Worked example
Use Euler with $h=0.1$ for $y'=y$, $y(0)=1$, through $x=0.2$.

1. $y_1=1+0.1(1)=1.1$ at $x_1=0.1$.
2. $y_2=1.1+0.1(1.1)=1.21$ at $x_2=0.2$.
3. The exact value is $e^{0.2}\approx1.22140$; Euler undershoots here by about $0.01140$.

## Avoid this error
Do not reuse the original slope or original y after advancing to a new point.

## Oral retrieval
**Which point supplies the slope for a forward Euler step?**

The current point, using both the current x and the current approximate y.

**What quantity is added to the current y?**

The step size multiplied by the current slope.

**How is Euler different from Picard iteration?**

Euler advances approximate point values; Picard constructs successive approximate functions through an integral equation.

**Why compare two step sizes?**

To see whether the result is sensitive to the discretization and whether refinement is improving the estimate in the situation being studied.

**Why does the starting value stay correct in each iterate?**

At the initial input, the definite integral has identical limits and is zero.

**Must the right side also be divided during normalization?**

Yes. Every term is divided by the leading coefficient.

## Textbook orientation
Chapter 2 numerical introduction; Chapter 9 numerical methods

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/EulersMethod.aspx

Original preparation material; not reproduced textbook exercises.
