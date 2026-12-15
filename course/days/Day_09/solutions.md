# Day 09: Partial fractions and algebraic restrictions

## Worked solutions

### D09-P01

Decompose $1/[(x+1)(x+2)]$.

**Answer:** $1/(x+1)-1/(x+2)$.

1. $1=A(x+2)+B(x+1)$.
2. $x=-1$ gives $A=1$; $x=-2$ gives $B=-1$.

### D09-P02

Evaluate $\int 1/[x(x+2)]\,dx$.

**Answer:** $\frac12\ln|x|-\frac12\ln|x+2|+C$.

1. $1=A(x+2)+Bx$ gives $A=1/2$, $B=-1/2$.
2. Integrate the two reciprocal terms.
3. Use an interval not containing $x=0$ or $x=-2$.

### D09-X01

Decompose $3/[x(x+3)]$ into partial fractions.

**Answer:** $1/x-1/(x+3)$ for $x\ne0,-3$.

1. Write $3=A(x+3)+Bx$.
2. $x=0$ gives $A=1$; $x=-3$ gives $B=-1$.
3. Recombine to check the numerator is $3$.

### D09-X02

Evaluate $\int 1/[(x-1)(x+1)]\,dx$.

**Answer:** $\frac12\ln|x-1|-\frac12\ln|x+1|+C$, on an interval avoiding $-1$ and $1$.

1. $1=A(x+1)+B(x-1)$ gives $A=1/2$, $B=-1/2$.
2. Integrate the reciprocal terms separately.

### D09-X03

Decompose $(2x+5)/[(x+1)(x+2)]$.

**Answer:** $3/(x+1)-1/(x+2)$ for $x\ne-1,-2$.

1. $2x+5=A(x+2)+B(x+1)$.
2. At $x=-1$, $3=A$; at $x=-2$, $1=-B$.

### D09-X04

Evaluate $\int x/(x+1)\,dx$.

**Answer:** $x-\ln|x+1|+C$ for an interval avoiding $-1$.

1. Divide first: $x/(x+1)=1-1/(x+1)$.
2. Integrate the constant and reciprocal terms.
