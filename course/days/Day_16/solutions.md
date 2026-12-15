# Day 16: Picard iteration and local existence

## Worked solutions

### D16-P01

For $y'=y$, $y(0)=1$, $y_0(x)=1$, find $y_2(x)$ by Picard iteration.

**Answer:** $y_2(x)=1+x+x^2/2$.

1. $y_1=1+\int_0^x1\,dt=1+x$.
2. $y_2=1+\int_0^x(1+t)\,dt=1+x+x^2/2$.

### D16-P02

For $y'=x+y$, $y(0)=0$, start with $y_0(x)=0$. Find $y_1(x)$.

**Answer:** $y_1(x)=x^2/2$.

1. $y_1(x)=0+\int_0^x[t+y_0(t)]dt$.
2. $y_0(t)=0$, so the integral is $\int_0^x t\,dt=x^2/2$.

### D16-X01

For $y'=2y$, $y(0)=1$, start with $y_0=1$ and find the second Picard iterate $y_2(x)$.

**Answer:** $y_2(x)=1+2x+2x^2$.

1. $y_1(x)=1+\int_0^x2\,dt=1+2x$.
2. $y_2(x)=1+\int_0^x2(1+2t)\,dt$.
3. Evaluate the integral to obtain $1+2x+2x^2$.

### D16-X02

For $y'=x+y$, $y(0)=0$, start with $y_0=0$ and find $y_2(x)$.

**Answer:** $y_2(x)=x^2/2+x^3/6$.

1. $y_1(x)=\int_0^x t\,dt=x^2/2$.
2. $y_2(x)=\int_0^x(t+t^2/2)\,dt$.
3. Integrate each term.

### D16-X03

For $y'=x$, $y(0)=2$, start with $y_0=2$ and find $y_1(x)$.

**Answer:** $y_1(x)=2+x^2/2$; this iterate is already exact.

1. The right side does not depend on y.
2. $y_1(x)=2+\int_0^x t\,dt=2+x^2/2$.
3. Its derivative is $x$ and its initial value is $2$.

### D16-X04

A student says local uniqueness guarantees the solution of $y'=y^2$, $y(0)=1$ exists for all $x$. Is that conclusion valid?

**Answer:** No. The unique initial solution is $y=1/(1-x)$, which cannot continue through $x=1$.

1. The right side and its y-derivative are continuous near the initial point.
2. That supplies a local guarantee, not a global one.
3. The denominator singularity limits the initial solution to $(-\infty,1)$.
