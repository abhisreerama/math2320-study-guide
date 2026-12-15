# Day 10: Separable equations: your first full solving method

## Worked solutions

### D10-X01

Solve $y'=4y$, $y(0)=2$.

**Answer:** $y=2e^{4x}$.

1. For a nonzero solution, $dy/y=4dx$.
2. Integrate and exponentiate to $y=Ce^{4x}$.
3. The initial value sets $C=2$. The zero solution fails this initial value.

### D10-X02

Solve $y'=-2y$, $y(1)=3$.

**Answer:** $y=3e^{-2(x-1)}$.

1. Separation gives $y=Ce^{-2x}$.
2. $3=Ce^{-2}$ implies $C=3e^2$.
3. Combine the exponentials into the stated form.

### D10-X03

Solve $y'=3xy$, $y(0)=1$.

**Answer:** $y=e^{3x^2/2}$.

1. $dy/y=3x\,dx$.
2. $\ln|y|=3x^2/2+C$, so $y=Ke^{3x^2/2}$.
3. The initial value gives $K=1$.

### D10-X04

Solve $y'=2y$, $y(0)=-3$.

**Answer:** $y=-3e^{2x}$.

1. Separation leads to the family $y=Ce^{2x}$.
2. The signed constant can be negative; the initial value gives $C=-3$.
3. Check $y'=2y$.
