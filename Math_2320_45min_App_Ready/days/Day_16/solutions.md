# Day 16: Picard iteration and local existence

2026-12-29 | Head start | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D16-P01
For $y'=y$, $y(0)=1$, $y_0(x)=1$, find $y_2(x)$ by Picard iteration.

**Answer:** $y_2(x)=1+x+x^2/2$.

1. $y_1=1+\int_0^x1\,dt=1+x$.
2. $y_2=1+\int_0^x(1+t)\,dt=1+x+x^2/2$.

### D16-P02
For $y'=x+y$, $y(0)=0$, start with $y_0(x)=0$. Find $y_1(x)$.

**Answer:** $y_1(x)=x^2/2$.

1. $y_1(x)=0+\int_0^x[t+y_0(t)]dt$.
2. $y_0(t)=0$, so the integral is $\int_0^x t\,dt=x^2/2$.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
