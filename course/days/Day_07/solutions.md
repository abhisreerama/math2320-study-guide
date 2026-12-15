# Day 07: Checkpoint 1: chain rule, substitution, verification

## Worked solutions

### D07-P01

Differentiate $e^{-3x}$.

**Answer:** $-3e^{-3x}$.

1. The exponent derivative is $-3$.
2. Multiply the unchanged exponential by $-3$.

### D07-P02

Evaluate $\int 2x/(x^2+4)\,dx$.

**Answer:** $\ln(x^2+4)+C$.

1. Set $u=x^2+4$, $du=2x\,dx$.
2. Integrate $du/u$ and substitute back.

### D07-P03

Does $y=4e^{2x}$ solve $y'=2y$, $y(0)=4$?

**Answer:** Yes.

1. $y'=8e^{2x}=2y$.
2. $y(0)=4$.

### D07-P04

Solve $y'=3x^2$, $y(0)=2$.

**Answer:** $y=x^3+2$.

1. Integrate to get $y=x^3+C$.
2. Apply $y(0)=2$, so $C=2$.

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
