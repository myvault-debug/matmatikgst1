# Zgjidhje - Vargjet Aritmetike, Varianti 3

### Pjesa 1: Gjetja e vargut aritmetik

Për të gjetur kufizën e parë ($a_1$) dhe diferencën ($d$), shprehim anëtarët e dhënë përmes formulës bazë $a_n = a_1 + (n - 1)d$:

  

- $a_2 = a_1 + d$
    
- $a_3 = a_1 + 2d$
    
- $a_4 = a_1 + 3d$
    

1. **Zëvendësojmë në ekuacionin e parë ($2a_3 - a_2 = 9$):**
    
    $$2(a_1 + 2d) - (a_1 + d) = 9$$
    
    $$2a_1 + 4d - a_1 - d = 9$$
    
    $$a_1 + 3d = 9 \implies a_1 = 9 - 3d$$
    
2. **Zëvendësojmë në ekuacionin e dytë ($4a_2 + a_4 = 29$):**
    
    $$4(a_1 + d) + (a_1 + 3d) = 29$$
    
    $$4a_1 + 4d + a_1 + 3d = 29$$
    
    $$5a_1 + 7d = 29$$
    
3. **Zgjidhim sistemin e ekuacioneve:** Zëvendësojmë $a_1 = 9 - 3d$ tek ekuacioni i dytë:
    
    $$5(9 - 3d) + 7d = 29$$
    
    $$45 - 15d + 7d = 29$$
    
    $$45 - 8d = 29$$
    
    $$-8d = 29 - 45$$
    
    $$-8d = -16 \implies \mathbf{d = 2}$$
    
    Tani gjejmë kufizën e parë $a_1$:
    
    $$a_1 = 9 - 3(2) = 9 - 6 \implies \mathbf{a_1 = 3}$$
    
4. **Gjetja e anëtarit të përgjithshëm ($a_n$):**
    
    $$a_n = a_1 + (n - 1)d = 3 + (n - 1) \cdot 2 = 3 + 2n - 2$$
    
    $$\mathbf{a_n = 2n + 1}$$
    

Vargu aritmetik është **$3, 5, 7, 9, \dots$** me anëtar të përgjithshëm $a_n = 2n + 1$.

  

### Pjesa 2: Njehsimi i limitit

Zëvendësojmë $a_n = 2n + 1$ në shprehjen e limitit:

  

$$\lim_{n \to \infty} \frac{(2n + 1) - 4}{\sqrt{3n^4 - 2n - 3}} = \lim_{n \to \infty} \frac{2n - 3}{\sqrt{3n^4 - 2n - 3}}$$

1. **Identifikojmë fuqinë më të lartë në emërues:** Nën rrënjën katrore kemi $n^4$, e cila kur del jashtë rrënjës bëhet $\sqrt{n^4} = n^2$.
    
2. **Pjesëtojmë numëruesin me $n^2$ dhe shprehjen brenda rrënjës me $n^4$:**
    
    $$\lim_{n \to \infty} \frac{\frac{2n}{n^2} - \frac{3}{n^2}}{\sqrt{\frac{3n^4}{n^4} - \frac{2n}{n^4} - \frac{3}{n^4}}} = \lim_{n \to \infty} \frac{\frac{2}{n} - \frac{3}{n^2}}{\sqrt{3 - \frac{2}{n^3} - \frac{3}{n^4}}}$$
    
3. **Kalojmë në limit ($n \to \infty$):** Meqenëse thyesat ku $n$ është në emërues shkojnë në $0$ ($\frac{2}{n} \to 0$, $\frac{3}{n^2} \to 0$, $\frac{2}{n^3} \to 0$, $\frac{3}{n^4} \to 0$):
    
    $$\frac{0 - 0}{\sqrt{3 - 0 - 0}} = \frac{0}{\sqrt{3}} = \mathbf{0}$$
    

Vlera e limitit është **$0$**.



Yes.

4a2+a4=4(a1+d)+(a1+3d)=5a1+7d=294a2​+a4​=4(a1​+d)+(a1​+3d)=5a1​+7d=29. Correct.

i found these but im puuzzeled about th enext step what would be th enext step explain concisley

1. **Analyze the User's Request:**
    
    - The user has correctly found the two linear equations in a1a1​ and dd:
        
        1. a1+3d=9a1​+3d=9
            
        2. 5a1+7d=295a1​+7d=29
            
    - They are puzzled about the next step to solve this system of equations.
        
    - They want a **concise explanation** of the next step.
        
2. **Determine the Next Step:**
    
    - Unlike previous problems where both equations had the same coefficient for a1a1​ (e.g., a1+2d=7a1​+2d=7 and a1+4d=13a1​+4d=13) allowing simple subtraction, here the coefficients are 11 and 55.
        
    - Need to eliminate a1a1​ (or dd, but eliminating a1a1​ is easiest because multiplying by 5 is simple).
        
    - Method: Multiply equation 1 by 5, then subtract from equation 2 (or substitute a1=9−3da1​=9−3d into equation 2).
        
    - Let's show the substitution/elimination method concisely.
        
