Copy the text below and paste it into an Excalidraw text box. 

Note: Excalidraw does NOT read single `$...$` or Markdown (`#`, `**`, `---`). It only renders math with `$$...$$`. All single `$` and Markdown symbols have been removed below so it renders cleanly in Excalidraw.

---

COMMON FLOW FOR ALL THREE PROBLEMS

1. Try direct substitution first.
2. If you get 0/0, it is indeterminate.
3. Factor numerator and denominator.
4. Cancel the common factor, usually (x - a).
5. Substitute again into the simplified expression.

Important: In $$\lim_{x\to a}$$, x approaches a but x is not equal to a.
So canceling (x - a) is allowed because x - a is not 0 before the limit.


PROBLEM 1 (ORIGINAL): COMMON FACTOR + TRINOMIAL, LIMIT x -> 3

Problem:
$$\lim_{x\to 3}\frac{2x-6}{x^2-7x+12}$$

Step 1: Direct substitution
$$2(3)-6=0$$
$$3^2-7(3)+12=9-21+12=0$$
$$\frac{0}{0}$$
Indeterminate.

Step 2: Factor numerator by common factor
$$2x-6=2(x-3)$$
Why? Both terms divisible by 2:
$$2x=2\cdot x,\qquad 6=2\cdot 3$$
This is NOT because the limit approaches 3. It is because 6 divided by 2 is 3.
It happens that (x - 3) matches the denominator factor.

Step 3: Factor denominator trinomial
$$x^2-7x+12$$
Need two numbers that:
- multiply to 12
- add to -7
Numbers: -3 and -4
$$(-3)(-4)=12$$
$$(-3)+(-4)=-7$$
$$x^2-7x+12=(x-3)(x-4)$$

Step 4: Rewrite and cancel
$$\lim_{x\to3}\frac{2(x-3)}{(x-3)(x-4)}$$
Cancel (x - 3):
$$=\lim_{x\to3}\frac{2}{x-4}$$

Step 5: Substitute
$$\frac{2}{3-4}=\frac{2}{-1}=-2$$

Answer:
$$\boxed{-2}$$


PROBLEM 1B (PRACTICE YOU SOLVED): SAME TYPE, LIMIT x -> 2

Problem:
$$\lim_{x\to 2}\frac{3x-6}{x^2-5x+6}$$

Step 1: Direct substitution
$$\frac{3(2)-6}{2^2-5(2)+6}=\frac{6-6}{4-10+6}=\frac{0}{0}$$

Step 2: Factor numerator
$$3x-6=3(x-2)$$
Why? Both terms divisible by 3, and 6 divided by 3 is 2.

Step 3: Factor denominator
$$x^2-5x+6$$
Numbers that multiply to 6 and add to -5: -2 and -3.
$$(-2)(-3)=6$$
$$(-2)+(-3)=-5$$
$$x^2-5x+6=(x-2)(x-3)$$

Step 4: Cancel
$$\lim_{x\to2}\frac{3(x-2)}{(x-2)(x-3)}$$
Cancel (x - 2):
$$=\lim_{x\to2}\frac{3}{x-3}$$

Step 5: Substitute
$$\frac{3}{2-3}=\frac{3}{-1}=-3$$

Answer:
$$\boxed{-3}$$

Warning: You wrote (-2)+(-3)=5. That was wrong. It must be -5.


PROBLEM 2 (LAST PROBLEM): NUMERATOR (x-3) + DIFFERENCE OF SQUARES, LIMIT x -> 3

Problem:
$$\lim_{x\to 3}\frac{x-3}{2x^2-18}$$

Step 1: Direct substitution
Numerator:
$$3-3=0$$
Denominator:
$$2(3)^2-18=2(9)-18=18-18=0$$
$$\frac{0}{0}$$
Indeterminate.

Step 2: Numerator
$$x-3$$
Already a factor. Nothing to pull out.

Step 3: Factor denominator
$$2x^2-18$$
Both terms divisible by 2:
$$2x^2=2\cdot x^2,\qquad 18=2\cdot 9$$
$$2x^2-18=2(x^2-9)$$
The 2 is a common factor, not a common denominator.

