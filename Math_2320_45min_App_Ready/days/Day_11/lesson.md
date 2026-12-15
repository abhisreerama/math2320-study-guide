# Day 11: Separable equations: domains and equilibrium solutions

2026-12-24 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Keep lost equilibria and identify the solution interval containing the initial point.

## Explanation
Separation still works when the time-dependent factor is not constant. For example, a rate equal to x times y produces a logarithm on the y side and an integral of x on the other side. The final exponential has a quadratic exponent. Your chain-rule work is exactly what is needed to verify it.

The solution interval matters. A formula with a denominator that becomes zero cannot define a solution through that point. When an initial condition is given, choose a connected interval containing the initial input and avoiding the singularity. An algebraic expression may make sense again on the other side, but that is not the same connected initial-value solution.

A simple example is a rate equal to y squared with initial value one at zero. Separation gives negative one over y equal to x plus a constant. Solving produces one divided by one minus x, which blows up at x equal to one. The solution exists on the maximal interval extending from negative infinity to one, not on all real inputs.

Equilibria are constant solutions. To find them for an autonomous equation, set the right side equal to zero and solve for the constant value. For y times one minus y, the equilibria are zero and one. You do not need the entire logistic solution to identify those stationary possibilities.

These checks guard against a common misconception: solving the algebra is not the whole task. The proposed function must be differentiable where it is used, must satisfy the equation, and must live on an interval compatible with its starting condition. Domain restrictions are part of the answer.

## Key formulas
$$
y'=xy\ \Longrightarrow\ y=Ce^{x^2/2}
$$

$$
y'=h(y),\qquad h(y_*)=0\ \Longrightarrow\ y=y_*
$$

## Worked example
Solve $y'=y^2$, $y(0)=1$, and give its maximal interval.

1. For nonzero $y$, integrate $y^{-2}dy=dx$ to get $-1/y=x+C$.
2. At $x=0$, $y=1$, so $C=-1$ and $y=1/(1-x)$.
3. The maximal interval containing $0$ is $(-\infty,1)$. The separate equilibrium $y=0$ does not meet the initial value.

## Avoid this error
Checking only the formula but not its domain can turn a correct expression into an incorrect initial-value answer.

## Oral retrieval
**What is an equilibrium solution?**

A constant function whose rate is zero everywhere along that solution.

**Why is the initial point important when selecting a solution interval?**

The connected interval must contain the given initial input and avoid points where the solution or equation is undefined.

**Does an algebraic formula valid on both sides of a singularity define one continuous initial-value solution across it?**

No. A solution cannot cross a point where the required function is undefined.

**What does the chain rule contribute when an exponential has a quadratic exponent?**

It supplies a variable multiplier, allowing the derivative to match a rate such as x times the function.

**What should be checked before dividing by a function of y?**

Its zeros, because they may give constant equilibrium solutions.

**What makes a useful choice of u?**

Differentiating u simplifies that factor, while the remaining factor can be integrated.

## Textbook orientation
Chapter 2, separable and qualitative methods

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
