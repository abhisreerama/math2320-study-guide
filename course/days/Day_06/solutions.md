# Day 06: Read, classify, and verify a differential equation

## Worked solutions

### D06-P01

Does $y=3e^{2x}$ solve $y'=2y$, $y(0)=3$?

**Answer:** Yes, both checks pass.

1. $y'=6e^{2x}=2(3e^{2x})=2y$.
2. $y(0)=3e^0=3$.

### D06-P02

Classify $y''+xy'+y^2=0$ by order and linearity.

**Answer:** Second order and nonlinear.

1. The highest derivative is $y''$.
2. The term $y^2$ makes the equation nonlinear; the coefficient $x$ does not.

### D06-X01

Classify $xy'+2y=e^x$ by order and linearity on $x>0$.

**Answer:** First order and linear.

1. The highest derivative is $y'$.
2. The coefficient $x$ depends only on the independent variable; $y$ and $y'$ occur to the first power.
3. Dividing by $x$ gives a normalized linear equation on the stated interval.

### D06-X02

Classify $y''+yy'=0$ by order and linearity.

**Answer:** Second order and nonlinear.

1. The highest derivative is $y''$.
2. The product $yy'$ multiplies the unknown function by its derivative.

### D06-X03

Does $y=2e^{-x}$ satisfy both $y'=-y$ and $y(0)=2$?

**Answer:** Yes.

1. $y'=-2e^{-x}=-y$.
2. $y(0)=2e^0=2$.

### D06-X04

Does $y=1+e^x$ satisfy both $y'=y$ and $y(0)=2$?

**Answer:** No. The initial value passes, but the differential equation fails.

1. $y'=e^x$, whereas $y=1+e^x$.
2. The equation residual is $y'-y=-1$, not zero.
3. $y(0)=2$ does not repair that failure.
