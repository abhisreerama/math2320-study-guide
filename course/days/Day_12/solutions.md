# Day 12: Consolidation day: foundations and separable equations

## Worked solutions

### D12-P01

Solve $y'=-2y$, $y(0)=5$.

**Answer:** $y=5e^{-2x}$.

1. Separate $dy/y=-2dx$, giving $y=Ce^{-2x}$.
2. Apply the initial value to obtain $C=5$ and verify.

### D12-P02

Evaluate $\int 3/(3x+2)\,dx$.

**Answer:** $\ln|3x+2|+C$.

1. $u=3x+2$, $du=3dx$.
2. Integrate $du/u$ and restore the original variable.

### D12-X01

Differentiate $y=e^{-x^2}$.

**Answer:** $y'=-2xe^{-x^2}$.

1. The inner derivative of $-x^2$ is $-2x$.
2. Multiply by the unchanged exponential.

### D12-X02

Evaluate $\int 4x/(2x^2+7)\,dx$.

**Answer:** $\ln(2x^2+7)+C$.

1. $u=2x^2+7$ gives $du=4x\,dx$.
2. Integrate $du/u$.

### D12-X03

Solve $y'=3y$, $y(0)=4$.

**Answer:** $y=4e^{3x}$.

1. $dy/y=3dx$ gives $y=Ce^{3x}$.
2. At zero, $C=4$.

### D12-X04

Evaluate $\int xe^{3x}\,dx$.

**Answer:** $e^{3x}(x/3-1/9)+C$.

1. Use $u=x$, $dv=e^{3x}dx$, so $v=e^{3x}/3$.
2. Parts gives $xe^{3x}/3-(1/3)\int e^{3x}dx$.
3. The remaining subtracted term is $e^{3x}/9$.
