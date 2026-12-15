# Day 24: Preview: a series solution by matching coefficients

## Worked solutions

### D24-P01

Find the terms through $x^3$ for $y'=2y$, $y(0)=1$.

**Answer:** $y=1+2x+2x^2+\frac43x^3+\cdots$.

1. Matching powers gives $(n+1)a_{n+1}=2a_n$.
2. $a_0=1$, $a_1=2$, $a_2=2$, $a_3=4/3$.

### D24-P02

If $y=a_0+a_1x+a_2x^2+\cdots$ and $y'(0)=3$, what is $a_1$?

**Answer:** $a_1=3$.

1. $y'=a_1+2a_2x+\cdots$.
2. At zero all positive powers vanish, leaving $a_1=3$.

### D24-X01

Find the terms through $x^3$ in the power-series solution of $y'=3y$, $y(0)=2$.

**Answer:** $y=2+6x+9x^2+9x^3+\cdots$.

1. Matching coefficients gives $(n+1)a_{n+1}=3a_n$.
2. Start with $a_0=2$: $a_1=6$, $a_2=9$, $a_3=9$.

### D24-X02

If $y=a_0+a_1x+a_2x^2+\cdots$ and $y''(0)=8$, find $a_2$.

**Answer:** $a_2=4$.

1. Twice differentiating gives $y''(0)=2a_2$.
2. $2a_2=8$ implies $a_2=4$.

### D24-X03

Derive the coefficient recurrence for a power-series solution of $y'=xy$ about zero.

**Answer:** $a_1=0$ and $(n+1)a_{n+1}=a_{n-1}$ for $n\ge1$.

1. $y'=\sum_{n=0}^{\infty}(n+1)a_{n+1}x^n$.
2. $xy=\sum_{n=1}^{\infty}a_{n-1}x^n$.
3. Match the constant term separately, then match each $x^n$ for $n\ge1$.

### D24-X04

Find the terms through $x^3$ for $y''+y=0$, $y(0)=1$, $y'(0)=2$.

**Answer:** $y=1+2x-x^2/2-x^3/3+\cdots$.

1. $a_0=1$ and $a_1=2$ from the conditions.
2. The equation at zero gives $2a_2+a_0=0$, so $a_2=-1/2$.
3. The coefficient of $x$ gives $6a_3+a_1=0$, so $a_3=-1/3$.
