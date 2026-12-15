# Day 14: Linear equations: normalize first, then solve

2026-12-27 | Head start | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D14-P01
Solve $2y'+4y=8$, $y(0)=1$.

**Answer:** $y=2-e^{-2x}$.

1. Divide by 2: $y'+2y=4$.
2. With $\mu=e^{2x}$, integrate to get $y=2+Ce^{-2x}$.
3. $1=2+C$ gives $C=-1$.

### D14-P02
Solve $xy'+y=x^2$, $y(1)=0$, for $x>0$.

**Answer:** $y=x^2/3-1/(3x)$.

1. Use $\mu=x$, so $(xy)'=x^2$.
2. $y=x^2/3+C/x$.
3. $0=1/3+C$, giving $C=-1/3$.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
