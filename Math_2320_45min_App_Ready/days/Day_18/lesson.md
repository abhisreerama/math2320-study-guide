# Day 18: Second-order equations and characteristic roots

2026-12-31 | Head start | 45 minutes: 30 commute + 15 desk

## Objective
Turn a constant-coefficient second-order equation into a quadratic and use two initial conditions.

## Explanation
A second-order linear homogeneous equation with constant coefficients can often be solved by trying an exponential. Differentiating e to the r x multiplies it by r; differentiating again multiplies it by r squared. Substituting the trial function lets the nonzero exponential factor out, leaving a polynomial equation in r called the characteristic equation.

For two distinct real roots, each root gives an exponential solution. A linear combination of those two independent solutions forms the general solution on the interval of interest. A second-order equation normally requires two independent conditions to determine the two constants. Initial position and initial velocity are a familiar physical example.

Your diagnostic factoring skill is directly useful here. The quadratic with roots two and three corresponds to exponentials e to the two x and e to the three x. The new work is not factoring; it is translating roots into functions and using conditions on both y and y prime.

When a quadratic has a negative discriminant, its roots are complex. The symbol i satisfies i squared equals negative one. For example, r squared plus four equals zero gives roots plus and minus two i. These will lead to real sine and cosine solutions in the next dedicated second-order lesson; no complex arithmetic beyond this recognition is required today.

Keep the method's assumptions clear. This characteristic-polynomial shortcut is for the constant-coefficient homogeneous equations covered here. It does not apply unchanged to an arbitrary variable-coefficient equation. Before constructing the quadratic, inspect the form of the original equation.

## Key formulas
$$
ay''+by'+cy=0\ \Longrightarrow\ ar^2+br+c=0
$$

$$
r_1\ne r_2\in\mathbb R:\quad y=C_1e^{r_1x}+C_2e^{r_2x}
$$

## Worked example
Solve $y''-3y'+2y=0$, $y(0)=3$, $y'(0)=4$.

1. $r^2-3r+2=(r-1)(r-2)=0$, so $y=C_1e^x+C_2e^{2x}$.
2. $C_1+C_2=3$ and $C_1+2C_2=4$.
3. $C_2=1$, $C_1=2$, hence $y=2e^x+e^{2x}$.

## Avoid this error
Do not use the condition on y prime directly in the formula for y; differentiate first.

## Oral retrieval
**Why try an exponential in a constant-coefficient equation?**

Its derivatives remain multiples of the same exponential, so substitution reduces the problem to algebra.

**What does each distinct real characteristic root produce?**

An exponential solution with that root in the exponent.

**Why are two conditions needed in the second-order case?**

The general solution contains two independent constants.

**What does i squared equal?**

Negative one. Complex roots with conjugate imaginary parts will produce a real sine-cosine basis.

**Which point supplies the slope for a forward Euler step?**

The current point, using both the current x and the current approximate y.

**Can an equation be both separable and linear?**

Yes. The categories can overlap; choose a method that is efficient and reliable.

## Textbook orientation
Chapter 4, constant-coefficient homogeneous equations

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
