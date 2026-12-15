# Day 27: Preview: boundary values versus initial values

2027-01-09 | Preview | 45 minutes: 30 commute + 15 desk

## Objective
Apply conditions at different inputs and recognize that a BVP may have zero, one, or many solutions.

## Explanation
An initial-value problem usually specifies a function and, for higher order, its derivatives at the same input. A boundary-value problem places conditions at different inputs, such as the values at two ends of an interval. The differential equation may be identical, but the placement of the conditions changes the problem.

For y double prime equal to zero, the solution is a straight line. Specifying its values at zero and one selects one line. This simple example demonstrates the basic process: solve the differential equation first, then apply each condition at its own location.

Unlike the standard regular linear initial-value setting, a boundary-value problem can have no solution or multiple solutions even when its equation has smooth coefficients. For y double prime plus y equal to zero, requiring zero at both zero and pi leaves any multiple of sine x as a solution. The second boundary condition adds no new restriction on that sine coefficient.

Changing the right endpoint condition in that example to one gives no solution: after the left condition removes the cosine term, every remaining multiple of sine is zero at pi. A nonzero endpoint requirement is impossible. This is a concrete reason not to assume that two boundary conditions always determine two constants uniquely.

The advanced connection is to eigenvalue problems, where certain parameter values permit nontrivial solutions under homogeneous boundary conditions. That is only orientation here. The practical goal is to distinguish where the data are applied and to check whether the resulting equations for constants are consistent and independent.

## Key formulas
$$
\text{IVP: }y(a),y'(a)\qquad\text{BVP example: }y(a),y(b)
$$

$$
y''=0\ \Longrightarrow\ y=Ax+B
$$

## Worked example
Solve $y''=0$, $y(0)=1$, $y(1)=3$.

1. Integrate twice: $y=Ax+B$.
2. $y(0)=1$ gives $B=1$.
3. $y(1)=3$ gives $A+1=3$, so $y=2x+1$.

## Avoid this error
Two conditions at different locations do not automatically imply a unique solution.

## Oral retrieval
**What distinguishes the data placement in a boundary-value problem?**

The conditions are imposed at different inputs rather than all at one initial input.

**Can two boundary conditions fail to determine two constants uniquely?**

Yes. The resulting restrictions can be dependent or inconsistent.

**Why does any multiple of sine x satisfy zero endpoints at zero and pi?**

Sine vanishes at both endpoints, so those values do not determine its amplitude.

**What should you check after applying boundary conditions?**

Whether the equations for constants have a unique solution, many solutions, or no solution.

**Why might partial fractions be needed?**

To turn a rational expression into simple pieces with known inverse transform pairs.

**What must be aligned before comparing two series?**

Equal powers of the independent variable.

## Textbook orientation
Chapter 5, boundary-value models; Chapter 9 numerical boundary methods

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
