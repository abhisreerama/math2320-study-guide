# Day 08: Integration by parts: reverse the product rule

2026-12-21 | Foundation | 45 minutes: 30 commute + 15 desk

## Objective
Use integration by parts on a polynomial times an exponential.

## Explanation
Substitution reverses the chain rule. Integration by parts reverses the product rule. Starting with the derivative of a product and integrating both sides gives a way to move the derivative from one factor to another. The method is useful when differentiating one factor makes it simpler and integrating the other is manageable.

The notation divides the integrand into u and dv. Differentiate u to obtain du. Integrate dv to obtain v. Then use u times v minus the integral of v times du. The minus sign is essential. The new integral should be easier than the original; if it becomes harder, reconsider your choice of u.

For x times e to the x, choose x as u because its derivative is one. Choose the exponential times dx as dv because it integrates easily. The remaining integral contains only the exponential. A polynomial times an exponential often simplifies after one or a few applications because differentiating the polynomial lowers its degree.

This is not a universal method for every product. An expression like two x times e to the x squared is better handled by substitution because the derivative of the exponent is already present. First look for a chain-rule match; use parts when transferring a derivative simplifies a product.

The method will reappear in Laplace-transform calculations and in solving some first-order linear equations. Today one dependable example is enough. If the foundation checkpoint was missed, use the repair instructions instead of treating this as compulsory new desk work. Listening to the explanation is still useful, but independent prerequisite practice takes priority.

## Key formulas
$$
\int u\,dv=uv-\int v\,du
$$

## Worked example
Evaluate $\int xe^x\,dx$.

1. Choose $u=x$, $dv=e^x dx$, so $du=dx$, $v=e^x$.
2. Apply parts: $xe^x-\int e^x dx$.
3. The result is $e^x(x-1)+C$.

## Avoid this error
Do not confuse v with dv; v is an antiderivative, and the remaining integral has a minus sign.

## Oral retrieval
**Which derivative rule does integration by parts reverse?**

The product rule.

**What makes a useful choice of u?**

Differentiating u simplifies that factor, while the remaining factor can be integrated.

**What sign separates the product term from the remaining integral?**

A minus sign.

**Should every product automatically be integrated by parts?**

No. First check for a substitution pattern, especially an inner function paired with its derivative.

**What counts as an independent checkpoint pass?**

A correct result and a defensible method without consulting the worked solution.

**Why divide by k when integrating e to the k x?**

Differentiation would multiply by k. The antiderivative must compensate with one over k.

## Textbook orientation
Calculus bridge; supports Chapters 2 and 7

Optional reference: https://tutorial.math.lamar.edu/Classes/CalcII/CalcII.aspx

Original preparation material; not reproduced textbook exercises.
