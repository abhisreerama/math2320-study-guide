# Day 25: Laplace transforms and improper integrals

## Worked solutions

### D25-P01

Evaluate $\int_0^\infty e^{-3t}\,dt$.

**Answer:** $1/3$.

1. $\int_0^R e^{-3t}dt=(1-e^{-3R})/3$.
2. Let $R\to\infty$; the exponential term tends to zero.

### D25-P02

Find $\mathcal L\{3+2e^{-t}\}$.

**Answer:** $3/s+2/(s+1)$ for real $s>0$.

1. Linearity gives $3\mathcal L\{1\}+2\mathcal L\{e^{-t}\}$.
2. Use the pairs $1/s$ and $1/(s+1)$ on their common domain $s>0$.