Then:
$$x^2-9=x^2-3^2$$
Difference of squares:
$$a^2-b^2=(a-b)(a+b)$$
Here a = x, b = 3:
$$x^2-9=(x-3)(x+3)$$
Therefore:
$$2x^2-18=2(x-3)(x+3)$$

Step 4: Rewrite and cancel
$$\lim_{x\to3}\frac{x-3}{2(x-3)(x+3)}$$
Cancel (x - 3):
$$=\lim_{x\to3}\frac{1}{2(x+3)}$$

Why does top become 1? Because:
$$\frac{x-3}{x-3}=1$$
NOT because 3 - 3 = 1. We cancel the whole factor first.

Step 5: Substitute
$$\frac{1}{2(3+3)}=\frac{1}{2(6)}=\frac{1}{12}$$

Answer:
$$\boxed{\frac{1}{12}}$$


HOW TO TELL THE THREE PROBLEMS APART

Problem 1 (Original):
$$\lim_{x\to 3}\frac{2x-6}{x^2-7x+12}$$
- Limit is 3
- Numerator has coefficient 2: $$2x-6=2(x-3)$$
- Denominator is trinomial: $$x^2-7x+12=(x-3)(x-4)$$
- Cancel (x - 3)
- Answer: -2

Problem 1B (Practice):
$$\lim_{x\to 2}\frac{3x-6}{x^2-5x+6}$$
- Limit is 2
- Numerator has coefficient 3: $$3x-6=3(x-2)$$
- Denominator is trinomial: $$x^2-5x+6=(x-2)(x-3)$$
- Cancel (x - 2)
- Answer: -3

Problem 2 (Last):
$$\lim_{x\to 3}\frac{x-3}{2x^2-18}$$
- Limit is 3
- Numerator is already just (x - 3), no coefficient
- Denominator has common factor 2, then difference of squares: $$2(x^2-9)=2(x-3)(x+3)$$
- Cancel (x - 3)
- Answer: 1/12


DIFFERENCE OF SQUARES NOTES (FOR PROBLEM 2)

Formula:
$$a^2-b^2=(a-b)(a+b)$$

When to use:
1. Two terms
2. Minus sign between them
3. Both are perfect squares

Examples:
$$x^2-9=(x-3)(x+3)$$
$$x^2-16=(x-4)(x+4)$$
$$x^2-25=(x-5)(x+5)$$
$$4x^2-9=(2x)^2-3^2=(2x-3)(2x+3)$$

Why one minus and one plus?
$$(x-3)(x+3)=x^2+3x-3x-9=x^2-9$$
Middle terms cancel: $$+3x-3x=0$$
Last term negative: $$(-3)(+3)=-9$$

If both signs same:
$$(x+3)^2=x^2+6x+9$$
Wrong because gives +9 and middle term 6x.
$$(x-3)^2=x^2-6x+9$$
Wrong because gives +9 and middle term -6x.

When NOT to use:
$$x^2+9$$
Plus, not difference.
$$x^2-5x+6$$
Three terms, use product/sum instead.


MISTAKES TO AVOID

1. Do not substitute before canceling if you get 0/0.
2. Do not say (x - 3) becomes 1 because 3 - 3 = 1.
It becomes 1 because $$\frac{x-3}{x-3}=1$$
3. Do not pull out a common factor if it is not common.
$$2x-7$$ cannot become $$2(x-\cdots)$$
4. Do not confuse common factor with common denominator.
5. For trinomials, check signs:
$$(-2)+(-3)=-5$$
not +5.
6. For difference of squares, signs are opposite:
$$(x-3)(x+3)$$
7. Do not forget coefficient 2 in Problem 2:
$$\frac{1}{2(x+3)}$$
8. Cancel factors, not individual terms.


QUICK CHECKLIST BEFORE FINAL ANSWER

- Did direct substitution give 0/0?
- Did I factor numerator fully?
- Did I factor denominator fully?
- Is there a common factor to cancel?
- After canceling, did I substitute into the simplified expression?
- Did I keep all coefficients like 2 or 3?
- Are signs correct?

---

> [!info] Lista e plotë e detyrave: [[Renditja e detyrave|Renditja e detyrave]]
