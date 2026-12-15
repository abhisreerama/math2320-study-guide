# Day 26: Preview: solve an IVP with Laplace transforms

2027-01-08 | Preview | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D26-P01
Solve $y'+2y=0$, $y(0)=3$, using Laplace transforms.

**Answer:** $y=3e^{-2t}$.

1. $(sY-3)+2Y=0$.
2. $Y=3/(s+2)$.
3. Invert the exponential pair.

### D26-P02
Solve $y'+y=2$, $y(0)=0$, using Laplace transforms.

**Answer:** $y=2-2e^{-t}$.

1. $(s+1)Y=2/s$.
2. $Y=2/[s(s+1)]=2/s-2/(s+1)$.
3. Invert term by term and check the initial value.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
