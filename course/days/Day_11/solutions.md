# Day 11: Separable equations: domains and equilibrium solutions

## Worked solutions

### D11-P01

Solve $y'=xy$, $y(0)=2$.

**Answer:** $y=2e^{x^2/2}$ for all real $x$.

1. $dy/y=x\,dx$, hence $\ln|y|=x^2/2+C_1$.
2. $y=Ce^{x^2/2}$ and $C=2$.
3. $y'=2xe^{x^2/2}=xy$.

### D11-P02

Find all constant solutions of $y'=y(1-y)$.

**Answer:** $y=0$ and $y=1$.

1. A constant solution has $y'=0$.
2. Solve $y(1-y)=0$ and check each constant in the original equation.

### D11-X01

Solve $y'=y^2$, $y(0)=2$, giving the maximal interval containing $0$.

**Answer:** $y=2/(1-2x)$ on $(-\infty,1/2)$.

1. $y^{-2}dy=dx$ integrates to $-1/y=x+C$.
2. $C=-1/2$, so $y=2/(1-2x)$.
3. The denominator vanishes at $x=1/2$; choose the connected interval containing $0$.

### D11-X02

Find all equilibrium solutions of $y'=y(3-y)$.

**Answer:** $y=0$ and $y=3$.

1. A constant solution has $y'=0$.
2. Solve $y(3-y)=0$ and substitute each root into the equation.

### D11-X03

Solve $y'=x(y-1)$, $y(0)=3$.

**Answer:** $y=1+2e^{x^2/2}$ for all real $x$.

1. Check the equilibrium $y=1$; it fails the given initial value.
2. Separate: $dy/(y-1)=x\,dx$.
3. Integrate to $\ln|y-1|=x^2/2+C$, then $y=1+Ke^{x^2/2}$.
4. The initial value gives $K=2$.

### D11-X04

Solve $y'=y^2$, $y(0)=0$.

**Answer:** $y=0$ for all real $x$.

1. The zero function has derivative zero and satisfies the equation and initial value.
2. Do not divide by $y^2$ and discard this solution.
3. The smooth right side gives local uniqueness, so the initial solution is the zero equilibrium.
