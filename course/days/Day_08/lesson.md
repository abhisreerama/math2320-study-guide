# Day 08: Integration by parts: reverse the product rule

2026-12-21 | approximately 3 minutes listening + 42 minutes desk work | 45-minute cap

## Goal

Use integration by parts on a polynomial times an exponential.

## Reference

Substitution reverses the chain rule. Integration by parts reverses the product rule. Starting with the derivative of a product and integrating both sides gives a way to move the derivative from one factor to another. The method is useful when differentiating one factor makes it simpler and integrating the other is manageable.

The notation divides the integrand into u and dv. Differentiate u to obtain du. Integrate dv to obtain v. Then use u times v minus the integral of v times du. The minus sign is essential. The new integral should be easier than the original; if it becomes harder, reconsider your choice of u.

For x times e to the x, choose x as u because its derivative is one. Choose the exponential times dx as dv because it integrates easily. The remaining integral contains only the exponential. A polynomial times an exponential often simplifies after one or a few applications because differentiating the polynomial lowers its degree.

This is not a universal method for every product. An expression like two x times e to the x squared is better handled by substitution because the derivative of the exponent is already present. First look for a chain-rule match; use parts when transferring a derivative simplifies a product.

The method will reappear in Laplace-transform calculations and in solving some first-order linear equations. Today one dependable example is enough. If the foundation checkpoint was missed, use the repair instructions instead of treating this as compulsory new desk work. Listening to the explanation is still useful, but independent prerequisite practice takes priority.

## Formulas

$$\int u\,dv=uv-\int v\,du$$

## Worked example

Evaluate $\int xe^x\,dx$.

1. Choose $u=x$, $dv=e^x dx$, so $du=dx$, $v=e^x$.
2. Apply parts: $xe^x-\int e^x dx$.
3. The result is $e^x(x-1)+C$.

## Avoid

Do not confuse v with dv; v is an antiderivative, and the remaining integral has a minus sign.

## Desk work

- 15 minutes: Complete and check the original P questions first. On checkpoints, work independently before revealing answers.
- 20 minutes: Attempt the four added X questions in order, or use this block to repair a missed core skill. Treat the set as a bank, not a quota.
- 7 minutes: Check added solutions, correct the first wrong step, and retry one missed step without looking. Stop at the daily cap.

## Optional reference

https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx
