# Day 04: Substitution and logarithmic integrals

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

### D04-X01

Evaluate $\int 6x/(3x^2+5)\,dx$.

**Answer:** $\ln(3x^2+5)+C$.

1. Let $u=3x^2+5$; then $du=6x\,dx$.
2. Integrate $du/u$ and substitute back. The input is positive.

### D04-X02

Evaluate $\int 3x/(x^2+4)\,dx$.

**Answer:** $\frac32\ln(x^2+4)+C$.

1. Let $u=x^2+4$, so $du=2x\,dx$.
2. Then $3x\,dx=(3/2)du$.
3. Keep $3/2$ outside the logarithmic integral.

### D04-X03

Evaluate $\int 1/(2x-3)\,dx$ on an interval not crossing $x=3/2$.

**Answer:** $\frac12\ln|2x-3|+C$.

1. Let $u=2x-3$, so $dx=du/2$.
2. The integral becomes $(1/2)\int du/u$.
3. Use the absolute value and retain the domain restriction.

### D04-X04

Evaluate $\int 2x/(x^2+1)^2\,dx$.

**Answer:** $-1/(x^2+1)+C$.

1. Let $u=x^2+1$, $du=2x\,dx$.
2. The integrand becomes $u^{-2}$, not $1/u$.
3. Integrate to $-u^{-1}$ and substitute back.
