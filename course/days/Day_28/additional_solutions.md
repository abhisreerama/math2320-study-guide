# Day 28: Final readiness check and the first week of class

## Worked solutions

### D28-X01

Differentiate $y=3e^{-t^2}$.

**Answer:** $y'=-6te^{-t^2}$.

1. The outside factor is $3$ and the inner derivative is $-2t$.
2. Multiply them and keep the exponential.

### D28-X02

Solve $y'=ty$, $y(0)=4$.

**Answer:** $y=4e^{t^2/2}$.

1. $dy/y=t\,dt$.
2. Integrate and exponentiate to $y=Ce^{t^2/2}$.
3. The initial value sets $C=4$.

### D28-X03

Solve $y'+3y=9$, $y(0)=1$ with independent variable $t$.

**Answer:** $y=3-2e^{-3t}$.

1. Use $\mu=e^{3t}$ and integrate $(e^{3t}y)\prime=9e^{3t}$.
2. $y=3+Ce^{-3t}$.
3. $1=3+C$ gives $C=-2$.

### D28-X04

Solve $y''+9y=0$, $y(0)=2$, $y'(0)=-3$ with independent variable $t$.

**Answer:** $y=2\cos(3t)-\sin(3t)$.

1. The general solution is $A\cos(3t)+B\sin(3t)$.
2. $A=2$ and $3B=-3$, so $B=-1$.
