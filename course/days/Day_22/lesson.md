# Day 22: Preview: forcing and a particular solution

2027-01-04 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Distinguish the homogeneous solution from a particular solution and recognize a repeated trial.

## Reference

A homogeneous linear equation has zero on its right side. A nonhomogeneous equation has a specified forcing term. Its general solution is the sum of a homogeneous solution and one particular solution that accounts for the forcing. The arbitrary constants belong to the homogeneous part.

For a constant forcing in a simple equation, try a constant particular solution. Its derivatives vanish, so substituting it often turns the problem into one algebraic equation. For polynomial, exponential, or sinusoidal forcing with constant coefficients, the method of undetermined coefficients chooses a trial of the same general type and determines its coefficients by substitution.

A trial that already belongs to the homogeneous solution cannot produce the required nonzero forcing. In that case multiply the trial by enough powers of the independent variable to remove the overlap. This is the algebraic signal behind resonant trial adjustments. The full catalog of cases is not required for this preview.

For y double prime plus y equal to two, the homogeneous solution combines cosine and sine, and a constant particular solution of two works. The general solution is the sine-cosine combination plus two. For forcing proportional to sine in that same equation, an unmodified sine-cosine trial overlaps the homogeneous solution and must be adjusted.

Do not memorize a particular solution without checking it. Substitute only the candidate particular solution into the nonhomogeneous equation to see whether it produces the forcing. If a first-order skill is still unresolved, this is the first preview slot to exchange for repair.

## Formulas

$$y=y_h+y_p$$

$$y''+y=2:\quad y_p=2$$

## Worked example

Find the general solution of $y''+y=2$.

1. The homogeneous equation gives $y_h=C_1\cos x+C_2\sin x$.
2. Try $y_p=A$. Substitution gives $A=2$.
3. $y=C_1\cos x+C_2\sin x+2$.

## Avoid

A particular solution alone is not the full general solution.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
