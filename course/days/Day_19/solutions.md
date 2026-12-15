# Day 19: Consolidation day: first-order repair and method selection

## Worked solutions

### D19-P01

Solve $y'+y=2$, $y(0)=1$.

**Answer:** $y=2-e^{-x}$.

1. $\mu=e^x$ gives $(e^xy)'=2e^x$.
2. $y=2+Ce^{-x}$ and $1=2+C$, so $C=-1$.

### D19-P02

Write the general solution of $y''-5y'+6y=0$.

**Answer:** $y=C_1e^{2x}+C_2e^{3x}$.

1. $r^2-5r+6=(r-2)(r-3)$.
2. Each distinct real root produces an exponential.

### D19-X01

Solve $y'=2x(y+1)$, $y(0)=0$.

**Answer:** $y=e^{x^2}-1$.

1. Separate to $dy/(y+1)=2x\,dx$.
2. $\ln|y+1|=x^2+C$, giving $y+1=Ke^{x^2}$.
3. The initial value gives $K=1$.

### D19-X02

Solve $y'-y=2$, $y(0)=0$.

**Answer:** $y=2e^x-2$.

1. Use $\mu=e^{-x}$: $(e^{-x}y)\prime=2e^{-x}$.
2. Integrate to $e^{-x}y=-2e^{-x}+C$.
3. $y=-2+Ce^x$ and $C=2$.

### D19-X03

Find the general solution of $y''-4y'+3y=0$.

**Answer:** $y=C_1e^x+C_2e^{3x}$.

1. $r^2-4r+3=(r-1)(r-3)$.
2. Use one exponential for each distinct real root.

### D19-X04

Choose a standard method for $y'+xy=x^2$ and justify it without solving.

**Answer:** Use a first-order linear integrating factor, with $\mu=e^{x^2/2}$.

1. The normalized equation has $p(x)=x$, $q(x)=x^2$.
2. $\mu=e^{\int xdx}=e^{x^2/2}$ makes the left side a product derivative.
