# Vargu aritmetik dhe limitet me rrënjë (rregulla dhe gabime)

### Gjetja e $a_1$ dhe $d$ (Sistemet e ekuacioneve)

- **Mos harro të shumëzosh $a_1$ me koeficientin e tij:** Kur gjete $a_1 = 3$ dhe kishe $2a_1 + 5d = 31$, duhet të zëvendësosh $2 \cdot 3 = 6$ (jo $2$) dhe pastaj $31 - 6 = 25$.
    
- **Zbritja / Mbledhja për të eliminuar:**
    
    - Shenja **të kundërta** ($-a_1$ dhe $+a_1$) → **MBLIDH** ekuacionet.
        
    - Shenja **të njëjta** ($+2d$ dhe $+2d$) → **ZBRIT** ekuacionet.
        
    - Rendi i ekuacioneve (cili i pari) nuk e ndryshon rezultatin, vetëm shenjat e ndërmjetme; vendos të madhin lart për të shmangur minuset.
        
- **Kur koeficientët nuk përputhen:** Nëse ke $a_1 + 3d = 9$ dhe $5a_1 + 7d = 29$, shumëzo ekuacionin e parë me $5$ që të dyja të kenë $5a_1$, pastaj zbrit.
    
- **Kur koeficienti i $a_1$ është > 1:** $2a_1 + nd$ nuk mund të kthehet drejtpërdrejt në një $a_k$ të vetëm (përveç kur $d$ është çift, p.sh. $2a_1 + 6d = 2a_4$). Nëse është tek (si $2a_1 + 5d$), zëvendëso $a_1$ ose përdor eliminimin.
    
- **Kur $a_1 + kd = \text{numër}$:** Kjo është thjesht $a_{k+1}$. (P.sh. $a_1 + 2d = a_3$).
    

### 2. Pjesëtimi dhe Zbritja (Gabimi më i shpeshtë)

- **$2d = 6$ NUK zgjidhet me zbritje:** $2d$ është shumëzim ($2 \times d$). Për të hequr $2$-shin, **PJESËTO** me $2$ ($d = 6/2 = 3$), **mos zbrit** $2$! (Gabimi: $2d - 2 = 6 - 2 \implies d = 4$ është gabim).
    
- **Kur pjesëton një ekuacion, pjesëto TË GJITHA termat:** $4a_1 + 6d = 20 \xrightarrow{\div 2} 2a_1 + 3d = 10$. Mos harro $6d$ të bëhet $3d$ dhe $20$ të bëhet $10$.
    
- **Kur pjesëton me numër negativ:** Shenjat ndryshojnë të dyja anët: $-2a_1 - 2d = -12 \xrightarrow{\div (-2)} a_1 + d = 6$.
    
- **$a_1 - a_1 = 0$:** Kur zbret dy ekuacione $(a_1 + 4d) - (a_1 + 2d)$, $a_1$-të zhduken plotësisht (bëhen $0$), nuk mbetet `2`.
    
- **Mos zbrit dy herë:** Nëse ke $-2a_1 - 2d = -12$, dhe mbledh me $+2a_1 + 3d = 10$, ana e djathtë është $-12 + 10 = -2$ (jo $+12 - 10$ pa ndryshuar anën e majtë).
    

### 3. Kujdes me shenjat dhe thjeshtimin e $a_n$

- **Rregulla e shenjave në lëvizje:** $-a_1 + 3 = 2 \implies -a_1 = 2 - 3 = -1$ (jo $2 - 2 = -3$). Nga ana e majtë hiqet $+3$, në të djathtë zbritet $3$.
    
- **Mbledhja e termave të ngjashëm:** $2 + 4n - 4$: mblidhen vetëm konstantet ($2 - 4 = -2$), $4n$ mbetet vetë ($4n - 2$). Nuk bëhet $2 + 4n = 6n$ sepse njëri ka $n$ dhe tjetri s'ka.
    
