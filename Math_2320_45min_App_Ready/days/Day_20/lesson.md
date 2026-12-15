# Day 20: Repeated roots and complex roots

2027-01-02 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Write the correct two-function solution form for each quadratic root pattern.

## Explanation
The characteristic polynomial can produce two distinct real roots, one repeated real root, or a complex-conjugate pair. You already know the distinct-real case. The other two cases require different pairs of independent real solution functions.

With a repeated root r, writing two copies of the same exponential does not produce two independent solutions. The constants would combine into one. A second independent solution is x times that exponential, so the general form is a linear expression in x multiplied by e to the r x.

With roots alpha plus or minus beta i, the real solution form is e to the alpha x multiplying a combination of cosine beta x and sine beta x. The real part alpha controls exponential growth or decay. The imaginary frequency beta controls the oscillation. A zero real part produces an undamped sine-cosine combination in the simple constant-coefficient model.

This connects directly to oscillations from physics. A restoring-force equation can produce sine and cosine because their second derivatives are negative multiples of the original functions. Damping introduces an exponential envelope in the oscillatory case. Do not interpret every negative real root as an oscillation; real roots alone produce exponential terms without the sine-cosine factor.

At the desk, classify the roots first and choose the matching template. Do not force the distinct-real template onto a repeated-root equation. Today's questions ask only for general solutions so that the limited written block can focus on this structural choice.

## Key formulas
$$
\text{Repeated }r:\quad y=(C_1+C_2x)e^{rx}
$$

$$
r=\alpha\pm\beta i:\quad y=e^{\alpha x}[C_1\cos(\beta x)+C_2\sin(\beta x)]
$$

## Worked example
Find the general solution of $y''+2y'+5y=0$.

1. The characteristic equation is $r^2+2r+5=0$.
2. The roots are $-1\pm2i$.
3. $y=e^{-x}[C_1\cos(2x)+C_2\sin(2x)]$.

## Avoid this error
The oscillation argument is the imaginary magnitude times x, not the coefficient of y itself.

## Oral retrieval
**Why does a repeated root need an x multiplier?**

Two identical exponentials are dependent and their constants merge. Multiplying one by x supplies a second independent solution.

**What does the real part of a complex root control?**

The exponential envelope: growth, decay, or neither.

**What does the imaginary magnitude control?**

The frequency in the sine and cosine arguments.

**Does a negative real root by itself imply oscillation?**

No. Oscillation in these templates comes from the complex-conjugate pair.

**What is today's priority if Checkpoint 2 was weak?**

Repair the missed separable or linear initial-value problem within the existing desk block.

**Which point supplies the slope for a forward Euler step?**

The current point, using both the current x and the current approximate y.

## Textbook orientation
Chapter 4, constant-coefficient homogeneous equations

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
