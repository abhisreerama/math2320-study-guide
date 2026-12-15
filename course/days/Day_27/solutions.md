# Day 27: Preview: boundary values versus initial values

## Worked solutions

### D27-P01

Solve $y''=0$, $y(0)=2$, $y(1)=5$.

**Answer:** $y=3x+2$.

1. $y=Ax+B$; the left endpoint gives $B=2$.
2. $A+2=5$ gives $A=3$.

### D27-P02

Describe all solutions of $y''+y=0$, $y(0)=0$, $y(\pi)=0$.

**Answer:** $y=C\sin x$ for any real $C$; infinitely many solutions.

1. $y=A\cos x+B\sin x$.
2. $y(0)=0$ gives $A=0$.
3. $y(\pi)=B\sin\pi=0$ gives no further restriction on $B$.

### D27-X01

Solve $y''=0$, $y(0)=1$, $y(2)=7$.

**Answer:** $y=3x+1$.

1. The general solution is $Ax+B$.
2. The first endpoint gives $B=1$.
3. $2A+1=7$ gives $A=3$.

### D27-X02

Solve $y''+y=0$, $y(0)=0$, $y(\pi/2)=1$.

**Answer:** $y=\sin x$.

1. $y=A\cos x+B\sin x$.
2. $y(0)=0$ gives $A=0$.
3. $\sin(\pi/2)=1$ gives $B=1$.

### D27-X03

Determine how many solutions $y''+y=0$, $y(0)=0$, $y(\pi)=1$ has.

**Answer:** No solutions.

1. The first condition reduces the family to $y=B\sin x$.
2. Every such function has $y(\pi)=0$.
3. That cannot equal the required value $1$.

### D27-X04

Describe all solutions of $y''+4y=0$, $y(0)=0$, $y(\pi)=0$.

**Answer:** $y=B\sin(2x)$ for any real $B$; infinitely many solutions.

1. $y=A\cos(2x)+B\sin(2x)$.
2. The first boundary condition gives $A=0$.
3. The second imposes no restriction on $B$ because $\sin(2\pi)=0$.
