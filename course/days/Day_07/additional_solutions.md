# Day 07: Checkpoint 1: chain rule, substitution, verification

## Worked solutions

### D07-X01

Differentiate $y=\ln(x^2+16)$.

**Answer:** $y'=2x/(x^2+16)$.

1. Apply $g'/g$ with $g=x^2+16$.
2. The inner derivative is $2x$.

### D07-X02

Evaluate $\int 4xe^{2x^2}\,dx$.

**Answer:** $e^{2x^2}+C$.

1. Let $u=2x^2$, giving $du=4x\,dx$.
2. Integrate $e^u$ and restore $x$.

### D07-X03

Does $y=5e^{-t}$ solve $y'=-2y$, $y(0)=5$?

**Answer:** No. It passes the initial condition but not the rate equation.

1. $y'=-5e^{-t}$ but $-2y=-10e^{-t}$.
2. $y(0)=5$.
3. The rate mismatch makes the proposed solution invalid.

### D07-X04

Solve $y'=6x+2$, $y(1)=4$.

**Answer:** $y=3x^2+2x-1$.

1. Integrate to $y=3x^2+2x+C$.
2. At $x=1$, $4=3+2+C$, so $C=-1$.
