# Day 21: Second-order initial values and oscillations

2027-01-03 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Apply position and derivative conditions to a sine-cosine solution.

## Explanation
The general second-order solution is only the starting point for an initial-value problem. Write the solution form, differentiate it carefully, and then apply the value and derivative conditions. The derivative condition usually contains factors from the chain rule, so it cannot be read directly from the coefficients in the original solution.

For y double prime plus four y equal to zero, the general solution is a cosine and sine combination with argument two t. At t equal to zero, cosine is one and sine is zero. The initial position therefore identifies the cosine coefficient. After differentiating, the initial velocity identifies twice the sine coefficient, not the sine coefficient itself.

In a mass-spring interpretation, the equation says acceleration is proportional to the negative of displacement. If the mass is displaced and released with zero initial velocity, the cosine term naturally describes that starting state. A nonzero initial velocity adds a sine contribution. You need not memorize a separate physics formula when the general solution and initial conditions already determine the motion.

For a damped oscillation, an exponential factor multiplies the sine-cosine part, and the product rule becomes necessary when applying a derivative condition. That more elaborate calculation is not today's required desk task. The useful preview is recognizing which derivative rules would be needed.

Always finish with a quick check. Does the value at zero match? Does the first derivative at zero match? Does the second derivative cancel the restoring term? Because the examples are short, these checks fit inside the final three minutes rather than becoming another assignment.

## Key formulas
$$
y''+\omega^2y=0\ \Longrightarrow\ y=C_1\cos(\omega t)+C_2\sin(\omega t)
$$

$$
y(0)=A,\ y'(0)=V\ \Longrightarrow\ C_1=A,\ C_2=V/\omega\quad(\omega>0)
$$

## Worked example
Solve $y''+4y=0$, $y(0)=1$, $y'(0)=6$.

1. $y=C_1\cos(2t)+C_2\sin(2t)$.
2. $y'=-2C_1\sin(2t)+2C_2\cos(2t)$.
3. $C_1=1$ and $2C_2=6$, so $y=\cos(2t)+3\sin(2t)$.

## Avoid this error
Do not assign the initial velocity directly to the sine coefficient without its frequency factor.

## Oral retrieval
**Which coefficient equals the initial position in a pure sine-cosine solution centered at zero?**

The cosine coefficient, because cosine of zero is one and sine of zero is zero.

**Why is the sine coefficient not generally equal to the initial velocity?**

Differentiating the sine brings down its frequency factor.

**What derivative rule is needed when an exponential envelope multiplies an oscillation?**

The product rule, together with the chain rule for the exponential and trig arguments.

**What sign in a restoring-force equation is physically important?**

The acceleration is opposite to displacement in the simple undamped oscillator.

**What does the real part of a complex root control?**

The exponential envelope: growth, decay, or neither.

**What does each distinct real characteristic root produce?**

An exponential solution with that root in the exponent.

## Textbook orientation
Chapters 4-5, second-order IVPs and models

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
