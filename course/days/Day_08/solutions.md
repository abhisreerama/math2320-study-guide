# Day 08: Integration by parts: reverse the product rule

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

### D08-X01

Evaluate $\int xe^{-x}\,dx$.

**Answer:** $-(x+1)e^{-x}+C$.

1. Set $u=x$, $dv=e^{-x}dx$, so $du=dx$ and $v=-e^{-x}$.
2. Integration by parts gives $-xe^{-x}+\int e^{-x}dx$.
3. The final integral is $-e^{-x}$.

### D08-X02

Evaluate $\int x\cos x\,dx$.

**Answer:** $x\sin x+\cos x+C$.

1. Set $u=x$, $dv=\cos x\,dx$, so $v=\sin x$.
2. The result is $x\sin x-\int\sin x\,dx$.
3. Since $\int\sin x\,dx=-\cos x$, the last term is positive.

### D08-X03

Evaluate $\int x^2e^x\,dx$.

**Answer:** $e^x(x^2-2x+2)+C$.

1. First use $u=x^2$, $dv=e^x dx$: $x^2e^x-2\int xe^x dx$.
2. Apply parts again: $\int xe^x dx=xe^x-e^x$.
3. Substitute and collect terms.

### D08-X04

Evaluate $\int 2xe^{x^2+1}\,dx$ using the most direct method.

**Answer:** $e^{x^2+1}+C$.

1. Substitution is simpler than parts: $u=x^2+1$, $du=2x\,dx$.
2. The integral is $\int e^u du=e^u+C$.
