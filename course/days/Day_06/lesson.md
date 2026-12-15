# Day 06: Read, classify, and verify a differential equation

2026-12-19 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Check a proposed solution and distinguish order, linearity, and initial data.

## Reference

A differential equation is an equation involving an unknown function and one or more of its derivatives. The answer is therefore a function, usually on an interval, not just a number. A prime means one derivative; a double prime means two. The order is the highest derivative appearing in the equation.

Linearity is a different classification from order. A linear equation contains the unknown function and its derivatives only to the first power, without multiplying them together or placing them inside a nonlinear function. Coefficients may depend on the independent variable. Thus x times y is allowed in a linear equation, but y squared or y times y prime is not.

Verification does not require finding a general solution. Given a proposed function, calculate its derivatives and substitute them into the original equation. Check whether the equality holds throughout the proposed interval. Then check each initial condition separately. A function can satisfy the equation but fail the starting condition, or satisfy the starting condition while failing the equation.

A slope field gives a qualitative way to read a first-order equation. If y prime equals a function of x and y, that function assigns a slope at each point. A solution curve must follow those slopes. At a point where the right side is zero, the tangent is horizontal. A constant solution requires the slope to remain zero along the entire constant line, not merely at one point.

This vocabulary will help you recognize what an instructor is asking before you choose a method. At the desk today, the most important habit is to put the original left side and right side on separate lines. Do not just look at a familiar-looking exponential and declare it a solution.

## Formulas

$$y'=f(x,y),\qquad y(x_0)=y_0$$

$$y'+p(x)y=q(x)\quad\text{(first-order linear form)}$$

## Worked example

Does $y=2e^{3x}$ satisfy $y'=2y$ and $y(0)=2$?

1. $y'=6e^{3x}$, whereas $2y=4e^{3x}$. The equation fails.
2. $y(0)=2e^0=2$, so the initial condition passes.
3. The function is not a solution of the initial-value problem. Both checks are required.

## Avoid

A correct initial value alone is not enough to verify a differential-equation solution.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
