# Day 18: Second-order equations and characteristic roots

## Worked solutions

### D18-P01

Solve $y''-3y'+2y=0$, $y(0)=1$, $y'(0)=0$.

**Answer:** $y=2e^x-e^{2x}$.

1. Roots $1,2$ give $y=C_1e^x+C_2e^{2x}$.
2. $C_1+C_2=1$, $C_1+2C_2=0$.
3. $C_2=-1$, $C_1=2$.

### D18-P02

Find the roots of $r^2+4=0$.

**Answer:** $r=\pm2i$.

1. $r^2=-4$.
2. Use $i^2=-1$ to write the roots as $2i$ and $-2i$.

### D18-X01

Find the general solution of $y''-5y'+4y=0$.

**Answer:** $y=C_1e^x+C_2e^{4x}$.

1. The characteristic polynomial is $r^2-5r+4=(r-1)(r-4)$.
2. Distinct roots $1$ and $4$ give independent exponential solutions.

### D18-X02

Solve $y''+y'-6y=0$, $y(0)=1$, $y'(0)=0$.

**Answer:** $y=\frac35e^{2x}+\frac25e^{-3x}$.

1. $(r-2)(r+3)=0$, so $y=Ae^{2x}+Be^{-3x}$.
2. The conditions give $A+B=1$ and $2A-3B=0$.
3. Solve to obtain $A=3/5$, $B=2/5$.

### D18-X03

Find the roots of $r^2+2r+5=0$.

**Answer:** $r=-1\pm2i$.

1. Complete the square: $(r+1)^2=-4$.
2. Take square roots to get $r+1=\pm2i$.

### D18-X04

Verify whether $y=e^{-2x}$ solves $y''+3y'+2y=0$.

**Answer:** Yes.

1. $y'=-2e^{-2x}$ and $y''=4e^{-2x}$.
2. Substitution gives $(4-6+2)e^{-2x}=0$.
