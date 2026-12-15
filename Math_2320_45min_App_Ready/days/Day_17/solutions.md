# Day 17: Euler steps and numerical approximation

2026-12-30 | Head start | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D17-P01
Use Euler with $h=0.1$ for $y'=x+y$, $y(0)=1$, to estimate $y(0.2)$.

**Answer:** $y(0.2)\approx1.22$.

1. At $(0,1)$, the slope is $1$, so $y_1=1.1$.
2. At $(0.1,1.1)$, the slope is $1.2$, so $y_2=1.1+0.1(1.2)=1.22$.

### D17-P02
Use one Euler step with $h=0.2$ for $y'=-2y$, $y(0)=3$.

**Answer:** $y(0.2)\approx1.8$.

1. The starting slope is $-2(3)=-6$.
2. $y_1=3+0.2(-6)=1.8$.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
