# Day 14: Linear equations: normalize first, then solve

## Worked solutions

### D14-P01

Solve $2y'+4y=8$, $y(0)=1$.

**Answer:** $y=2-e^{-2x}$.

1. Divide by 2: $y'+2y=4$.
2. With $\mu=e^{2x}$, integrate to get $y=2+Ce^{-2x}$.
3. $1=2+C$ gives $C=-1$.

### D14-P02

Solve $xy'+y=x^2$, $y(1)=0$, for $x>0$.

**Answer:** $y=x^2/3-1/(3x)$.

1. Use $\mu=x$, so $(xy)'=x^2$.
2. $y=x^2/3+C/x$.
3. $0=1/3+C$, giving $C=-1/3$.

### D14-X01

Solve $3y'+6y=9$, $y(0)=0$.

**Answer:** $y=\frac32(1-e^{-2x})$.

1. Divide every term by $3$: $y'+2y=3$.
2. Use $\mu=e^{2x}$ and integrate to $y=3/2+Ce^{-2x}$.
3. The initial value gives $C=-3/2$.

### D14-X02

Solve $xy'+2y=x^2$, $y(1)=1$, for $x>0$.

**Answer:** $y=x^2/4+3/(4x^2)$.

1. Normalize to $y'+(2/x)y=x$.
2. $\mu=e^{2\ln x}=x^2$, so $(x^2y)\prime=x^3$.
3. $x^2y=x^4/4+C$; division gives $y=x^2/4+C/x^2$.
4. $1=1/4+C$ implies $C=3/4$.

### D14-X03

Solve $y'-(1/x)y=x$, $y(1)=2$, for $x>0$.

**Answer:** $y=x^2+x$.

1. $p=-1/x$, so $\mu=e^{-\ln x}=1/x$.
2. $(y/x)\prime=1$, which integrates to $y/x=x+C$.
3. $y=x^2+Cx$ and $C=1$.

### D14-X04

A student chooses $e^{6x}$ as an integrating factor for $2y'+6y=4$. Give a correct integrating factor.

**Answer:** $e^{3x}$.

1. Divide by $2$ to get $y'+3y=2$.
2. Now $p=3$, so $\mu=e^{\int3dx}=e^{3x}$.
