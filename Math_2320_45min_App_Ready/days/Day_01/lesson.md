# Day 01: Exponential derivatives: repair the first gap

2026-12-14 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Differentiate exponentials with a linear exponent, and explain the extra multiplier.

## Explanation
You already differentiated powers correctly. The new distinction is where the variable sits. In x cubed, the variable is the base and the power rule applies. In an exponential with base e, the variable sits in the exponent. The derivative of e to the x is the same exponential. These are different rules, not two versions of the power rule.

The chain rule accounts for an inner expression that changes as x changes. With e to the two x, the outer exponential stays in place and the derivative of the inner expression supplies a factor of two. Think of two connected rates: how the outside changes with the inside, then how the inside changes with x. Multiply those rates. Do not bring the exponent down as if this were a power of x.

A constant multiplying the entire function stays outside the derivative. Thus three times an exponential still has a factor of three after differentiation. A negative coefficient in the exponent contributes a negative derivative, which corresponds to decay for a positive exponential. The function remains positive even though its rate of change can be negative.

This is the first link to differential equations. A function of the form C times e to the k x has derivative k times the function. That makes it a natural candidate for a rate law saying the rate is proportional to the current amount. You do not have to solve that equation today. Focus on recognizing why an exponential fits it.

At the desk, write the exponent on a separate line and differentiate it before differentiating the whole function. Your diagnostic is complete; do not spend this session retaking it.

## Key formulas
$$
\frac{d}{dx}e^{g(x)}=g'(x)e^{g(x)}
$$

$$
\frac{d}{dx}\left(Ce^{kx}\right)=Ck e^{kx}
$$

## Worked example
Differentiate $y=3e^{-2x}$.

1. The inner function is $g(x)=-2x$, so $g'(x)=-2$.
2. Keep the outer factor $3$ and the exponential: $y'=3(-2)e^{-2x}$.
3. Therefore $y'=-6e^{-2x}$.

## Avoid this error
Do not lower an exponential exponent by one. That is the power rule, not the exponential rule.

## Oral retrieval
**When the variable is in the exponent, do you use the ordinary power rule?**

No. For an exponential with base e, keep the exponential and multiply by the derivative of the exponent.

**What stays unchanged when you differentiate e to a changing exponent?**

The exponential expression itself stays in place. The derivative of the exponent becomes an additional factor.

**Can a positive function have a negative derivative?**

Yes. Its value is positive while it is decreasing. A positive decaying exponential is an example.

**What rate law does C times e to the k x naturally satisfy?**

Its derivative is k times itself. The constant C sets the starting scale; k controls the proportional rate.

**What did your diagnostic already establish?**

You correctly factored the quadratic, simplified the logarithm, differentiated a power, integrated a polynomial, and applied an initial condition. Those are maintained rather than retaught from scratch.

## Textbook orientation
Calculus bridge; prepares Chapters 1-2

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx

Original preparation material; not reproduced textbook exercises.
