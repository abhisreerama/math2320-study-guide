# Day 02: Chain rule for logarithms and nested functions

2026-12-15 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Recognize an outside and an inside function, including logarithms.

## Explanation
A composition means that one operation is performed inside another. In the logarithm of x squared plus one, the inside is x squared plus one and the outside is the natural logarithm. The chain rule differentiates the outside with respect to its input and then multiplies by the derivative of the inside. Naming the pieces is often more important than doing the arithmetic.

For the natural logarithm of a positive input, the outside derivative is one divided by that input. With a changing input, the whole derivative is the derivative of the inside divided by the inside. The same formula holds for the logarithm of the absolute value of a nonzero differentiable input, on an interval where it does not vanish. The absolute value is a domain safeguard, not decoration.

For an exponential with a nonlinear exponent, the inside derivative need not be a constant. In e to the x squared, the new multiplier is two x. Keeping only the exponential would ignore the changing speed of its exponent. The same chain rule also applies to a power of a whole expression, such as the square of three x plus one.

Do not confuse a composition with a product. An exponential of x squared is a composition; x times an exponential is a product. Tomorrow you will handle products explicitly. Today build the habit of asking what operation is being done last. That last operation is the outside function.

The logarithm derivative will become an integration recognition pattern in two days. A numerator that is the derivative of the denominator is a signal that the antiderivative may be a logarithm. Today derive that pattern rather than memorize an isolated trick.

## Key formulas
$$
\frac{d}{dx}\ln|g(x)|=\frac{g'(x)}{g(x)}\quad(g(x)\ne0)
$$

$$
\frac{d}{dx}[g(x)]^n=n[g(x)]^{n-1}g'(x)
$$

## Worked example
Differentiate $y=\ln(x^2+1)$.

1. The input is $u=x^2+1$ and $u'=2x$.
2. The outside derivative is $1/u$.
3. $y'=(1/u)u'=2x/(x^2+1)$. The input is positive for every real $x$.

## Avoid this error
Keeping the outside derivative but forgetting the inside derivative changes the answer.

## Oral retrieval
**How can you identify the outside operation?**

Ask what operation is performed last. The logarithm of an expression has logarithm as its outside operation.

**What is the logarithm chain-rule pattern?**

The derivative of the inside divided by the inside, wherever the input is valid and nonzero.

**Why does e to the x squared need a factor of two x?**

Because the exponent changes at rate two x. The chain rule must include that rate.

**Is x times e to the x a composition or a product at the outermost level?**

It is a product. Each factor depends on x, so the next lesson adds the product rule.

**When the variable is in the exponent, do you use the ordinary power rule?**

No. For an exponential with base e, keep the exponential and multiply by the derivative of the exponent.

## Textbook orientation
Calculus bridge; prepares Chapters 1-2

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
