# Day 03: Products, trigonometry, and second derivatives

2026-12-16 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Differentiate a product and take a second derivative without losing chain-rule factors.

## Reference

When two changing factors are multiplied, both can contribute to the change. The product rule captures both contributions: derivative of the first times the second, plus the first times derivative of the second. Multiplying the two derivatives is not the product rule. A constant factor is simpler because its own derivative is zero.

For a quotient, a dependable alternative to memorizing another pattern is to rewrite the denominator as a negative power and use the product and chain rules. The quotient formula is included for reference, but today's written work concentrates on products and trigonometric functions because they return in second-order equations.

For angles measured in radians, sine differentiates to cosine and cosine differentiates to negative sine. If the argument is three times t, each differentiation introduces a factor of three. Taking two derivatives means applying the rules twice, not putting a second prime on the first answer. The sign change after two derivatives is why sine and cosine fit many oscillation equations.

Connect this to your physics work: position, velocity, and acceleration are successive derivatives. A sinusoidal position has an acceleration pointing toward the equilibrium position. The negative sign is not a bookkeeping detail; it is the mathematical signature of that restoring tendency in the simple oscillator model.

At the desk, leave intermediate lines visible. It is easier to find a missing factor in two short derivative steps than in one compressed expression. Exact trig integrals and more elaborate identities are not a separate assignment today; the goal is a small dependable toolkit.

## Formulas

$$(uv)'=u' v+uv'$$

$$\left(\frac{u}{v}\right)'=\frac{u' v-uv'}{v^2}$$

$$(\sin kt)'=k\cos kt,\qquad(\cos kt)'=-k\sin kt$$

## Worked example

Differentiate $y=xe^{2x}$.

1. Let $u=x$, $v=e^{2x}$. Then $u'=1$ and $v'=2e^{2x}$.
2. $y'=1\cdot e^{2x}+x\cdot2e^{2x}$.
3. $y'=e^{2x}(1+2x)$.

## Avoid

Do not multiply derivatives of factors, and do not apply the inner multiplier only once when differentiating twice.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx
