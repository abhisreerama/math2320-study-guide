# Day 01: Exponential derivatives: repair the first gap

## Worked solutions

### D01-P01

Differentiate $y=e^{4x}$.

**Answer:** $y'=4e^{4x}$.

1. $g(x)=4x$, so $g'(x)=4$.
2. $y'=g'(x)e^{g(x)}=4e^{4x}$.

### D01-P02

Differentiate $y=5e^{-2x}$.

**Answer:** $y'=-10e^{-2x}$.

1. The original multiplier $5$ stays.
2. The exponent has derivative $-2$, so $y'=5(-2)e^{-2x}$.

### D01-X01

Differentiate $y=e^{6x}$.

**Answer:** $y'=6e^{6x}$.

1. The exponent is $6x$, with derivative $6$.
2. Keep the exponential and multiply by $6$.

### D01-X02

Differentiate $y=-4e^{-x/2}$.

**Answer:** $y'=2e^{-x/2}$.

1. The outside multiplier is $-4$ and the inner derivative is $-1/2$.
2. $y'=(-4)(-1/2)e^{-x/2}=2e^{-x/2}$.

### D01-X03

Differentiate $y=2e^{3x+1}$.

**Answer:** $y'=6e^{3x+1}$.

1. The derivative of $3x+1$ is $3$.
2. The constant $1$ remains in the exponent; it does not add another multiplier.
3. $y'=2(3)e^{3x+1}$.

### D01-X04

A student writes $(e^{2x})'=2x e^{2x-1}$. Correct the derivative and identify the mistaken rule.

**Answer:** $(e^{2x})'=2e^{2x}$. The student incorrectly used the power rule for a variable in the exponent.

1. For $e^{g(x)}$, the exponential remains unchanged.
2. Multiply by $g'(x)=2$; do not lower the exponent by one.
