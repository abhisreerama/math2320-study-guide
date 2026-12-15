# Day 17: Euler steps and numerical approximation

## Worked solutions

### D17-P01

Use Euler with $h=0.1$ for $y'=x+y$, $y(0)=1$, to estimate $y(0.2)$.

**Answer:** $y(0.2)\approx1.22$.

1. At $(0,1)$, the slope is $1$, so $y_1=1.1$.
2. At $(0.1,1.1)$, the slope is $1.2$, so $y_2=1.1+0.1(1.2)=1.22$.

### D17-P02

Use one Euler step with $h=0.2$ for $y'=-2y$, $y(0)=3$.

**Answer:** $y(0.2)\approx1.8$.

1. The starting slope is $-2(3)=-6$.
2. $y_1=3+0.2(-6)=1.8$.

### D17-X01

Use two Euler steps with $h=0.2$ for $y'=y$, $y(0)=1$, to estimate $y(0.4)$.

**Answer:** $y(0.4)\approx1.44$.

1. $y_1=1+0.2(1)=1.2$.
2. $y_2=1.2+0.2(1.2)=1.44$.

### D17-X02

Use two Euler steps with $h=0.25$ for $y'=-y$, $y(0)=2$, to estimate $y(0.5)$.

**Answer:** $y(0.5)\approx1.125$.

1. $y_1=2+0.25(-2)=1.5$.
2. $y_2=1.5+0.25(-1.5)=1.125$.

### D17-X03

Use two Euler steps with $h=0.1$ for $y'=x-y$, $y(0)=1$, to estimate $y(0.2)$.

**Answer:** $y(0.2)\approx0.82$.

1. At $(0,1)$, the slope is $-1$, so $y_1=0.9$.
2. At $(0.1,0.9)$, the slope is $0.1-0.9=-0.8$.
3. $y_2=0.9+0.1(-0.8)=0.82$.

### D17-X04

For $y'=y$, $y(0)=1$, compare one $h=0.2$ Euler step with two $h=0.1$ steps at $x=0.2$. Which is closer to $e^{0.2}\approx1.22140$?

**Answer:** Two $h=0.1$ steps: $1.21$ is closer than $1.20$.

1. One large step gives $1+0.2(1)=1.20$.
2. Two smaller steps give $1.1$, then $1.21$.
3. The approximate absolute errors are $0.02140$ and $0.01140$.
