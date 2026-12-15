# Day 23: Taylor series and factorials

## Worked solutions

### D23-P01

Write the degree-3 Maclaurin polynomial for $e^x$.

**Answer:** $P_3(x)=1+x+x^2/2+x^3/6$.

1. The first four derivative values at zero are all $1$.
2. Divide by $0!,1!,2!,3!$ to obtain the coefficients.

### D23-P02

Write the degree-2 Maclaurin polynomial for $e^{2x}$.

**Answer:** $P_2(x)=1+2x+2x^2$.

1. Use $1+u+u^2/2$ with $u=2x$.
2. $(2x)^2/2=2x^2$.

### D23-X01

Write the degree-3 Maclaurin polynomial for $e^{-x}$.

**Answer:** $P_3(x)=1-x+x^2/2-x^3/6$.

1. Substitute $-x$ into the first four exponential-series terms.
2. Odd powers change sign; even powers do not.

### D23-X02

Use the degree-2 Maclaurin polynomial for $e^x$ to estimate $e^{0.1}$.

**Answer:** $e^{0.1}\approx1.105$.

1. $P_2(x)=1+x+x^2/2$.
2. $P_2(0.1)=1+0.1+0.01/2=1.105$.
3. This is a polynomial estimate, not an exact equality.

### D23-X03

Write the degree-3 Maclaurin polynomial for $e^{3x}$.

**Answer:** $P_3(x)=1+3x+\frac92x^2+\frac92x^3$.

1. Substitute $3x$ into $1+u+u^2/2+u^3/6$.
2. The squared coefficient is $9/2$; the cubic coefficient is $27/6=9/2$.

### D23-X04

Give the real interval where $\sum_{n=0}^{\infty}(2x)^n=1/(1-2x)$.

**Answer:** $-1/2<x<1/2$.

1. A geometric series requires the absolute value of its ratio to be less than one.
2. $|2x|<1$ gives $|x|<1/2$.
3. At either endpoint, the terms do not tend to zero.
