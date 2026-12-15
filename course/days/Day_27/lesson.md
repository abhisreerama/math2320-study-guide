# Day 27: Preview: boundary values versus initial values

2027-01-09 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Apply conditions at different inputs and recognize that a BVP may have zero, one, or many solutions.

## Reference

An initial-value problem usually specifies a function and, for higher order, its derivatives at the same input. A boundary-value problem places conditions at different inputs, such as the values at two ends of an interval. The differential equation may be identical, but the placement of the conditions changes the problem.

For y double prime equal to zero, the solution is a straight line. Specifying its values at zero and one selects one line. This simple example demonstrates the basic process: solve the differential equation first, then apply each condition at its own location.

Unlike the standard regular linear initial-value setting, a boundary-value problem can have no solution or multiple solutions even when its equation has smooth coefficients. For y double prime plus y equal to zero, requiring zero at both zero and pi leaves any multiple of sine x as a solution. The second boundary condition adds no new restriction on that sine coefficient.

Changing the right endpoint condition in that example to one gives no solution: after the left condition removes the cosine term, every remaining multiple of sine is zero at pi. A nonzero endpoint requirement is impossible. This is a concrete reason not to assume that two boundary conditions always determine two constants uniquely.

The advanced connection is to eigenvalue problems, where certain parameter values permit nontrivial solutions under homogeneous boundary conditions. That is only orientation here. The practical goal is to distinguish where the data are applied and to check whether the resulting equations for constants are consistent and independent.

## Formulas

$$\text{IVP: }y(a),y'(a)\qquad\text{BVP example: }y(a),y(b)$$

$$y''=0\ \Longrightarrow\ y=Ax+B$$

## Worked example

Solve $y''=0$, $y(0)=1$, $y(1)=3$.

1. Integrate twice: $y=Ax+B$.
2. $y(0)=1$ gives $B=1$.
3. $y(1)=3$ gives $A+1=3$, so $y=2x+1$.

## Avoid

Two conditions at different locations do not automatically imply a unique solution.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
