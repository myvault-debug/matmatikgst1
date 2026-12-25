# Zgjidhje - Vargjet Aritmetike, Varianti 2

### Pjesa 1: Gjetja e vargut aritmetik

1. **Shprehja e anëtarëve përmes $a_1$ dhe $d$:** Duke përdorur formulën bazë $a_n = a_1 + (n - 1)d$:
    
    - $a_3 = a_1 + 2d$
        
    - $a_4 = a_1 + 3d$
        
    - $a_5 = a_1 + 4d$
        
    - $a_7 = a_1 + 6d$
        
2. **Zëvendësimi tek ekuacioni i parë ($2a_4 - a_5 = 2$):**
    

$$2(a_1 + 3d) - (a_1 + 4d) = 2$$

$$2a_1 + 6d - a_1 - 4d = 2$$

$$a_1 + 2d = 2 \implies \mathbf{a_1 = 2 - 2d}$$

3. **Zëvendësimi tek ekuacioni i dytë ($2a_3 + 2a_7 = 24$):** Pjesëtojmë të gjithë ekuacionin me $2$ për ta thjeshtuar:
    

$$a_3 + a_7 = 12$$

$$(a_1 + 2d) + (a_1 + 6d) = 12$$

$$2a_1 + 8d = 12$$

Pjesëtojmë përsëri me $2$:

  

$$a_1 + 4d = 6$$

4. **Gjetja e diferencës $d$ dhe kufizës së parë $a_1$:** Zëvendësojmë $a_1 = 2 - 2d$ tek ekuacioni i thjeshtuar $a_1 + 4d = 6$:
    

$$(2 - 2d) + 4d = 6$$

$$2 + 2d = 6 \implies 2d = 4 \implies \mathbf{d = 2}$$

Tani gjejmë $a_1$:

  

$$a_1 = 2 - 2(2) = 2 - 4 \implies \mathbf{a_1 = -2}$$

5. **Formula e anëtarit të përgjithshëm $a_n$ (e cila na duhet për limitin):**
    

$$a_n = a_1 + (n - 1)d = -2 + (n - 1) \cdot 2 = -2 + 2n - 2$$

$$\mathbf{a_n = 2n - 4}$$

### Pjesa 2: Njegësimi i limitit

Zëvendësojmë $a_n = 2n - 4$ në shprehjen e limitit:

$$\lim_{n \to \infty} \frac{3(2n - 4) - 1}{\sqrt{5n^2 + 2n + 1}} = \lim_{n \to \infty} \frac{6n - 12 - 1}{\sqrt{5n^2 + 2n + 1}} = \lim_{n \to \infty} \frac{6n - 13}{\sqrt{5n^2 + 2n + 1}}$$

1. **Pjesëtimi me fuqinë më të lartë të $n$:** Në emërues kemi $\sqrt{n^2} = n$, prandaj pjesëtojmë numëruesin me $n$ dhe shprehjen brenda rrënjës me $n^2$:
    

$$\lim_{n \to \infty} \frac{\frac{6n}{n} - \frac{13}{n}}{\sqrt{\frac{5n^2}{n^2} + \frac{2n}{n^2} + \frac{1}{n^2}}} = \lim_{n \to \infty} \frac{6 - \frac{13}{n}}{\sqrt{5 + \frac{2}{n} + \frac{1}{n^2}}}$$

2. **Kalimi në limit ($n \to \infty$):** Meqenëse $\frac{13}{n} \to 0$, $\frac{2}{n} \to 0$ dhe $\frac{1}{n^2} \to 0$:
    

$$\frac{6 - 0}{\sqrt{5 + 0 + 0}} = \frac{6}{\sqrt{5}}$$

3. **Racionalizimi i emëruesit (opsionale, por e rekomanduar në provim):**
    

$$\frac{6}{\sqrt{5}} \cdot \frac{\sqrt{5}}{\sqrt{5}} = \mathbf{\frac{6\sqrt{5}}{5}}$$





  
Nuk ka ndryshim shenje në mes; thjesht po i grupojmë termat.

Shprehja është:

2a1+6d−a1−4d2a1​+6d−a1​−4d

Mund ta shkruajmë me shenja “plus” para çdo termi:

2a1+6d+(−a1)+(−4d)2a1​+6d+(−a1​)+(−4d)

Tani i renditim/groupojmë termat e ngjashëm:

(2a1+(−a1))+(6d+(−4d))(2a1​+(−a1​))+(6d+(−4d))

që është e njëjtë me:

(2a1−a1)+(6d−4d)(2a1​−a1​)+(6d−4d)
