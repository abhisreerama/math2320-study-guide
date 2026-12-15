# Day 15: Checkpoint 2: first-order methods and cooling

2026-12-28 | Checkpoint | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D15-P01
Solve $y'=2xy$, $y(0)=1$.

**Answer:** $y=e^{x^2}$.

1. $dy/y=2x\,dx$ gives $\ln|y|=x^2+C_1$.
2. $y=Ce^{x^2}$ and the initial value gives $C=1$.

### D15-P02
Solve $y'+y=3$, $y(0)=0$.

**Answer:** $y=3-3e^{-x}$.

1. $\mu=e^x$ and $(e^xy)'=3e^x$.
2. $y=3+Ce^{-x}$; $0=3+C$ gives $C=-3$.

### D15-P03
Find $T(t)$ if $T'=-0.1(T-20)$ and $T(0)=70$.

**Answer:** $T(t)=20+50e^{-0.1t}$.

1. The equilibrium is $20$ and the starting excess is $70-20=50$.
2. Use the cooling formula and check $T(0)=70$.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
