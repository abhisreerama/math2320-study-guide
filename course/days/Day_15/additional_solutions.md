# Day 15: Checkpoint 2: first-order methods and cooling

## Worked solutions

### D15-X01

Solve $y'=4xy$, $y(0)=2$.

**Answer:** $y=2e^{2x^2}$.

1. $dy/y=4x\,dx$.
2. Integration gives $y=Ce^{2x^2}$.
3. The initial value sets $C=2$.

### D15-X02

Solve $y'+2y=10$, $y(0)=1$.

**Answer:** $y=5-4e^{-2x}$.

1. Use $\mu=e^{2x}$: $(e^{2x}y)\prime=10e^{2x}$.
2. After integration and division, $y=5+Ce^{-2x}$.
3. $C=1-5=-4$.

### D15-X03

Find $T(t)$ if $T'=-0.2(T-25)$ and $T(0)=85$.

**Answer:** $T(t)=25+60e^{-0.2t}$.

1. The equilibrium temperature is $25$.
2. The initial excess is $85-25=60$.
3. The excess decays with factor $e^{-0.2t}$.

### D15-X04

Find $T(t)$ if $T'=-0.5(T-20)$ and $T(0)=10$.

**Answer:** $T(t)=20-10e^{-0.5t}$.

1. The initial difference from the surroundings is $10-20=-10$.
2. Use $T=20+(10-20)e^{-0.5t}$.
3. The initial rate is positive, consistent with warming toward $20$.
