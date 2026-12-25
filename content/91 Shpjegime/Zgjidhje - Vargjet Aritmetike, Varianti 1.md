
### Pjesa e Parë: Gjetja e Vargut Aritmetik

**Kërkesa:** Të gjendet vargu aritmetik nëse $3a_2 - a_4 = -2$ dhe $a_3 + a_4 = 19$.

- **Hapi 1: Kuptimi i formulës bazë të vargut aritmetik**
    
    - Çdo anëtar i vargut ($a_n$) mund të shprehet në funksion të kufirit të parë $a_1$ dhe diferencës $d$ me anë të formulës:
        

$$a_n = a_1 + (n - 1)d$$

- **Hapi 2: Shprehja e anëtarëve të dhënë**
    
    - $a_2 = a_1 + d$
        
    - $a_3 = a_1 + 2d$
        
    - $a_4 = a_1 + 3d$
        
- **Hapi 3: Zëvendësimi tek ekuacionet**
    
    - Ekuacioni i parë ($3a_2 - a_4 = -2$):
        

$$3(a_1 + d) - (a_1 + 3d) = -2$$

$$3a_1 + 3d - a_1 - 3d = -2 \implies 2a_1 = -2 \implies \mathbf{a_1 = -1}$$

- Ekuacioni i dytë ($a_3 + a_4 = 19$):
    

$$(a_1 + 2d) + (a_1 + 3d) = 19 \implies 2a_1 + 5d = 19$$

- **Hapi 4: Zgjidhja e sistemit për të gjetur $d$**
    
    - Duke zëvendësuar $a_1 = -1$ tek ekuacioni i dytë:
        

$$2(-1) + 5d = 19 \implies -2 + 5d = 19 \implies 5d = 21 \implies \mathbf{d = \frac{21}{5} = 4.2}$$

- Meqenëse gjetëm $a_1 = -1$ dhe $d = 4.2$, vargu aritmetik është plotësisht i përcaktuar.
    

gjej an an=a1+(n-1)d


-1+(n-1)*21/5




















### Pjesa e Dytë: Njegësimi i Limitit

**Kërkesa:** Të njëhsohet limiti $\lim_{n \to \infty} \frac{3n}{\sqrt[3]{3n^3 + 5n^2 - 9}}$ (ose me $3a_n$ sipas variantit).

- **Hapi 1: Identifikimi i fuqisë më të lartë në emërues**
    
    - Nën rrënjën kubike ($\sqrt[3]{...}$), fuqia më e lartë e $n$ është $n^3$. Pasi del jashtë rrënjës kubike, fuqia e saj bëhet $\sqrt[3]{n^3} = n$.
        
- **Hapi 2: Pjesëtimi i numëruesit dhe emëruesit me $n$**
    
    - Pjesëtojmë çdo kufizë me fuqinë më të lartë të $n$ për të eliminuar pacaktueshmërinë:
        

$$\lim_{n \to \infty} \frac{\frac{3n}{n}}{\sqrt[3]{\frac{3n^3}{n^3} + \frac{5n^2}{n^3} - \frac{9}{n^3}}}$$

- **Hapi 3: Thjeshtimi dhe kalimi në limit**
    
    - Numëruesi bëhet $3$.
        
    - Nën rrënjë, termat me $n$ në emërues shkojnë në zero ($\frac{5}{n} \to 0$ dhe $\frac{9}{n^3} \to 0$).
        
    - Mbetet:
        

$$\frac{3}{\sqrt[3]{3 + 0 - 0}} = \frac{3}{\sqrt[3]{3}}$$

- **Hapi 4: Racionalizimi përfundimtar**
    
    - Duke thjeshtuar shprehjen, rezultati përfundimtar del $\sqrt[3]{9}$ ose $\sqrt[3]{3^2}$.
