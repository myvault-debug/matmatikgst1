# Zgjidhje - Vargjet Aritmetike, Varianti 4

### Pjesa 1: Gjetja e vargut aritmetik

1. **Shprehim kufizat e dhëna përmes kufizës së parë ($a_1$) dhe diferencës ($d$)** duke përdorur formulën bazë $a_n = a_1 + (n - 1)d$:
    
    - $a_2 = a_1 + d$
        
    - $a_3 = a_1 + 2d$
        
    - $a_5 = a_1 + 4d$
        
2. **Zëvendësojmë tek ekuacioni i parë ($3a_3 - 4a_2 = 2$):**
    
    $$3(a_1 + 2d) - 4(a_1 + d) = 2$$
    
    $$3a_1 + 6d - 4a_1 - 4d = 2$$
    
    $$-a_1 + 2d = 2 \implies \mathbf{a_1 = 2d - 2}$$
    
3. **Zëvendësojmë tek ekuacioni i dytë ($a_5 + 2a_2 = 12$):**
    
    $$(a_1 + 4d) + 2(a_1 + d) = 12$$
    
    $$a_1 + 4d + 2a_1 + 2d = 12$$
    
    $$3a_1 + 6d = 12$$
    
    Pjesëtojmë të gjithë ekuacionin me $3$ për ta thjeshtuar:
    
    $$a_1 + 2d = 4$$
    
4. **Zgjidhim sistemin për të gjetur $d$ dhe $a_1$:** Zëvendësojmë $a_1 = 2d - 2$ tek ekuacioni i thjeshtuar $a_1 + 2d = 4$:
    
    $$(2d - 2) + 2d = 4$$
    
    $$4d - 2 = 4$$
    
    $$4d = 6 \implies d = \frac{6}{4} = \mathbf{\frac{3}{2}} \quad (\text{ose } 1.5)$$
    
    Tani gjejmë kufizën e parë $a_1$:
    
    $$a_1 = 2\left(\frac{3}{2}\right) - 2 = 3 - 2 \implies \mathbf{a_1 = 1}$$
    
5. **Gjejmë formulën e anëtarit të përgjithshëm ($a_n$):**
    
    $$a_n = a_1 + (n - 1)d = 1 + (n - 1)\cdot \frac{3}{2}$$
    
    $$a_n = 1 + \frac{3}{2}n - \frac{3}{2}$$
    
    $$\mathbf{a_n = \frac{3}{2}n - \frac{1}{2}} \quad \left(\text{ose } \frac{3n - 1}{2}\right)$$
    

### Pjesa 2: Njehsimi i limitit

Zëvendësojmë $a_n = \frac{3n - 1}{2}$ në shprehjen e limitit:

  

$$\lim_{n \to \infty} \frac{2\left(\frac{3n - 1}{2}\right) - 1}{\sqrt{8n^3 - 2n^2 - 1}} = \lim_{n \to \infty} \frac{(3n - 1) - 1}{\sqrt{8n^3 - 2n^2 - 1}} = \lim_{n \to \infty} \frac{3n - 2}{\sqrt{8n^3 - 2n^2 - 1}}$$

1. **Identifikojmë fuqinë më të lartë në emërues:** Nën rrënjën katrore kemi $n^3$, e cila kur del jashtë rrënjës bëhet $\sqrt{n^3} = n^{3/2}$ (ose $n\sqrt{n}$).
    
2. **Pjesëtojmë numëruesin me $n^{3/2}$ dhe shprehjen brenda rrënjës me $n^3$:**
    
    $$\lim_{n \to \infty} \frac{\frac{3n}{n^{3/2}} - \frac{2}{n^{3/2}}}{\sqrt{\frac{8n^3}{n^3} - \frac{2n^2}{n^3} - \frac{1}{n^3}}} = \lim_{n \to \infty} \frac{\frac{3}{\sqrt{n}} - \frac{2}{n\sqrt{n}}}{\sqrt{8 - \frac{2}{n} - \frac{1}{n^3}}}$$
    
3. **Kalojmë në limit ($n \to \infty$):** Meqenëse të gjitha thyesat me $n$ në emërues shkojnë në $0$:
    
    $$\frac{0 - 0}{\sqrt{8 - 0 - 0}} = \frac{0}{\sqrt{8}} = \mathbf{0}$$
    

Vlera e limitit është **$0$**.
