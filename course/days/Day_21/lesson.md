# Day 21: Second-order initial values and oscillations

2027-01-03 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Apply position and derivative conditions to a sine-cosine solution.

## Reference

The general second-order solution is only the starting point for an initial-value problem. Write the solution form, differentiate it carefully, and then apply the value and derivative conditions. The derivative condition usually contains factors from the chain rule, so it cannot be read directly from the coefficients in the original solution.

For y double prime plus four y equal to zero, the general solution is a cosine and sine combination with argument two t. At t equal to zero, cosine is one and sine is zero. The initial position therefore identifies the cosine coefficient. After differentiating, the initial velocity identifies twice the sine coefficient, not the sine coefficient itself.

In a mass-spring interpretation, the equation says acceleration is proportional to the negative of displacement. If the mass is displaced and released with zero initial velocity, the cosine term naturally describes that starting state. A nonzero initial velocity adds a sine contribution. You need not memorize a separate physics formula when the general solution and initial conditions already determine the motion.

For a damped oscillation, an exponential factor multiplies the sine-cosine part, and the product rule becomes necessary when applying a derivative condition. That more elaborate calculation is not today's required desk task. The useful preview is recognizing which derivative rules would be needed.

Always finish with a quick check. Does the value at zero match? Does the first derivative at zero match? Does the second derivative cancel the restoring term? Because the examples are short, these checks fit inside the final three minutes rather than becoming another assignment.

## Formulas

$$y''+\omega^2y=0\ \Longrightarrow\ y=C_1\cos(\omega t)+C_2\sin(\omega t)$$

$$y(0)=A,\ y'(0)=V\ \Longrightarrow\ C_1=A,\ C_2=V/\omega\quad(\omega>0)$$

## Worked example

Solve $y''+4y=0$, $y(0)=1$, $y'(0)=6$.

1. $y=C_1\cos(2t)+C_2\sin(2t)$.
2. $y'=-2C_1\sin(2t)+2C_2\cos(2t)$.
3. $C_1=1$ and $2C_2=6$, so $y=\cos(2t)+3\sin(2t)$.

## Avoid

Do not assign the initial velocity directly to the sine coefficient without its frequency factor.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