- **Rendi i shkrimit:** $-2 + 4n$ thjesht rirenditet në $4n - 2$ (komutativiteti).
    
- **$3 - 2 = +1$:** $3 + (2n - 2) = 2n + 1$, jo $2n - 1$.
    
- **Kllapat në shumëzim:** Gjithmonë shkruaj $3(4n - 2)$ me kllapa; pa kllapa $3 \cdot 4n - 2$ është gabim.
    

### 4. Limitët dhe Rrënjët

- **Zëvendësimi i numrit në limit:** Numri si $-4$ ose $-1$ në numëruesin e limitit vjen direkt nga formula e dhënë (p.sh. $a_n - 4$); nuk e shpik vetë. Nëse formula është $3a_n$, thjesht zëvendëso $a_n$ dhe shumëzo me $3$ (pa shtuar asgjë).
    
- **Fuqia e rrënjës:** $\sqrt[k]{n^p} = n^{p/k}$.
    
    - $\sqrt{n^2} = n^1$ (fuqia 1)
        
    - $\sqrt[3]{n^3} = n^1$ (fuqia 1)
        
    - $\sqrt{n^3} = n^{1.5}$ (fuqia 1.5)
        
    - $\sqrt{n^4} = n^2$ (fuqia 2)
        
- **Krahasimi i fuqive (numëruesi vs emëruesi):**
    
    - Fuqitë e barabarta ⟹ limiti është raporti i koeficientëve (p.sh. $\frac{12}{23}$).
        
    - Emëruesi më i madh (fuqia poshtë > lart) ⟹ limiti = $0$.
        
    - Numëruesi më i madh ⟹ limiti = $\infty$.
        
- **Pjesëtimi me $n$ brenda rrënjës:** Nëse pjesëton numëruesin dhe emëruesin jashtë me $n$, brenda rrënjës katrore pjesëto me $n^2$; brenda rrënjës kubike me $n^3$. **KURRË** të pjesëtosh lart me $n$ dhe poshtë me $n^3$ brenda rrënjës katrore (jo të njëjtat fuqi!).
    
- **Thjeshtimi i rrënjës:** $\frac{15}{4}\sqrt[3]{3}$ NUK bëhet $\frac{5}{4}\sqrt[3]{3}$. Nuk mund të pjesëtosh vetëm numëruesin me $3$ pa pjesëtuar edhe emëruesin.
    
- **Koeficienti i rrënjës:** $\sqrt[3]{2n^3}$ është $n\sqrt[3]{2}$, jo $2n$. Numri mbetet brenda rrënjës!






Këtu janë shënimet e plota në shqip për limitet me rrënjë, kuptimin e rrënjëve dhe të gjitha gabimet/rregullat që dolën gjatë ushtrimeve:

---

# SHËNIME: VARGU ARITMETIK & LIMITET ME RRËNJË

## 1. Kuptimi i rrënjëve (√ dhe ∛)

* **Rrënja katrore \(\sqrt{x}\)** (indeksi është 2, nuk shkruhet):
  * Pyetja: *Cili numër shumëzuar me vetveten 2 herë jep \(x\)?*
  * Shembull: \(\sqrt{4} = 2\) sepse \(2 \times 2 = 4\)
  * Shembull: \(\sqrt{9} = 3\) sepse \(3 \times 3 = 9\)
  * **Nuk e dyfishon numrin** — nuk bëhet \(2 \times 4\).

* **Rrënja kubike \(\sqrt[3]{x}\)** (indeksi 3):
  * Pyetja: *Cili numër shumëzuar me vetveten 3 herë jep \(x\)?*
  * Shembull: \(\sqrt[3]{8} = 2\) sepse \(2 \times 2 \times 2 = 8\)
  * Shembull: \(\sqrt[3]{27} = 3\) sepse \(3 \times 3 \times 3 = 27\)

