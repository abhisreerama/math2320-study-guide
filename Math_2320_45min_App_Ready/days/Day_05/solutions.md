# Day 05: Substitution with exponentials and initial values

2026-12-18 | Foundation | 45 minutes: 30 commute + 15 desk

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

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