3. **Formulate Concise Explanation:**
    
    - Method 1 (Substitution - often very intuitive):
        
        - From eq 1: a1=9−3da1​=9−3d.
            
        - Plug into eq 2: 5(9−3d)+7d=295(9−3d)+7d=29.
            
        - Solve: 45−15d+7d=29  ⟹  45−8d=29  ⟹  16=8d  ⟹  d=245−15d+7d=29⟹45−8d=29⟹16=8d⟹d=2.
            
        - Then a1=9−3(2)=3a1​=9−3(2)=3.
            
    - Method 2 (Elimination by matching a1a1​):
        
        - Multiply eq 1 by 5: 5a1+15d=455a1​+15d=45.
            
        - Subtract eq 2: (5a1+15d)−(5a1+7d)=45−29  ⟹  8d=16  ⟹  d=2(5a1​+15d)−(5a1​+7d)=45−29⟹8d=16⟹d=2.
            
    - Keep it super concise as requested. Highlight the key difference: you must multiply one equation first so the a1a1​ coefficients match, because they aren't both 1 anymore.
        
4. **Refine Output:** Keep it short, clear, no fluff.
    

Because the coefficients of a1a1​ are different (11 and 55), you can't just subtract directly. You must first **match them**.

**Next step (Elimination or Substitution):**

1. **Multiply the first equation by 5:**
    
    5(a1+3d)=5(9)  ⟹  5a1+15d=455(a1​+3d)=5(9)⟹5a1​+15d=45
2. **Subtract the second equation from it** to cancel 5a15a1​:
    
    (5a1+15d)−(5a1+7d)=45−29(5a1​+15d)−(5a1​+7d)=45−298d=16  ⟹  d=28d=16⟹d=2
3. **Put d=2d=2 back into the first equation:**
    
    a1+3(2)=9  ⟹  a1=3a1​+3(2)=9⟹a1​=3

_(Alternative: From eq 1 write a1=9−3da1​=9−3d and substitute into 5a1+7d=295a1​+7d=29 — same result.)_

why multyply by five exactly concise

1. **Understand the user's question:** The user is asking _why_ we specifically multiply by 5 in the previous step (to solve the system: a1+3d=9a1​+3d=9 and 5a1+7d=295a1​+7d=29).
    
2. **Determine the core mathematical reason:** To use elimination, the coefficients of one variable (here a1a1​) must be the same in both equations so they cancel when subtracted. In the second equation, the coefficient of a1a1​ is 55. In the first, it is 11. Multiplying the first equation by 55 makes its a1a1​ coefficient 1×5=51×5=5, matching the second equation.
    
3. **Formulate a concise answer:** State directly that 5 is the coefficient of a1a1​ in the second equation, and multiplying the first by 5 makes the a1a1​ terms match so they cancel. (Or mention that you could also multiply the second by 1, etc., or alternatively match dd, though 5 is simplest). Keep it very brief and clear as requested ("concise").
    

You multiply by **5** to make the number in front of a1a1​ match the other equation.

- First equation: **11**a1+3d=9a1​+3d=9
    
- Second equation: **55**a1+7d=29a1​+7d=29
    

Since the second has **5a15a1​**, multiplying the first equation by 55 turns 1a11a1​ into **5a15a1​**. Then the 5a15a1​ terms cancel when you subtract, leaving only dd.

_(In short: multiply by the coefficient of a1a1​ in the other equation.)_

what if coeficietns were matching meaning boith five that would mean that i could get d easly so d would be just 7d and then i could oplug in equaiton five how would that exacvtly work concise

Yes, exactly. If both equations already had 5a15a1​, you skip the multiplying step and just **subtract directly**.

Example with your second equation and a matching first one:

(1) 5a1+3d=9(1) 5a1​+3d=9(2) 5a1+7d=29(2) 5a1​+7d=29

1. **Subtract (1) from (2):**
    
    (5a1−5a1)+(7d−3d)=29−9(5a1​−5a1​)+(7d−3d)=29−94d=20  ⟹  d=54d=20⟹d=5
    
    _(It's 7d−3d=4d7d−3d=4d, not just 7d7d.)_
    
2. **Plug d=5d=5 back into either equation** (e.g. eq 1):
    
    5a1+3(5)=95a1​+3(5)=95a1=−6  ⟹  a1=−655a1​=−6⟹a1​=−56​

So: matching coefficients = subtract directly →→ get dd →→ plug dd back in to get a1a1​.

what if there were mathching d instead of a same procidure keep concise

**Yes — exact same procedure, just targeting dd instead.**

Example:

(1) 2a1+7d=20(1) 2a1​+7d=20(2) 5a1+7d=29(2) 5a1​+7d=29

1. **Subtract directly to cancel 7d7d:**
    
    (5a1−2a1)+(7d−7d)=29−20(5a1​−2a1​)+(7d−7d)=29−203a1=9  ⟹  a1=33a1​=9⟹a1​=3
2. **Plug a1=3a1​=3 back into either equation to get dd:**
    
    2(3)+7d=202(3)+7d=206+7d=20  ⟹  7d=14  ⟹  d=26+7d=20⟹7d=14⟹d=2

**Rule:** Matching a1→a1​→ subtract first, get dd first. Matching d→d→ subtract first, get a1a1​ first. Then plug back in for the other.