* **Rrënja \(k\)-të \(\sqrt[k]{x}\)**:
  * Numri që shumëzohet me vetveten \(k\) herë jep \(x\).

* **Si zbërthehet rrënja me \(n\):**
  \[
  \sqrt[k]{c \cdot n^p} = \sqrt[k]{c} \cdot n^{p/k}
  \]
  * Shembull: \(\sqrt{4n^3} = \sqrt{4} \cdot \sqrt{n^3} = 2 \cdot n^{3/2} = 2n^{1.5}\)
  * Shembull: \(\sqrt[3]{2n^3} = \sqrt[3]{2} \cdot n^{3/3} = \sqrt[3]{2}\cdot n\)

---

## 2. Si të gjendet fuqia (dominantja) e \(n\)

Krahasohen vetëm termat me fuqinë më të lartë të \(n\) (të tjerët hidhen poshtë):

1. **Lart (numëruesi):** Shiko eksponentin më të madh të \(n\).
   * \(12n - 6 \rightarrow\) fuqia = **1**
   * \(3n^2 + 5n \rightarrow\) fuqia = **2**

2. **Poshtë (emëruesi):** Merr eksponentin më të madh **brenda rrënjës** dhe **pjesto me indeksin e rrënjës**:
   \[
   \text{Fuqia poshtë} = \frac{\text{eksponenti brenda rrënjës}}{\text{indeksi i rrënjës}}
   \]
   * \(\sqrt{5n^2} \rightarrow \frac{2}{2} = 1\)
   * \(\sqrt[3]{2n^3} \rightarrow \frac{3}{3} = 1\)
   * \(\sqrt{4n^3} \rightarrow \frac{3}{2} = 1.5\)
   * \(\sqrt{3n^4} \rightarrow \frac{4}{2} = 2\)

---

## 3. Rregulli i krahasimit dhe rezultati i limitit

| Krahasimi (Lart vs Poshtë) | Kush fiton? | Rezultati |
|---|---|---|
| **Të barabarta** | Barazohen | Raporti i koeficientëve (rrënja mbetet poshtë) |
| **Poshtë > Lart** | Emëruesi | **\(0\)** |
| **Lart > Poshtë** | Numëruesi | **\(\infty\)** |

* Shembull i barabartë: \(\frac{12n}{\sqrt[3]{2n^3}} \rightarrow \frac{12}{\sqrt[3]{2}}\)
* Shembull poshtë më i madh: \(\frac{2n}{\sqrt{3n^4}}\) (1 < 2) \(\rightarrow 0\)
* Shembull lart më i madh: \(\frac{n^2}{\sqrt{3n^2}}\) (2 > 1) \(\rightarrow \infty\)

---

## 4. Si të pjesëtohet hap pas hapi (shkrimi i detyruar)

Për të mos humbur fuqitë, pjesëto **numëruesin dhe emëruesin jashtë** me të njëjtën fuqi \(n^m\). Ajo që pjesëton jashtë rrënjës, brenda rrënjës shumëzohet me indeksin \(k\):

* Nëse jashtë pjesëton me \(n\) \(\rightarrow\) brenda rrënjës katrore pjesëto me \(n^2\); brenda rrënjës kubike me \(n^3\).
* Nëse jashtë pjesëton me \(n^{1.5} = \sqrt{n^3}\) \(\rightarrow\) brenda rrënjës katrore pjesëto me \(n^3\).

**Shembull me \(n^{1.5}\):**
\[
\lim_{n\to\infty}\frac{-2n+9}{\sqrt{4n^3-4n+1}}
= \lim_{n\to\infty}
\frac{\frac{-2n}{n^{1.5}}+\frac{9}{n^{1.5}}}
{\sqrt{\frac{4n^3}{n^3}-\frac{4n}{n^3}+\frac{1}{n^3}}}
\]
\[
= \lim_{n\to\infty}
\frac{-\frac{2}{n^{0.5}}+\frac{9}{n^{1.5}}}
{\sqrt{4-\frac{4}{n^2}+\frac{1}{n^3}}}
= \frac{0+0}{\sqrt{4}}
= \frac{0}{2} = 0
\]

