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

### D25-X01

Evaluate $\int_0^{\infty}e^{-5t}\,dt$.

**Answer:** $1/5$.

1. Integrate to $-e^{-5t}/5$.
2. The upper-limit exponential tends to zero; subtract the value $-1/5$ at zero.

### D25-X02

Find $\mathcal L\{4e^{2t}\}$ and its real convergence condition.

**Answer:** $4/(s-2)$ for $s>2$.

1. Use the exponential transform pair and keep the multiplier $4$.
2. The weighted exponential decays only when $s-2>0$.

### D25-X03

Find $\mathcal L\{2t+5\}$ and its real convergence condition.

**Answer:** $2/s^2+5/s$ for $s>0$.

1. Linearity gives $2\mathcal L\{t\}+5\mathcal L\{1\}$.
2. Insert $1/s^2$ and $1/s$ respectively.

### D25-X04

Determine whether $\int_0^{\infty}e^t\,dt$ converges.

**Answer:** It diverges to positive infinity.

1. $\int_0^b e^t dt=e^b-1$.
2. This tends to infinity as $b$ tends to infinity.
