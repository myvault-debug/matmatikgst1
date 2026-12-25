# Vlera absolute e parabolës (y = abs(x^2 - 6x + 8))

## Zgjidhja — si fitohen pikat

Nuk na duhet sistem ekuacionesh për këtë — thjesht zëvendësojmë vlera të ndryshme të $x$ në **një formulë të vetme**:

$$
y = \left|x^2 - 6x + 8\right|
$$

![[10.jpg]]

Mendoje si një makinë shitëse: fut një numër $x$, bëj llogaritë brenda shkronjave `| |`, ktheje përgjigjen pozitive (nëse është negative) dhe del lartësia $y$.

Kështu është ndërtuar secila nga ato 7 pika:

### 1. Nga vijnë pikat e veçanta (2, 3 dhe 4)

Para se të zgjedhim numra të rastësishëm për $x$, gjejmë vendet e sakta ku grafiku prek tokën dhe ku kthehet:

- **Prekjet e tokës (prerjet me boshtin $x$):** barazojmë pjesën brenda me zero dhe faktorizojmë:

    $$
    x^2 - 6x + 8 = 0 \implies (x - 2)(x - 4) = 0
    $$

    Kjo jep **$x = 2$** dhe **$x = 4$** — ato janë dy kthesat e mprehta në $(2, 0)$ dhe $(4, 0)$.

- **Kthesa e mesit (kulmi):** meqë parabola është simetrike, mesi ndodhet pikërisht midis $2$ dhe $4$, pra **$x = 3$** (mund të përdorësh edhe $x_v = -\dfrac{b}{2a} = -\dfrac{-6}{2 \cdot 1} = 3$).

### 2. Çdo pikë e llogaritur hap pas hapi

Tani thjesht zëvendësojmë $x = 0, 1, 2, 3, 4, 5, 6$ një nga një:

- **$x = 0$:**

    $$
    y = \left|0^2 - 6(0) + 8\right| = |0 - 0 + 8| = |8| = 8 \implies (0, 8)
    $$

- **$x = 1$:**

    $$
    y = \left|1^2 - 6(1) + 8\right| = |1 - 6 + 8| = |3| = 3 \implies (1, 3)
    $$

- **$x = 2$:**

    $$
    y = \left|2^2 - 6(2) + 8\right| = |4 - 12 + 8| = |0| = 0 \implies (2, 0)
    $$

    _(kënd i mprehtë nr. 1)_

- **$x = 3$:**

    $$
    y = \left|3^2 - 6(3) + 8\right| = |9 - 18 + 8| = |-1| = 1 \implies (3, 1)
    $$

    _(e kthyer lart nga $-1$ me shkronjat `| |`!)_

- **$x = 4$:**

    $$
    y = \left|4^2 - 6(4) + 8\right| = |16 - 24 + 8| = |0| = 0 \implies (4, 0)
    $$

    _(kënd i mprehtë nr. 2)_

- **$x = 5$:**

    $$
    y = \left|5^2 - 6(5) + 8\right| = |25 - 30 + 8| = |3| = 3 \implies (5, 3)
    $$

- **$x = 6$:**

    $$
    y = \left|6^2 - 6(6) + 8\right| = |36 - 36 + 8| = |8| = 8 \implies (6, 8)
    $$

Kjo është e gjithë hileja: **gjej rrënjët ($2, 4$) dhe mesin ($3$) së pari, pastaj zëvendëso disa numra majtas ($0, 1$) dhe djathtas ($5, 6$)** që të kesh mjaftueshëm pika për të vizatuar formën simetrike në trajtë W.
