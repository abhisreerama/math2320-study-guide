# Day 28: Final readiness check and the first week of class

## Worked solutions

### D28-P01

Differentiate $e^{-2t}$.

**Answer:** $-2e^{-2t}$.

1. The exponent derivative is $-2$.
2. Multiply it by the unchanged exponential.

### D28-P02

Solve $y'=2ty$, $y(0)=3$.

**Answer:** $y=3e^{t^2}$.

1. $dy/y=2t\,dt$ gives $\ln|y|=t^2+C_1$.
2. $y=Ce^{t^2}$; the initial value gives $C=3$.

### D28-P03

Solve $y'+2y=6$, $y(0)=0$.

**Answer:** $y=3-3e^{-2t}$.

1. $\mu=e^{2t}$, so $(e^{2t}y)'=6e^{2t}$.
2. $y=3+Ce^{-2t}$ and the initial value gives $C=-3$.

### D28-P04

Solve $y''+4y=0$, $y(0)=1$, $y'(0)=0$.

**Answer:** $y=\cos(2t)$.

1. $y=C_1\cos(2t)+C_2\sin(2t)$.
2. $C_1=1$ and $2C_2=0$, so $C_2=0$.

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
