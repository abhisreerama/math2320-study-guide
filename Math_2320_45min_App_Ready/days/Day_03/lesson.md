# Day 03: Products, trigonometry, and second derivatives

2026-12-16 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Differentiate a product and take a second derivative without losing chain-rule factors.

## Explanation
When two changing factors are multiplied, both can contribute to the change. The product rule captures both contributions: derivative of the first times the second, plus the first times derivative of the second. Multiplying the two derivatives is not the product rule. A constant factor is simpler because its own derivative is zero.

For a quotient, a dependable alternative to memorizing another pattern is to rewrite the denominator as a negative power and use the product and chain rules. The quotient formula is included for reference, but today's written work concentrates on products and trigonometric functions because they return in second-order equations.

For angles measured in radians, sine differentiates to cosine and cosine differentiates to negative sine. If the argument is three times t, each differentiation introduces a factor of three. Taking two derivatives means applying the rules twice, not putting a second prime on the first answer. The sign change after two derivatives is why sine and cosine fit many oscillation equations.

Connect this to your physics work: position, velocity, and acceleration are successive derivatives. A sinusoidal position has an acceleration pointing toward the equilibrium position. The negative sign is not a bookkeeping detail; it is the mathematical signature of that restoring tendency in the simple oscillator model.

At the desk, leave intermediate lines visible. It is easier to find a missing factor in two short derivative steps than in one compressed expression. Exact trig integrals and more elaborate identities are not a separate assignment today; the goal is a small dependable toolkit.

## Key formulas
$$
(uv)'=u' v+uv'
$$

$$
\left(\frac{u}{v}\right)'=\frac{u' v-uv'}{v^2}
$$

$$
(\sin kt)'=k\cos kt,\qquad(\cos kt)'=-k\sin kt
$$

## Worked example
Differentiate $y=xe^{2x}$.

1. Let $u=x$, $v=e^{2x}$. Then $u'=1$ and $v'=2e^{2x}$.
2. $y'=1\cdot e^{2x}+x\cdot2e^{2x}$.
3. $y'=e^{2x}(1+2x)$.

## Avoid this error
Do not multiply derivatives of factors, and do not apply the inner multiplier only once when differentiating twice.

## Oral retrieval
**Why are there two terms in the product rule?**

Either factor can change while the other contributes its current value. Both contributions must be included.

**What extra factor comes from differentiating sine of a constant times t?**

The constant multiplying t inside the sine. That is the chain rule.

**What does a second derivative require?**

Differentiate the first derivative again, including every coefficient and every inner derivative.

**What does the second derivative represent when the original function is position?**

Acceleration. The first derivative is velocity.

**What is the logarithm chain-rule pattern?**

The derivative of the inside divided by the inside, wherever the input is valid and nonzero.

## Textbook orientation
Calculus bridge; prepares Chapter 4

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
