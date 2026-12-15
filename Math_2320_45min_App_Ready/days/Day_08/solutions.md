# Day 08: Integration by parts: reverse the product rule

2026-12-21 | Foundation | 45 minutes: 30 commute + 15 desk

## Worked solutions

### D08-P01
Evaluate $\int xe^{2x}\,dx$.

**Answer:** $e^{2x}(x/2-1/4)+C$.

1. $u=x$, $dv=e^{2x}dx$; then $du=dx$, $v=\frac12e^{2x}$.
2. $\int xe^{2x}dx=\frac{x}{2}e^{2x}-\frac12\int e^{2x}dx$.
3. The second integral contributes $\frac14e^{2x}$, which is subtracted.

### D08-P02
Evaluate $\int e^{-3x}\,dx$.

**Answer:** $-\frac13e^{-3x}+C$.

1. An antiderivative must undo the chain-rule factor $-3$.
2. Differentiating $-e^{-3x}/3$ returns $e^{-3x}$.

Record the first wrong step, the corrected rule, and one problem to retry. A hint-assisted answer is repaired, not independent.
