# Faktorizimi i polinomeve: binom vs trinom

Yes — you have noticed a **real and useful pattern**, but let me sharpen it so you don’t get trapped later.

## The real rule: it depends on the **number of terms in each polynomial**, not on whether it is on top or bottom

You said:

> if they are on top 2 numbers then do that action, if bottom do the other action for the 3 numbers

That happened to be true in these problems, but the **position (numerator/denominator) is not what decides the method**. What decides the method is:

- **2 terms** → binomial → common factor, then difference of squares / difference of cubes
- **3 terms** → trinomial → find two numbers that multiply to the constant and add to the middle coefficient

You could easily have a trinomial on top and a binomial on the bottom. The method follows the **shape of the polynomial**, not its location.

---

## Action 1: Two terms (binomial)

Example:

$$
2x^2-18
$$

Step 1 — pull out the common factor:

$$
2x^2-18=2(x^2-9)
$$

Step 2 — recognize difference of squares:

$$
x^2-9=x^2-3^2=(x-3)(x+3)
$$

So:

$$
2x^2-18=2(x-3)(x+3)
$$

Same with:

$$
3x^2-27=3(x^2-9)=3(x-3)(x+3)
$$

So your description — “divide equally, make $9-x^2$, strip to core” — is exactly right. You are:

1. Factoring out the common number
2. Seeing a difference of squares
3. Splitting it as $(a-b)(a+b)$

---

## Action 2: Three terms (trinomial)

Example:

$$
x^2-7x+12
$$

You need two numbers that:

- **multiply** to $12$ (the constant term)
- **add** to $-7$ (the middle coefficient)

Those numbers are $-3$ and $-4$:

$$
(-3)(-4)=12,\qquad (-3)+(-4)=-7
$$

So:

$$
x^2-7x+12=(x-3)(x-4)
$$

Your description is correct: with three terms you look for two numbers that multiply to the last number and add/subtract to the middle number.

---

## Important correction

The choice is **not** “top = 2 terms, bottom = 3 terms.” The choice is:

$$
\boxed{\text{Count the terms in each polynomial separately.}}
$$

Then apply the matching method to **that** polynomial.

For example, if you had

$$
\frac{x^2-7x+12}{2x^2-18}
$$

then the **top** is a trinomial (use the two-numbers method) and the **bottom** is a binomial (use common factor + difference of squares). The methods would be reversed, but the logic is the same.

---

## The safe order to follow

For **every** polynomial, in this order:

1. **Check for a common factor first** (always, whether 2 or 3 terms).
2. If **2 terms remain** → difference of squares or difference/sum of cubes.
3. If **3 terms remain** → find two numbers that multiply to the constant and add to the middle coefficient.

Example showing step 1 matters:

$$
2x^2-14x+24
$$

It has 3 terms, but first pull out $2$:

$$
2(x^2-7x+12)=2(x-3)(x-4)
$$

---

## Summary

Your instinct is right, but phrase it like this:

- **Two terms** → common factor, then difference of squares/cubes.
- **Three terms** → two numbers that multiply to the constant and add to the middle.
- **Position (top/bottom) does not matter** — only the structure of each polynomial matters.
- **Always check for a common factor first.**

That rule will work for all the variants you are solving.
