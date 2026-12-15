# Day 02: Chain rule for logarithms and nested functions

## Worked solutions

### D02-P01

Differentiate $y=e^{x^2}$.

**Answer:** $y'=2xe^{x^2}$.

1. Inside: $x^2$; inside derivative: $2x$.
2. Multiply the unchanged exponential by $2x$.

### D02-P02

Differentiate $y=\ln(x^2+9)$.

**Answer:** $y'=2x/(x^2+9)$.

1. Use $g'/g$ with $g=x^2+9$.
2. $g'=2x$, and $x^2+9>0$ for all real $x$.

### D02-X01

Differentiate $y=e^{3x^2}$.

**Answer:** $y'=6xe^{3x^2}$.

1. $g(x)=3x^2$, so $g'(x)=6x$.
2. Multiply the unchanged exponential by $6x$.

### D02-X02

Differentiate $y=\ln(5x+2)$ on its real domain.

**Answer:** $y'=5/(5x+2)$ for $x>-2/5$.

1. For a real logarithm, $5x+2>0$.
2. Use the inside derivative divided by the inside: $5/(5x+2)$.

### D02-X03

Differentiate $y=(2x-1)^4$.

**Answer:** $y'=8(2x-1)^3$.

1. Differentiate the outside fourth power: $4(2x-1)^3$.
2. Multiply by the inner derivative $2$.

### D02-X04

Differentiate $y=\ln(1+e^{2x})$.

**Answer:** $y'=2e^{2x}/(1+e^{2x})$.

1. Use $g'/g$ with $g=1+e^{2x}$.
2. The inner derivative is $2e^{2x}$.
3. The logarithm input is positive for every real $x$.
