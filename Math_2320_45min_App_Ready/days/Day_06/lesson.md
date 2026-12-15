# Day 06: Read, classify, and verify a differential equation

2026-12-19 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Check a proposed solution and distinguish order, linearity, and initial data.

## Explanation
A differential equation is an equation involving an unknown function and one or more of its derivatives. The answer is therefore a function, usually on an interval, not just a number. A prime means one derivative; a double prime means two. The order is the highest derivative appearing in the equation.

Linearity is a different classification from order. A linear equation contains the unknown function and its derivatives only to the first power, without multiplying them together or placing them inside a nonlinear function. Coefficients may depend on the independent variable. Thus x times y is allowed in a linear equation, but y squared or y times y prime is not.

Verification does not require finding a general solution. Given a proposed function, calculate its derivatives and substitute them into the original equation. Check whether the equality holds throughout the proposed interval. Then check each initial condition separately. A function can satisfy the equation but fail the starting condition, or satisfy the starting condition while failing the equation.

A slope field gives a qualitative way to read a first-order equation. If y prime equals a function of x and y, that function assigns a slope at each point. A solution curve must follow those slopes. At a point where the right side is zero, the tangent is horizontal. A constant solution requires the slope to remain zero along the entire constant line, not merely at one point.

This vocabulary will help you recognize what an instructor is asking before you choose a method. At the desk today, the most important habit is to put the original left side and right side on separate lines. Do not just look at a familiar-looking exponential and declare it a solution.

## Key formulas
$$
y'=f(x,y),\qquad y(x_0)=y_0
$$

$$
y'+p(x)y=q(x)\quad\text{(first-order linear form)}
$$

## Worked example
Does $y=2e^{3x}$ satisfy $y'=2y$ and $y(0)=2$?

1. $y'=6e^{3x}$, whereas $2y=4e^{3x}$. The equation fails.
2. $y(0)=2e^0=2$, so the initial condition passes.
3. The function is not a solution of the initial-value problem. Both checks are required.

## Avoid this error
A correct initial value alone is not enough to verify a differential-equation solution.

## Oral retrieval
**What determines the order of an equation?**

The highest derivative that appears, not the exponent on the unknown function.

**Does a coefficient involving x automatically make an equation nonlinear?**

No. Coefficients may depend on x. Linearity concerns how y and its derivatives appear.

**What are the two independent checks for an initial-value solution?**

Substitute the function and derivatives into the differential equation, then check the given initial values.

**What does a first-order equation prescribe at a point?**

A slope, when it is written as y prime equals a function of x and y.

**Why divide by k when integrating e to the k x?**

Differentiation would multiply by k. The antiderivative must compensate with one over k.

**Why are there two terms in the product rule?**

Either factor can change while the other contributes its current value. Both contributions must be included.

## Textbook orientation
Chapter 1; Chapter 2 qualitative introduction

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
