# Day 20: Repeated roots and complex roots

## Worked solutions

### D20-P01

Find the general solution of $y''-4y'+4y=0$.

**Answer:** $y=(C_1+C_2x)e^{2x}$.

1. $r^2-4r+4=(r-2)^2$.
2. Use the repeated-root form with $r=2$.

### D20-P02

Find the general solution of $y''+9y=0$.

**Answer:** $y=C_1\cos(3x)+C_2\sin(3x)$.

1. $r^2+9=0$, so $r=\pm3i$.
2. The real part is zero and the oscillation factor is 3.

### D20-X01

Find the general solution of $y''+6y'+9y=0$.

**Answer:** $y=(C_1+C_2x)e^{-3x}$.

1. The characteristic polynomial is $(r+3)^2$.
2. The repeated root $-3$ needs $e^{-3x}$ and $xe^{-3x}$.

### D20-X02

Find the general solution of $y''+4y'+13y=0$.

**Answer:** $y=e^{-2x}[C_1\cos(3x)+C_2\sin(3x)]$.

1. $(r+2)^2=-9$, so $r=-2\pm3i$.
2. The real part gives $e^{-2x}$; the imaginary magnitude gives frequency $3$.

### D20-X03

Solve $y''-2y'+y=0$, $y(0)=1$, $y'(0)=0$.

**Answer:** $y=(1-x)e^x$.

1. The repeated root is $1$, so $y=(A+Bx)e^x$.
2. $y(0)=A=1$.
3. $y'=(A+B+Bx)e^x$, so $A+B=0$ and $B=-1$.

### D20-X04

For characteristic roots $2\pm i$, describe the forward-time envelope of nonzero real solutions.

**Answer:** The envelope grows like $e^{2x}$; the angular frequency is $1$.

1. The real part $2$ gives a growing exponential factor.
2. The imaginary magnitude $1$ determines the sine and cosine arguments.
3. The solution oscillates within that growing envelope; it need not increase monotonically.
