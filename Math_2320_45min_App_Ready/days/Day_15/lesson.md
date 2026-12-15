# Day 15: Checkpoint 2: first-order methods and cooling

2026-12-28 | Checkpoint | 45 minutes: 30 commute + 15 desk

## Objective
Choose separable or linear methods independently and interpret a cooling solution.

## Explanation
You now have two main first-order methods. A separable equation permits a rearrangement into one variable on each side. A linear equation can be written with y prime plus a coefficient times y equal to a known function. An equation can belong to both categories, so method labels are not mutually exclusive. Choose the method that gives a clear short solution.

Newton's cooling model says that the rate of temperature change is proportional to the difference between the object and its surroundings. With a positive cooling constant, the sign is negative times that temperature difference. Above room temperature, the rate is negative. Below room temperature, the same model predicts warming. The model's equilibrium is the surrounding temperature, not absolute zero.

A constant surrounding temperature leads to a solution equal to the surrounding temperature plus the initial temperature difference times a decaying exponential. The initial difference, rather than the object's initial temperature alone, is the amplitude of the transient term. This interpretation can catch a wrong constant before you differentiate anything.

The checkpoint asks for three short solutions. The first two are the core gate: one separable and one linear initial-value problem. The model question tests interpretation as well as algebra. Use twelve minutes for the work and three minutes to check and record the first failed step.

If either core solution cannot be completed independently, reserve the January first consolidation block for it. Later preview days may also be exchanged for first-order repair. Your main preparation goal is dependable introductory work, not the appearance of having encountered every chapter.

## Key formulas
$$
T'=-k(T-T_s),\quad k>0
$$

$$
T(t)=T_s+(T_0-T_s)e^{-kt}
$$

## Worked example
An object starts at $80^\circ$ in a $20^\circ$ room, with $T'=-0.2(T-20)$. Find $T(t)$.

1. The surrounding temperature is $20$ and the initial excess is $80-20=60$.
2. The model solution is $T(t)=20+60e^{-0.2t}$.
3. At $t=0$ it gives $80$; for large positive $t$ it approaches $20$.

## Avoid this error
The amplitude of a cooling transient is the difference from the environment, not the initial temperature by itself.

## Oral retrieval
**Can an equation be both separable and linear?**

Yes. The categories can overlap; choose a method that is efficient and reliable.

**What temperature is the equilibrium in the cooling model?**

The constant surrounding temperature.

**What is the coefficient of the decaying exponential in that model?**

The initial temperature minus the surrounding temperature.

**Which checkpoint items are essential before expanding into previews?**

The separable and first-order linear initial-value problems. Both should be solved independently.

**Must the right side also be divided during normalization?**

Yes. Every term is divided by the leading coefficient.

**What should you write in an error log?**

The first incorrect step and the rule or check that corrects it, rather than only the final answer.

## Textbook orientation
Chapters 2-3, first-order methods and models

Optional reference: https://tutorial.math.lamar.edu/Classes/DE/DE.aspx

Original preparation material; not reproduced textbook exercises.
