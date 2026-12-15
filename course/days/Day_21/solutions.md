# Day 21: Second-order initial values and oscillations

## Worked solutions

### D21-P01

Solve $y''+4y=0$, $y(0)=3$, $y'(0)=0$.

**Answer:** $y=3\cos(2t)$.

1. $y=C_1\cos(2t)+C_2\sin(2t)$.
2. $C_1=3$; differentiating gives $y'(0)=2C_2=0$.
3. Thus $C_2=0$.

### D21-P02

Solve $y''+9y=0$, $y(0)=0$, $y'(0)=6$.

**Answer:** $y=2\sin(3t)$.

1. $y=C_1\cos(3t)+C_2\sin(3t)$.
2. $C_1=0$ and $3C_2=6$, so $C_2=2$.

### D21-X01

Solve $y''+16y=0$, $y(0)=2$, $y'(0)=8$ with independent variable $t$.

**Answer:** $y=2\cos(4t)+2\sin(4t)$.

1. $\omega=4$, so $y=A\cos(4t)+B\sin(4t)$.
2. $A=2$ from the position condition.
3. $4B=8$, hence $B=2$.

### D21-X02

Solve $y''+y=0$, $y(0)=-1$, $y'(0)=3$ with independent variable $t$.

**Answer:** $y=-\cos t+3\sin t$.

1. The general family is $A\cos t+B\sin t$.
2. $A=-1$ and $B=3$ because $\omega=1$.

### D21-X03

Find the initial velocity $y'(0)$ for $y=2\cos(3t)+4\sin(3t)$.

**Answer:** $y'(0)=12$.

1. $y'=-6\sin(3t)+12\cos(3t)$.
2. At zero, sine vanishes and cosine equals one.

### D21-X04

Solve $y''+2y'+5y=0$, $y(0)=1$, $y'(0)=0$ with independent variable $t$.

**Answer:** $y=e^{-t}[\cos(2t)+\frac12\sin(2t)]$.

1. The roots are $-1\pm2i$, so $y=e^{-t}[A\cos(2t)+B\sin(2t)]$.
2. The initial position gives $A=1$.
3. The product rule gives $y'(0)=-A+2B=0$, hence $B=1/2$.
