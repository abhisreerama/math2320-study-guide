# Day 13: First-order linear equations and the integrating factor

## Worked solutions

### D13-X01

Solve $y'+3y=6$, $y(0)=5$.

**Answer:** $y=2+3e^{-3x}$.

1. The integrating factor is $e^{3x}$.
2. $(e^{3x}y)\prime=6e^{3x}$, so $e^{3x}y=2e^{3x}+C$.
3. $y=2+Ce^{-3x}$; the initial value sets $C=3$.

### D13-X02

Find an integrating factor for $y'+2xy=x$.

**Answer:** $\mu(x)=e^{x^2}$.

1. The equation is normalized and $p(x)=2x$.
2. $\mu=e^{\int 2x\,dx}=e^{x^2}$. A constant multiplier is unnecessary.

### D13-X03

Solve $y'+y=e^x$, $y(0)=0$.

**Answer:** $y=(e^x-e^{-x})/2$.

1. Use $\mu=e^x$: $(e^xy)\prime=e^{2x}$.
2. $e^xy=e^{2x}/2+C$, hence $y=e^x/2+Ce^{-x}$.
3. At zero, $C=-1/2$.

### D13-X04

Verify that $y=4+Ce^{-2x}$ solves $y'+2y=8$ for every constant $C$.

**Answer:** It does; the exponential terms cancel.

1. $y'=-2Ce^{-2x}$.
2. $y'+2y=-2Ce^{-2x}+8+2Ce^{-2x}=8$.
