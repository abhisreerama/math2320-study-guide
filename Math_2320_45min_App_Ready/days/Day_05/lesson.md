# Day 05: Substitution with exponentials and initial values

2026-12-18 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Reverse the exponential chain rule and determine an integration constant.

## Explanation
The same substitution idea applies when the outside function is exponential rather than logarithmic. An exponential whose exponent is x squared often suggests choosing that exponent as the new variable. If the rest of the integrand contains two x times dx, the chain-rule match is exact. Once the replacement is made, the integral of e to the u is e to the u plus a constant.

Linear exponents have a useful shortcut. To integrate e to the k x for nonzero constant k, divide by k. Differentiation multiplies by k, so integration must undo that multiplication. A negative k therefore gives a negative coefficient in the antiderivative. That does not mean the original exponential is negative.

An initial-value problem adds information that selects one member from the antiderivative family. First integrate. Then plug the specified input and output into the resulting formula and solve for the constant. Do not set the constant equal to the initial value automatically. That is true only when the rest of the formula vanishes at the initial input.

You already solved a power-rule initial-value problem in the diagnostic. Today extends that same reasoning to exponentials. The structure is unchanged: rate, family of functions, starting condition, particular function. Verification still has two parts. Its derivative must satisfy the rate equation, and its value at the specified input must match the given starting value.

A definite integral accumulates change between two inputs; an indefinite integral describes a family. In an initial-value solution you can alternatively write starting value plus an integral from the starting input to the current input. That form will return when you learn Picard iteration.

## Key formulas
$$
\int e^{kx}\,dx=\frac{1}{k}e^{kx}+C\quad(k\ne0)
$$

$$
\int g'(x)e^{g(x)}\,dx=e^{g(x)}+C
$$

$$
y(x)=y(x_0)+\int_{x_0}^{x}y'(t)\,dt
$$

## Worked example
Solve $y'=2e^{2x}$, $y(0)=3$.

1. Integrate: $y=e^{2x}+C$.
2. Apply the initial value: $3=e^0+C=1+C$, so $C=2$.
3. The solution is $y=e^{2x}+2$.

## Avoid this error
For an exponential, e to the zero is one. Do not treat it as zero when finding C.

## Oral retrieval
**Why divide by k when integrating e to the k x?**

Differentiation would multiply by k. The antiderivative must compensate with one over k.

**Is the integration constant always the initial value?**

No. Substitute the initial input into the whole antiderivative first, then solve for the constant.

**What does a definite integral of a rate represent?**

The net change over the interval, rather than the total value including the initial amount.

**Why can choosing an exponent as u help?**

Its derivative may already appear as a factor, converting the integrand into a simple exponential in u.

**What does du replace?**

The derivative of the chosen inner expression multiplied by dx. It replaces a differential expression, not just a letter.

**What is the logarithm chain-rule pattern?**

The derivative of the inside divided by the inside, wherever the input is valid and nonzero.

## Textbook orientation
Calculus bridge; prepares Chapters 1-2

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
