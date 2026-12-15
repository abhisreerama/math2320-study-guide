# Day 04: Substitution and logarithmic integrals

2026-12-17 | Foundation | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D04-P01
Evaluate $\int 2x/(x^2+9)\,dx$.

**Answer:** $\ln(x^2+9)+C$.

1. $u=x^2+9$, $du=2x\,dx$.
2. $\int du/u=\ln|u|+C$. Since $u>0$, restore $\ln(x^2+9)+C$.

### D04-P02
Evaluate $\int x/(x^2+4)\,dx$.

**Answer:** $\frac12\ln(x^2+4)+C$.

1. $u=x^2+4$, so $x\,dx=du/2$.
2. Integrate $\frac12\int du/u$ and substitute back.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