---

## 5. GABIMET E SHFAQURA DHE RREGULLAT E ARTA

### A. Gabime në rrënjë dhe limit:
1. **Mos pjesëto me fuqi të ndryshme lart e poshtë:** Nuk lejohet lart të pjesëtosh me \(n\) dhe poshtë brenda rrënjës me \(n^3\) (sepse jashtë \(n^3\) brenda rrënjës katrore është \(n^{1.5}\), jo \(n\)).
2. **Mos nxirr gabim koeficientin e rrënjës:** \(\sqrt[3]{2n^3} = n\sqrt[3]{2}\), nuk bëhet \(2n\). Numri mbetet brenda rrënjës kur nuk është fuqi e plotë e indeksit.
3. **Mos thjeshto vetëm lart:** \(\frac{15}{\sqrt[3]{4}}\) NUK bëhet \(\frac{5}{\sqrt[3]{4}}\) pa pjesëtuar edhe poshtë.
4. **Numri i dhënë në limit:** Nëse formula është \(a_n - 4\), \(-4\) vjen nga detyra. Zëvendëso \(a_n\) një herë, bëje llogaritjen dhe hiqe \(-4\) (mos e zbrit dy herë). Nëse është \(3a_n\), shumëzo \(a_n\) me 3, mos shto gjë tjetër.
5. **\(n/n^2 \neq 1\):** \(\frac{2n}{n^2} = \frac{2}{n} \to 0\). Emëruesi më i madh e dërgon thyesën në 0.

### B. Gabime në gjetjen e \(a_1\) dhe \(d\) (që prishin gjithë limitin):
1. **\(2d\) zgjidhet me PJESËTIM, jo zbritje:** \(2d = 6 \rightarrow d = 6/2 = 3\). Gabim është të bësh \(6 - 2 = 4\).
2. **Kur pjesëton ekuacionin, pjesëto të gjithë termat:** \(4a_1 + 6d = 20 \xrightarrow{\div 2} 2a_1 + 3d = 10\) (mos harro \(6d\) dhe \(20\)).
3. **Kur zëvendëson \(a_1\):** Nëse ke \(2a_1 + 5d = 31\) dhe \(a_1 = 3\), vendos \(2 \cdot 3 = 6\) (jo 2) dhe bëj \(31 - 6 = 25\).
4. **Eliminimi i variablave:**
   * Shenja të kundërta (\(-a_1\) dhe \(+a_1\)) \(\rightarrow\) **MBLIDH**.
   * Shenja të njëjta (\(+2d\) dhe \(+2d\)) \(\rightarrow\) **ZBRIT**.
   * Rendi i ekuacioneve nuk ndryshon rezultatin, vetëm shenjat e ndërmjetme.
5. **Kujdes me shenjat negative:** \(-a_1 + 3 = 2 \rightarrow -a_1 = 2 - 3 = -1 \rightarrow a_1 = 1\). Gjithmonë hiqet termi me shenjën e vet e kundërta.
6. **Mbledhja e termave të ngjashëm:** \(3 + (2n - 2) = 2n + 1\) (\(3-2=+1\)), jo \(2n-1\). Konstantet me konstantet, \(n\) me \(n\).
7. **Kllapat në shumëzim:** Shkruaj gjithmonë \(3(4n-2)\), sepse \(3 \cdot 4n - 2 \neq 3(4n-2)\).
8. **Njohja e termit nga formula:** \(a_1 + kd = a_{k+1}\) (p.sh. \(a_1 + 2d = a_3\)). Nëse koeficienti i \(a_1\) është > 1, nuk kthehet direkt në një term të vetëm (duhet zëvendësim ose eliminim).
