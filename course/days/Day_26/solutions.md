# Day 26: Preview: solve an IVP with Laplace transforms

## Worked solutions

### D26-P01

Solve $y'+2y=0$, $y(0)=3$, using Laplace transforms.

**Answer:** $y=3e^{-2t}$.

1. $(sY-3)+2Y=0$.
2. $Y=3/(s+2)$.
3. Invert the exponential pair.

### D26-P02

Solve $y'+y=2$, $y(0)=0$, using Laplace transforms.

**Answer:** $y=2-2e^{-t}$.

1. $(s+1)Y=2/s$.
2. $Y=2/[s(s+1)]=2/s-2/(s+1)$.
3. Invert term by term and check the initial value.

### D26-X01

Solve $y'+3y=0$, $y(0)=2$, using Laplace transforms.

**Answer:** $y=2e^{-3t}$.

1. $sY-2+3Y=0$.
2. $(s+3)Y=2$, so $Y=2/(s+3)$.
3. Invert the exponential transform pair.

### D26-X02

Solve $y'+2y=4$, $y(0)=1$, using Laplace transforms.

**Answer:** $y=2-e^{-2t}$.

1. $sY-1+2Y=4/s$.
2. $Y=(s+4)/[s(s+2)]=2/s-1/(s+2)$.
3. Invert each term.

### D26-X03

Find $\mathcal L^{-1}\{1/[s(s+2)]\}$.

**Answer:** $\frac12(1-e^{-2t})$.

1. $1/[s(s+2)]=(1/2)/s-(1/2)/(s+2)$.
2. Invert the constant and exponential pieces.

### D26-X04

Transform $y''+4y=0$, $y(0)=1$, $y'(0)=2$, and solve for $Y(s)$ only.

**Answer:** $Y(s)=(s+2)/(s^2+4)$ for real $s>0$.

1. Transforming the second derivative gives $s^2Y-s-2$.
2. Add $4Y$ and set the result to zero.
3. $(s^2+4)Y=s+2$.
