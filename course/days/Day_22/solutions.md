# Day 22: Preview: forcing and a particular solution

## Worked solutions

### D22-P01

Find the general solution of $y''+y=2$.

**Answer:** $y=C_1\cos x+C_2\sin x+2$.

1. $y_h=C_1\cos x+C_2\sin x$.
2. A constant $y_p=A$ requires $A=2$.
3. Add $y_h+y_p$.

### D22-P02

Give a suitable trial form for a particular solution of $y''+y=\sin x$; do not solve for coefficients.

**Answer:** $y_p=x(A\cos x+B\sin x)$.

1. The ordinary sine-cosine trial overlaps both homogeneous solutions.
2. Multiply the full trial by x once to obtain independent trial terms.

### D22-X01

Find the general solution of $y''+4y=8$.

**Answer:** $y=C_1\cos(2x)+C_2\sin(2x)+2$.

1. The homogeneous family is $C_1\cos(2x)+C_2\sin(2x)$.
2. Try a constant particular solution $A$: $4A=8$, so $A=2$.
3. Add homogeneous and particular parts.

### D22-X02

Find one particular solution of $y''-y=e^{2x}$.

**Answer:** $y_p=\frac13e^{2x}$.

1. Try $y_p=Ae^{2x}$.
2. Substitution gives $(4A-A)e^{2x}=e^{2x}$.
3. $3A=1$, so $A=1/3$.

### D22-X03

Give a suitable undetermined-coefficients trial for $y''-y=e^x$ without solving for its coefficient.

**Answer:** $y_p=Axe^x$.

1. $e^x$ already belongs to the homogeneous solution.
2. The root $1$ is simple, so multiplying the exponential trial by $x$ removes the overlap.

### D22-X04

Solve $y''+y=2$, $y(0)=0$, $y'(0)=0$.

**Answer:** $y=2-2\cos x$.

1. $y=A\cos x+B\sin x+2$.
2. At zero, $A+2=0$, so $A=-2$.
3. $y'(0)=B=0$.
