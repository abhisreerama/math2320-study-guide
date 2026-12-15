# Day 20: Repeated roots and complex roots

2027-01-02 | approximately 4 minutes listening + 41 minutes desk work | 45-minute cap

## Goal

Write the correct two-function solution form for each quadratic root pattern.

## Reference

The characteristic polynomial can produce two distinct real roots, one repeated real root, or a complex-conjugate pair. You already know the distinct-real case. The other two cases require different pairs of independent real solution functions.

With a repeated root r, writing two copies of the same exponential does not produce two independent solutions. The constants would combine into one. A second independent solution is x times that exponential, so the general form is a linear expression in x multiplied by e to the r x.

With roots alpha plus or minus beta i, the real solution form is e to the alpha x multiplying a combination of cosine beta x and sine beta x. The real part alpha controls exponential growth or decay. The imaginary frequency beta controls the oscillation. A zero real part produces an undamped sine-cosine combination in the simple constant-coefficient model.

This connects directly to oscillations from physics. A restoring-force equation can produce sine and cosine because their second derivatives are negative multiples of the original functions. Damping introduces an exponential envelope in the oscillatory case. Do not interpret every negative real root as an oscillation; real roots alone produce exponential terms without the sine-cosine factor.

At the desk, classify the roots first and choose the matching template. Do not force the distinct-real template onto a repeated-root equation. Today's questions ask only for general solutions so that the limited written block can focus on this structural choice.

## Formulas

$$\text{Repeated }r:\quad y=(C_1+C_2x)e^{rx}$$

$$r=\alpha\pm\beta i:\quad y=e^{\alpha x}[C_1\cos(\beta x)+C_2\sin(\beta x)]$$

## Worked example

Find the general solution of $y''+2y'+5y=0$.

1. The characteristic equation is $r^2+2r+5=0$.
2. The roots are $-1\pm2i$.
3. $y=e^{-x}[C_1\cos(2x)+C_2\sin(2x)]$.

## Avoid

The oscillation argument is the imaginary magnitude times x, not the coefficient of y itself.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 6 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/DE/DE.aspx
