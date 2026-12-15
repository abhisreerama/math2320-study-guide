# Day 22: Preview: forcing and a particular solution

2027-01-04 | Preview | 45 minutes: 30 commute + 15 desk

## Objective
Distinguish the homogeneous solution from a particular solution and recognize a repeated trial.

## Explanation
A homogeneous linear equation has zero on its right side. A nonhomogeneous equation has a specified forcing term. Its general solution is the sum of a homogeneous solution and one particular solution that accounts for the forcing. The arbitrary constants belong to the homogeneous part.

For a constant forcing in a simple equation, try a constant particular solution. Its derivatives vanish, so substituting it often turns the problem into one algebraic equation. For polynomial, exponential, or sinusoidal forcing with constant coefficients, the method of undetermined coefficients chooses a trial of the same general type and determines its coefficients by substitution.

A trial that already belongs to the homogeneous solution cannot produce the required nonzero forcing. In that case multiply the trial by enough powers of the independent variable to remove the overlap. This is the algebraic signal behind resonant trial adjustments. The full catalog of cases is not required for this preview.

For y double prime plus y equal to two, the homogeneous solution combines cosine and sine, and a constant particular solution of two works. The general solution is the sine-cosine combination plus two. For forcing proportional to sine in that same equation, an unmodified sine-cosine trial overlaps the homogeneous solution and must be adjusted.

Do not memorize a particular solution without checking it. Substitute only the candidate particular solution into the nonhomogeneous equation to see whether it produces the forcing. If a first-order skill is still unresolved, this is the first preview slot to exchange for repair.

## Key formulas
$$
y=y_h+y_p
$$

$$
y''+y=2:\quad y_p=2
$$

## Worked example
Find the general solution of $y''+y=2$.

1. The homogeneous equation gives $y_h=C_1\cos x+C_2\sin x$.
2. Try $y_p=A$. Substitution gives $A=2$.
3. $y=C_1\cos x+C_2\sin x+2$.

## Avoid this error
A particular solution alone is not the full general solution.

## Oral retrieval
**What are the two pieces of a nonhomogeneous linear solution?**

A homogeneous solution and one particular solution for the forcing.

**Where do the arbitrary constants belong?**

In the homogeneous part of the general solution.

**What is a reasonable first trial for constant forcing here?**

A constant particular solution, provided it does not overlap the homogeneous solution in a way that prevents it from working.

**What happens when a trial overlaps a homogeneous solution?**

It is annihilated by the homogeneous operator. Multiply by an appropriate power of x before solving for coefficients.

**Which coefficient equals the initial position in a pure sine-cosine solution centered at zero?**

The cosine coefficient, because cosine of zero is one and sine of zero is zero.

**What is today's priority if Checkpoint 2 was weak?**

Repair the missed separable or linear initial-value problem within the existing desk block.

## Textbook orientation
Chapter 4, nonhomogeneous equations

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
