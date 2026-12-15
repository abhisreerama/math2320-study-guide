# Day 05: Substitution with exponentials and initial values

## Worked solutions

### D05-P01

Evaluate $\int 2xe^{x^2}\,dx$.

**Answer:** $e^{x^2}+C$.

1. $u=x^2$, $du=2x\,dx$.
2. Integrate $\int e^u\,du=e^u+C$ and restore $x^2$.

### D05-P02

Solve $y'=4e^{2x}$ with $y(0)=3$.

**Answer:** $y=2e^{2x}+1$.

1. $y=2e^{2x}+C$.
2. $3=2e^0+C=2+C$, hence $C=1$.
3. Check: $y'=4e^{2x}$ and $y(0)=3$.

### D05-X01

Evaluate $\int 3e^{-2x}\,dx$.

**Answer:** $-\frac32e^{-2x}+C$.

1. Integrating $e^{-2x}$ requires division by $-2$.
2. Keep the outside factor $3$.

### D05-X02

Evaluate $\int xe^{x^2}\,dx$.

**Answer:** $\frac12e^{x^2}+C$.

1. Let $u=x^2$, so $x\,dx=du/2$.
2. Integrate $(1/2)e^u$ and substitute back.

### D05-X03

Solve $y'=6e^{3x}$, $y(0)=4$.

**Answer:** $y=2e^{3x}+2$.

1. Integrate to $y=2e^{3x}+C$.
2. $4=2+C$, so $C=2$.
3. The derivative is $6e^{3x}$ and the value at zero is $4$.

### D05-X04

Solve $y'=2xe^{x^2}$, $y(0)=-1$.

**Answer:** $y=e^{x^2}-2$.

1. Substitute $u=x^2$ to integrate the rate: $y=e^{x^2}+C$.
2. $-1=1+C$, so $C=-2$.
