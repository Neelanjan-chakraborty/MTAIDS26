---
id: "2f184c88e43e"
title: "Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › probability-notes.astro-fragment"
source_path: "Semester-1/Notes/MTAI26-PC-101 - Mathematical Foundation for Artificial Intelligence/probability-notes.astro-fragment.html"
file_name: "probability-notes.astro-fragment.html"
file_type: "html"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-101"
subject_name: "Mathematical Foundation for Artificial Intelligence"
category: "Program Core"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/probability-notes.astro-fragment.html"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/probability-notes.astro-fragment.html"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/probability-notes.astro-fragment.html"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-101/"
pages: 1
chars: 293098
extraction: "html"
---

# Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › probability-notes.astro-fragment

☰ Contents  Probability · Statistics · MLE
 A−  A+  🌙 Dark

Probability, Statistics and MLE
Made Easy
 A complete, friendly guide from “what is probability?” to Maximum Likelihood Estimation. Simple English. Pictures for every idea. Solved examples. 138 practice questions and 5 mock papers with step-by-step keys.
Bayes’ Theorem  PMF · CDF · PDF  Binomial · Poisson · Normal  CLT  MLE  Sprint plan  Mock papers

Contents
0  Toolbox and Symbols    1  Probability Basics    2  Conditional Probability and Independence    3  Bayes’ Theorem    4  Random Variables    5  Probability Mass Function (PMF)    6  Cumulative Distribution Function (CDF)    7  Continuous Variables: PDF and CDF    8  Expected Value and Variance    9  Joint Distributions, Covariance and Correlation    10  Binomial Distribution    11  Poisson Distribution    12  Normal Distribution    13  Law of Large Numbers and Central Limit Theorem    14  Maximum Likelihood Estimation (MLE)    ∑  Formula Sheet    🏁  Sprint Plan (14 days)    ❓  Question Bank    📝  Mock Question Papers (Set of 5)    📚  Reference Books and Notes       0
Toolbox and Symbols
 Counting, series, integrals and every symbol explained

Welcome. These notes teach probability and statistics from the very start. Every idea is explained in short, simple sentences. Every formula is explained symbol by symbol. Every topic has solved examples. Read slowly. Try each example on paper before you open the steps.
Probability  1    Conditional  & Bayes  2    Random  variables  3    PMF · PDF  CDF  4    E · Var  Cov  5    Binomial  Poisson  Normal  6    CLT  7    MLE  8  Your journey: from counting chances to learning from data  Each step uses the one before it.      🧒 The big picture, like a story for a child
Imagine a bag with red and blue marbles. You cannot see inside.  Probability  says: “I know what is in the bag. What will I pick?”  Statistics  says: “I picked some marbles. What is in the bag?” This course goes in both directions. Probability is chapters 1 to 13. Learning from data (MLE) is chapter 14.

 Symbols you will meet
 Do not memorise this table now. Come back to it whenever a symbol looks strange.
S     or       Ω
 Sample space. The set of all possible outcomes.

ω
 One single outcome. A small element of       S    .

A  ,    B
 Events. An event is a group of outcomes.

∈
 “belongs to”.       3    ∈        {  1  ,    2  ,    3  }    .

∪
 Union. “A or B (or both)”.

∩
 Intersection. “A and B together”.

A          c
 Complement. “not A”.

∅
 Empty set. The impossible event.

P  (  A  )
 Probability of event A. A number from 0 to 1.

P  (  A    ∣        B  )
 Probability of A given that B has happened.

X  ,    Y  ,    Z
 Random variables (capital letters).

x  ,    y  ,    z
 Values that a random variable can take (small letters).

p  (  x  )     or        p          X     ​            (  x  )
 PMF. Probability that discrete       X     equals       x    .

f  (  x  )     or        f          X     ​            (  x  )
 PDF. Density of continuous       X    .

F  (  x  )
 CDF.       F  (  x  )    =        P  (  X    ≤        x  )    .

∑
 Add up many terms.

∫
 Integral. Area under a curve. A smooth sum.

∏
 Multiply many terms.

n  !
 Factorial.       n  !    =        n  (  n    −        1  )    ⋯    2    ⋅        1    . Also       0  !    =        1    .

(            k          n      ​            )
 “n choose k”.                  k  !  (  n    −    k  )!              n  !     ​                .

E  [  X  ]
 Expected value (mean) of       X    .

Var   (  X  )
 Variance. How spread out       X     is.

Cov   (  X  ,    Y  )
 Covariance. How       X     and       Y     move together.

μ  ,       σ  ,        σ          2
 Mean, standard deviation, variance.

ρ
 Correlation coefficient.

λ
 Rate parameter (Poisson, exponential).

θ
 A general unknown parameter.

θ       ^
 “theta hat”. An estimate of       θ     from data.

Φ  (  z  )
 CDF of the standard normal curve.

X    ∼         Bin   (  n  ,    p  )
 “X follows the Binomial law”.

⊥            ⊥
 Independent of.

i.i.d.
 Independent and identically distributed.

∝
 “is proportional to”.

ar g     max
 The input that gives the biggest output.

X       ˉ
 Sample mean.                   n                1      ​                ∑     X          i     ​              .

L  (  θ  )
 Likelihood function.

 Tool 1: Counting
 Probability often means counting. The number of ways to choose       k     things from       n     different things, when order does not matter, is the combination:
(           k        n     ​            )      =                   k  !    (  n    −    k  )!              n  !     ​
 The number of ways to arrange       k     things out of       n    , when order matters, is the permutation       P  (  n  ,    k  )    =                   (  n    −    k  )!              n  !     ​                .
Example 0.1
 In how many ways can we pick 4 items out of 10 items?
Order does not matter, so we use combinations.
(            4          10      ​            )      =                   4  !    6  !              10  !     ​                =                   4    ⋅    3    ⋅    2    ⋅    1              10    ⋅    9    ⋅    8    ⋅    7     ​
=                   24              5040     ​                =        210
Answer:        210     ways.

 Tool 2: Three sums you must know
🧮 Series that appear again and again
Geometric series:                 k  =  0         ∑         ∞      ​              r          k           =                   1    −    r              1     ​                 for       ∣  r  ∣    <        1    .
Exponential series:                 k  =  0         ∑         ∞      ​                        k  !               λ          k            ​                =         e           λ            . This makes the Poisson pmf add to 1.
Binomial theorem:                 k  =  0         ∑         n      ​               (           k        n     ​            )     a          k          b           n  −  k            =        (  a    +        b   )          n           . This makes the Binomial pmf add to 1.

 Tool 3: Three integrals you must know
🧮 Integrals for continuous variables
∫          a        b     ​               x          n           d  x    =                   n    +    1               b           n  +  1            −     a           n  +  1             ​
∫          0        ∞     ​              λ   e           −  λ  x            d  x    =        1
∫           −  ∞          ∞      ​               e           −   x          2         /2            d  x    =                2  π              ​             . This makes the normal curve have area 1.

💡 How to study each chapter
Read the idea and the picture.
 Cover the steps of the example. Try it yourself.
 Open the steps. Compare.
 Do the questions of that chapter in the Question Bank.

1
Probability Basics
 Sample space, events, axioms and simple rules

1.1 Random experiment, sample space and events
📘 Words to know
Random experiment:  an action whose result we cannot predict for sure. Example: tossing a coin.
Outcome       ω    :  one possible result. Example: Head.
Sample space       S    :  the set of all outcomes. For one coin,       S    =        {  H  ,    T  }    .
Event:  any subset of       S    . Example: “getting an even number on a die” is       {  2  ,    4  ,    6  }    .

🧒 Think of it like a lunch box
The sample space is the whole lunch box. Each food item is an outcome. An event is a group of items, like “all the fruits”. Probability tells us how big that group is compared with the whole box.

 1.2 What is probability?
 For equally likely outcomes, probability is a simple fraction:
P  (  A  )    =                    number of outcomes in    S               number of outcomes in    A     ​                =                   n  (  S  )              n  (  A  )     ​
0  impossible   0.25  unlikely   0.5  fair coin   0.75  likely   1  certain   Every probability lives between 0 (cannot happen) and 1 (always happens).     ⭐ The three axioms (rules) of probability
P  (  A  )    ≥        0     for every event       A    .
P  (  S  )    =        1    .
 If       A     and       B     cannot happen together (mutually exclusive), then       P  (  A    ∪        B  )    =        P  (  A  )    +        P  (  B  )    .
Everything else in probability is built from these three rules.

 1.3 Useful rules
🧮 Rules that follow from the axioms
Complement rule:        P  (   A          c         )    =        1    −        P  (  A  )    .
Addition rule:        P  (  A    ∪        B  )    =        P  (  A  )    +        P  (  B  )    −        P  (  A    ∩        B  )    .
Impossible event:        P  (  ∅  )    =        0    .
Subset rule:  If       A    ⊆        B     then       P  (  A  )    ≤        P  (  B  )    .

⚠️ Why subtract       P  (  A    ∩        B  )    ?
When we add       P  (  A  )     and       P  (  B  )    , the overlap is counted two times. We subtract it once to count it correctly.

Second die  First die  1  1  2  2  3  3  4  4  5  5  6  6   2   3   4   5   6   7   3   4   5   6   7   8   4   5   6   7   8   9   5   6   7   8   9   10   6   7   8   9   10   11   7   8   9   10   11   12  Each cell shows the sum. Cells with sum 7 are coloured.   All 36 equally likely outcomes of two dice. Six of them have sum 7.     Example 1.1
 Two fair dice are rolled. Find the probability that the sum is 7.
The sample space has       6    ×        6    =        36     equally likely outcomes.
 The sum 7 occurs for       (  1  ,    6  )  ,    (  2  ,    5  )  ,    (  3  ,    4  )  ,    (  4  ,    3  )  ,    (  5  ,    2  )  ,    (  6  ,    1  )    . That is 6 outcomes.
P  (   sum     =        7  )    =                   36              6     ​                =                   6              1     ​
Answer:                   6              1     ​                ≈        0.1667

Example 1.2
 A fair coin is tossed 3 times. Find the probability of getting at least one head.
“At least one head” is the opposite of “no head at all”.
 The only outcome with no head is TTT. So       P  (   no head   )    =                   8              1     ​                .
 Use the complement rule:       P  (   at least one head   )    =        1    −                   8              1     ​                =                   8              7     ​                .
Answer:                   8              7     ​                =        0.875

Example 1.3
 One card is drawn from a well-shuffled deck of 52 cards. Find the probability that it is a heart or a king.
Let       A     = heart,       B     = king.       P  (  A  )    =                   52              13     ​                ,       P  (  B  )    =                   52              4     ​                .
 The king of hearts is in both. So       P  (  A    ∩        B  )    =                   52              1     ​                .
P  (  A    ∪        B  )    =                   52              13     ​                +                   52              4     ​                −                   52              1     ​                =                   52              16     ​                =                   13              4     ​
Answer:                   13              4     ​                ≈        0.3077

2
Conditional Probability and Independence
 Given information, multiplication rule, total probability

2.1 Conditional probability
 Sometimes we get extra information. Then the chance of an event changes. We call this  conditional probability .
📘 Definition
The probability of       A     given that       B     has already happened is
P  (  A    ∣        B  )    =                   P  (  B  )              P  (  A    ∩    B  )     ​              ,      P  (  B  )    >        0.      The bar “      ∣    ” is read as “given”. The event after the bar is the information we know.

S          A  B  A ∩ B  P(A | B) =  P(A ∩ B)   P(B)  New world = B only.  Count the overlap inside B.   Knowing that B happened shrinks our world to circle B. We then ask how much of B is also inside A.     🧒 Think of it like a classroom
In a class of 40 children, 10 wear glasses. If the teacher says “look only at the girls”, you now count glasses only inside the girls. The world became smaller. That is what “given” does.

 2.2 Multiplication rule
P  (  A    ∩        B  )    =        P  (  B  )    P  (  A    ∣        B  )    =        P  (  A  )    P  (  B    ∣        A  )
 For three events:       P  (  A    ∩        B    ∩        C  )    =        P  (  A  )    P  (  B    ∣        A  )    P  (  C    ∣        A    ∩        B  )    . We multiply step by step along a path.
Example 2.1
 Two cards are drawn one after the other without replacement. Find the probability that both are aces.
Let        A          1     ​               = first card is an ace and        A          2     ​               = second card is an ace.
P  (   A          1     ​            )    =                   52              4     ​                .
 After one ace is removed, 3 aces remain in 51 cards. So       P  (   A          2     ​              ∣         A          1     ​            )    =                   51              3     ​                .
P  (   A          1     ​              ∩         A          2     ​            )    =                   52              4     ​                ×                   51              3     ​                =                   2652              12     ​                =                   221              1     ​
Answer:                   221              1     ​                ≈        0.00452

Example 2.2
 Two fair dice are rolled. Given that the first die shows 3, what is the probability that the sum is at least 8?
Given first die = 3, only 6 outcomes remain:       (  3  ,    1  )  ,    …    ,    (  3  ,    6  )    . Each has chance                   6                1      ​                .
 Sum       ≥        8     needs the second die       ≥        5    . That is       (  3  ,    5  )     and       (  3  ,    6  )    .
P    =                   6              2     ​                =                   3              1     ​
Answer:                   3              1     ​

 2.3 Independent events
📘 Definition
Events       A     and       B     are  independent  if knowing one tells nothing about the other:
P  (  A    ∩        B  )    =        P  (  A  )    P  (  B  )      ⟺          P  (  A    ∣        B  )    =        P  (  A  )  .

⚠️ Common mistake
Mutually exclusive  and  independent  are different. If       A     and       B     are mutually exclusive and both have positive probability, they are  never  independent. If       A     happens, then       B     surely does not happen. So       A     gives a lot of information about       B    .

Example 2.3
 A fair die is rolled. Let       A     = “even number” and       B     = “number is at most 4”. Are       A     and       B     independent?
A    =        {  2  ,    4  ,    6  }    , so       P  (  A  )    =                   2              1     ​                .       B    =        {  1  ,    2  ,    3  ,    4  }    , so       P  (  B  )    =                   3              2     ​                .
A    ∩        B    =        {  2  ,    4  }    , so       P  (  A    ∩        B  )    =                   6              2     ​                =                   3              1     ​                .
P  (  A  )  P  (  B  )    =                   2              1     ​                ⋅                   3              2     ​                =                   3              1     ​                . This equals       P  (  A    ∩        B  )    .
Answer:  Yes. The events are independent.

 2.4 Law of total probability
 Suppose        A          1     ​            ,     A          2     ​            ,    …    ,     A          n     ​               are  mutually exclusive  (no overlap) and  exhaustive  (together they cover       S    ). We call them a  partition . For any event       B    :
P  (  B  )    =                 i  =  1         ∑         n      ​             P  (   A          i     ​            )    P  (  B    ∣         A          i     ​            )
A1    A2    A3    A4   B  (event we observe)  A₁, A₂, A₃, A₄ do not overlap and cover everything.  B cuts through every piece.   Total probability: P(B) is the sum of the pieces of B that sit inside A₁, A₂, A₃ and A₄.     🧒 Think of it like a school
A school has 4 classes. To find how many children in the whole school wear glasses, count the glasses in each class and add. Total probability does the same job with chances.

Example 2.4
 A factory has three machines. Machine        M          1     ​               makes 50% of the items,        M          2     ​               makes 30% and        M          3     ​               makes 20%. The defect rates are 2%, 3% and 5%. An item is chosen at random. Find the probability that it is defective.
P  (   M          1     ​            )    =        0.5  ,       P  (   M          2     ​            )    =        0.3  ,       P  (   M          3     ​            )    =        0.2    .
P  (  D    ∣         M          1     ​            )    =        0.02  ,       P  (  D    ∣         M          2     ​            )    =        0.03  ,       P  (  D    ∣         M          3     ​            )    =        0.05    .
P  (  D  )    =        0.5  (  0.02  )    +        0.3  (  0.03  )    +        0.2  (  0.05  )    =        0.010    +        0.009    +        0.010
Answer:        P  (  D  )    =        0.029

3
Bayes’ Theorem
 Reverse a conditional probability: prior, likelihood, posterior

Bayes’ theorem lets us  reverse  a conditional probability. We often know       P  (   evidence     ∣         cause   )    . We want       P  (   cause     ∣         evidence   )    .
🧒 Think of it like a detective
Mud is on the floor. The detective asks: “Which suspect most likely walked here?” Each suspect has a prior chance (how often they visit) and a chance of leaving mud. Bayes’ theorem combines both ideas into one fair answer.

 3.1 Statement
📘 Bayes’ theorem
Let        A          1     ​            ,    …    ,     A          n     ​               be mutually exclusive and exhaustive events with       P  (   A          i     ​            )                       =         0    . Let       B     be any event with       P  (  B  )                       =         0    . Then
P  (   A          i     ​              ∣        B  )    =                            j  =  1         ∑         n      ​             P  (   A          j     ​            )    P  (  B    ∣     A          j     ​            )              P  (   A          i     ​            )    P  (  B    ∣     A          i     ​            )     ​              .

🧮 Name every part
P  (   A          i     ​            )    :  prior . Our belief before seeing evidence.
P  (  B    ∣         A          i     ​            )    :  likelihood . How likely the evidence is if        A          i     ​               is true.
P  (  B  )    =         ∑          j     ​              P  (   A          j     ​            )  P  (  B    ∣         A          j     ​            )    :  evidence  (total probability).
P  (   A          i     ​              ∣        B  )    :  posterior . Our belief after seeing evidence.
posterior     =                    evidence                prior     ×     likelihood      ​

 3.2 Where does it come from?
Write the multiplication rule two ways:       P  (   A          i     ​              ∩        B  )    =        P  (   A          i     ​            )  P  (  B    ∣         A          i     ​            )     and       P  (   A          i     ​              ∩        B  )    =        P  (  B  )  P  (   A          i     ​              ∣        B  )    .
 Equate them and divide by       P  (  B  )    :       P  (   A          i     ​              ∣        B  )    =                   P  (  B  )              P  (   A          i     ​            )  P  (  B    ∣     A          i     ​            )     ​                .
 Replace       P  (  B  )     using the law of total probability. Done.
3.3 A recipe that always works
⭐ Four-step Bayes recipe
Name the causes        A          1     ​            ,     A          2     ​            ,    …     and the evidence       B    .
 Write the priors       P  (   A          i     ​            )    . They must add to 1.
 Write the likelihoods       P  (  B    ∣         A          i     ​            )    .
 Multiply prior × likelihood for each cause. Divide the one you want by the sum of all.

Plants I and II: tree for Example 3.1    P(A₁) = 0.7   A₁   P(B|A₁) = 0.8   A₁ and B   P(A₂) = 0.3   A₂   P(B|A₂) = 0.9   A₂ and B   Multiply along each branch. Add the branches that end in the evidence. Divide the wanted branch by that sum.     Example 3.1  From your class notes
 A company has two plants. Plant I makes 70% of the machines and Plant II makes 30%. At Plant I, 80% of the machines are of standard quality. At Plant II, 90% are of standard quality. A machine is picked at random and it is of standard quality. What is the chance that it came from Plant I?
Let        A          1     ​               = “made at Plant I”,        A          2     ​               = “made at Plant II”,       B     = “standard quality”.
 Priors:       P  (   A          1     ​            )    =        0.7    ,       P  (   A          2     ​            )    =        0.3    .
 Likelihoods:       P  (  B    ∣         A          1     ​            )    =        0.8    ,       P  (  B    ∣         A          2     ​            )    =        0.9    .
 Products:       0.7    ×        0.8    =        0.56     and       0.3    ×        0.9    =        0.27    . The evidence is       P  (  B  )    =        0.56    +        0.27    =        0.83    .
P  (   A          1     ​              ∣        B  )    =                   0.83              0.56     ​                =                   83              56     ​
Answer:                   83              56     ​                ≈        0.6747

Example 3.2  From your class notes
 The chance that Doctor A diagnoses a disease X correctly is 60%. If the diagnosis is correct, the patient dies with chance 40%. If the diagnosis is wrong, the patient dies with chance 70%. A patient of Doctor A who had disease X died. What is the chance that the disease was diagnosed correctly?
Let        A          1     ​               = correct diagnosis,        A          2     ​               = wrong diagnosis,       B     = patient died.
P  (   A          1     ​            )    =        0.6    ,       P  (   A          2     ​            )    =        1    −        0.6    =        0.4    .       P  (  B    ∣         A          1     ​            )    =        0.4    ,       P  (  B    ∣         A          2     ​            )    =        0.7    .
 Products:       0.6    ×        0.4    =        0.24     and       0.4    ×        0.7    =        0.28    . The sum is       0.52    .
P  (   A          1     ​              ∣        B  )    =                   0.52              0.24     ​                =                   52              24     ​                =                   13              6     ​
Answer:                   13              6     ​                ≈        0.4615

Example 3.3  From your class notes
 A businessman stays in hotels X, Y, Z for 20%, 50% and 30% of the time. Faulty plumbing occurs in 5%, 4% and 8% of the rooms of X, Y, Z. His room has faulty plumbing. What is the probability that the room is in hotel Z?
Priors:       P  (  X  )    =        0.2  ,       P  (  Y  )    =        0.5  ,       P  (  Z  )    =        0.3    . Likelihoods:       0.05  ,       0.04  ,       0.08    .
 Products:       0.2  (  0.05  )    =        0.010    ,       0.5  (  0.04  )    =        0.020    ,       0.3  (  0.08  )    =        0.024    .
 Sum       =        0.010    +        0.020    +        0.024    =        0.054    .
P  (  Z    ∣         faulty   )    =                   0.054              0.024     ​                =                   54              24     ​                =                   9              4     ​
Answer:                   9              4     ​                ≈        0.4444

Urn I         Urn II         Urn III        White ○   Red ●   Black ●  — pick one urn at random, then draw two balls      Example 3.4  From your class notes
 Urn I has 1 white, 2 red and 3 black balls. Urn II has 2 white, 3 red and 1 black ball. Urn III has 3 white, 1 red and 2 black balls. One urn is chosen at random and two balls are drawn. They are white and red. Find the probability that they came from (i) Urn I, (ii) Urn II, (iii) Urn III.
Each urn has 6 balls. Choosing 2 balls can be done in         (            2          6      ​            )      =        15     ways. Each urn has prior                   3                1      ​                .
 Chance of “one white and one red” from each urn: Urn I:                  15              1    ⋅    2     ​                =                   15              2     ​                . Urn II:                  15              2    ⋅    3     ​                =                   15              6     ​                . Urn III:                  15              3    ⋅    1     ​                =                   15              3     ​                .
 Since the priors are equal, they cancel. We only compare the likelihoods       2    :        6    :        3    . Their sum is 11.
P  (   I     ∣        W  R  )    =                   11              2     ​              ,      P  (   II     ∣        W  R  )    =                   11              6     ​              ,      P  (   III     ∣        W  R  )    =                   11              3     ​
 Check:                  11              2    +    6    +    3     ​                =        1    . ✓
Answer:  (i)                  11              2     ​                ≈        0.1818    ; (ii)                  11              6     ​                ≈        0.5455    ; (iii)                  11              3     ​                ≈        0.2727

 3.4 The base-rate surprise
Example 3.5
 A disease affects 1% of people. A test finds the disease in 90% of sick people (sensitivity). It correctly says “healthy” for 95% of healthy people (specificity). A person tests positive. What is the probability that the person is really sick?
Let       D     = sick,       +     = positive test.       P  (  D  )    =        0.01    ,       P  (   D          c         )    =        0.99    .
P  (  +    ∣        D  )    =        0.90    .       P  (  +    ∣         D          c         )    =        1    −        0.95    =        0.05    . This is the false-positive rate.
P  (  +  )    =        0.01  (  0.90  )    +        0.99  (  0.05  )    =        0.009    +        0.0495    =        0.0585    .
P  (  D    ∣        +  )    =                   0.0585              0.009     ​                ≈        0.1538
Answer:  About 15.4%. Even after a positive test the person is probably healthy, because the disease is rare.

⚠️ Why is the answer so small?
Out of 10,000 people, 100 are sick and 90 of them test positive. But 9,900 are healthy and 5% of them, which is 495 people, also test positive. So only 90 of 585 positives are truly sick. Rare diseases need very accurate tests.

🤖 Link to machine learning
Naive Bayes classifiers use exactly this formula. The class label is the “cause”        A          i     ​               and the features are the evidence       B    . We pick the class with the biggest posterior       P  (   class     ∣         features   )    . See Bishop,  PRML , Chapter 1 and 4.

4
Random Variables
 Discrete and continuous. A random variable is a function

4.1 What is a random variable?
 Outcomes can be words, like Head or Tail. Mathematics prefers numbers. A  random variable  gives each outcome a number.
📘 Definition
Let       S     be the sample space of a random experiment. A  random variable  is a function
X    :        S    →        R      that gives every outcome       ω    ∈        S     one real number       X  (  ω  )    . Here       R     is the set of all real numbers.

Sample space  S   ω₁   ω₂   ω₃   ω₄    -1   0   1   2   3  real line  ℝ          X : S → ℝ  “X is a function, not a variable.”   A random variable X sends every outcome ω of the sample space to one real number.     ⚠️ Important note
A random variable is  not  a variable like       x     in algebra. It is a  function  from       S     to       R    . It becomes a plain number only after the experiment is done.

🧒 Think of it like a scoring machine
In a game, you throw three coins. A machine counts the heads and shows a score. The coins are the outcome. The machine is the random variable. The score is the value       x    .

 4.2 Notation
🧮 Capital and small letters
Capital letters       X  ,    Y  ,    Z     are random variables (the machine).
 Small letters       x  ,    y  ,    z     are their values (the scores).
 The event       {  X    =        x  }     means       {  ω    ∈        S    :        X  (  ω  )    =        x  }    . We write its probability as       P  (  X    =        x  )    .
{  X    ≤        x  }     means       {  ω    :        X  (  ω  )    ≤        x  }    . And       {  a    ≤        X    ≤        b  }     means       {  ω    :        a    ≤        X  (  ω  )    ≤        b  }    .
 The  range  of       X     is        R          X     ​              =        {  X  (  ω  )    :        ω    ∈        S  }    . It is the set of all possible values.

Example 4.1
 A coin is tossed once. Define       X  (   H   )    =        1     and       X  (   T   )    =        0    . Write the range of       X    . If the coin is fair, find       P  (  X    =        1  )    .
The sample space is       S    =        {  H  ,    T  }    .
X     takes only the values 0 and 1. So        R          X     ​              =        {  0  ,    1  }    .
{  X    =        1  }    =        {  H  }    . So       P  (  X    =        1  )    =                   2              1     ​                .
Answer:         R          X     ​              =        {  0  ,    1  }     and       P  (  X    =        1  )    =                    2                1      ​                .

Outcomes (8 equally likely)  Value of X = number of heads   3   2   1   0   HHH    HHT    HTH    THH    HTT    THT    TTH    TTT    Each of 8 outcomes is mapped to the number of heads. Value 1 and 2 each receive 3 outcomes.     Example 4.2
 A fair coin is tossed 3 times. Let       X     = number of heads. List the outcomes for each value of       X    .
S     has 8 outcomes: HHH, HHT, HTH, HTT, THH, THT, TTH, TTT.
{  X    =        0  }    =        {  TTT  }    ,       {  X    =        1  }    =        {  H  TT  ,    T  H  T  ,    TT  H  }    ,       {  X    =        2  }    =        {  HH  T  ,    H  T  H  ,    T  HH  }    ,       {  X    =        3  }    =        {  HHH  }    .
 Different outcomes can have the same value of       X    . That is allowed. One outcome cannot have two values.
Answer:         R          X     ​              =        {  0  ,    1  ,    2  ,    3  }

 4.3 Two kinds of random variables
Discrete  Continuous
Range  Finite or countably infinite list of values  An interval (or intervals) of real numbers
Counting or measuring?  Counting  Measuring
Described by  PMF       p  (  x  )      PDF       f  (  x  )
P  (  X    =        x  )      Can be positive  Always 0
Examples  Number of students present, cars sold in a year, heads in 5 tosses, stars you can count  Electric current, pressure, time, voltage, weight

⭐ Quick test
Can you list the values one by one, like 0, 1, 2, 3, …? Then       X     is discrete. Do the values fill a whole stretch on the number line, like “any time between 0 and 5 seconds”? Then       X     is continuous.

 4.4 Functions of a random variable
 If       X     is a random variable then       Y    =        g  (  X  )     is also a random variable. For example       Y    =         X          2            or       Y    =        2  X    +        3    . To find its distribution, move each value of       X     through       g     and add the probabilities of values that land on the same       y    .
Example 4.3
 Let       X     take values       −  1  ,    0  ,    1     with probabilities       0.3  ,      0.4  ,      0.3    . Find the distribution of       Y    =         X          2           .
X    =        −  1    →        Y    =        1    ;       X    =        0    →        Y    =        0    ;       X    =        1    →        Y    =        1    .
 The value       Y    =        1     comes from two values of       X    . So       P  (  Y    =        1  )    =        0.3    +        0.3    =        0.6    .
P  (  Y    =        0  )    =        0.4    .
Answer:        P  (  Y    =        0  )    =        0.4     and       P  (  Y    =        1  )    =        0.6    .

Example 4.4
 Two fair dice are thrown. Let       X     = sum of the two numbers. Find        R          X     ​               and       P  (  X    =        9  )    .
The smallest sum is       1    +        1    =        2    . The largest is       6    +        6    =        12    . So        R          X     ​              =        {  2  ,    3  ,    …    ,    12  }    .
 Sum 9 happens for       (  3  ,    6  )  ,    (  4  ,    5  )  ,    (  5  ,    4  )  ,    (  6  ,    3  )    . That is 4 outcomes out of 36.
P  (  X    =        9  )    =                   36              4     ​                =                   9              1     ​                .
Answer:         R          X     ​              =        {  2  ,    …    ,    12  }    ,       P  (  X    =        9  )    =                    9                1      ​                .

5
Probability Mass Function (PMF)
 The probability of each value of a discrete variable

5.1 Probability Mass Function (PMF)
📘 Definition
For a  discrete  random variable       X    , the PMF is the function       p  (  x  )     (also written        p          X     ​            (  x  )    ) such that
p  (  x  )    =        P  (  X    =        x  )    =        P  ({  ω    ∈        S    :        X  (  ω  )    =        x  })     for every       x    ,
p  (  x  )    ≥        0     for every       x    ,
all possible    x         ∑     ​             p  (  x  )    =        1    .
The PMF is also called the  discrete density function .

🧒 Think of it like pocket money
You have one rupee of “chance” to share among all possible values. Each value gets a share. No share can be negative. After sharing, nothing is left over and nothing is missing. The total is exactly 1.

⭐ Probability distribution
A  probability distribution  of a discrete random variable is a list (usually a table) of all possible values of       X     with the probability of each. Every value is listed once, and the list has no overlaps.

 5.2 How to find a PMF: four steps
Write the sample space       S    .
 Define       X  (  ω  )     clearly. List the possible values       x    .
 For each       x    , find the outcomes with       X  (  ω  )    =        x     and add their probabilities.
 Check that all       p  (  x  )    ≥        0     and that they add to 1.
PMF of number of heads in 3 tosses   0   0.112   0.225   0.337   0.45     1/8  0   3/8  1   3/8  2   1/8  3  x  P(X = x)   Taller bar = more probable value. The bars add to 1.     Example 5.1  From your class notes
 Find the PMF of the number of heads when a fair coin is tossed 3 times.
S     = {HHH, HHT, HTH, HTT, THH, THT, TTH, TTT}. So       n  (  S  )    =        8    .
X     = number of heads. Possible values: 0, 1, 2, 3.
p  (  0  )    =        P  (  TTT  )    =                    8                1      ​                .       p  (  1  )    =        P  (  H  TT  ,    T  H  T  ,    TT  H  )    =                    8                3      ​                .       p  (  2  )    =        P  (  HH  T  ,    H  T  H  ,    T  HH  )    =                    8                3      ​                .       p  (  3  )    =        P  (  HHH  )    =                    8                1      ​                .
 Check:                   8                1      ​                +                    8                3      ​                +                    8                3      ​                +                    8                1      ​                =        1    . ✓
Answer:       x  0  1  2  3
p(x)  1/8  3/8  3/8  1/8

Example 5.2  From your class notes
 Six boxes are ready for shipment. The number of defective components in the boxes is 0, 2, 0, 1, 2, 0. One box is chosen at random. Let       X     be the number of defectives in it. Find the PMF of       X    .
Each box is equally likely. The chance of any one box is                   6                1      ​                .
 The values of       X     are 0, 1, 2.
 Boxes with 0 defectives: boxes 1, 3, 6. So       p  (  0  )    =                    6                3      ​                =                    2                1      ​                .
 Boxes with 1 defective: box 4. So       p  (  1  )    =                    6                1      ​                .
 Boxes with 2 defectives: boxes 2 and 5. So       p  (  2  )    =                    6                2      ​                =                    3                1      ​                .
 Check:                   2                1      ​                +                    6                1      ​                +                    3                1      ​                =                    6                3  +  1  +  2      ​                =        1    . ✓
Answer:       x  0  1  2
p(x)  1/2  1/6  1/3

Example 5.3  From your class notes
 A lot has 10 items and 3 of them are defective. A sample of 4 items is drawn at random  without replacement . Let       X     be the number of defectives in the sample. (i) Find the PMF. (ii) Find       P  (  X    ≤        1  )    ,       P  (  X    <        1  )     and       P  (  0    <        X    <        3  )    .
Total ways to pick 4 items:         (            4          10      ​            )      =        210    .
 To get       x     defectives, choose       x     from 3 defective items and       4    −        x     from 7 good items:       p  (  x  )    =                   210                (            x          3      ​            )      (            4  −  x          7      ​            )       ​                ,       x    =        0  ,    1  ,    2  ,    3    .
p  (  0  )    =                   210              1    ⋅    35     ​                =                   6              1     ​                .       p  (  1  )    =                   210              3    ⋅    35     ​                =                   2              1     ​                .       p  (  2  )    =                   210              3    ⋅    21     ​                =                   10              3     ​                .       p  (  3  )    =                   210              1    ⋅    7     ​                =                   30              1     ​                .
 Check:                   6                1      ​                +                    2                1      ​                +                    10                3      ​                +                    30                1      ​                =                    30                5  +  15  +  9  +  1      ​                =        1    . ✓
P  (  X    ≤        1  )    =        p  (  0  )    +        p  (  1  )    =                    6                1      ​                +                    2                1      ​                =                    3                2      ​                .       P  (  X    <        1  )    =        p  (  0  )    =                    6                1      ​                .       P  (  0    <        X    <        3  )    =        p  (  1  )    +        p  (  2  )    =                    2                1      ​                +                    10                3      ​                =                    5                4      ​                .
Answer:        P  (  X    ≤        1  )    =                    3                2      ​              ,       P  (  X    <        1  )    =                    6                1      ​              ,       P  (  0    <        X    <        3  )    =                    5                4      ​

 5.3 Is this function a valid PMF?
⭐ Two checks
(1) Every value must be       ≥        0    . (2) All values must add to exactly 1. If either check fails, it is  not  a PMF.

Example 5.4  From your class notes
 Check whether each function is a PMF.
(i)       p  (  x  )    =                    5                1      ​                 for       x    =        0  ,    1  ,    2  ,    3  ,    4    , else 0.
(ii)       p  (  x  )    =                    2                x  −  2      ​                 for       x    =        1  ,    2  ,    3  ,    4  ,    5    , else 0.
(iii)       p  (  x  )    =                    30                 x          2             ​                 for       x    =        0  ,    1  ,    2  ,    3  ,    4    , else 0.
(i) All values are                   5                1      ​                >        0    . The sum is       5    ×                    5                1      ​                =        1    .  Valid PMF.
 (ii)       p  (  1  )    =                    2                1  −  2      ​                =        −              2                1      ​                <        0    . A probability cannot be negative.  Not a PMF.
 (iii) All values are       ≥        0    . The sum is                   30                0  +  1  +  4  +  9  +  16      ​                =                    30                30      ​                =        1    .  Valid PMF.  (This was the homework part of your notes.)
Answer:  (i) Yes. (ii) No. (iii) Yes.

Example 5.5  From your class notes
 A random variable       X     has this distribution.       x    : 0,1,2,3,4,5,6,7 with       p  (  x  )    :       a  ,    4  a  ,    3  a  ,    7  a  ,    8  a  ,    10  a  ,    6  a  ,    9  a    . (i) Find       a    . (ii) Find       P  (  X    <        3  )    . (iii) Find the smallest       m     with       P  (  X    ≤        m  )    ≥        0.6    .
(i) The PMF must add to 1:       a    +        4  a    +        3  a    +        7  a    +        8  a    +        10  a    +        6  a    +        9  a    =        48  a    =        1    . So       a    =                   48              1     ​                .
 (ii)       P  (  X    <        3  )    =        p  (  0  )    +        p  (  1  )    +        p  (  2  )    =        a    +        4  a    +        3  a    =        8  a    =                   48              8     ​                =                   6              1     ​                .
 (iii) Add step by step.       P  (  X    ≤        3  )    =        8  a    +        7  a    =        15  a    =                    48                15      ​                ≈        0.3125    .       P  (  X    ≤        4  )    =        23  a    =                    48                23      ​                ≈        0.4792    . This is less than 0.6.
P  (  X    ≤        5  )    =        33  a    =                    48                33      ​                ≈        0.6875    ≥        0.6    . ✓ So the smallest       m     is 5.
Answer:        a    =                    48                1      ​                ,       P  (  X    <        3  )    =                    6                1      ​                ,       m    =        5    .

⚠️ A small correction to your handwritten notes
In the handwritten page,       P  (  X    ≤        4  )    =        23  a     is written as       0.575    . The correct value is                   48                23      ​                ≈        0.479    . The final conclusion (      m    =        5    ) does not change, because both numbers are below 0.6.

6
Cumulative Distribution Function (CDF)
 Running total of probability, the step function

6.1 Cumulative Distribution Function (CDF)
 The PMF tells the chance of  exactly  one value. The CDF tells the chance of  that value or anything smaller . It is a running total.
📘 Definition
Let       X     be a discrete random variable with PMF       p    . The CDF is       F    :        R    →        R     given by
F  (  x  )    =        P  (  X    ≤        x  )    =                 y  :    y  ≤  x         ∑     ​             p  (  y  )  ,      x    ∈        R  .      For any number       x    ,       F  (  x  )     is the probability that the observed value of       X     is at most       x    .

🧒 Think of it like filling a water tank
Each possible value of       X     pours in some water (its probability). The CDF is the water level. The level only goes up. It never goes down. At the end the tank is full, which is level 1.

 6.2 Shape of the CDF
CDF of X with p(1)=1/4, p(2)=1/2, p(3)=1/8, p(4)=1/8   0   0.25   0.5   0.75   1            1     2     3     4  x   Filled dot = value is included. Open dot = value is not included. The graph is a staircase (a step function).     ⭐ Properties of a CDF
Non-decreasing:  if       a    <        b     then       F  (  a  )    ≤        F  (  b  )    .
Limits:        F  (  x  )    →        0     as       x    →        −  ∞     and       F  (  x  )    →        1     as       x    →        +  ∞    .
Right-continuous:  the filled dot is on the left end of every step, so       F  (  x  )    =         lim           h  ↓  0      ​              F  (  x    +        h  )    .
Range:        0    ≤        F  (  x  )    ≤        1    .
Jumps:  for a discrete variable,       F     is flat between possible values and jumps at every possible value. The  height of the jump  at       x     is       p  (  x  )    .

🧮 CDF in pieces
If        R          X     ​              =        {   x          1     ​              <         x          2     ​              <        ⋯    <         x          n     ​            }     then
F  (  x  )    =                  ⎩                 ⎨                 ⎧     ​                      0  ,        p  (   x          1     ​            )  ,        p  (   x          1     ​            )    +    p  (   x          2     ​            )  ,           ⋮           p  (   x          1     ​            )    +    ⋯    +    p  (   x          n     ​            )    =    1  ,     ​                     x    <     x          1     ​                   x          1     ​              ≤    x    <     x          2     ​                   x          2     ​              ≤    x    <     x          3     ​                  x    ≥     x          n     ​               ​                    Rule to remember: for any other number       x    ,       F  (  x  )     equals the value of       F     at the closest possible value of       X     to the left of       x    .

Example 6.1  From your class notes
 The PMF of       X     is       p  (  1  )    =                    4                1      ​              ,       p  (  2  )    =                    2                1      ​              ,       p  (  3  )    =                    8                1      ​              ,       p  (  4  )    =                    8                1      ​                . Find the CDF and sketch it.
F  (  1  )    =        P  (  X    ≤        1  )    =        p  (  1  )    =                    4                1      ​                .
F  (  2  )    =        p  (  1  )    +        p  (  2  )    =                    4                1      ​                +                    2                1      ​                =                    4                3      ​                .
F  (  3  )    =                    4                3      ​                +                    8                1      ​                =                    8                7      ​                .
F  (  4  )    =                    8                7      ​                +                    8                1      ​                =        1    .
 For       x    <        1     no value is possible, so       F  (  x  )    =        0    . For       x    ≥        4    , all values are included, so       F  (  x  )    =        1    . Between the values,       F     stays flat.
Answer:        F  (  x  )    =                  ⎩                 ⎨                 ⎧     ​                      0                    4                1      ​                                4                3      ​                                8                7      ​                    1     ​                     x    <    1        1    ≤    x    <    2        2    ≤    x    <    3        3    ≤    x    <    4        x    ≥    4     ​                   (graph above)

Example 6.2  From your class notes
 A store sells flash drives of 1, 2, 4, 8 or 16 GB. The probabilities are 0.05, 0.10, 0.35, 0.40, 0.10. Find the CDF of       X     (memory of a drive that is bought).
Add the probabilities from the left:       0.05    ,       0.05    +        0.10    =        0.15    ,       0.15    +        0.35    =        0.50    ,       0.50    +        0.40    =        0.90    ,       0.90    +        0.10    =        1    .
Answer:        F  (  x  )    =        0     for       x    <        1    ;       0.05     for       1    ≤        x    <        2    ;       0.15     for       2    ≤        x    <        4    ;       0.50     for       4    ≤        x    <        8    ;       0.90     for       8    ≤        x    <        16    ;       1     for       x    ≥        16    .

 6.3 Finding probabilities from the CDF
🧮 The four interval rules
Let       X     be discrete with integer values and CDF       F    . Let       a    ≤        b    .
P  (  a    <        X    ≤        b  )    =        F  (  b  )    −        F  (  a  )
P  (  a    ≤        X    ≤        b  )    =        F  (  b  )    −        F  (   a          −         )    , where        a          −            is the largest possible value of       X     below       a    . For integers,       F  (   a          −         )    =        F  (  a    −        1  )    .
P  (  X    =        a  )    =        F  (  a  )    −        F  (  a    −        1  )     for integer values.
P  (  X    >        a  )    =        1    −        F  (  a  )    .

Why does       P  (  a    <        X    ≤        b  )    =        F  (  b  )    −        F  (  a  )     work? The event       {  X    ≤        b  }     is the union of       {  X    ≤        a  }     and       {  a    <        X    ≤        b  }    . These do not overlap.
 So       F  (  b  )    =        F  (  a  )    +        P  (  a    <        X    ≤        b  )    . Move       F  (  a  )     to the left. Done.
Example 6.3  From your class notes
 A bank branch has 6 ATMs.       X     is the number in use at some time. The CDF is:       F  (  x  )    =        0     for       x    <        0    ;       0.06     for       0    ≤        x    <        1    ;       0.19     for       1    ≤        x    <        2    ;       0.39     for       2    ≤        x    <        3    ;       0.67     for       3    ≤        x    <        4    ;       0.92     for       4    ≤        x    <        5    ;       0.97     for       5    ≤        x    <        6    ;       1     for       x    ≥        6    . Find (1)       P  (  X    =        2  )    , (2)       P  (  X    >        3  )    , (3)       P  (  2    ≤        X    ≤        5  )    , (4)       P  (  2    <        X    <        5  )    .
(1)       P  (  X    =        2  )    =        F  (  2  )    −        F  (  1  )    =        0.39    −        0.19    =        0.20    .
 (2)       P  (  X    >        3  )    =        1    −        F  (  3  )    =        1    −        0.67    =        0.33    .
 (3)       P  (  2    ≤        X    ≤        5  )    =        F  (  5  )    −        F  (  1  )    =        0.97    −        0.19    =        0.78    . (We use       F  (  a    −        1  )    =        F  (  1  )     because       a    =        2    .)
 (4) “      2    <        X    <        5    ” means       X    =        3     or       4    . That is       2    <        X    ≤        4    . So       P    =        F  (  4  )    −        F  (  2  )    =        0.92    −        0.39    =        0.53    .
Answer:  0.20, 0.33, 0.78, 0.53

Example 6.4  From your class notes
 The CDF is       F  (  x  )    =        0     for       x    <        −  2    ;       0.2     for       −  2    ≤        x    <        0    ;       0.7     for       0    ≤        x    <        2    ;       1     for       x    ≥        2    . Find the PMF.
The jumps happen at       x    =        −  2  ,    0  ,    2    . The PMF is the size of each jump.
p  (  −  2  )    =        F  (  −  2  )    −        0    =        0.2    .
p  (  0  )    =        F  (  0  )    −        F  (  −  1  )    =        0.7    −        0.2    =        0.5    .
p  (  2  )    =        F  (  2  )    −        F  (  1  )    =        1    −        0.7    =        0.3    .
 Check:       0.2    +        0.5    +        0.3    =        1    . ✓
Answer:        p  (  −  2  )    =        0.2  ,       p  (  0  )    =        0.5  ,       p  (  2  )    =        0.3

⚠️ Watch the ≤ and   For a  discrete  variable,       P  (  X    <        a  )     and       P  (  X    ≤        a  )     are different. For a  continuous  variable they are equal. Always ask: “Does the end value have its own probability?”

7
Continuous Variables: PDF and CDF
 Area is probability. Uniform and exponential laws

7.1 Probability Density Function (PDF)
 A continuous variable can take any value in an interval. There are infinitely many values. So each single value has probability 0. We describe the chance with a curve called the  density .  Area under the curve is probability.
📘 Definition
A random variable       X     is  continuous  if there is a function       f  (  x  )    ≥        0     such that for all       a    ≤        b
P  (  a    ≤        X    ≤        b  )    =         ∫          a        b     ​              f  (  x  )    d  x  ,       and        ∫           −  ∞          ∞      ​              f  (  x  )    d  x    =        1.      The function       f     is the  PDF  (probability density function).

🧒 Think of it like a sand heap
Imagine sand spread on a ruler. The height of the sand at a point is the density. The weight of sand over a small piece of ruler is the probability for that piece. A single point has no width, so it holds no sand.

⚠️ Density is not probability
f  (  x  )     can be bigger than 1. For example, a uniform density on       [  0  ,    0.5  ]     has height 2. Only  areas  must be at most 1. Also       P  (  X    =        x  )    =        0     for every single       x    , so       P  (  a    <        X    <        b  )    =        P  (  a    ≤        X    ≤        b  )    .

 7.2 CDF of a continuous variable
F  (  x  )    =        P  (  X    ≤        x  )    =         ∫           −  ∞          x      ​              f  (  t  )    d  t  ,      f  (  x  )    =                   d  x              d     ​              F  (  x  )
F     is smooth, with no jumps. It is again non-decreasing, goes from 0 to 1, and       P  (  a    <        X    ≤        b  )    =        F  (  b  )    −        F  (  a  )    .
PDF  f(x) = x²/9     total area = 1   0  1  2  3   CDF  F(x) = x³/27       0  1  2  3   The CDF is the running area under the PDF. The PDF is the slope of the CDF.     Example 7.1
 A random variable has PDF       f  (  x  )    =        k   x          2            for       0    ≤        x    ≤        3    , and 0 otherwise. Find (i)       k    , (ii)       P  (  1    <        X    <        2  )    , (iii) the CDF, (iv) the median.
(i) Total area is 1:        ∫          0        3     ​              k   x          2         d  x    =        k    ⋅                   3               3          3            ​                =        9  k    =        1    . So       k    =                    9                1      ​                .
 (ii)       P  (  1    <        X    <        2  )    =         ∫          1        2     ​                         9               x          2            ​              d  x    =                   27               2          3           −     1          3            ​                =                   27              7     ​                ≈        0.2593    .
 (iii) For       0    ≤        x    ≤        3    :       F  (  x  )    =         ∫          0        x     ​                         9               t          2            ​              d  t    =                   27               x          3            ​                . So       F  (  x  )    =        0     for       x    <        0    ,                   27                 x          3             ​                 for       0    ≤        x    ≤        3    , and       1     for       x    >        3    .
 (iv) The median       m     satisfies       F  (  m  )    =                    2                1      ​                . So                   27                 m          3             ​                =                    2                1      ​                ,       m    =        3       (               2                1      ​               )             1/3            =        2.3811    .
Answer:        k    =                    9                1      ​                ;       P    =                    27                7      ​                ;       F  (  x  )    =                    27                 x          3             ​                ; median       ≈        2.3811    .

 7.3 Two important continuous distributions
Two common continuous shapes   0   0.28   0.55   0.83   1.1     0  1  2  3  4  5  6  Uniform(1, 4): flat, height 1/3  Exponential(λ=1): f(x)=e^(−x)      🧮 Uniform distribution       U  (  a  ,    b  )    : “every point in the interval is equally likely”
f  (  x  )    =                   b    −    a              1     ​              ,       a    ≤        x    ≤        b  ;      F  (  x  )    =                   b    −    a              x    −    a     ​              ;      E  [  X  ]    =                   2              a    +    b     ​              ;       Var   (  X  )    =                   12              (  b    −    a   )          2            ​              .

🧮 Exponential distribution        Exp   (  λ  )    : “waiting time until the next event”
f  (  x  )    =        λ   e           −  λ  x          ,       x    ≥        0  ;      F  (  x  )    =        1    −         e           −  λ  x          ;      P  (  X    >        x  )    =         e           −  λ  x          ;      E  [  X  ]    =                   λ              1     ​              ;       Var   (  X  )    =                    λ          2                     1     ​              .       Memoryless property:        P  (  X    >        s    +        t    ∣        X    >        s  )    =        P  (  X    >        t  )    . The past waiting does not matter.

Example 7.2
 A call centre receives calls. The waiting time       X     (in minutes) for the next call is exponential with mean 4 minutes. Find (i)       P  (  X    >        6  )    , (ii)       P  (  X    >        6    ∣        X    >        2  )    .
Mean       =                    λ                1      ​                =        4    , so       λ    =                    4                1      ​                .
 (i)       P  (  X    >        6  )    =         e           −  λ  ⋅  6            =         e           −  6/4            =         e           −  1.5            ≈        0.2231    .
 (ii) By memorylessness       P  (  X    >        6    ∣        X    >        2  )    =        P  (  X    >        4  )    =         e           −  4/4            =         e           −  1            ≈        0.3679    .
 Check by definition:                  P  (  X    >    2  )              P  (  X    >    6  )     ​                =                    e           −  0.5                       e           −  1.5             ​                =         e           −  1            . ✓
Answer:  (i) 0.2231; (ii) 0.3679

Example 7.3
 A bus arrives at a random time uniformly between 10:00 and 10:30. What is the probability that you wait more than 20 minutes if you reach the stop at 10:00?
Let       X    ∼        U  (  0  ,    30  )     minutes.       f  (  x  )    =                    30                1      ​                .
P  (  X    >        20  )    =                   30              30    −    20     ​                =                   3              1     ​                .
Answer:                    3                1      ​

8
Expected Value and Variance
 Mean, spread, linearity, conditional expectation

8.1 Expected value (mean)
 The expected value is the long-run average. If you repeat the experiment many many times and average the results, you get       E  [  X  ]    .
📘 Definitions
Discrete:        E  [  X  ]    =                x        ∑     ​             x    p  (  x  )    .
Continuous:        E  [  X  ]    =         ∫           −  ∞          ∞      ​              x    f  (  x  )    d  x    .
 Each value is multiplied by its probability (its weight). Then everything is added. This is a  weighted average .

Expected value of flash-drive memory = balance point    1  0.05   2  0.1   4  0.35   8  0.4   16  0.1   balance point  E[X] = 6.45   If the bars were weights on a plank, the plank would balance exactly at E[X].     🧒 Think of it like a see-saw
Put a weight on the number line at each value. The weight equals the probability. The expected value is the point where the see-saw stays level.

 8.2 Expected value of a function (LOTUS)
E  [  g  (  X  )]    =                x        ∑     ​             g  (  x  )    p  (  x  )     or       ∫    g  (  x  )  f  (  x  )    d  x
 We do not need the distribution of       g  (  X  )    . We just put       g  (  x  )     inside the same sum or integral.
⭐ Linearity of expectation (very powerful)
E  [  a  X    +        b  ]    =        a    E  [  X  ]    +        b
E  [  X    +        Y  ]    =        E  [  X  ]    +        E  [  Y  ]      always , even if       X  ,    Y     are dependent.
 If       X  ,    Y     are independent,       E  [  X  Y  ]    =        E  [  X  ]    E  [  Y  ]    .

 8.3 Variance and standard deviation
📘 Definition
The  variance  measures how far values are, on average (squared), from the mean       μ    =        E  [  X  ]    :
Var   (  X  )    =        E   [   (  X    −        μ   )          2          ]     =        E  [   X          2         ]    −        (  E  [  X  ]   )          2         .      The  standard deviation  is       σ    =                 Var   (  X  )              ​             . It has the same unit as       X    .

Same mean 5, different spread → different variance      0  2  4  6  8  10   Narrow: Var = 0.5        0  2  4  6  8  10   Wide: Var = 4.8      ⭐ Properties of variance
Var   (  X  )    ≥        0    . It is 0 only if       X     is a constant.
Var   (  a  X    +        b  )    =         a          2            Var   (  X  )    . Adding       b     does not change spread. Multiplying by       a     multiplies the variance by        a          2           .
 If       X  ,    Y     are independent:        Var   (  X    +        Y  )    =         Var   (  X  )    +         Var   (  Y  )    .
 In general:        Var   (  X    +        Y  )    =         Var   (  X  )    +         Var   (  Y  )    +        2     Cov   (  X  ,    Y  )    .

Start from        Var   (  X  )    =        E  [(  X    −        μ   )          2         ]    .
 Expand the square:       E  [   X          2           −        2  μ  X    +         μ          2         ]    .
 Use linearity:       E  [   X          2         ]    −        2  μ    E  [  X  ]    +         μ          2           =        E  [   X          2         ]    −        2   μ          2           +         μ          2           .
 So        Var   (  X  )    =        E  [   X          2         ]    −         μ          2           . This “shortcut formula” is the one we use in exams.
Example 8.1
 Find the mean and variance of the number on a fair die.
E  [  X  ]    =                    6                1      ​              (  1    +        2    +        3    +        4    +        5    +        6  )    =                    6                21      ​                =        3.5    .
E  [   X          2         ]    =                    6                1      ​              (  1    +        4    +        9    +        16    +        25    +        36  )    =                    6                91      ​                .
Var   (  X  )    =                    6                91      ​                −           (               2                7      ​               )            2           =                    6                91      ​                −                    4                49      ​                =                    12                182  −  147      ​                =                    12                35      ​                ≈        2.9167    .
Answer:        E  [  X  ]    =        3.5  ,        Var   (  X  )    =                    12                35      ​                ≈        2.9167

Example 8.2
 For the flash-drive memory       X     (values 1, 2, 4, 8, 16 GB with probabilities 0.05, 0.10, 0.35, 0.40, 0.10) find       E  [  X  ]    ,        Var   (  X  )     and       σ    .
E  [  X  ]    =        1  (  0.05  )    +        2  (  0.10  )    +        4  (  0.35  )    +        8  (  0.40  )    +        16  (  0.10  )    =        0.05    +        0.2    +        1.4    +        3.2    +        1.6    =        6.45    .
E  [   X          2         ]    =        1  (  0.05  )    +        4  (  0.10  )    +        16  (  0.35  )    +        64  (  0.40  )    +        256  (  0.10  )    =        0.05    +        0.4    +        5.6    +        25.6    +        25.6    =        57.25    .
Var   (  X  )    =        57.25    −        6.4   5          2           =        57.25    −        41.6025    =        15.6475    .
σ    =                15.6475              ​             ≈        3.9557    .
Answer:  E[X] = 6.45 GB, Var = 15.6475, σ ≈ 3.956 GB

Example 8.3
 For the density       f  (  x  )    =                    9                 x          2             ​                ,       0    ≤        x    ≤        3    , find the mean and variance. Then find the mean and variance of       Y    =        4  X    −        1    .
E  [  X  ]    =         ∫          0        3     ​              x    ⋅                   9               x          2            ​              d  x    =                   9              1     ​                ⋅                   4               3          4            ​                =                   36              81     ​                =                   4              9     ​                =        2.25    .
E  [   X          2         ]    =         ∫          0        3     ​                         9               x          4            ​              d  x    =                   9              1     ​                ⋅                   5               3          5            ​                =                   45              243     ​                =                   5              27     ​                =        5.4    .
Var   (  X  )    =        5.4    −        2.2   5          2           =        5.4    −        5.0625    =        0.3375    =                    80                27      ​                .
E  [  Y  ]    =        4  (  2.25  )    −        1    =        8    .        Var   (  Y  )    =         4          2         (  0.3375  )    =        5.4    .
Answer:        E  [  X  ]    =        2.25  ,        Var   (  X  )    =        0.3375  ,       E  [  Y  ]    =        8  ,        Var   (  Y  )    =        5.4

Example 8.4
 A game costs ₹10 to play. You roll a fair die. You win ₹4 times the number shown. Is the game fair? Find the expected profit.
Winnings       W    =        4  X    .       E  [  W  ]    =        4    E  [  X  ]    =        4  (  3.5  )    =        14    .
 Profit       =        W    −        10    .       E  [   profit   ]    =        14    −        10    =        4    .
Answer:  ₹4 per game in your favour. The game is not fair. A fair game has expected profit 0.

 8.4 Median, mode and quantiles
Mode:  the most likely value (highest bar or highest point of the density).
Median:  the value       m     with       P  (  X    ≤        m  )    ≥                    2                1      ​                 and       P  (  X    ≥        m  )    ≥                    2                1      ​                . It splits the probability in two equal halves.
q    -quantile:  the value        x          q     ​               with       F  (   x          q     ​            )    =        q    .
8.5 Conditional expectation and the tower rule
📘 Conditional expectation
E  [  X    ∣        Y    =        y  ]    =         ∑          x     ​              x    P  (  X    =        x    ∣        Y    =        y  )    . It is the average of       X     inside the small world where       Y    =        y    . If we do not fix       y    ,       E  [  X    ∣        Y  ]     is itself a random variable.
E   [   E  [  X    ∣        Y  ]   ]     =        E  [  X  ]     (law of total expectation / tower rule)              Var   (  X  )    =        E  [   Var   (  X    ∣        Y  )]    +         Var   (  E  [  X    ∣        Y  ])     (law of total variance)

Example 8.5
 A shop has two kinds of customers. “Browsers” (60%) spend on average ₹200. “Buyers” (40%) spend on average ₹900. Find the overall average spend.
Let       Y     be the type.       E  [  X    ∣         browser   ]    =        200    ,       E  [  X    ∣         buyer   ]    =        900    .
 By the tower rule       E  [  X  ]    =        0.6  (  200  )    +        0.4  (  900  )    =        120    +        360    =        480    .
Answer:  ₹480

9
Joint Distributions, Covariance and Correlation
 Two variables together and the covariance matrix

9.1 Two random variables together
 Often we measure two things at once: height and weight, or hours studied and marks. We study them with a  joint distribution .
📘 Joint PMF and marginals (discrete)
Joint PMF:        p  (  x  ,    y  )    =        P  (  X    =        x  ,       Y    =        y  )    ≥        0     and        ∑          x     ​               ∑          y     ​              p  (  x  ,    y  )    =        1    .
Marginal PMF:         p          X     ​            (  x  )    =         ∑          y     ​              p  (  x  ,    y  )     and        p          Y     ​            (  y  )    =         ∑          x     ​              p  (  x  ,    y  )    . We “sum out” the other variable.
Independent  if       p  (  x  ,    y  )    =         p          X     ​            (  x  )     p          Y     ​            (  y  )     for  all  pairs       (  x  ,    y  )    .
Conditional PMF:        p  (  x    ∣        y  )    =                    p          Y     ​            (  y  )              p  (  x  ,    y  )     ​                .
For continuous variables, replace sums by integrals of a joint density       f  (  x  ,    y  )    .

 9.2 Covariance
📘 Definition
Cov   (  X  ,    Y  )    =        E   [   (  X    −         μ          X     ​            )  (  Y    −         μ          Y     ​            )   ]     =        E  [  X  Y  ]    −        E  [  X  ]    E  [  Y  ]  .      Meaning: if       X     is above its mean when       Y     is above its mean, the product is positive. Covariance is positive when both grow together. It is negative when one grows and the other falls.

Cov > 0  Both grow together                                                                           Cov ≈ 0  No straight-line link                                                                           Cov   One grows, other falls      ⭐ Properties
Cov   (  X  ,    X  )    =         Var   (  X  )    .
Cov   (  X  ,    Y  )    =         Cov   (  Y  ,    X  )    .
Cov   (  a  X    +        b  ,       c  Y    +        d  )    =        a  c       Cov   (  X  ,    Y  )    .
Var   (  a  X    +        bY  )    =         a          2            Var   (  X  )    +         b          2            Var   (  Y  )    +        2  ab     Cov   (  X  ,    Y  )    .
 If       X  ,    Y     are independent then        Cov   (  X  ,    Y  )    =        0    .

 9.3 Correlation coefficient
 Covariance depends on units. If height is in metres or in centimetres, the number changes. We fix this by dividing by both standard deviations.
ρ           X  Y      ​              =                    σ          X     ​               σ          Y     ​                         Cov   (  X  ,    Y  )     ​              ,      −  1    ≤        ρ    ≤        1
ρ    =        +  1    : perfect straight-line rise.       ρ    =        −  1    : perfect straight-line fall.       ρ    =        0    : no  straight-line  link.
ρ     has no unit. It does not change if we rescale the variables with positive factors.
Independent  ⇒  Uncorrelated.   But  Uncorrelated  ⇏  Independent.   Independent  P(x,y) = P(x)·P(y)  Cov(X,Y) = 0    Uncorrelated  Cov(X,Y) = 0  no straight-line link only      ⚠️ Uncorrelated does not mean independent
Let       X     take values       −  1  ,    0  ,    1     with probability                   3                1      ​                 each. Let       Y    =         X          2           . Then       E  [  X  ]    =        0     and       E  [  X  Y  ]    =        E  [   X          3         ]    =        0    , so        Cov   (  X  ,    Y  )    =        0    . But       Y     is completely decided by       X    . They are strongly dependent. Covariance only sees  straight-line  relations.

Example 9.1
 The joint PMF of       X     and       Y     is given below. Find       E  [  X  ]    ,       E  [  Y  ]    ,        Cov   (  X  ,    Y  )    ,       ρ    . Are       X     and       Y     independent?
Y = 0  Y = 1  Y = 2  P(X=x)
X = 0  0.1  0.2  0.1  0.4
X = 1  0.2  0.1  0.3  0.6
P(Y=y)  0.3  0.3  0.4  1

Marginals are in the table.       E  [  X  ]    =        0  (  0.4  )    +        1  (  0.6  )    =        0.6    .       E  [  Y  ]    =        0  (  0.3  )    +        1  (  0.3  )    +        2  (  0.4  )    =        1.1    .
E  [  X  Y  ]    =        ∑    x  y    p  (  x  ,    y  )    =        1    ⋅        1  (  0.1  )    +        1    ⋅        2  (  0.3  )    =        0.1    +        0.6    =        0.7    . (Terms with       x    =        0     or       y    =        0     are zero.)
Cov   (  X  ,    Y  )    =        0.7    −        0.6    ×        1.1    =        0.7    −        0.66    =        0.04    .
Var   (  X  )    =        0.6    −        0.36    =        0.24    .       E  [   Y          2         ]    =        0.3    +        4  (  0.4  )    =        1.9    , so        Var   (  Y  )    =        1.9    −        1.21    =        0.69    .
ρ    =                           0.24    ×    0.69              ​                       0.04     ​                =                   0.4069              0.04     ​                ≈        0.0983    .
 Independence test:       p  (  0  ,    0  )    =        0.1     but        p          X     ​            (  0  )   p          Y     ​            (  0  )    =        0.4    ×        0.3    =        0.12    . They are different. So  not independent .
Answer:  Cov = 0.04, ρ ≈ 0.0983. Not independent (weak positive link).

 9.4 Covariance matrix
🤖 Used everywhere in machine learning
For a random vector       X    =        (   X          1     ​            ,    …    ,     X          d     ​             )          ⊤            the covariance matrix is       Σ    =        E  [(  X    −          μ    )  (  X    −          μ     )          ⊤         ]    . Its entries are        Σ           ij      ​              =         Cov   (   X          i     ​            ,     X          j     ​            )    . The diagonal holds the variances.       Σ     is symmetric and positive semi-definite. PCA is the eigen-decomposition of       Σ     (Strang; Deisenroth,  MML  Ch. 6 and 10).
 For two variables:       Σ    =          (              σ          X        2     ​                   Cov   (  X  ,    Y  )     ​                        Cov   (  X  ,    Y  )         σ          Y        2     ​               ​              )      . For the example above,       Σ    =          (             0.24        0.04     ​                       0.04        0.69     ​              )      .

Example 9.2
 Let       X     and       Y     have        Var   (  X  )    =        4    ,        Var   (  Y  )    =        9     and        Cov   (  X  ,    Y  )    =        3    . Find       ρ     and        Var   (  2  X    −        Y  )    .
ρ    =                           4    ⋅    9              ​                       3     ​                =                   6              3     ​                =        0.5    .
Var   (  2  X    −        Y  )    =         2          2         (  4  )    +        (  −  1   )          2         (  9  )    +        2  (  2  )  (  −  1  )  (  3  )    =        16    +        9    −        12    =        13    .
Answer:        ρ    =        0.5    ,        Var   (  2  X    −        Y  )    =        13

10
Binomial Distribution
 Count the successes in n independent trials

10.1 Bernoulli trial
📘 Bernoulli random variable
One trial with only two results: success (probability       p    ) or failure (probability       q    =        1    −        p    ). Let       X    =        1     for success and       X    =        0     for failure. Then       X    ∼         Bernoulli   (  p  )    :
p  (  1  )    =        p  ,      p  (  0  )    =        1    −        p  ,      E  [  X  ]    =        p  ,       Var   (  X  )    =        p  (  1    −        p  )  .

 10.2 Binomial distribution
 Repeat a Bernoulli trial       n     times. Let       X     be the  number of successes . We say       X    ∼         Bin   (  n  ,    p  )    .
⭐ When is it Binomial? Remember “BINS”
B inary: each trial has two outcomes.
I ndependent: trials do not affect each other.
N umber of trials is fixed.
S ame probability       p     for every trial.

🧮 PMF, mean and variance
P  (  X    =        k  )    =          (           k        n     ​            )     p          k         (  1    −        p   )           n  −  k          ,      k    =        0  ,    1  ,    …    ,    n            E  [  X  ]    =        n  p  ,       Var   (  X  )    =        n  p  (  1    −        p  )    =        n  pq  ,      σ    =                n  pq              ​

Pick one fixed pattern with       k     successes, like SSF…F. Its probability is        p          k          q           n  −  k             because trials are independent.
 How many different patterns have exactly       k     successes? We choose which       k     of the       n     places are successes. That is         (            k          n      ​            )      .
 Multiply:         (            k          n      ​            )     p          k          q           n  −  k            . The binomial theorem shows that these add to       (  p    +        q   )          n           =        1    .
Binomial(n = 10, p = 0.3)   0   0.08   0.16   0.24   0.32     0.028  0   0.121  1   0.233  2   0.267  3   0.2  4   0.103  5   0.037  6   0.009  7   0.001  8   0  9   0  10  k (number of successes)  P(X = k)   mean   The peak sits near the mean np = 3.     🧒 Why are the mean and variance so simple?
Write       X    =         X          1     ​              +         X          2     ​              +        ⋯    +         X          n     ​              , where each        X          i     ​               is a Bernoulli(      p    ) trial. By linearity,       E  [  X  ]    =        n    ⋅        p    . The trials are independent, so the variances add:        Var   (  X  )    =        n    ⋅        p  (  1    −        p  )    . We never need the PMF to get these.

⭐ More facts
If       X    ∼         Bin   (  n  ,    p  )     and       Y    ∼         Bin   (  m  ,    p  )     are independent, then       X    +        Y    ∼         Bin   (  n    +        m  ,    p  )    .
 Mode       =        ⌊(  n    +        1  )  p  ⌋    .
 If sampling is  without replacement  from a small lot (as in Chapter 5), the law is  Hypergeometric , not Binomial. For a very large lot they are almost equal.

Example 10.1
 A fair coin is tossed 5 times. Find the probability of exactly 3 heads.
Here       n    =        5  ,       p    =                    2                1      ​              ,       k    =        3    .
P  (  X    =        3  )    =          (            3          5      ​            )         (               2                1      ​               )            3              (               2                1      ​               )            2           =        10    ⋅                    32                1      ​                =                    32                10      ​                =                    16                5      ​                .
Answer:                    16                5      ​                =        0.3125

Example 10.2
 A machine makes defective items with probability 0.1 each, independently. In a sample of 10, find the probability that at least one item is defective.
X    ∼         Bin   (  10  ,    0.1  )    . “At least one” is the opposite of “none”.
P  (  X    =        0  )    =        0.   9           10            =        0.3487    .
P  (  X    ≥        1  )    =        1    −        0.   9           10            =        0.6513    .
Answer:  0.6513

Example 10.3
 In a class of 500 students, each student independently gets grade A with probability                   5                1      ​                . Let       X     = number of A grades. Find       E  [  X  ]    ,        Var   (  X  )     and       σ    .
X    ∼         Bin   (  500  ,    0.2  )    .
E  [  X  ]    =        n  p    =        500  (  0.2  )    =        100    .
Var   (  X  )    =        n  pq    =        500  (  0.2  )  (  0.8  )    =        80    .
σ    =                80              ​             ≈        8.944    .
Answer:  Mean 100, Var 80, σ ≈ 8.944

Example 10.4
 A multiple-choice test has 8 questions. Each has 4 options. A student guesses all. What is the probability of getting at most 2 correct?
X    ∼         Bin   (  8  ,    0.25  )    .
P  (  X    =        0  )    =        0.7   5          8           =        0.1001    .       P  (  X    =        1  )    =        8  (  0.25  )  (  0.75   )          7           =        0.267    .       P  (  X    =        2  )    =        28  (  0.25   )          2         (  0.75   )          6           =        0.3115    .
 Add:       0.6785    .
Answer:  0.6785

🤖 Link to machine learning
The number of correct predictions of a classifier on       n     independent test examples is Binomial(      n    , accuracy). This is how we build confidence intervals for accuracy. In Chapter 14 we also see that the MLE of       p     is       k  /  n    .

11
Poisson Distribution
 Count rare events in a fixed time or space

11.1 Poisson distribution
 The Poisson distribution counts  how many times a rare event happens in a fixed time or space . Examples: calls to a help desk in one hour, typing mistakes on one page, buses arriving in 10 minutes, defects in 1 metre of cloth.
📘 Definition
X    ∼         Poisson   (  λ  )     with rate       λ    >        0     (the average number of events in the interval):
P  (  X    =        k  )    =                   k  !               e           −  λ           λ          k            ​              ,      k    =        0  ,    1  ,    2  ,    …            E  [  X  ]    =        λ  ,       Var   (  X  )    =        λ    (   mean     =         variance   )

🧒 Think of it like raindrops
Watch one paving stone in light rain. Drops fall at random. On average 3 drops hit it each minute. In one minute you may see 0, 1, 2, 5 drops. The Poisson law gives the chance of each count.

⭐ Conditions
Events happen one at a time.
 Events are independent of each other.
 The average rate       λ     is steady in the interval.
 If the interval becomes       t     times longer, the rate becomes       t  λ    .

 11.2 Why does the formula work?
Take Binomial(      n  ,    p    ) with       n     very large and       p     very small, so that       n  p    =        λ     stays fixed.
(            k          n      ​            )     p          k         (  1    −        p   )           n  −  k            =                   k  !              n  (  n    −    1  )    ⋯    (  n    −    k    +    1  )     ​                   (              n              λ     ​               )            k              (   1    −               n              λ     ​               )             n  −  k            .
 As       n    →        ∞    :                   n          k                     n  (  n    −    1  )    ⋯    (  n    −    k    +    1  )     ​                →        1    ,          (   1    −               n              λ     ​               )            n           →         e           −  λ            ,          (   1    −               n              λ     ​               )             −  k            →        1    .
 What remains is                  k  !               λ          k          e           −  λ             ​                . The pmf adds to 1 because        ∑          k     ​               λ          k         /  k  !    =         e          λ           .
Poisson(λ = 3)   0   0.067   0.134   0.202   0.269     0.05  0   0.149  1   0.224  2   0.224  3   0.168  4   0.101  5   0.05  6   0.022  7   0.008  8   0.003  9   0.001  10   0  11   0  12  k (number of events)  P(X = x)   mean   Right-skewed for small λ. Becomes bell-shaped when λ is large.     ⭐ Useful facts
Additivity:  If       X    ∼         Poi   (   λ          1     ​            )     and       Y    ∼         Poi   (   λ          2     ​            )     are independent, then       X    +        Y    ∼         Poi   (   λ          1     ​              +         λ          2     ​            )    .
Recursion:        P  (  X    =        k    +        1  )    =                   k    +    1              λ     ​              P  (  X    =        k  )    . Use it to build a table quickly.
Poisson approximation to Binomial:  if       n     is large and       p     is small (rule of thumb       n    ≥        20  ,       p    ≤        0.05    ), use       λ    =        n  p    .

Example 11.1
 A help desk receives on average 3 calls per hour. Find the probability of (i) no call in an hour, (ii) at least 2 calls in an hour.
λ    =        3    .
 (i)       P  (  X    =        0  )    =                   0  !               e           −  3           3          0            ​                =         e           −  3            ≈        0.0498    .
 (ii)       P  (  X    ≥        2  )    =        1    −        P  (  X    =        0  )    −        P  (  X    =        1  )    =        1    −         e           −  3          (  1    +        3  )    =        1    −        4   e           −  3            ≈        0.8009    .
Answer:  (i) 0.0498; (ii) 0.8009

Example 11.2
 Emails arrive at a rate of 2 per minute. What is the probability of exactly 4 emails in 3 minutes?
The rate scales with time:       λ    =        2    ×        3    =        6    .
P  (  X    =        4  )    =                   4  !               e           −  6           6          4            ​                =                   24              1296     ​               e           −  6            =        54   e           −  6            ≈        0.1339    .
Answer:  0.1339

Binomial(n=50, p=0.04)  vs  Poisson(λ=2)   0   0.08   0.17   0.25   0.33     0    1    2    3    4    5    6    7    8   Binomial   Poisson  k   For large n and small p the two bar sets are almost the same.     Example 11.3
 A book has 100 pages. Each page independently has a printing error with probability 0.02. Use the Poisson approximation to find the probability of exactly 3 pages with errors. Compare with the exact value.
X    ∼         Bin   (  100  ,    0.02  )    . Since       n     is large and       p     is small, use       λ    =        n  p    =        2    .
 Poisson:       P  (  X    =        3  )    =                   3  !               e           −  2           2          3            ​                =                   6              8     ​               e           −  2            ≈        0.1804    .
 Exact binomial:         (            3          100      ​            )    (  0.02   )          3         (  0.98   )           97            ≈        0.1823    .
 The two answers are very close. The approximation is good.
Answer:  Poisson ≈ 0.1804; exact ≈ 0.1823

Example 11.4
 Let       X    ∼         Poisson   (  λ  )     and       P  (  X    =        1  )    =        P  (  X    =        2  )    . Find       λ     and       P  (  X    =        0  )    .
λ   e           −  λ            =                   2               λ          2            ​               e           −  λ            . Cancel        e           −  λ             and       λ     (      λ    >        0    ):       1    =                   2              λ     ​                .
 So       λ    =        2    . Then       P  (  X    =        0  )    =         e           −  2            ≈        0.1353    .
Answer:  λ = 2, P(X=0) = 0.1353

12
Normal Distribution
 The bell curve, z-scores and sums of normals

12.1 The normal (Gaussian) distribution
 The normal distribution is the famous bell curve. Heights, exam marks and measurement errors follow it closely. It also appears whenever many small effects add up (see the Central Limit Theorem).
📘 Definition
X    ∼        N  (  μ  ,     σ          2         )     has density
f  (  x  )    =                   σ          2  π              ​                       1     ​                exp        (   −             2   σ          2                     (  x    −    μ   )          2            ​               )      ,      −  ∞    <        x    <        ∞.             μ     = mean. The centre of the bell.
σ     = standard deviation. The width of the bell.        σ          2            is the variance.
E  [  X  ]    =        μ    ,        Var   (  X  )    =         σ          2           . Median = mode =       μ    .

Changing μ slides the bell. Changing σ squeezes or stretches it.   0   0.21   0.42   0.64   0.85       -6   -4   -2   0   2   4   6   8   μ = 0, σ = 1   μ = 0, σ = 0.5   μ = 2, σ = 2      ⭐ Shape facts
The curve is symmetric around       μ    . Left half is a mirror of the right half.
 The two bend points (inflection points) are at       μ    ±        σ    .
 The curve never touches the axis but the area outside 4σ is tiny.
 Total area is 1.

 12.2 Standard normal and the Z-score
🧮 Standardise to use the table
The  standard normal  is       Z    ∼        N  (  0  ,    1  )    . Its CDF is written       Φ  (  z  )    =        P  (  Z    ≤        z  )    . Any normal can be converted:
Z    =                   σ              X    −    μ     ​                ∼        N  (  0  ,    1  )  ,      P  (  X    ≤        x  )    =        Φ        (              σ              x    −    μ     ​               )      .      The  z-score  tells “how many standard deviations above the mean”. By symmetry       Φ  (  −  z  )    =        1    −        Φ  (  z  )    .

The 68 – 95 – 99.7 rule        μ−3σ   μ−2σ   μ−σ   μ   μ+σ   μ+2σ   μ+3σ  68.3%  95.4%  99.7%  95.4%  99.7%   About 68% of values lie within 1σ of μ, 95% within 2σ and 99.7% within 3σ.    Small table of       Φ  (  z  )      (use it in the examples and in the question bank):
z  0.5  1.0  1.28  1.5  1.645  1.96  2.0  2.33  2.576  3.0
Φ(z)  0.6915  0.8413  0.8997  0.9332  0.95  0.975  0.9772  0.9901  0.995  0.9987

Example 12.1
 Heights of students are normal with mean 170 cm and standard deviation 10 cm. Find (i)       P  (  160    <        X    <        185  )    , (ii)       P  (  X    >        190  )    , (iii) the height that only the tallest 10% exceed.
μ    =        170  ,       σ    =        10    .
 (i)        z          1     ​              =                    10                160  −  170      ​                =        −  1    ,        z          2     ​              =                    10                185  −  170      ​                =        1.5    .       P    =        Φ  (  1.5  )    −        Φ  (  −  1  )    =        0.9332    −        0.1587    =        0.7745    .
 (ii)       z    =                    10                190  −  170      ​                =        2    .       P  (  X    >        190  )    =        1    −        Φ  (  2  )    =        1    −        0.9772    =        0.0228    .
 (iii) We need       Φ  (  z  )    =        0.90    . From the table,       z    ≈        1.28    . Then       x    =        μ    +        z  σ    =        170    +        1.28    ×        10    =        182.8    .
Answer:  (i) 0.7745; (ii) 0.0228; (iii) ≈ 182.8 cm

🧮 Sums and linear changes stay normal
If       X    ∼        N  (  μ  ,     σ          2         )     then       a  X    +        b    ∼        N  (  a  μ    +        b  ,        a          2          σ          2         )    .
 If       X    ∼        N  (   μ          1     ​            ,     σ          1        2     ​            )     and       Y    ∼        N  (   μ          2     ​            ,     σ          2        2     ​            )     are  independent , then       X    +        Y    ∼        N  (   μ          1     ​              +         μ          2     ​            ,        σ          1        2     ​              +         σ          2        2     ​            )    . Variances add. Standard deviations do not.

Example 12.2
 Time to finish Part A is       N  (  60  ,    16  )     minutes and Part B is       N  (  30  ,    20  )     minutes, independent. Find the probability that the total time exceeds 100 minutes.
T    =        X    +        Y    ∼        N  (  60    +        30  ,       16    +        20  )    =        N  (  90  ,    36  )    . So        σ          T     ​              =        6    .
z    =                   6              100    −    90     ​                =        1.667    .
P  (  T    >        100  )    =        1    −        Φ  (  1.667  )    =        1    −        0.9522    =        0.0478    .
Answer:  0.0478

⭐ Fun fact for exams (GATE style)
If       Z    ∼        N  (  0  ,    1  )     then       Y    =         Z          2            has mean       E  [   Z          2         ]    =        1     and variance        Var   (   Z          2         )    =        E  [   Z          4         ]    −        1    =        3    −        1    =        2    . This is the chi-square distribution with 1 degree of freedom. If       Y    =           (               σ                X  −  μ      ​               )            2            the answer is the same: 2.

🤖 Multivariate normal (Bishop PRML, Ch. 2)
For a vector       x    ∈         R          d           :          N  (  x    ∣          μ    ,    Σ  )    =                   (  2  π   )           d  /2          ∣Σ   ∣           1/2                      1     ​                exp        (   −              2                1      ​              (  x    −      μ     )          ⊤          Σ           −  1          (  x    −      μ    )   )      . The vector         μ       is the mean and       Σ     is the covariance matrix. Gaussian noise is the base of linear regression, Gaussian mixtures, Kalman filters and many deep-learning initialisations.

13
Law of Large Numbers and Central Limit Theorem
 Why averages look like a bell

13.1 Two helper inequalities
🧮 Markov and Chebyshev
Markov:  if       X    ≥        0     and       a    >        0    , then       P  (  X    ≥        a  )    ≤                   a              E  [  X  ]     ​                .
Chebyshev:  for any distribution with mean       μ     and variance        σ          2           ,          P  (  ∣  X    −        μ  ∣    ≥        kσ  )    ≤                    k          2                     1     ​                .
They work for  every  distribution, so the bounds are loose. For the normal curve we get much sharper answers.

Example 13.1
 The marks of a test have mean 60 and standard deviation 8. At least what fraction of students scored between 40 and 80?
The interval       (  40  ,    80  )     is       μ    ±        20    . Since       σ    =        8    ,       k    =                    8                20      ​                =        2.5    .
 Chebyshev:       P  (  ∣  X    −        60∣    ≥        20  )    ≤                    2.   5          2                       1      ​                =        0.16    .
 So       P  (  40    <        X    <        80  )    ≥        1    −        0.16    =        0.84    .
Answer:  At least 84%

 13.2 The sample mean
 Take       n     independent measurements        X          1     ​            ,    …    ,     X          n     ​               from the same population. This is called an  i.i.d. sample . Each has mean       μ     and variance        σ          2           . The sample mean is              X       ˉ          =                   n              1     ​                 ∑           i  =  1         n     ​               X          i     ​              .
🧮 Mean and spread of              X       ˉ
E  [         X       ˉ        ]    =        μ  ,       Var   (         X       ˉ        )    =                   n               σ          2            ​              ,       standard error     =                          n             ​                       σ     ​              .

E  [         X       ˉ        ]    =                    n                1      ​                ∑    E  [   X          i     ​            ]    =                    n                1      ​                ⋅        n  μ    =        μ    .
 Independence lets the variances add:        Var   (  ∑     X          i     ​            )    =        n   σ          2           .
 Dividing by       n     divides the variance by        n          2           :        Var   (         X       ˉ        )    =                     n          2                       n   σ          2             ​                =                    n                 σ          2             ​                .
Averages are less wobbly: sd of X̄ is σ/√n       single value, sd = σ   mean of 4, sd = σ/2   mean of 16, sd = σ/4  μ    13.3 Law of Large Numbers (LLN)
📘 Statement
As       n     grows, the sample mean               X       ˉ                n     ​               gets closer and closer to the true mean       μ    . For every       ε    >        0    :
P   (   ∣          X       ˉ                n     ​              −        μ  ∣    >        ε   )     →        0     as    n    →        ∞.      This is the  weak law . The strong law says               X       ˉ                n     ​              →        μ     with probability 1.

Law of Large Numbers: running fraction of heads   0   0.25   0.5   0.75   1   0  100  200  300  400  number of tosses n  true p = 0.5   The wiggles shrink. The average settles near the true probability 0.5.   13.4 Central Limit Theorem (CLT)
📘 Statement
Let        X          1     ​            ,    …    ,     X          n     ​               be i.i.d. with finite mean       μ     and finite variance        σ          2           . Then for large       n
σ  /         n             ​                              X       ˉ          −    μ     ​                                 d                    ​                    N  (  0  ,    1  )  ,       so            X       ˉ          ≈        N        (   μ  ,               n               σ          2            ​               )      ,       S          n     ​              =        ∑     X          i     ​              ≈        N  (  n  μ  ,       n   σ          2         )  .      The population can have  any  shape. The average of many values will look like a bell.

🧒 Think of it like mixing paint
One drop of paint can be any colour. But if you mix 30 random drops, the mixture is always some calm middle colour. Extreme drops cancel each other. The more drops, the more calm and bell-like the result.

Means of samples from a skewed (exponential) population                                       n = 1                                       n = 2                                        n = 5                                        n = 30  Dashed line = normal curve with mean 1 and sd 1/√n. As n grows the bars hug the bell.   Even though single values are very skewed, averages of 30 values already look bell-shaped.     ⭐ How large must       n     be?
Rule of thumb:       n    ≥        30     is usually enough.
 For a very skewed population, you need more. For a symmetric population, less is enough.
 CLT needs a  finite variance . It fails for the Cauchy distribution.

 13.5 Normal approximation to the Binomial
Binomial(n=20, p=0.5) wears a bell-shaped coat   0   0.05   0.11   0.16   0.21    0    2    4    6    8    10    12    14    16    18    20   k   Red curve: Normal(np, npq). Bars: exact binomial probabilities.     🧮 With continuity correction
If       X    ∼         Bin   (  n  ,    p  )     with       n  p    ≥        5     and       n  q    ≥        5    , then       X    ≈        N  (  n  p  ,       n  pq  )    . Because       X     is discrete and the normal is continuous, we move each boundary by half a unit:
P  (  X    ≤        k  )    ≈        Φ        (                      n  pq              ​                       k    +    0.5    −    n  p     ​               )      ,      P  (  X    ≥        k  )    ≈        1    −        Φ        (                      n  pq              ​                       k    −    0.5    −    n  p     ​               )      .

Example 13.2
 A fair coin is tossed 100 times. Estimate the probability of getting at least 60 heads.
X    ∼         Bin   (  100  ,    0.5  )    .       n  p    =        50    ,       n  pq    =        25    ,       σ    =        5    .
 With continuity correction,       P  (  X    ≥        60  )    ≈        P  (  Y    ≥        59.5  )    .
z    =                   5              59.5    −    50     ​                =        1.9    .
P    ≈        1    −        Φ  (  1.9  )    =        1    −        0.9713    =        0.0287    .
 The exact binomial value is       0.0284    . The approximation is close.
Answer:  ≈ 0.0287 (exact 0.0284)

Example 13.3
 A fair die is rolled 100 times. Estimate the probability that the sum of all rolls is more than 370.
One roll:       μ    =        3.5    ,        σ          2           =                    12                35      ​                . For 100 rolls the sum has mean       n  μ    =        350     and variance       n   σ          2           =                    12                3500      ​                ≈        291.67    . So        σ          S     ​              ≈        17.078    .
 “More than 370” for an integer sum means       S    ≥        371    . With continuity correction use 370.5.
z    =                   17.078              370.5    −    350     ​                =        1.2    .
P    ≈        1    −        Φ  (  1.2  )    ≈        0.115    .
Answer:  ≈ 0.115

Example 13.4
 A population has mean 80 and standard deviation 12. A random sample of 36 is taken. Find       P  (         X       ˉ          >        83  )    .
X       ˉ          ≈        N        (   80  ,                   36                1   2          2             ​               )      . Standard error       =                            36              ​                         12      ​                =        2    .
z    =                   2              83    −    80     ​                =        1.5    .
P  (         X       ˉ          >        83  )    =        1    −        Φ  (  1.5  )    =        1    −        0.9332    =        0.0668    .
Answer:  0.0668

Example 13.5
 The standard deviation of a measurement is       σ    =        15    . How many independent measurements are needed so that the standard error of the mean is at most 1.5?
We need                         n             ​                       σ     ​                ≤        1.5    , that is                         n             ​                       15     ​                ≤        1.5    .
 So              n             ​             ≥        10    , which gives       n    ≥        100    .
Answer:        n    ≥        100

🤖 Why CLT matters in ML
Test accuracy on       n     examples is a sample mean. Its error bar is       σ  /         n             ​             . Four times more data halves the error bar. Stochastic gradient descent uses averages of mini-batch gradients. CLT explains why the noise is roughly Gaussian.

14
Maximum Likelihood Estimation (MLE)
 Learn parameters from data

14.1 The question MLE asks
 In probability we  know  the parameter and predict data. In statistics we  see  the data and must guess the parameter.  Maximum Likelihood Estimation (MLE)  gives one very natural guess:
🧒 Think of it like a detective again
You tossed a coin 10 times and saw 7 heads. Which coin is the most likely to give 7 heads in 10 tosses: a coin with       p    =        0.2    ,       p    =        0.5    , or       p    =        0.7    ? The coin with       p    =        0.7     makes your data most believable. So it is the best guess.

📘 Definition
Let        x          1     ​            ,    …    ,     x          n     ​               be an i.i.d. sample from a distribution with density or pmf       f  (  x  ;    θ  )    . The  likelihood  of the parameter       θ     is
L  (  θ  )    =                 i  =  1         ∏         n      ​             f  (   x          i     ​            ;    θ  )  .      The  maximum likelihood estimate  is               θ       ^                  MLE       ​              =        ar g      max          θ     ​                 L  (  θ  )    . It is the       θ     that makes the observed data most probable.

⚠️ Likelihood is not a probability of       θ
L  (  θ  )     is a function of       θ     with the data fixed. It does  not  add to 1 over       θ    . It is the pmf or pdf of the data, read in a different direction.

The MLE recipe   1. Data  x₁ … xₙ    2. Likelihood  L(θ)=∏ f    3. Log  ℓ(θ)=Σ ln f    4. Differentiate  dℓ/dθ = 0    5. Check  maximum?      ⭐ Why take the logarithm?
The logarithm turns a product into a sum:       ln    ∏    f    =        ∑    ln    f    . Sums are easier to differentiate.
ln     is an increasing function, so the peak stays at the same       θ    .
 Sums of many small numbers avoid numerical underflow on a computer.
The log-likelihood is       ℓ  (  θ  )    =        ln    L  (  θ  )    . Solve                  d  θ              d  ℓ     ​                =        0    . Then check                  d   θ          2                      d          2         ℓ     ​                <        0     to confirm it is a maximum.

Likelihood of p after seeing 7 heads in 10 tosses   0   0.5   1       peak at p̂ = 7/10 = 0.7  0  0.25  0.5  0.75  1  candidate value of p  relative likelihood   MLE means: pick the p at the top of the hill.   14.2 Standard MLE results
Model  Parameter  MLE  Remark
Bernoulli(p)  p               p       ^     ​             =                   n              ∑     x          i     ​               ​                  fraction of successes
Binomial(N,p), k successes  p               p       ^     ​             =                   N              k     ​
Poisson(λ)  λ               λ       ^          =               x       ˉ            sample mean
Exponential(λ)  λ               λ       ^          =                   ∑     x          i     ​                        n     ​                =                          x       ˉ                    1     ​                  one over the mean
Geometric(p)  p               p       ^     ​             =                          x       ˉ                    1     ​
Normal(μ,σ²)  μ               μ       ^     ​             =               x       ˉ            unbiased
Normal(μ,σ²)  σ²                σ       ^                2           =                   n              1     ​                ∑  (   x          i     ​              −               x       ˉ         )          2             biased (divides by n)
Uniform(0,θ)  θ               θ       ^          =        max     x          i     ​                no derivative needed

 14.3 Derivations
 Bernoulli
Let       k    =        ∑     x          i     ​               be the number of successes.       L  (  p  )    =         p           k          (  1    −        p   )           n  −  k            .
ℓ  (  p  )    =        k    ln    p    +        (  n    −        k  )    ln  (  1    −        p  )    .
ℓ           ′          (  p  )    =                   p              k     ​                −                   1    −    p              n    −    k     ​                =        0       ⇒           k  (  1    −        p  )    =        (  n    −        k  )  p       ⇒           k    =        n  p    .
 So              p       ^     ​             =                   n              k     ​                . Second derivative       −              p          2                     k     ​                −                   (  1    −    p   )          2                     n    −    k     ​                <        0    , so it is a maximum.
Poisson
L  (  λ  )    =        ∏                x          i     ​            !               e           −  λ           λ            x          i     ​                       ​                .
ℓ  (  λ  )    =        −  nλ    +         (  ∑     x          i     ​            )     ln    λ    −        ∑    ln     x          i     ​            !    .
ℓ           ′          (  λ  )    =        −  n    +                   λ              ∑     x          i     ​               ​                =        0       ⇒                  λ       ^          =                   n              ∑     x          i     ​               ​                =               x       ˉ          .
Exponential
L  (  λ  )    =        ∏    λ   e           −  λ   x          i     ​                      =         λ          n          e           −  λ    ∑     x          i     ​                      .
ℓ  (  λ  )    =        n    ln    λ    −        λ    ∑     x          i     ​              .
ℓ           ′          (  λ  )    =                   λ              n     ​                −        ∑     x          i     ​              =        0       ⇒                  λ       ^          =                   ∑     x          i     ​                        n     ​                .
Normal (both parameters)
ℓ  (  μ  ,     σ          2         )    =        −             2              n     ​                ln  (  2  π  )    −                   2              n     ​                ln     σ          2           −                   2   σ          2                     1     ​                ∑  (   x          i     ​              −        μ   )          2           .
∂  μ              ∂  ℓ     ​                =                    σ          2                     1     ​                ∑  (   x          i     ​              −        μ  )    =        0       ⇒                  μ       ^     ​             =               x       ˉ          .
∂   σ          2                     ∂  ℓ     ​                =        −             2   σ          2                     n     ​                +                   2   σ          4                     1     ​                ∑  (   x          i     ​              −        μ   )          2           =        0       ⇒                   σ       ^                2           =                   n              1     ​                ∑  (   x          i     ​              −               μ       ^     ​            )          2           .
Uniform(0, θ)
The density is                   θ                1      ​                 when       0    ≤        x    ≤        θ    . So       L  (  θ  )    =         θ           −  n             only if       θ    ≥        max     x          i     ​              , and 0 otherwise.
θ           −  n             decreases as       θ     grows. So we choose the smallest allowed       θ    , which is       max     x          i     ​              .
 The derivative method does not work here. The peak is at a boundary.
14.4 Worked examples
Example 14.1
 A coin is tossed 8 times. The results (1 = head) are 1, 0, 1, 1, 0, 1, 1, 1. Find the MLE of       p    .
∑     x          i     ​              =        6     heads in       n    =        8     tosses.
p       ^     ​             =                   8              6     ​                =        0.75    .
Answer:               p       ^     ​             =        0.75

Example 14.2
 The number of calls in 8 different hours was 2, 3, 1, 4, 0, 2, 3, 1. Assume Poisson. Find the MLE of       λ    . Then estimate the probability of no call in an hour.
∑     x          i     ​              =        16    ,       n    =        8    .              λ       ^          =               x       ˉ          =                   8              16     ​                =        2    .
 Plug in:              P       ^        (  X    =        0  )    =         e           −  2            ≈        0.1353    . (This uses the invariance property of MLE.)
Answer:  λ̂ = 2, P̂(no call) ≈ 0.1353

Example 14.3
 Five waiting times (minutes) are 2.1, 0.7, 3.5, 1.2, 2.5. Assume an exponential law. Find the MLE of       λ     and of the mean waiting time.
∑     x          i     ​              =        2.1    +        0.7    +        3.5    +        1.2    +        2.5    =        10.0    .       n    =        5    .
λ       ^          =                   ∑     x          i     ​                        n     ​                =                   10              5     ​                =        0.5     per minute.
 The mean is                   λ                1      ​                . By invariance,               mean                   =                    0.5                1      ​                =        2     minutes, which equals              x       ˉ          .
Answer:               λ       ^          =        0.5    ; estimated mean = 2 min

Example 14.4
 A normal sample is 4, 6, 5, 7, 8. Find the MLEs of       μ     and        σ          2           . Compare with the unbiased variance.
μ       ^     ​             =               x       ˉ          =                   5              4    +    6    +    5    +    7    +    8     ​                =        6    .
 Deviations:       −  2  ,    0  ,    −  1  ,    1  ,    2    . Squares:       4  ,    0  ,    1  ,    1  ,    4    . Sum       =        10    .
σ       ^                  MLE          2     ​              =                   5              10     ​                =        2    .
 Unbiased sample variance        s          2           =                   5    −    1              10     ​                =        2.5    .
 The MLE divides by       n    . It is slightly too small on average:       E  [          σ       ^                2         ]    =                    n                n  −  1      ​               σ          2           .
Answer:               μ       ^     ​             =        6  ,               σ       ^                2           =        2     (and        s          2           =        2.5    )

Example 14.5
 A sample from Uniform(0, θ) is 2.1, 3.8, 1.9, 4.4, 3.0. Find the MLE of θ.
The likelihood is        θ           −  5             for       θ    ≥        max     x          i     ​              .
 It is decreasing in       θ    , so the best       θ     is the smallest allowed one.
θ       ^          =        max    =        4.4    .
Answer:               θ       ^          =        4.4

Example 14.6
 A website shows an advert to 200 visitors and 14 click. Find the MLE of the click probability and the standard error of this estimate.
p       ^     ​             =                   200              14     ​                =        0.07    .
 The standard error is                          n                     p       ^     ​           (  1    −           p       ^     ​           )     ​                          ​             =                           200              0.07    ×    0.93     ​                          ​             =        0.018    .
Answer:  p̂ = 0.07, SE ≈ 0.018

 14.5 Properties of the MLE
⭐ Why MLE is popular
Consistent:  as       n    →        ∞    ,              θ       ^          →        θ    .
Asymptotically normal:  for large       n    ,              θ       ^          ≈        N   (   θ  ,       1/  (  n  I  (  θ  ))   )     , where       I  (  θ  )     is the Fisher information.
Invariant:  the MLE of       g  (  θ  )     is       g  (         θ       ^        )    .
Can be biased  for small samples (example:               σ       ^                2           ).

🤖 MLE is hidden inside machine learning
Least squares = Gaussian MLE.  If        y          i     ​              =         w          ⊤          x          i     ​              +         ε          i     ​               with        ε          i     ​              ∼        N  (  0  ,     σ          2         )    , then maximising the likelihood is the same as minimising       ∑  (   y          i     ​              −         w          ⊤          x          i     ​             )          2           .
Cross-entropy loss = Bernoulli MLE.  Minimising       −    ∑  [  y    ln           y       ^     ​             +        (  1    −        y  )    ln  (  1    −               y       ^     ​           )]     is maximising the Bernoulli likelihood.
MAP  adds a prior:       ar g     max       ln    L  (  θ  )    +        ln    P  (  θ  )    . A Gaussian prior gives ridge (L2) regularisation.
See Bishop PRML Ch. 1–3, Deisenroth MML Ch. 8, Hastie ESL Ch. 8, Goodfellow DL Ch. 5.

∑
Formula Sheet
 Everything on one page

Basic rules
P  (   A          c         )    =        1    −        P  (  A  )
P  (  A    ∪        B  )    =        P  (  A  )    +        P  (  B  )    −        P  (  A    ∩        B  )
P  (  A    ∣        B  )    =                   P  (  B  )              P  (  A    ∩    B  )     ​
 Independent:       P  (  A    ∩        B  )    =        P  (  A  )  P  (  B  )

Total probability & Bayes
P  (  B  )    =         ∑          i     ​              P  (   A          i     ​            )  P  (  B    ∣         A          i     ​            )
P  (   A          i     ​              ∣        B  )    =                    ∑          j     ​              P  (   A          j     ​            )  P  (  B    ∣     A          j     ​            )              P  (   A          i     ​            )  P  (  B    ∣     A          i     ​            )     ​

PMF & CDF (discrete)
p  (  x  )    ≥        0  ,       ∑    p  (  x  )    =        1
F  (  x  )    =         ∑           y  ≤  x      ​              p  (  y  )
P  (  a    <        X    ≤        b  )    =        F  (  b  )    −        F  (  a  )
P  (  X    =        a  )    =        F  (  a  )    −        F  (   a          −         )

PDF & CDF (continuous)
f    ≥        0  ,       ∫    f    =        1
F  (  x  )    =         ∫           −  ∞         x     ​              f  (  t  )  d  t  ,       f    =         F           ′
P  (  a    <        X    <        b  )    =        F  (  b  )    −        F  (  a  )

Mean & variance
E  [  X  ]    =        ∑    x  p  (  x  )    =        ∫    x  f  (  x  )  d  x
Var     X    =        E  [   X          2         ]    −        (  E  X   )          2
E  [  a  X    +        b  ]    =        a  E  X    +        b
Var   (  a  X    +        b  )    =         a          2            Var     X

Covariance
Cov   (  X  ,    Y  )    =        E  [  X  Y  ]    −        E  X    E  Y
ρ    =                    σ          X     ​             σ          Y     ​                         Cov      ​                ∈        [  −  1  ,    1  ]
Var   (  X    ±        Y  )    =         Var     X    +         Var     Y    ±        2     Cov

Bernoulli(p)
p  (  1  )    =        p  ,       p  (  0  )    =        1    −        p
 Mean       p    , Var       p  (  1    −        p  )

Binomial(n,p)
P  (  k  )    =          (            k          n      ​            )     p          k         (  1    −        p   )           n  −  k
 Mean       n  p    , Var       n  p  (  1    −        p  )

Poisson(λ)
P  (  k  )    =                   k  !               e           −  λ           λ          k            ​
 Mean       λ    , Var       λ

Uniform(a,b)
f    =                    b  −  a                1      ​
 Mean                   2                a  +  b      ​                , Var                   12                (  b  −  a   )          2             ​

Exponential(λ)
f    =        λ   e           −  λ  x            ,       F    =        1    −         e           −  λ  x
 Mean                   λ                1      ​                , Var                    λ          2                       1      ​
 Memoryless

Normal(μ,σ²)
f    =                   σ          2  π              ​                       1     ​               e           −  (  x  −  μ   )          2         /2   σ          2
Z    =                   σ              X    −    μ     ​                ,       Φ  (  −  z  )    =        1    −        Φ  (  z  )
 68–95–99.7 rule

Sample mean, CLT
E         X       ˉ          =        μ    ,        Var            X       ˉ          =         σ          2         /  n
X       ˉ          ≈        N  (  μ  ,     σ          2         /  n  )
 Chebyshev:       P  (  ∣  X    −        μ  ∣    ≥        kσ  )    ≤                     k          2                       1      ​

MLE
L    =        ∏    f  (   x          i     ​            ;    θ  )    ,       ℓ    =        ∑    ln    f
 Solve        ℓ           ′            =        0
 Bernoulli              x       ˉ          ; Poisson              x       ˉ          ; Exp       1/         x       ˉ          ; Normal              x       ˉ        ,                   n                1      ​                ∑  (  x    −               x       ˉ         )          2           ; Unif(0,θ)       max    x

🏁
Sprint Plan (14 days)
 Day-by-day study plan with check-boxes

This is a  14-day plan  with two sprints of 7 days. Study about 2.5 to 3.5 hours per day. Tick each task when you finish it. Your ticks are saved in your browser.

 0% done

⭐ How each day is built
Learn (45%):  read the chapter slowly and copy formulas by hand.
Practise (40%):  solve question-bank problems before reading the answer.
Revise (15%):  look at yesterday’s mistakes. Say each formula aloud.

 Sprint 1: Days 1–7
 Goal: master probability basics, Bayes, random variables, PMF, CDF and PDF.
Day 1: Foundation
 ⏱ about 2.5 hours
Chapter 0: symbols, counting, series, integrals     Chapter 1: sample space, axioms, rules     Question Bank: Ch 1 (all Easy)     Write the 3 axioms from memory
Day 2: Conditional & Independence
 ⏱ about 3 hours
Chapter 2: conditional, multiplication, independence, total probability     Question Bank: Ch 2 (Easy + Medium)     Draw one Venn diagram and one tree diagram by hand
Day 3: Bayes’ theorem
 ⏱ about 3 hours
Chapter 3: recipe, factory, doctor, hotels, urns     Re-solve the 4 class-note examples without looking     Question Bank: Ch 3 (all)     Learn the base-rate example
Day 4: Random variables & PMF
 ⏱ about 3 hours
Chapter 4 and Chapter 5     Check PMF validity for 5 functions     Question Bank: Ch 4, Ch 5
Day 5: CDF (discrete)
 ⏱ about 2.5 hours
Chapter 6: step function, jumps, interval rules     Practise: CDF → PMF and PMF → CDF     Question Bank: Ch 6     Sprint 1 self-test: 10 questions from Days 1–5 in 20 minutes
Day 6: Continuous variables
 ⏱ about 3 hours
Chapter 7: PDF, CDF, uniform, exponential     Find k for 3 different PDFs     Question Bank: Ch 7
Day 7: Review + Mock 1
 ⏱ about 3.5 hours
Flip through Chapters 1–7 and formula sheet     Redo every question you missed     Mock Paper 1 (90 minutes, closed book)     Mark with the answer key. Note weak topics

 Sprint 2: Days 8–14
 Goal: master expectation, covariance, the named distributions, CLT and MLE, then test yourself.
Day 8: Mean & variance
 ⏱ about 3 hours
Chapter 8: E, Var, LOTUS, tower rule     Derive Var(X)=E[X²]−(E[X])² on paper     Question Bank: Ch 8
Day 9: Joint, covariance
 ⏱ about 3 hours
Chapter 9: joint pmf, marginals, Cov, ρ, covariance matrix     Work 3 joint-table problems     Question Bank: Ch 9
Day 10: Binomial & Poisson
 ⏱ about 3.5 hours
Chapter 10 and Chapter 11     Memorise the two mean–variance pairs     Question Bank: Ch 10, Ch 11     Mock Paper 2 (90 minutes)
Day 11: Normal distribution
 ⏱ about 3 hours
Chapter 12: z-scores, table, sums of normals     Practise 10 table look-ups quickly     Question Bank: Ch 12
Day 12: LLN & CLT
 ⏱ about 3 hours
Chapter 13: sample mean, CLT, normal approximation, Chebyshev     Practise continuity correction     Question Bank: Ch 13     Mock Paper 3
Day 13: MLE
 ⏱ about 3.5 hours
Chapter 14: recipe and all 5 derivations     Re-derive Bernoulli, Poisson, Exponential and Normal MLE without notes     Question Bank: Ch 14     Mock Paper 4
Day 14: Final polish
 ⏱ about 3.5 hours
Mock Paper 5 under exam rules     Redo all Hard questions you missed     Read the formula sheet twice     Sleep well. Do not learn new things today

💡 If you have only 7 days
Merge as follows. Day 1: Ch 0–2. Day 2: Ch 3–4. Day 3: Ch 5–7. Day 4: Ch 8–9. Day 5: Ch 10–12. Day 6: Ch 13–14. Day 7: two mock papers and formula revision. Do only the Easy and Medium questions on the first pass.

⭐ Exam-day checklist
Write the formula first, then put in the numbers.
 For Bayes questions, always draw a small tree.
 Check that every PMF adds to 1 and every variance is not negative.
 For normal questions, write the z-score line clearly.
 Keep 10 minutes at the end to re-check arithmetic.

❓
Question Bank
 138 solved questions with step-by-step answer keys

This bank has  138 questions  in the style of GATE-DA, IISc M.Tech (AI) entrance papers, NPTEL machine-learning assignments and university M.Tech exams. Every question has an  Easy / Medium / Hard  tag, the marks, and a  step-by-step answer key . Try first. Then open the solution.
💡 How we checked every answer
Every number in every solution was computed by a program (exact fractions or numerical libraries). Counting problems were also checked by brute force listing. Normal-table values use       Φ     to four decimal places. If your table gives a slightly different last digit, it is only rounding.

Chapter 1: Probability Basics  9 questions
All  Easy  Medium  Hard  Show all answers
Q1.1  Easy  2 marks  University M.Tech style
 A fair die is rolled once. Find the probability that the number is a prime number.
Answer and step-by-step solution    The sample space is       {  1  ,    2  ,    3  ,    4  ,    5  ,    6  }    , so       n  (  S  )    =        6    .
 Prime numbers on a die:       2  ,    3  ,    5    . So       n  (  A  )    =        3    .
P  (  A  )    =                    6                3      ​                =                    2                1      ​
Answer:                    2                1      ​

Q1.2  Easy  2 marks  University M.Tech style
 A bag has 5 red, 3 blue and 2 green balls. One ball is drawn at random. Find the probability that it is  not  red.
Answer and step-by-step solution    Total balls       =        5    +        3    +        2    =        10    .
 Use the complement rule.       P  (   red   )    =                    10                5      ​                .
P  (   not red   )    =        1    −                    10                5      ​                =                    2                1      ​
Answer:                    2                1      ​

Q1.3  Easy  2 marks  University M.Tech style
 A fair coin is tossed 4 times. Find the probability of exactly 2 heads.
Answer and step-by-step solution    Total outcomes       =         2          4           =        16    .
 Ways to choose which 2 of the 4 tosses are heads:         (            2          4      ​            )      =        6    .
P    =                    16                6      ​                =                    8                3      ​
Answer:                    8                3      ​                =        0.375

Q1.4  Medium  3 marks  University M.Tech style
 For events       A     and       B    ,       P  (  A  )    =        0.5    ,       P  (  B  )    =        0.4     and       P  (  A    ∪        B  )    =        0.7    . Find (i)       P  (  A    ∩        B  )    , (ii) the probability that neither       A     nor       B     happens.
Answer and step-by-step solution    (i) Addition rule:       P  (  A    ∪        B  )    =        P  (  A  )    +        P  (  B  )    −        P  (  A    ∩        B  )    . So       0.7    =        0.5    +        0.4    −        P  (  A    ∩        B  )    .
P  (  A    ∩        B  )    =        0.9    −        0.7    =        0.2
 (ii) “Neither” is the complement of “A or B”.       P    =        1    −        P  (  A    ∪        B  )    =        1    −        0.7    =        0.3    .
Answer:  (i) 0.2; (ii) 0.3

Q1.5  Medium  3 marks  University M.Tech style
 Two fair dice are rolled. Find the probability that the sum is at least 10.
Answer and step-by-step solution    Total outcomes       =        36    .
 Sum 10:       (  4  ,    6  )  ,    (  5  ,    5  )  ,    (  6  ,    4  )     = 3 ways. Sum 11:       (  5  ,    6  )  ,    (  6  ,    5  )     = 2 ways. Sum 12:       (  6  ,    6  )     = 1 way.
P    =                    36                3  +  2  +  1      ​                =                    36                6      ​                =                    6                1      ​
Answer:                    6                1      ​

Q1.6  Medium  3 marks  University M.Tech style
 Three persons are chosen at random. Assume 365 equally likely birthdays. Find the probability that all three have different birthdays.
Answer and step-by-step solution    The first person can have any birthday. The chance is                   365                365      ​                .
 The second must differ from the first:                   365                364      ​                . The third must differ from both:                   365                363      ​                .
P    =                    365                365      ​                ⋅                    365                364      ​                ⋅                    365                363      ​                =        0.9918
Answer:  0.9918

Q1.7  Hard  5 marks  University M.Tech style
 Four letters are put at random into four addressed envelopes (one in each). Find the probability that  no  letter goes into its correct envelope.
Answer and step-by-step solution    Total arrangements       =        4  !    =        24    .
 Let        E          i     ​               = letter       i     is in the right envelope. Use inclusion–exclusion on       P  (   E          1     ​              ∪         E          2     ​              ∪         E          3     ​              ∪         E          4     ​            )    .
P  (   E          i     ​            )    =                    4  !                3  !      ​                =                    4                1      ​                 (  4    terms   )  ,       P  (   E          i     ​             E          j     ​            )    =                    4  !                2  !      ​                =                    12                1      ​                 (  6    terms   )  ,       P  (   E          i     ​             E          j     ​             E          k     ​            )    =                    24                1      ​                 (  4    terms   )  ,       P  (   E          1     ​             E          2     ​             E          3     ​             E          4     ​            )    =                    24                1      ​
P  (  ∪   E          i     ​            )    =        4    ⋅                    4                1      ​                −        6    ⋅                    12                1      ​                +        4    ⋅                    24                1      ​                −                    24                1      ​                =        1    −                    2                1      ​                +                    6                1      ​                −                    24                1      ​                =                    24                15      ​
P  (   none   )    =        1    −                    24                15      ​                =                    24                9      ​                =                    8                3      ​
 Check by listing: exactly 9 of the 24 permutations have no fixed point. ✓
Answer:                    8                3      ​                =        0.375

Q1.8  Hard  4 marks  University M.Tech style
 Five cards are drawn from a standard deck of 52 cards. Find the probability of getting exactly 2 aces.
Answer and step-by-step solution    Total ways       =          (            5          52      ​            )      =        2   ,   598   ,   960    .
 Choose 2 aces from 4:         (            2          4      ​            )      =        6    . Choose the other 3 cards from the 48 non-aces:         (            3          48      ​            )      =        17   ,   296    .
P    =                    2598960                6  ×  17296      ​                =                    2598960                103776      ​                =        0.03993
Answer:  0.03993

Q1.9  Easy  1 mark  University M.Tech style
 If       A     and       B     are mutually exclusive with       P  (  A  )    =        0.3     and       P  (  B  )    =        0.5    , then       P  (  A    ∪        B  )     equals   (A)  0.15
(B)  0.8
(C)  0.2
(D)  0.65

Answer and step-by-step solution    Mutually exclusive means       P  (  A    ∩        B  )    =        0    .
 So       P  (  A    ∪        B  )    =        0.3    +        0.5    −        0    =        0.8    .
Answer:  (B) 0.8

Chapter 2: Conditional Probability and Independence  11 questions
All  Easy  Medium  Hard  Show all answers
Q2.1  Easy  2 marks  University M.Tech style
 For events       A  ,    B    :       P  (  A  )    =        0.6    ,       P  (  B  )    =        0.5    ,       P  (  A    ∩        B  )    =        0.3    . Find       P  (  A    ∣        B  )    ,       P  (  B    ∣        A  )     and decide whether       A  ,    B     are independent.
Answer and step-by-step solution          P  (  A    ∣        B  )    =                    P  (  B  )                P  (  A  ∩  B  )      ​                =                    0.5                0.3      ​                =        0.6
P  (  B    ∣        A  )    =                    0.6                0.3      ​                =        0.5
 Check:       P  (  A  )  P  (  B  )    =        0.6    ×        0.5    =        0.3    =        P  (  A    ∩        B  )    . Also       P  (  A    ∣        B  )    =        P  (  A  )    .
Answer:  0.6, 0.5, and yes, they are independent.

Q2.2  Easy  2 marks  University M.Tech style
 An urn has 5 red and 3 white balls. Two balls are drawn one after another  without replacement . Find the probability that both are red.
Answer and step-by-step solution          P  (   R          1     ​            )    =                    8                5      ​
 After removing one red ball: 4 red remain among 7 balls.       P  (   R          2     ​              ∣         R          1     ​            )    =                    7                4      ​                .
P  (   R          1     ​             R          2     ​            )    =                    8                5      ​                ⋅                    7                4      ​                =                    56                20      ​                =                    14                5      ​
Answer:                    14                5      ​                ≈        0.3571

Q2.3  Medium  3 marks  University M.Tech style
 A family has two children. It is known that  at least one is a boy . What is the probability that both are boys? (Assume boy and girl are equally likely.)
Answer and step-by-step solution    Sample space: BB, BG, GB, GG. Each has chance                   4                1      ​                .
 “At least one boy” removes GG. The new sample space is       {  BB  ,    BG  ,    GB  }    .
P  (  BB    ∣         at least one boy   )    =                    3/4                1/4      ​                =                    3                1      ​
Answer:                    3                1      ​

Q2.4  Medium  3 marks  University M.Tech style
 Box A has 3 red and 2 black balls. Box B has 1 red and 4 black balls. A box is chosen at random (equal chance) and one ball is drawn. Find the probability that the ball is red.
Answer and step-by-step solution    Let       R     = red ball.       P  (  A  )    =        P  (  B  )    =                    2                1      ​                .
P  (  R    ∣        A  )    =                    5                3      ​                .       P  (  R    ∣        B  )    =                    5                1      ​                .
P  (  R  )    =                    2                1      ​                ⋅                    5                3      ​                +                    2                1      ​                ⋅                    5                1      ​                =                    10                3      ​                +                    10                1      ​                =                    10                4      ​                =        0.4
Answer:  0.4

Q2.5  Medium  3 marks  University M.Tech style
 One card is drawn from a pack of 52. Given that it is a face card (J, Q or K), find the probability that it is a king.
Answer and step-by-step solution    There are 12 face cards. The conditional world has 12 equally likely cards.
 Kings among them: 4.
P  (  K    ∣        F  )    =                    12                4      ​                =                    3                1      ​
Answer:                    3                1      ​

Q2.6  Medium  3 marks  University M.Tech style
A     and       B     are independent with       P  (  A  )    =        0.4     and       P  (  B  )    =        0.3    . Find       P  (  A    ∪        B  )     and       P  (  A    ∩         B          c         )    .
Answer and step-by-step solution    Independent:       P  (  A    ∩        B  )    =        0.4    ×        0.3    =        0.12    .
P  (  A    ∪        B  )    =        0.4    +        0.3    −        0.12    =        0.58    .
 Also        A                      and        B          c            are independent.       P  (  A    ∩         B          c         )    =        0.4    ×        (  1    −        0.3  )    =        0.28    . (Check:       0.4    −        0.12    =        0.28    . ✓)
Answer:  0.58 and 0.28

Q2.7  Hard  4 marks  University M.Tech style
 Three fair coins are tossed. Given that  at least two  are heads, find the probability that all three are heads.
Answer and step-by-step solution    “At least two heads”: HHH, HHT, HTH, THH. That is 4 equally likely outcomes out of 8.
 Only HHH has all three heads.
P    =                    P  (  ≥  2    heads   )                P  (  HHH  )      ​                =                    4/8                1/8      ​                =                    4                1      ​
Answer:                    4                1      ​

Q2.8  Hard  3 marks  Concept check
 Events       A     and       B     are mutually exclusive with       P  (  A  )    =        0.3     and       P  (  B  )    =        0.4    . Find       P  (  A    ∣        B  )    . Are they independent?
Answer and step-by-step solution    Mutually exclusive:       P  (  A    ∩        B  )    =        0    .
P  (  A    ∣        B  )    =                    0.4                0      ​                =        0
 Independence needs       P  (  A    ∩        B  )    =        P  (  A  )  P  (  B  )    =        0.12    . But       P  (  A    ∩        B  )    =        0                       =         0.12    .
Answer:  0. Not independent.

Q2.9  Medium  2 marks  IISc M.Tech (AI) style
 If       P  (  A    ∣        B  )    =        P  (  A    ∣         B          c         )    =        0.3    , then       P  (  A  )     is   (A)  0.15
(B)  0.3 and       A  ,    B     are independent
(C)  0.6
(D)  cannot be found

Answer and step-by-step solution    Total probability:       P  (  A  )    =        P  (  A    ∣        B  )  P  (  B  )    +        P  (  A    ∣         B          c         )  P  (   B          c         )    =        0.3  [  P  (  B  )    +        P  (   B          c         )]    =        0.3    .
 Then       P  (  A    ∣        B  )    =        P  (  A  )    , so       A  ,    B     are independent.
Answer:  (B) 0.3 and       A  ,    B     are independent

Q2.10  Medium  3 marks  University M.Tech style
 A student passes each independent attempt with probability 0.2. Find the probability that the  first pass happens on the 3rd attempt .
Answer and step-by-step solution    We need fail, fail, pass in this order.
P    =        (  0.8  )  (  0.8  )  (  0.2  )    =        0.128
Answer:  0.128

Q2.11  Medium  3 marks  University M.Tech style
 A system has two components that work independently, each with reliability 0.9. Find the reliability if they are connected (i) in series (both must work), (ii) in parallel (at least one must work).
Answer and step-by-step solution    (i) Series:       0.9    ×        0.9    =        0.81    .
 (ii) Parallel: the system fails only if both fail.       P  (   both fail   )    =        0.1    ×        0.1    =        0.01    . So reliability       =        1    −        0.01    =        0.99    .
Answer:  (i) 0.81; (ii) 0.99

Chapter 3: Bayes’ Theorem  12 questions
All  Easy  Medium  Hard  Show all answers
Q3.1  Easy  4 marks  IISc M.Tech (AI) style
 A factory has two machines. Machine A makes 60% of the items and Machine B makes 40%. 5% of A’s items and 3% of B’s items are defective. An item is picked at random and is defective. Find the probability that it came from Machine A.
Answer and step-by-step solution    Let       A    ,       B     be the causes and       D     the evidence.
 Priors:       P  (  A  )    =        0.6    ,       P  (  B  )    =        0.4    . Likelihoods:       P  (  D    ∣        A  )    =        0.05    ,       P  (  D    ∣        B  )    =        0.03    .
 Products (prior × likelihood):       0.6    ×        0.05    =        0.03    ,       0.4    ×        0.03    =        0.012    .
 Evidence:       P  (  D  )    =        0.042    .
P  (  A    ∣        D  )    =                   0.042              0.03     ​                =        0.7143
Answer:  0.7143 (that is                   7                5      ​                )

Q3.2  Easy  4 marks  NPTEL-ML style
 A spam filter knows that 30% of e-mails are spam. The word “offer” appears in 80% of spam e-mails and 10% of non-spam e-mails. An e-mail contains “offer”. Find the probability that it is spam.
Answer and step-by-step solution    Let       S    ,       N     be the causes and       W     the evidence.
 Priors:       P  (  S  )    =        0.3    ,       P  (  N  )    =        0.7    . Likelihoods:       P  (  W    ∣        S  )    =        0.8    ,       P  (  W    ∣        N  )    =        0.1    .
 Products (prior × likelihood):       0.3    ×        0.8    =        0.24    ,       0.7    ×        0.1    =        0.07    .
 Evidence:       P  (  W  )    =        0.31    .
P  (  S    ∣        W  )    =                   0.31              0.24     ​                =        0.7742
Answer:  0.7742 (that is                   31                24      ​                )

Q3.3  Medium  5 marks  University M.Tech style
 Three suppliers        S          1     ​            ,     S          2     ​            ,     S          3     ​               provide 50%, 30% and 20% of the parts. Their defect rates are 1%, 2% and 4%. A randomly chosen part is defective. Find the probability that it came from        S          3     ​              .
Answer and step-by-step solution    Let        S          1     ​              ,        S          2     ​              ,        S          3     ​               be the causes and       D     the evidence.
 Priors:       P  (   S          1     ​            )    =        0.5    ,       P  (   S          2     ​            )    =        0.3    ,       P  (   S          3     ​            )    =        0.2    . Likelihoods:       P  (  D    ∣         S          1     ​            )    =        0.01    ,       P  (  D    ∣         S          2     ​            )    =        0.02    ,       P  (  D    ∣         S          3     ​            )    =        0.04    .
 Products (prior × likelihood):       0.5    ×        0.01    =        0.005    ,       0.3    ×        0.02    =        0.006    ,       0.2    ×        0.04    =        0.008    .
 Evidence:       P  (  D  )    =        0.019    .
P  (   S          3     ​              ∣        D  )    =                   0.019              0.008     ​                =        0.4211
Answer:  0.4211 (that is                   19                8      ​                )

Q3.4  Medium  5 marks  IISc M.Tech (AI) style
 A disease affects 2% of a population. A test correctly detects the disease in 90% of diseased people. It wrongly gives a positive result in 5% of healthy people. A person tests positive. Find the probability that the person has the disease.
Answer and step-by-step solution    Let       D    ,       H     be the causes and       +     the evidence.
 Priors:       P  (  D  )    =        0.02    ,       P  (  H  )    =        0.98    . Likelihoods:       P  (  +    ∣        D  )    =        0.9    ,       P  (  +    ∣        H  )    =        0.05    .
 Products (prior × likelihood):       0.02    ×        0.9    =        0.018    ,       0.98    ×        0.05    =        0.049    .
 Evidence:       P  (  +  )    =        0.067    .
P  (  D    ∣        +  )    =                   0.067              0.018     ​                =        0.2687
Answer:  0.2687 (about 26.9%)

Q3.5  Hard  6 marks  IISc M.Tech (AI) style
 Using the disease and test of Example 3.5 (prevalence 1%, sensitivity 0.9, false-positive rate 0.05), a person takes the test  twice  and gets positive both times. Assume the two tests are independent given the person’s true state. Find the probability that the person is sick.
Answer and step-by-step solution    For a sick person:       P  (  +  +    ∣        D  )    =        0.9    ×        0.9    =        0.81    . For a healthy person:       P  (  +  +    ∣         D          c         )    =        0.05    ×        0.05    =        0.0025    .
 Products:       0.01    ×        0.81    =        0.0081     and       0.99    ×        0.0025    =        0.002475    .
 Evidence       =        0.0081    +        0.002475    =        0.010575    .
P  (  D    ∣        +  +  )    =                    0.010575                0.0081      ​                =        0.766
Answer:  0.766. A second positive test raises the belief from about 15% to about 77%.

Q3.6  Medium  4 marks  University M.Tech style
 Box 1 has 2 white and 3 black balls. Box 2 has 4 white and 1 black ball. A box is chosen at random and one ball is drawn. It is white. Find the probability that it came from Box 1.
Answer and step-by-step solution          P  (   B          1     ​            )    =        P  (   B          2     ​            )    =                    2                1      ​                .       P  (  W    ∣         B          1     ​            )    =                    5                2      ​                .       P  (  W    ∣         B          2     ​            )    =                    5                4      ​                .
 Products:                   2                1      ​                ⋅                    5                2      ​                =                    5                1      ​                 and                   2                1      ​                ⋅                    5                4      ​                =                    5                2      ​                . Sum       =                    5                3      ​                .
P  (   B          1     ​              ∣        W  )    =                    3/5                1/5      ​                =                    3                1      ​
Answer:                    3                1      ​

Q3.7  Medium  5 marks  University M.Tech style
 Of three coins, one is two-headed, one is fair and one is biased with       P  (   Head   )    =                    4                1      ​                . A coin is chosen at random and tossed once. It shows Head. Find the probability that it was the two-headed coin.
Answer and step-by-step solution    Priors are                   3                1      ​                 each. Likelihoods of Head:       1  ,                   2                1      ​              ,                   4                1      ​                .
 The priors are equal, so they cancel. Compare       1    :                    2                1      ​                :                    4                1      ​                . The sum is                   4                7      ​                .
P  (  T    ∣        H  )    =                    7/4                1      ​                =                    7                4      ​
Answer:                    7                4      ​                ≈        0.5714

Q3.8  Easy  2 marks  IISc M.Tech (AI) style
 Two causes        A          1     ​            ,     A          2     ​               have  equal  priors. The likelihoods of the evidence are 0.2 and 0.6. Then       P  (   A          1     ​              ∣        B  )     equals   (A)  0.2
(B)  0.25
(C)  0.33
(D)  0.5

Answer and step-by-step solution    Equal priors cancel.       P  (   A          1     ​              ∣        B  )    =                   0.2    +    0.6              0.2     ​                =                   0.8              0.2     ​                =        0.25    .
Answer:  (B) 0.25

Q3.9  Hard  5 marks  University M.Tech style
 A bag holds one fair coin and one biased coin with       P  (   Head   )    =        0.8    . A coin is picked at random and tossed 3 times. All three tosses are heads. Find the probability that the biased coin was picked.
Answer and step-by-step solution    Priors are                   2                1      ​                 each.
 Likelihood of HHH: fair       =        0.   5          3           =        0.125    . Biased       =        0.   8          3           =        0.512    .
 Products:       0.5    ×        0.512    =        0.256     and       0.5    ×        0.125    =        0.0625    . Sum       =        0.3185    .
P  (   biased     ∣        HHH  )    =                    0.3185                0.256      ​                =        0.8038
Answer:  0.8038

Q3.10  Hard  5 marks  Concept check
 A prize is behind one of 3 doors with equal chance. You pick Door 1. The host, who knows where the prize is, opens another door that has no prize (if he has a choice he picks at random). Should you switch? Find the probability of winning by switching.
Answer and step-by-step solution    Let        C          i     ​               = prize behind door       i    .       P  (   C          i     ​            )    =                    3                1      ​                . Let       H     = host opens Door 3.
 Likelihoods:       P  (  H    ∣         C          1     ​            )    =                    2                1      ​                 (he may open 2 or 3).       P  (  H    ∣         C          2     ​            )    =        1     (he must open 3).       P  (  H    ∣         C          3     ​            )    =        0    .
 Products:                   3                1      ​                ⋅                    2                1      ​                =                    6                1      ​                ,                   3                1      ​                ⋅        1    =                    3                1      ​                ,       0    . Sum       =                    2                1      ​                .
P  (   C          1     ​              ∣        H  )    =                    1/2                1/6      ​                =                    3                1      ​              ,      P  (   C          2     ​              ∣        H  )    =                    1/2                1/3      ​                =                    3                2      ​
Answer:  Yes. Switching wins with probability                   3                2      ​                .

Q3.11  Medium  4 marks  University M.Tech style
 In a quality check, 95% of items are good. A good item is accepted with probability 0.9. A bad item is accepted with probability 0.2. An item is accepted. Find the probability that it is good.
Answer and step-by-step solution    Let       G    ,       B  d     be the causes and       A  cc     the evidence.
 Priors:       P  (  G  )    =        0.95    ,       P  (  B  d  )    =        0.05    . Likelihoods:       P  (  A  cc    ∣        G  )    =        0.9    ,       P  (  A  cc    ∣        B  d  )    =        0.2    .
 Products (prior × likelihood):       0.95    ×        0.9    =        0.855    ,       0.05    ×        0.2    =        0.01    .
 Evidence:       P  (  A  cc  )    =        0.865    .
P  (  G    ∣        A  cc  )    =                   0.865              0.855     ​                =        0.9884
Answer:  0.9884

Q3.12  Medium  5 marks  Class-note style
 A businessman stays in Hotel X, Y, Z for 20%, 50%, 30% of his visits. Faulty plumbing occurs in 5%, 4%, 8% of their rooms. His room has faulty plumbing. Which hotel is the most likely, and with what probability? (Find all three posteriors.)
Answer and step-by-step solution    Products:       0.2  (  0.05  )    =        0.010    ,       0.5  (  0.04  )    =        0.020    ,       0.3  (  0.08  )    =        0.024    . Sum       =        0.054    .
P  (  X    ∣        F  )    =                    0.054                0.010      ​                =                    27                5      ​                ≈        0.1852  ,          P  (  Y    ∣        F  )    =                    0.054                0.020      ​                =                    27                10      ​                ≈        0.3704  ,          P  (  Z    ∣        F  )    =                    0.054                0.024      ​                =                    9                4      ​                ≈        0.4444
 The three add to 1. ✓
Answer:  Hotel Z is the most likely, with probability                   9                4      ​                ≈        0.4444    .

Chapter 4: Random Variables  8 questions
All  Easy  Medium  Hard  Show all answers
Q4.1  Easy  2 marks  Class-note style
 Classify each as a discrete or continuous random variable: (a) number of students present in a class, (b) time taken to run 100 m, (c) number of cars sold by a company in a year, (d) voltage across a resistor, (e) number of heads in 10 tosses.
Answer and step-by-step solution    Discrete means we can  count  the values one by one. Continuous means we  measure  on a scale.
 (a) discrete, (b) continuous, (c) discrete, (d) continuous, (e) discrete.
Answer:  (a) D, (b) C, (c) D, (d) C, (e) D

Q4.2  Easy  2 marks  University M.Tech style
 Two fair coins are tossed. Let       X     = number of heads. Write        R          X     ​               and the probability of each value.
Answer and step-by-step solution          S    =        {  HH  ,    H  T  ,    T  H  ,    TT  }    , each with probability                   4                1      ​                .
R          X     ​              =        {  0  ,    1  ,    2  }    .
P  (  X    =        0  )    =        P  (  TT  )    =                    4                1      ​              ,       P  (  X    =        1  )    =        P  (  H  T  ,    T  H  )    =                    2                1      ​              ,       P  (  X    =        2  )    =        P  (  HH  )    =                    4                1      ​
Answer:  R_X = {0, 1, 2} with probabilities 1/4, 1/2, 1/4

Q4.3  Medium  4 marks  University M.Tech style
 Two fair dice are rolled. Let       X     be the  larger  of the two numbers. Find the distribution of       X    .
Answer and step-by-step solution          X    =        k     means both dice are       ≤        k     but not both       ≤        k    −        1    . Count:        k          2           −        (  k    −        1   )          2           =        2  k    −        1     outcomes.
 So       P  (  X    =        k  )    =                   36              2  k    −    1     ​                 for       k    =        1  ,    …    ,    6    .
 Values:                   36                1      ​              ,                36                3      ​              ,                36                5      ​              ,                36                7      ​              ,                36                9      ​              ,                36                11      ​                . Check:       1    +        3    +        5    +        7    +        9    +        11    =        36    . ✓
Answer:       k  1  2  3  4  5  6
P(X=k)  1/36  3/36  5/36  7/36  9/36  11/36

Q4.4  Medium  3 marks  University M.Tech style
 Let       X     take the values 0, 1, 2, 3, 4 with equal probability. Find the distribution of       Y    =        ∣  X    −        2∣    .
Answer and step-by-step solution    Each value of       X     has probability       0.2    .
X    =        0    →        Y    =        2    ;       X    =        1    →        Y    =        1    ;       X    =        2    →        Y    =        0    ;       X    =        3    →        Y    =        1    ;       X    =        4    →        Y    =        2    .
 Add probabilities for the same       y    :       P  (  Y    =        0  )    =        0.2    ,       P  (  Y    =        1  )    =        0.4    ,       P  (  Y    =        2  )    =        0.4    .
Answer:  P(Y=0)=0.2, P(Y=1)=0.4, P(Y=2)=0.4

Q4.5  Medium  3 marks  University M.Tech style
 A fair coin is tossed until the first head appears. Let       X     be the number of tosses. (i) Is       X     discrete or continuous? (ii) Find       P  (  X    =        k  )    . (iii) Find       P  (  X    ≤        3  )    .
Answer and step-by-step solution    (i)       X     takes values       1  ,    2  ,    3  ,    …     It is  discrete  with a countably infinite range.
 (ii)       X    =        k     means       k    −        1     tails and then a head:       P  (  X    =        k  )    =           (               2                1      ​               )             k  −  1            ⋅                    2                1      ​                =           (               2                1      ​               )            k           .
 (iii)       P  (  X    ≤        3  )    =                    2                1      ​                +                    4                1      ​                +                    8                1      ​                =                    8                7      ​                .
Answer:  (i) discrete; (ii)       (  1/2   )          k           ; (iii)       7/8

Q4.6  Easy  3 marks  University M.Tech style
 The sample space is       S    =        {  a  ,    b  ,    c  }     with       P  (  a  )    =        0.2  ,       P  (  b  )    =        0.5  ,       P  (  c  )    =        0.3    . A random variable has       X  (  a  )    =        1  ,       X  (  b  )    =        1  ,       X  (  c  )    =        2    . Find the distribution of       X    .
Answer and step-by-step solution          {  X    =        1  }    =        {  a  ,    b  }    . So       P  (  X    =        1  )    =        0.2    +        0.5    =        0.7    .
{  X    =        2  }    =        {  c  }    . So       P  (  X    =        2  )    =        0.3    .
Answer:  P(X=1)=0.7, P(X=2)=0.3

Q4.7  Medium  3 marks  University M.Tech style
 A family has 3 children. Let       X     = number of girls. Find the PMF. (Girl and boy are equally likely.)
Answer and step-by-step solution    Each of the 8 outcomes has chance                   8                1      ​                .
P  (  X    =        0  )    =                    8                1      ​                ,       P  (  X    =        1  )    =                    8                3      ​                ,       P  (  X    =        2  )    =                    8                3      ​                ,       P  (  X    =        3  )    =                    8                1      ​                . (Number of ways       =          (            x          3      ​            )      .)
Answer:  1/8, 3/8, 3/8, 1/8 for x = 0, 1, 2, 3

Q4.8  Easy  1 mark  Concept check
 Which statement is correct?   (A)  A random variable is a number that changes randomly
(B)  A random variable is a function from the sample space to the real numbers
(C)  The range of a random variable is the sample space
(D)  A random variable can give two values for one outcome

Answer and step-by-step solution    By definition       X    :        S    →        R    . Each outcome has exactly one value. The range is the set of values of       X    , not the set of outcomes.
Answer:  (B) A random variable is a function from the sample space to the real numbers

Chapter 5: Probability Mass Function (PMF)  9 questions
All  Easy  Medium  Hard  Show all answers
Q5.1  Easy  3 marks  University M.Tech style
 The PMF of       X     is       p  (  x  )    =        c  x     for       x    =        1  ,    2  ,    3  ,    4  ,    5     and 0 otherwise. Find       c     and       P  (  X    ≥        3  )    .
Answer and step-by-step solution    The total must be 1:       c  (  1    +        2    +        3    +        4    +        5  )    =        15  c    =        1    . So       c    =                    15                1      ​                .
P  (  X    ≥        3  )    =                    15                3  +  4  +  5      ​                =                    15                12      ​                =                    5                4      ​
Answer:        c    =                    15                1      ​              ,       P  (  X    ≥        3  )    =                    5                4      ​

Q5.2  Easy  3 marks  University M.Tech style
 A PMF is       p  (  x  )    =        c  (  5    −        x  )     for       x    =        0  ,    1  ,    2  ,    3  ,    4    . Find       c     and       P  (  X    ≤        1  )    .
Answer and step-by-step solution          c  (  5    +        4    +        3    +        2    +        1  )    =        15  c    =        1    , so       c    =                    15                1      ​                .
P  (  X    ≤        1  )    =                    15                5  +  4      ​                =                    15                9      ​                =                    5                3      ​
Answer:        c    =                    15                1      ​              ,       P  (  X    ≤        1  )    =                    5                3      ​

Q5.3  Medium  3 marks  University M.Tech style
 Check whether each is a valid PMF: (a)       p  (  x  )    =           (               2                1      ​               )            x           ,       x    =        1  ,    2  ,    3  ,    …     (b)       p  (  x  )    =                    3                2      ​                   (               3                1      ​               )            x           ,       x    =        0  ,    1  ,    2  ,    …     (c)       p  (  x  )    =                    6                x  −  1      ​                ,       x    =        0  ,    1  ,    2  ,    3  ,    4    .
Answer and step-by-step solution    (a) All terms are positive. Sum       =                    1  −  1/2                1/2      ​                =        1    .  Valid.
 (b) All terms are positive. Sum       =                    3                2      ​                ⋅                    1  −  1/3                1      ​                =                    3                2      ​                ⋅                    2                3      ​                =        1    .  Valid.
 (c)       p  (  0  )    =        −              6                1      ​                <        0    .  Not valid.
Answer:  (a) Yes, (b) Yes, (c) No

Q5.4  Medium  5 marks  University M.Tech style
 A box has 6 white and 4 black balls. Three balls are drawn at random  without replacement . Let       X     = number of white balls. Find the PMF and verify that it adds to 1.
Answer and step-by-step solution    Total ways       =          (            3          10      ​            )      =        120    .
p  (  x  )    =                    120                   (             x          6      ​             )        (             3  −  x          4      ​             )         ​
p  (  0  )    =                    120                1  ⋅  4      ​                =                    30                1      ​              ,       p  (  1  )    =                    120                6  ⋅  6      ​                =                    10                3      ​              ,       p  (  2  )    =                    120                15  ⋅  4      ​                =                    2                1      ​              ,       p  (  3  )    =                    120                20  ⋅  1      ​                =                    6                1      ​
 Sum       =                    120                4  +  36  +  60  +  20      ​                =        1    . ✓
Answer:  1/30, 3/10, 1/2, 1/6

Q5.5  Medium  4 marks  University M.Tech style
 Two fair dice are rolled. Let       X    =        ∣  a    −        b  ∣    , the absolute difference. Find the PMF.
Answer and step-by-step solution          X    =        0    : six outcomes       (  1  ,    1  )  ,    …    ,    (  6  ,    6  )    . For       k    ≥        1    : the pairs with difference       k     number       2  (  6    −        k  )    .
p  (  0  )    =                    36                6      ​              ,       p  (  1  )    =                    36                10      ​              ,       p  (  2  )    =                    36                8      ​              ,       p  (  3  )    =                    36                6      ​              ,       p  (  4  )    =                    36                4      ​              ,       p  (  5  )    =                    36                2      ​
 Check:       6    +        10    +        8    +        6    +        4    +        2    =        36    . ✓
Answer:  6, 10, 8, 6, 4, 2 (each over 36)

Q5.6  Easy  3 marks  University M.Tech style
 A PMF is       p  (  x  )    =        k    ⋅         2          x            for       x    =        0  ,    1  ,    2  ,    3  ,    4    . Find       k     and       P  (  X    ≥        3  )    .
Answer and step-by-step solution          k  (  1    +        2    +        4    +        8    +        16  )    =        31  k    =        1    , so       k    =                    31                1      ​                .
P  (  X    ≥        3  )    =                    31                8  +  16      ​                =                    31                24      ​
Answer:        k    =                    31                1      ​              ,       P  (  X    ≥        3  )    =                    31                24      ​

Q5.7  Easy  2 marks  Concept check
 Which table below is a valid probability distribution for       X    ∈        {  1  ,    2  ,    3  ,    4  }    ?   (A)  0.2, 0.3, 0.4, 0.2
(B)  0.1, 0.4, 0.3, 0.2
(C)  0.5, 0.6, −0.1, 0
(D)  0.3, 0.3, 0.3, 0.3

Answer and step-by-step solution    Check non-negative and the sum.
 A: sum       =        1.1    . B: sum       =        1.0     ✓. C: has a negative value. D: sum       =        1.2    .
Answer:  (B) 0.1, 0.4, 0.3, 0.2

Q5.8  Hard  6 marks  University M.Tech style
 A coin with       P  (   Head   )    =        0.3     is tossed until the first head. Let       X     be the number of tosses. (i) Write the PMF. (ii) Find       P  (  X    >        4  )    . (iii) Find the probability that       X     is even.
Answer and step-by-step solution    (i)       P  (  X    =        k  )    =        (  0.7   )           k  −  1          (  0.3  )    ,       k    =        1  ,    2  ,    3  ,    …     (this is the  geometric  PMF).
 (ii)       X    >        4     means the first 4 tosses are all tails:       0.   7          4           =        0.2401    .
 (iii)       P  (  X    even   )    =         ∑           k  =  2  ,  4  ,  …      ​              0.   7           k  −  1          0.3    =        0.3    ⋅        0.7    (  1    +        0.   7          2           +        0.   7          4           +        ⋯    )    =                   1    −    0.49              0.21     ​                =                   0.51              0.21     ​                =                   17              7     ​                ≈        0.4118    .
Answer:  (ii) 0.2401; (iii) 7/17 ≈ 0.4118

Q5.9  Medium  4 marks  Class-note style
 The PMF of       X     is given by:       x    : 1, 2, 3, 4 and       p  (  x  )    :       2  k  ,       3  k  ,       4  k  ,       k    . Find       k    ,       P  (  X    ≤        2  )     and the smallest       m     with       P  (  X    ≤        m  )    ≥        0.5    .
Answer and step-by-step solution    Sum       =        10  k    =        1    , so       k    =        0.1    . The PMF is       0.2  ,    0.3  ,    0.4  ,    0.1    .
P  (  X    ≤        2  )    =        0.2    +        0.3    =        0.5    .
P  (  X    ≤        1  )    =        0.2    <        0.5    .       P  (  X    ≤        2  )    =        0.5    ≥        0.5    . So the smallest       m     is 2.
Answer:  k = 0.1, P(X ≤ 2) = 0.5, m = 2

Chapter 6: Cumulative Distribution Function (CDF)  9 questions
All  Easy  Medium  Hard  Show all answers
Q6.1  Easy  3 marks  University M.Tech style
 A discrete variable takes values 0, 1, 2, 3 with probabilities 0.1, 0.3, 0.4, 0.2. Find its CDF and       P  (  1    <        X    ≤        3  )    .
Answer and step-by-step solution    Add from the left:       F  (  0  )    =        0.1    ,       F  (  1  )    =        0.4    ,       F  (  2  )    =        0.8    ,       F  (  3  )    =        1.0    .
F  (  x  )    =        0     for       x    <        0    ;       0.1     on       [  0  ,    1  )    ;       0.4     on       [  1  ,    2  )    ;       0.8     on       [  2  ,    3  )    ;       1     for       x    ≥        3    .
P  (  1    <        X    ≤        3  )    =        F  (  3  )    −        F  (  1  )    =        1    −        0.4    =        0.6    .
Answer:  0.6

Q6.2  Easy  3 marks  University M.Tech style
 The CDF of       X     is       F  (  x  )    =        0     for       x    <        1    ;       0.1     for       1    ≤        x    <        2    ;       0.4     for       2    ≤        x    <        4    ;       0.7     for       4    ≤        x    <        5    ;       1     for       x    ≥        5    . Find the PMF and       P  (  X    ≥        2  )    .
Answer and step-by-step solution    Jumps give the PMF:       p  (  1  )    =        0.1    ;       p  (  2  )    =        0.4    −        0.1    =        0.3    ;       p  (  4  )    =        0.7    −        0.4    =        0.3    ;       p  (  5  )    =        1    −        0.7    =        0.3    .
 Sum       =        1    . ✓
P  (  X    ≥        2  )    =        1    −        F  (  1  )    =        1    −        0.1    =        0.9    .
Answer:  p(1)=0.1, p(2)=p(4)=p(5)=0.3; P(X ≥ 2) = 0.9

Q6.3  Medium  4 marks  University M.Tech style
 Using the CDF from the previous question, find (i)       P  (  X    <        4  )    , (ii)       P  (  2    ≤        X    ≤        4  )    , (iii)       P  (  X    =        3  )    .
Answer and step-by-step solution    (i)       P  (  X    <        4  )    =        F  (  3  )    =        0.4     (the largest possible value below 4 is 2, and       F  (  2  )    =        F  (  3  )    =        0.4    ).
 (ii)       P  (  2    ≤        X    ≤        4  )    =        F  (  4  )    −        F  (  1  )    =        0.7    −        0.1    =        0.6    .
 (iii) 3 is not a possible value. The CDF has no jump at 3. So       P  (  X    =        3  )    =        0    .
Answer:  (i) 0.4; (ii) 0.6; (iii) 0

Q6.4  Medium  4 marks  University M.Tech style
 The CDF of       X     is       F  (  x  )    =        0     for       x    <        1    ;       0.2     on       [  1  ,    2  )    ;       0.2    +        k     on       [  2  ,    3  )    ;       0.9     on       [  3  ,    4  )    ;       1     for       x    ≥        4    . If       P  (  X    =        2  )    =        0.3    , find       k     and the whole PMF.
Answer and step-by-step solution          P  (  X    =        2  )     is the jump at 2:       F  (  2  )    −        F  (  1  )    =        (  0.2    +        k  )    −        0.2    =        k    . So       k    =        0.3    .
F  (  2  )    =        0.5    .       p  (  1  )    =        0.2    ,       p  (  2  )    =        0.3    ,       p  (  3  )    =        0.9    −        0.5    =        0.4    ,       p  (  4  )    =        1    −        0.9    =        0.1    .
 Check:       0.2    +        0.3    +        0.4    +        0.1    =        1    . ✓
Answer:  k = 0.3; PMF 0.2, 0.3, 0.4, 0.1 for x = 1, 2, 3, 4

Q6.5  Medium  2 marks  Concept check
 Which of the following can be the CDF of a random variable?   (A)        F  (  x  )     decreases from 1 to 0
(B)        F     is non-decreasing, right-continuous,       F  (  −  ∞  )    =        0    ,       F  (  ∞  )    =        1
(C)        F  (  ∞  )    =        1.2
(D)        F  (  −  ∞  )    =        0.1

Answer and step-by-step solution    A CDF must be non-decreasing. It must be right-continuous. And it must go from 0 to 1.
 Only option B satisfies all conditions.
Answer:  (B)       F     is non-decreasing, right-continuous,       F  (  −  ∞  )    =        0    ,       F  (  ∞  )    =        1

Q6.6  Easy  3 marks  University M.Tech style
 For the number of heads       X     in 3 fair tosses, write the CDF values and find       P  (  X    ≥        2  )    .
Answer and step-by-step solution    PMF:                   8                1      ​              ,                8                3      ​              ,                8                3      ​              ,                8                1      ​                .
 CDF:       F  (  0  )    =                    8                1      ​              ,       F  (  1  )    =                    8                4      ​              ,       F  (  2  )    =                    8                7      ​              ,       F  (  3  )    =        1    .
P  (  X    ≥        2  )    =        1    −        F  (  1  )    =        1    −                    2                1      ​                =                    2                1      ​                .
Answer:                    2                1      ​

Q6.7  Medium  4 marks  University M.Tech style
 A geometric variable (number of trials until first success,       p    =        0.25    ) has CDF       F  (  k  )    =        1    −        (  0.75   )          k            for       k    =        1  ,    2  ,    …     Find       P  (  X    ≤        3  )     and       P  (  2    <        X    ≤        5  )    .
Answer and step-by-step solution          P  (  X    ≤        3  )    =        F  (  3  )    =        1    −        0.7   5          3           =        1    −        0.421875    =        0.5781    .
P  (  2    <        X    ≤        5  )    =        F  (  5  )    −        F  (  2  )    =        (  1    −        0.7   5          5         )    −        (  1    −        0.7   5          2         )    =        0.7   5          2           −        0.7   5          5           =        0.5625    −        0.2373    =        0.3252    .
Answer:  0.5781 and 0.3252

Q6.8  Medium  4 marks  GATE-DA style
 The CDF of       X     is       F  (  x  )    =        0     for       x    <        0    ;       0.3     on       [  0  ,    1  )    ;       0.6     on       [  1  ,    2  )    ;       1     for       x    ≥        2    . Find       E  [  X  ]    .
Answer and step-by-step solution    PMF from jumps:       p  (  0  )    =        0.3    ,       p  (  1  )    =        0.3    ,       p  (  2  )    =        0.4    .
E  [  X  ]    =        0  (  0.3  )    +        1  (  0.3  )    +        2  (  0.4  )    =        1.1    .
Answer:  1.1

Q6.9  Hard  4 marks  University M.Tech style
 A discrete variable has CDF values       F  (  1  )    =        0.15    ,       F  (  2  )    =        0.40    ,       F  (  3  )    =        0.65    ,       F  (  4  )    =        0.85    ,       F  (  5  )    =        1     (and 0 below 1). Find the median, that is, the smallest       x     with       F  (  x  )    ≥        0.5    , and the 90th percentile.
Answer and step-by-step solution    Median:       F  (  2  )    =        0.40    <        0.5     and       F  (  3  )    =        0.65    ≥        0.5    . So the median is 3.
 90th percentile:       F  (  4  )    =        0.85    <        0.9     and       F  (  5  )    =        1    ≥        0.9    . So it is 5.
Answer:  Median = 3, 90th percentile = 5

Chapter 7: Continuous Variables: PDF and CDF  10 questions
All  Easy  Medium  Hard  Show all answers
Q7.1  Easy  3 marks  University M.Tech style
 A PDF is       f  (  x  )    =        k  x     for       0    ≤        x    ≤        2    . Find       k     and       P  (  X    >        1  )    .
Answer and step-by-step solution           ∫          0        2     ​              k  x    d  x    =        k    ⋅                    2                 2          2             ​                =        2  k    =        1    ⇒        k    =                    2                1      ​
P  (  X    >        1  )    =         ∫          1        2     ​                          2                x      ​              d  x    =                    4                 2          2         −   1          2             ​                =                    4                3      ​
Answer:        k    =                    2                1      ​              ,       P  (  X    >        1  )    =                    4                3      ​

Q7.2  Medium  5 marks  University M.Tech style
 A PDF is       f  (  x  )    =        k  x  (  2    −        x  )     for       0    ≤        x    ≤        2    . Find       k    ,       P  (  X    <        1  )     and       E  [  X  ]    .
Answer and step-by-step solution           ∫          0        2     ​            (  2  x    −         x          2         )  d  x    =           [    x          2           −                3                 x          3             ​               ]            0        2     ​              =        4    −                    3                8      ​                =                    3                4      ​              .      So    k    =                    4                3      ​              .
P  (  X    <        1  )    =                    4                3      ​                   [    x          2           −                3                 x          3             ​               ]            0        1     ​              =                    4                3      ​                ⋅                    3                2      ​                =                    2                1      ​
E  [  X  ]    =                    4                3      ​                 ∫          0        2     ​              x  (  2  x    −         x          2         )  d  x    =                    4                3      ​                   [               3                2   x          3             ​                −                4                 x          4             ​               ]            0        2     ​              =                    4                3      ​                  (               3                16      ​                −    4   )      =                    4                3      ​                ⋅                    3                4      ​                =        1
 The curve is symmetric around 1, so       E  [  X  ]    =        1     is no surprise.
Answer:        k    =                    4                3      ​              ,       P  (  X    <        1  )    =                    2                1      ​              ,       E  [  X  ]    =        1

Q7.3  Medium  4 marks  University M.Tech style
 The lifetime       X     of a component is exponential with rate       λ    . If       P  (  X    >        2  )    =        0.25    , find       λ     and the mean lifetime.
Answer and step-by-step solution          P  (  X    >        2  )    =         e           −  2  λ            =        0.25    .
−  2  λ    =        ln    0.25    =        −    ln    4    ⇒        λ    =                    2                 l  n     4      ​                =        0.6931
 Mean       =                    λ                1      ​                =                     l  n     4                2      ​                ≈        1.4427    .
Answer:  λ ≈ 0.6931, mean ≈ 1.4427

Q7.4  Easy  3 marks  University M.Tech style
X    ∼        U  (  2  ,    10  )    . Find       E  [  X  ]    ,        Var   (  X  )     and       P  (  X    >        7  )    .
Answer and step-by-step solution          E  [  X  ]    =                    2                2  +  10      ​                =        6
Var   (  X  )    =                    12                (  10  −  2   )          2             ​                =                    12                64      ​                =                    3                16      ​                ≈        5.3333
P  (  X    >        7  )    =                    10  −  2                10  −  7      ​                =                    8                3      ​                =        0.375
Answer:        6  ,                   3                16      ​              ,                   8                3      ​

Q7.5  Easy  3 marks  University M.Tech style
 The time between two buses is exponential with mean 5 minutes. Find the median time, and       P  (  X    >        5  )    .
Answer and step-by-step solution          λ    =                    5                1      ​                . The median       m     satisfies       1    −         e           −  m  /5            =                    2                1      ​                , so        e           −  m  /5            =                    2                1      ​                 and       m    =        5    ln    2    ≈        3.4657    .
P  (  X    >        5  )    =         e           −  5/5            =         e           −  1            ≈        0.3679    .
Answer:  Median ≈ 3.4657 min; P(X>5) ≈ 0.3679

Q7.6  Medium  4 marks  University M.Tech style
 A variable has PDF       f  (  x  )    =        x   e           −   x          2         /2             for       x    ≥        0    . Show it is a valid PDF and find       P  (  1    <        X    <        2  )    .
Answer and step-by-step solution    The CDF is found by integrating:       F  (  x  )    =         ∫          0        x     ​              t   e           −   t          2         /2          d  t    =        1    −         e           −   x          2         /2            . (Substitute       u    =         t          2         /2    .)
 As       x    →        ∞    ,       F    →        1    . And       f    ≥        0    . So it is a valid PDF.
P  (  1    <        X    <        2  )    =        F  (  2  )    −        F  (  1  )    =         e           −  1/2            −         e           −  2            =        0.6065    −        0.1353    =        0.4712
Answer:  0.4712

Q7.7  Medium  3 marks  GATE-DA style
 For an exponential variable with parameter       λ    , it is given that       3    E  [  X  ]    =         Var   (  X  )    . Find       λ    .
Answer and step-by-step solution          E  [  X  ]    =                    λ                1      ​                 and        Var   (  X  )    =                     λ          2                       1      ​                .
λ                3      ​                =                     λ          2                       1      ​                ⇒        3  λ    =        1    ⇒        λ    =                    3                1      ​                .
Answer:        λ    =                    3                1      ​

Q7.8  Medium  4 marks  University M.Tech style
 A triangular density is       f  (  x  )    =        x     for       0    ≤        x    ≤        1     and       f  (  x  )    =        2    −        x     for       1    <        x    ≤        2    . Find       P  (  X    ≤        1.5  )    .
Answer and step-by-step solution          P  (  X    ≤        1  )    =         ∫          0        1     ​              x    d  x    =                    2                1      ​                .
P  (  1    <        X    ≤        1.5  )    =         ∫          1         1.5      ​            (  2    −        x  )  d  x    =           [   2  x    −                2                 x          2             ​               ]            1         1.5      ​              =        (  3    −        1.125  )    −        (  2    −        0.5  )    =        0.375    .
P  (  X    ≤        1.5  )    =        0.5    +        0.375    =        0.875    .
Answer:  0.875

Q7.9  Medium  3 marks  University M.Tech style
 A lamp has an exponential lifetime with mean 100 hours. It has already worked 50 hours. What is the probability that it works for at least 100 more hours?
Answer and step-by-step solution    Memoryless property: the past 50 hours do not matter.
P  (  X    >        150    ∣        X    >        50  )    =        P  (  X    >        100  )    =         e           −  100/100            =         e           −  1            ≈        0.3679    .
Answer:  e^{-1} ≈ 0.3679

Q7.10  Hard  6 marks  University M.Tech style
 A density is       f  (  x  )    =        c   e           −  ∣  x  ∣             for all real       x     (a Laplace density). Find       c    ,       P  (  X    >        1  )    ,       E  [  X  ]     and        Var   (  X  )    .
Answer and step-by-step solution           ∫           −  ∞         ∞     ​              c   e           −  ∣  x  ∣          d  x    =        2  c     ∫          0        ∞     ​               e           −  x          d  x    =        2  c    =        1    ⇒        c    =                    2                1      ​
P  (  X    >        1  )    =                    2                1      ​                 ∫          1        ∞     ​               e           −  x          d  x    =                    2                1      ​               e           −  1            ≈        0.1839
 The density is symmetric around 0. So       E  [  X  ]    =        0    .
Var   (  X  )    =        E  [   X          2         ]    =        2    ⋅                    2                1      ​                 ∫          0        ∞     ​               x          2          e           −  x          d  x    =        Γ  (  3  )    =        2
Answer:        c    =                    2                1      ​              ,       P  (  X    >        1  )    ≈        0.1839  ,       E  [  X  ]    =        0  ,        Var   (  X  )    =        2

Chapter 8: Expected Value and Variance  11 questions
All  Easy  Medium  Hard  Show all answers
Q8.1  Easy  3 marks  University M.Tech style
 A variable takes values 0, 1, 2 with probabilities 0.2, 0.5, 0.3. Find       E  [  X  ]     and        Var   (  X  )    .
Answer and step-by-step solution          E  [  X  ]    =        0  (  0.2  )    +        1  (  0.5  )    +        2  (  0.3  )    =        1.1    .
E  [   X          2         ]    =        0    +        1  (  0.5  )    +        4  (  0.3  )    =        1.7    .
Var   (  X  )    =        1.7    −        1.   1          2           =        1.7    −        1.21    =        0.49    .
Answer:        E  [  X  ]    =        1.1    ,        Var   (  X  )    =        0.49

Q8.2  Easy  2 marks  University M.Tech style
 If       E  [  X  ]    =        5     and        Var   (  X  )    =        4    , find       E  [  2  X    +        3  ]     and        Var   (  2  X    +        3  )    .
Answer and step-by-step solution          E  [  2  X    +        3  ]    =        2  (  5  )    +        3    =        13    .
Var   (  2  X    +        3  )    =         2          2           ⋅        4    =        16    . (Adding 3 does not change the spread.)
Answer:  13 and 16

Q8.3  Medium  3 marks  University M.Tech style
 A fair coin is tossed 3 times. Find the mean and variance of the number of heads       X     using the PMF.
Answer and step-by-step solution    PMF:                   8                1      ​              ,                8                3      ​              ,                8                3      ​              ,                8                1      ​                 for       x    =        0  ,    1  ,    2  ,    3    .
E  [  X  ]    =                    8                0  +  3  +  6  +  3      ​                =        1.5    .       E  [   X          2         ]    =                    8                0  +  3  +  12  +  9      ​                =        3    .
Var   (  X  )    =        3    −        1.   5          2           =        0.75    . (Matches       n  pq    =        3    ⋅        0.5    ⋅        0.5    .)
Answer:  mean 1.5, variance 0.75

Q8.4  Medium  4 marks  University M.Tech style
 Two fair dice are rolled. Let       S     be the sum. Using linearity, find       E  [  S  ]     and        Var   (  S  )    .
Answer and step-by-step solution    One die:       E    =        3.5    ,        Var     =                    12                35      ​                .
E  [  S  ]    =        3.5    +        3.5    =        7    .
 The dice are independent, so variances add:        Var   (  S  )    =                    12                35      ​                +                    12                35      ​                =                    6                35      ​                ≈        5.8333    .
Answer:  7 and 35/6 ≈ 5.8333

Q8.5  Medium  5 marks  University M.Tech style
 An insurance policy pays ₹0 with probability 0.90, ₹1000 with probability 0.08 and ₹5000 with probability 0.02. Find the expected payout, the variance and the standard deviation. What premium makes the insurer break even?
Answer and step-by-step solution          E  [  X  ]    =        0  (  0.90  )    +        1000  (  0.08  )    +        5000  (  0.02  )    =        80    +        100    =        180    .
E  [   X          2         ]    =        100   0          2         (  0.08  )    +        500   0          2         (  0.02  )    =        80   ,   000    +        500   ,   000    =        580   ,   000    .
Var   (  X  )    =        580   ,   000    −        18   0          2           =        580   ,   000    −        32   ,   400    =        547   ,   600    .
σ    =                547600              ​             =        740    .
 Break-even premium       =        E  [  X  ]    =        ₹180    .
Answer:  E = ₹180, Var = 547600, σ = ₹740; premium ₹180

Q8.6  Hard  6 marks  IISc M.Tech (AI) style
 A fair die is rolled to get       N    . Then       N     fair coins are tossed. Let       H     be the number of heads. Find       E  [  H  ]     and        Var   (  H  )    .
Answer and step-by-step solution    Given       N    ,       H    ∼         Bin   (  N  ,                2                1      ​              )    . So       E  [  H    ∣        N  ]    =                    2                N      ​                 and        Var   (  H    ∣        N  )    =                    4                N      ​                .
 Tower rule:       E  [  H  ]    =        E      [               2                N      ​               ]      =                    2                3.5      ​                =        1.75    .
 Law of total variance:        Var   (  H  )    =        E  [   Var   (  H    ∣        N  )]    +         Var   (  E  [  H    ∣        N  ])    =                    4                E  [  N  ]      ​                +                    4                 Var   (  N  )      ​                =                    4                3.5      ​                +                    4                35/12      ​                .
=        0.875    +        0.7292    =        1.6042    .
Answer:  E[H] = 1.75, Var(H) = 1.6042 (= 77/48)

Q8.7  Medium  4 marks  University M.Tech style
 A PDF is       f  (  x  )    =        2  x     for       0    ≤        x    ≤        1    . Find       E  [  X  ]     and        Var   (  X  )    .
Answer and step-by-step solution          E  [  X  ]    =         ∫          0        1     ​              x    ⋅        2  x    d  x    =                    3                2      ​
E  [   X          2         ]    =         ∫          0        1     ​              2   x          3         d  x    =                    2                1      ​
Var   (  X  )    =                    2                1      ​                −                    9                4      ​                =                    18                9  −  8      ​                =                    18                1      ​
Answer:                    3                2      ​              ,                   18                1      ​

Q8.8  Easy  1 mark  GATE-DA style
 For any two random variables       X     and       Y    ,       E   [   E  [  X    ∣        Y  ]   ]      equals   (A)        E  [  X    ∣        Y  ]
(B)        E  [  X  ]
(C)        E  [  Y  ]
(D)        E  [  X  ]    E  [  Y  ]

Answer and step-by-step solution    This is the law of total expectation (tower rule).
 Averaging the conditional averages over all values of       Y     gives the overall average of       X    .
Answer:  (B)       E  [  X  ]

Q8.9  Medium  4 marks  University M.Tech style
X    ∼        U  (  0  ,    1  )    . Find       E  [   X          2         ]     and the variance of       Y    =         X          2           .
Answer and step-by-step solution          E  [   X          2         ]    =         ∫          0        1     ​               x          2         d  x    =                    3                1      ​
E  [   Y          2         ]    =        E  [   X          4         ]    =         ∫          0        1     ​               x          4         d  x    =                    5                1      ​
Var   (  Y  )    =                    5                1      ​                −                    9                1      ​                =                    45                9  −  5      ​                =                    45                4      ​                ≈        0.0889
Answer:                    3                1      ​              ,                   45                4      ​

Q8.10  Hard  5 marks  University M.Tech style
 Two fair dice are rolled. Let       X     be the  smaller  of the two numbers. Find       E  [  X  ]    .
Answer and step-by-step solution          X    =        k     needs both dice       ≥        k     but not both       ≥        k    +        1    . Count       (  7    −        k   )          2           −        (  6    −        k   )          2           =        13    −        2  k    .
 So       P  (  X    =        k  )    =                    36                13  −  2  k      ​                :                   36                11      ​              ,                36                9      ​              ,                36                7      ​              ,                36                5      ​              ,                36                3      ​              ,                36                1      ​                .
E  [  X  ]    =                    36                1  ⋅  11  +  2  ⋅  9  +  3  ⋅  7  +  4  ⋅  5  +  5  ⋅  3  +  6  ⋅  1      ​                =                    36                11  +  18  +  21  +  20  +  15  +  6      ​                =                    36                91      ​                ≈        2.5278    .
Answer:  91/36 ≈ 2.5278

Q8.11  Medium  4 marks  University M.Tech style
 Ten people leave their hats at a party. The hats are returned at random. Find the expected number of people who get their  own  hat.
Answer and step-by-step solution    Let        I          i     ​              =        1     if person       i     gets the own hat, else 0.       P  (   I          i     ​              =        1  )    =                    10                1      ​                .
 The number of correct hats is       X    =         I          1     ​              +        ⋯    +         I           10      ​              . By linearity (no independence needed):       E  [  X  ]    =        10    ⋅                    10                1      ​                =        1    .
 This answer is 1 for any number of people.
Answer:  1

Chapter 9: Joint Distributions, Covariance and Correlation  9 questions
All  Easy  Medium  Hard  Show all answers
Q9.1  Easy  5 marks  University M.Tech style
 The joint PMF of       X     and       Y     is
Y=0  Y=1
X=0  0.2  0.3
X=1  0.1  0.4

Find the marginals,       E  [  X  ]    ,       E  [  Y  ]    ,       E  [  X  Y  ]     and        Cov   (  X  ,    Y  )    .
Answer and step-by-step solution    Row sums:       P  (  X    =        0  )    =        0.5    ,       P  (  X    =        1  )    =        0.5    . Column sums:       P  (  Y    =        0  )    =        0.3    ,       P  (  Y    =        1  )    =        0.7    .
E  [  X  ]    =        0.5    .       E  [  Y  ]    =        0.7    .
E  [  X  Y  ]    =        1    ⋅        1    ⋅        0.4    =        0.4     (only       x    =        y    =        1     gives a non-zero product).
Cov   (  X  ,    Y  )    =        0.4    −        0.5    ×        0.7    =        0.4    −        0.35    =        0.05    .
Answer:  Cov(X,Y) = 0.05

Q9.2  Easy  3 marks  University M.Tech style
 For the table in the previous question, are       X     and       Y     independent?
Answer and step-by-step solution    Test:       p  (  0  ,    0  )    =        0.2    .        p          X     ​            (  0  )   p          Y     ​            (  0  )    =        0.5    ×        0.3    =        0.15    .
 They are not equal. So       X     and       Y     are  not independent . (Also        Cov                        =         0    .)
Answer:  No

Q9.3  Medium  4 marks  University M.Tech style
 For the same table, find        Var   (  X  )    ,        Var   (  Y  )     and the correlation       ρ    .
Answer and step-by-step solution          X     is Bernoulli(0.5):        Var   (  X  )    =        0.5    ×        0.5    =        0.25    .       Y     is Bernoulli(0.7):        Var   (  Y  )    =        0.7    ×        0.3    =        0.21    .
ρ    =                            0.25  ×  0.21              ​                         0.05      ​                =                    0.2291                0.05      ​                =        0.2182
Answer:  0.25, 0.21, ρ ≈ 0.2182

Q9.4  Easy  3 marks  University M.Tech style
Cov   (  X  ,    Y  )    =        2    . Find        Cov   (  2  X    +        1  ,       3  Y    −        2  )    .
Answer and step-by-step solution    Constants added do not matter.        Cov   (  a  X    +        b  ,    c  Y    +        d  )    =        a  c     Cov   (  X  ,    Y  )    .
=        2    ⋅        3    ⋅        2    =        12    .
Answer:  12

Q9.5  Medium  4 marks  Concept check
X     takes values       −  2  ,    −  1  ,    0  ,    1  ,    2     with equal probability. Let       Y    =         X          2           . Show that        Cov   (  X  ,    Y  )    =        0    . Are       X     and       Y     independent?
Answer and step-by-step solution          E  [  X  ]    =        0    .       E  [  X  Y  ]    =        E  [   X          3         ]    =                    5                −  8  −  1  +  0  +  1  +  8      ​                =        0    .
Cov   (  X  ,    Y  )    =        0    −        0    ⋅        E  [  Y  ]    =        0    .
 But       Y     is a function of       X    . For example       P  (  Y    =        4    ∣        X    =        2  )    =        1     but       P  (  Y    =        4  )    =                    5                2      ​                . So they are  dependent .
Answer:  Cov = 0 but not independent

Q9.6  Easy  2 marks  IISc M.Tech (AI) style
X     and       Y     are independent with variances 3 and 5. Then        Var   (  X    −        Y  )     equals   (A)        −  2
(B)  2
(C)  8
(D)  15

Answer and step-by-step solution    For independent variables the covariance is 0.        Var   (  X    −        Y  )    =         Var     X    +         Var     Y    =        3    +        5    =        8    .
 Variances never subtract.
Answer:  (C) 8

Q9.7  Medium  4 marks  University M.Tech style
σ          X     ​              =        2    ,        σ          Y     ​              =        4     and       ρ    =        −  0.5    . Find        Cov   (  X  ,    Y  )     and        Var   (  X    +        Y  )    .
Answer and step-by-step solution           Cov   (  X  ,    Y  )    =        ρ   σ          X     ​             σ          Y     ​              =        −  0.5    ×        2    ×        4    =        −  4    .
Var   (  X    +        Y  )    =        4    +        16    +        2  (  −  4  )    =        12    .
Answer:  -4 and 12

Q9.8  Hard  6 marks  IISc M.Tech (AI) style
 Four data points       (  x  ,    y  )     are       (  1  ,    2  )  ,    (  2  ,    3  )  ,    (  3  ,    5  )  ,    (  4  ,    4  )    . Treat them as equally likely. Find the mean vector, the covariance matrix and the correlation coefficient.
Answer and step-by-step solution                 x       ˉ          =        2.5    ,              y       ˉ     ​             =        3.5    .
 Deviations of       x    :       −  1.5  ,    −  0.5  ,    0.5  ,    1.5    . Deviations of       y    :       −  1.5  ,    −  0.5  ,    1.5  ,    0.5    .
 Products:       2.25  ,       0.25  ,       0.75  ,       0.75    . Sum       =        4    . So        Cov     =                    4                4      ​                =        1    .
Var   (  X  )    =                    4                2.25  +  0.25  +  0.25  +  2.25      ​                =        1.25    .        Var   (  Y  )    =                    4                2.25  +  0.25  +  2.25  +  0.25      ​                =        1.25    .
Σ    =          (             1.25        1     ​                       1        1.25     ​              )      ,      ρ    =                    1.25                1      ​                =        0.8
 (If you divide by       n    −        1    =        3     instead of 4, every entry is multiplied by                   3                4      ​                , and       ρ     stays 0.8.)
Answer:  μ = (2.5, 3.5); Σ = [[1.25, 1], [1, 1.25]]; ρ = 0.8

Q9.9  Medium  4 marks  University M.Tech style
 Stock returns        R          1     ​            ,     R          2     ​               have variances 0.04 and 0.09 and covariance       −  0.01    . A portfolio is       P    =        0.5   R          1     ​              +        0.5   R          2     ​              . Find        Var   (  P  )    .
Answer and step-by-step solution           Var   (  P  )    =        0.25  (  0.04  )    +        0.25  (  0.09  )    +        2  (  0.5  )  (  0.5  )  (  −  0.01  )    .
=        0.01    +        0.0225    −        0.005    =        0.0275    .
 Negative covariance reduces the risk. This is why we diversify.
Answer:  0.0275

Chapter 10: Binomial Distribution  10 questions
All  Easy  Medium  Hard  Show all answers
Q10.1  Easy  2 marks  University M.Tech style
X    ∼         Bin   (  6  ,    0.5  )    . Find       P  (  X    =        2  )    .
Answer and step-by-step solution          P  (  X    =        2  )    =          (            2          6      ​            )    (  0.5   )          2         (  0.5   )          4           =        15    ×                    64                1      ​                =                    64                15      ​
Answer:  15/64 = 0.2344

Q10.2  Easy  3 marks  University M.Tech style
X    ∼         Bin   (  10  ,    0.2  )    . Find       P  (  X    ≤        2  )    .
Answer and step-by-step solution          P  (  0  )    =        0.   8           10            =        0.1074    .
P  (  1  )    =        10  (  0.2  )  (  0.8   )          9           =        0.2684    .
P  (  2  )    =        45  (  0.2   )          2         (  0.8   )          8           =        0.302    .
 Sum       =        0.6778    .
Answer:  0.6778

Q10.3  Medium  4 marks  University M.Tech style
 A binomial variable has mean 12 and variance 8. Find       n     and       p    .
Answer and step-by-step solution          n  p    =        12     and       n  pq    =        8    . Divide:       q    =                    12                8      ​                =                    3                2      ​                . So       p    =                    3                1      ​                .
n    =                    p                12      ​                =        36    .
Answer:  n = 36, p = 1/3

Q10.4  Medium  4 marks  University M.Tech style
 Each of 20 independent e-mails is spam with probability 0.3. Find the probability that at least 8 are spam. Also find the mean and standard deviation of the number of spam e-mails.
Answer and step-by-step solution          X    ∼         Bin   (  20  ,    0.3  )    .       P  (  X    ≥        8  )    =        1    −        P  (  X    ≤        7  )    .
 From the binomial pmf,       P  (  X    ≤        7  )    =        0.7723    . So       P  (  X    ≥        8  )    =        0.2277    .
 Mean       =        n  p    =        6    . Variance       =        20  (  0.3  )  (  0.7  )    =        4.2    .       σ    =                4.2              ​             =        2.0494    .
Answer:  P ≈ 0.2277; mean 6; σ ≈ 2.0494

Q10.5  Hard  5 marks  University M.Tech style
X    ∼         Bin   (  5  ,    0.4  )     and       Y    ∼         Bin   (  7  ,    0.4  )     are independent. Find       P  (  X    +        Y    =        3  )    .
Answer and step-by-step solution    Sum of independent binomials with the  same        p     is binomial:       X    +        Y    ∼         Bin   (  12  ,    0.4  )    .
P  (  X    +        Y    =        3  )    =          (            3          12      ​            )    (  0.4   )          3         (  0.6   )          9           =        220    ×        0.064    ×        0.010078    =        0.1419    .
Answer:  0.1419

Q10.6  Easy  2 marks  GATE-DA style
 A fair coin is tossed 400 times. The mean and variance of the number of heads are   (A)  200 and 200
(B)  200 and 100
(C)  100 and 200
(D)  400 and 100

Answer and step-by-step solution          X    ∼         Bin   (  400  ,    0.5  )    . Mean       =        n  p    =        200    . Variance       =        n  pq    =        400    ×        0.25    =        100    .
Answer:  (B) 200 and 100

Q10.7  Medium  5 marks  University M.Tech style
 Each item is defective with probability 0.1, independently. What is the smallest sample size       n     so that the probability of finding at least one defective is at least 0.95?
Answer and step-by-step solution          P  (   at least one   )    =        1    −        0.   9          n           ≥        0.95    , so       0.   9          n           ≤        0.05    .
 Take logs:       n    ln    0.9    ≤        ln    0.05    . Dividing by the negative number       ln    0.9     flips the sign:       n    ≥                   ln    0.9              ln    0.05     ​                =                   −  0.10536              −  2.9957     ​                =        28.43    .
 So       n    =        29    . (Check:       1    −        0.   9           29            =        0.9529    ≥        0.95    .)
Answer:  n = 29

Q10.8  Medium  3 marks  University M.Tech style
 A fair coin is tossed 10 times. Find the probability of at least 8 heads.
Answer and step-by-step solution          P  (  X    =        8  )    =          (            8          10      ​            )    /1024    =                    1024                45      ​                .       P  (  X    =        9  )    =                    1024                10      ​                .       P  (  X    =        10  )    =                    1024                1      ​                .
P  (  X    ≥        8  )    =                    1024                45  +  10  +  1      ​                =                    1024                56      ​                =                    128                7      ​                ≈        0.0547    .
Answer:  7/128 ≈ 0.0547

Q10.9  Hard  4 marks  University M.Tech style
 Find the most likely number of successes (the mode) of        Bin   (  15  ,    0.3  )    .
Answer and step-by-step solution    The mode is       ⌊(  n    +        1  )  p  ⌋    =        ⌊  16    ×        0.3  ⌋    =        ⌊  4.8  ⌋    =        4    .
 Check with the ratio                   P  (  k  )                P  (  k  +  1  )      ​                =                    (  k  +  1  )  q                (  n  −  k  )  p      ​                . For       k    =        3    :                   4  (  0.7  )                12  (  0.3  )      ​                =        1.286    >        1     (rising). For       k    =        4    :                   5  (  0.7  )                11  (  0.3  )      ​                =        0.943    <        1     (falling). The peak is at 4. ✓
Answer:  4

Q10.10  Medium  4 marks  NPTEL-ML style
 A classifier has 90% accuracy and is tested on 50 independent examples. Find the probability that it makes at most 3 errors.
Answer and step-by-step solution    Errors       E    ∼         Bin   (  50  ,    0.1  )    .
P  (  E    ≤        3  )    =         ∑           k  =  0          3      ​                (            k          50      ​            )    0.   1          k         0.   9           50  −  k            .
 Terms:       0.0052  ,       0.0286  ,       0.0779  ,       0.1386    . Sum       =        0.2503    .
Answer:  0.2503

Chapter 11: Poisson Distribution  9 questions
All  Easy  Medium  Hard  Show all answers
Q11.1  Easy  2 marks  University M.Tech style
X    ∼         Poisson   (  4  )    . Find       P  (  X    =        2  )    .
Answer and step-by-step solution          P  (  X    =        2  )    =                    2  !                 e           −  4           4          2             ​                =        8   e           −  4            =        0.1465
Answer:  0.1465

Q11.2  Easy  3 marks  University M.Tech style
 A Poisson variable has variance 5. Find       P  (  X    =        0  )     and       E  [  X  ]    .
Answer and step-by-step solution    For a Poisson law, mean       =     variance       =        λ    . So       λ    =        5    .
P  (  X    =        0  )    =         e           −  5            =        0.00674    .
Answer:  E[X] = 5, P(X=0) = 0.00674

Q11.3  Medium  3 marks  University M.Tech style
 A server receives requests at an average rate of 1.5 per minute (Poisson). Find the probability of at least one request in 4 minutes.
Answer and step-by-step solution    In 4 minutes       λ    =        1.5    ×        4    =        6    .
P  (  X    ≥        1  )    =        1    −        P  (  X    =        0  )    =        1    −         e           −  6            =        1    −        0.002479    =        0.9975    .
Answer:  0.9975

Q11.4  Medium  4 marks  University M.Tech style
X    ∼         Poisson   (  2  )     and       Y    ∼         Poisson   (  3  )     are independent. Find       P  (  X    +        Y    =        4  )    .
Answer and step-by-step solution    Sum of independent Poisson variables is Poisson with the sum of the rates:       X    +        Y    ∼         Poisson   (  5  )    .
P  (  X    +        Y    =        4  )    =                   4  !               e           −  5           5          4            ​                =                   24              625     ​               e           −  5            =        0.1755    .
Answer:  0.1755

Q11.5  Medium  4 marks  University M.Tech style
X    ∼         Poisson   (  3  )    . Find       P  (  X    =        2    ∣        X    ≥        1  )    .
Answer and step-by-step solution          P  (  X    =        2  )    =                   2               e           −  3          9     ​                =        4.5   e           −  3            =        0.224    .
P  (  X    ≥        1  )    =        1    −         e           −  3            =        0.9502    .
 Since       {  X    =        2  }    ⊂        {  X    ≥        1  }    :       P  (  X    =        2    ∣        X    ≥        1  )    =                   0.9502              0.224     ​                =        0.2358    .
Answer:  0.2358

Q11.6  Medium  5 marks  University M.Tech style
 A printer makes a defective sheet with probability 0.01. In 200 sheets, use the Poisson approximation to find       P  (   at least 3 defective   )    . Compare with the exact binomial value.
Answer and step-by-step solution          λ    =        n  p    =        200    ×        0.01    =        2    .
P  (  X    ≤        2  )    =         e           −  2              (   1    +    2    +                2                4      ​               )      =        5   e           −  2            =        0.6767    .
P  (  X    ≥        3  )    =        1    −        5   e           −  2            =        0.3233    .
 Exact binomial:       0.3233    . The two agree to two decimals.
Answer:  Poisson ≈ 0.3233; exact ≈ 0.3233

Q11.7  Easy  2 marks  GATE-DA style
 For a Poisson random variable with       P  (  X    =        0  )    =        P  (  X    =        1  )    , the mean is   (A)  0.5
(B)  1
(C)  2
(D)  e

Answer and step-by-step solution           e           −  λ            =        λ   e           −  λ            ⇒        λ    =        1    .
Answer:  (B) 1

Q11.8  Hard  5 marks  University M.Tech style
 For       X    ∼         Poisson   (  λ  )    , show that       E  [  X  (  X    −        1  )]    =         λ          2            and hence find       E  [   X          2         ]     for       λ    =        3    .
Answer and step-by-step solution          E  [  X  (  X    −        1  )]    =         ∑           k  ≥  2      ​              k  (  k    −        1  )              k  !                 e           −  λ           λ          k             ​                =         e           −  λ           λ          2            ∑           k  ≥  2      ​                          (  k  −  2  )!                 λ           k  −  2              ​                =         e           −  λ           λ          2          e           λ            =         λ          2
E  [   X          2         ]    =        E  [  X  (  X    −        1  )]    +        E  [  X  ]    =         λ          2           +        λ
 For       λ    =        3    :       E  [   X          2         ]    =        9    +        3    =        12    . Then        Var     =        12    −        9    =        3    =        λ    . ✓
Answer:  E[X²] = λ² + λ = 12

Q11.9  Hard  4 marks  University M.Tech style
 Customers arrive as a Poisson process at 10 per hour. Each customer buys something with probability 0.3, independently. Find the probability that no customer buys anything in a given hour.
Answer and step-by-step solution    “Thinning” rule: if each event of a Poisson stream is kept with probability       p    , the kept events form a Poisson stream with rate       p  λ    .
 Buyers per hour       ∼         Poisson   (  10    ×        0.3  )    =         Poisson   (  3  )    .
P  (   no buyer   )    =         e           −  3            ≈        0.0498    .
Answer:  0.0498

Chapter 12: Normal Distribution  10 questions
All  Easy  Medium  Hard  Show all answers
Q12.1  Easy  3 marks  University M.Tech style
X    ∼        N  (  100  ,    225  )    . Find       P  (  X    <        115  )    .
Answer and step-by-step solution          σ    =                225              ​             =        15    .
z    =                   15              115    −    100     ​                =        1    .
P  (  X    <        115  )    =        Φ  (  1  )    =        0.8413    .
Answer:  0.8413

Q12.2  Easy  3 marks  University M.Tech style
X    ∼        N  (  100  ,    225  )    . Find       P  (  85    <        X    <        130  )    .
Answer and step-by-step solution           z          1     ​              =                    15                85  −  100      ​                =        −  1    .        z          2     ​              =                    15                130  −  100      ​                =        2    .
P    =        Φ  (  2  )    −        Φ  (  −  1  )    =        0.9772    −        0.1587    =        0.8186    .
Answer:  0.8186

Q12.3  Medium  4 marks  University M.Tech style
X    ∼        N  (  50  ,    16  )    . Find       a     such that       P  (  X    >        a  )    =        0.05    .
Answer and step-by-step solution          σ    =        4    .       P  (  X    >        a  )    =        0.05     means       Φ        (               4                a  −  50      ​               )      =        0.95    .
 From the table,       Φ  (  1.645  )    =        0.95    . So                   4                a  −  50      ​                =        1.645    .
a    =        50    +        4  (  1.645  )    =        56.58    .
Answer:  a ≈ 56.58

Q12.4  Medium  4 marks  University M.Tech style
X    ∼        N  (  5  ,    4  )     and       Y    ∼        N  (  3  ,    5  )     are independent. Find the distribution of       S    =        X    +        Y     and       P  (  S    >        11  )    .
Answer and step-by-step solution    Means add:       5    +        3    =        8    . Variances add:       4    +        5    =        9    . So       S    ∼        N  (  8  ,    9  )    ,        σ          S     ​              =        3    .
z    =                    3                11  −  8      ​                =        1    .       P  (  S    >        11  )    =        1    −        Φ  (  1  )    =        1    −        0.8413    =        0.1587    .
Answer:  S ~ N(8, 9); P = 0.1587

Q12.5  Easy  2 marks  University M.Tech style
Z    ∼        N  (  0  ,    1  )    . Find       P  (  ∣  Z  ∣    >        1.96  )    .
Answer and step-by-step solution    By symmetry       P  (  ∣  Z  ∣    >        1.96  )    =        2    P  (  Z    >        1.96  )    =        2  (  1    −        Φ  (  1.96  ))    .
=        2  (  1    −        0.9750  )    =        0.05    .
Answer:  0.05

Q12.6  Easy  3 marks  University M.Tech style
 Marks in an exam are normal with mean 70 and standard deviation 10. Using the 68–95–99.7 rule, what percentage of students score between 50 and 90? What percentage score above 80?
Answer and step-by-step solution    50 and 90 are       μ    ±        2  σ    . So about 95% score between them.
 80 is       μ    +        σ    . About 68% lie within       μ    ±        σ    , so 32% lie outside, and half of that (16%) is above       μ    +        σ    .
Answer:  About 95% and about 16%

Q12.7  Medium  2 marks  GATE-DA style
 If       X    ∼        N  (  μ  ,     σ          2         )    , then       2  X    −        3     follows   (A)        N  (  2  μ    −        3  ,       2   σ          2         )
(B)        N  (  2  μ    −        3  ,       4   σ          2         )
(C)        N  (  2  μ  ,       4   σ          2           −        3  )
(D)        N  (  2  μ    −        3  ,       4   σ          2           −        3  )

Answer and step-by-step solution          a  X    +        b    ∼        N  (  a  μ    +        b  ,        a          2          σ          2         )     with       a    =        2    ,       b    =        −  3    .
 Variance multiplies by        a          2           =        4    . The shift       −  3     does not change the variance.
Answer:  (B)       N  (  2  μ    −        3  ,       4   σ          2         )

Q12.8  Hard  6 marks  University M.Tech style
X     is normal with       P  (  X    <        10  )    =        0.2     and       P  (  X    <        20  )    =        0.8    . Find       μ     and       σ    .
Answer and step-by-step solution    The values 10 and 20 are symmetric if       μ    =        15    , because       0.2     and       0.8     are symmetric around 0.5. So       μ    =                    2                10  +  20      ​                =        15    .
 Now       P  (  X    <        20  )    =        0.8     gives       Φ        (               σ                20  −  15      ​               )      =        0.8    . From the table       Φ  (  0.8416  )    =        0.8    .
σ                5      ​                =        0.8416    ⇒        σ    =                    0.8416                5      ​                =        5.941    .
Answer:  μ = 15, σ ≈ 5.941

Q12.9  Medium  2 marks  GATE-DA style
 Let       Y    =         Z          2           , where       Z    =                    σ                X  −  μ      ​                 and       X     is normal with mean       μ     and variance        σ          2           . The variance of       Y     is   (A)  1
(B)  2
(C)  3
(D)  4

Answer and step-by-step solution          Z    ∼        N  (  0  ,    1  )    .       E  [   Z          2         ]    =        1     and       E  [   Z          4         ]    =        3    .
Var   (  Y  )    =        E  [   Z          4         ]    −        (  E  [   Z          2         ]   )          2           =        3    −        1    =        2    .
Answer:  (B) 2

Q12.10  Medium  3 marks  University M.Tech style
 Ravi scored 78 in Test A (mean 70, sd 8). Sita scored 85 in Test B (mean 75, sd 12). Who did better relative to their class?
Answer and step-by-step solution    Compare z-scores. Ravi:       z    =                    8                78  −  70      ​                =        1.0    . Sita:       z    =                    12                85  −  75      ​                =        0.833    .
 A higher z-score means further above the class average in sd units.
Answer:  Ravi (z = 1 against 0.833)

Chapter 13: Law of Large Numbers and Central Limit Theorem  10 questions
All  Easy  Medium  Hard  Show all answers
Q13.1  Easy  3 marks  University M.Tech style
 A population has mean 50 and standard deviation 14. For a sample of size 49, find       P  (         X       ˉ          <        47  )    .
Answer and step-by-step solution    Standard error       =                            49              ​                         14      ​                =        2    . By CLT              X       ˉ          ≈        N  (  50  ,    4  )    .
z    =                    2                47  −  50      ​                =        −  1.5    .
P    =        Φ  (  −  1.5  )    =        1    −        0.9332    =        0.0668    .
Answer:  0.0668

Q13.2  Medium  4 marks  University M.Tech style
 The sum       S     of 50 independent       U  (  0  ,    1  )     numbers is computed. Estimate       P  (  S    >        27  )    .
Answer and step-by-step solution    One       U  (  0  ,    1  )    : mean                   2                1      ​                , variance                   12                1      ​                . For 50: mean       =        25    , variance       =                    12                50      ​                =        4.1667    ,       σ    =        2.0412    .
z    =                    2.0412                27  −  25      ​                =        0.980    .
P  (  S    >        27  )    ≈        1    −        Φ  (  0.98  )    =        0.1636    .
Answer:  ≈ 0.1636

Q13.3  Medium  4 marks  University M.Tech style
 A measurement has       σ    =        10    . How many measurements are needed so that the sample mean is within 2 units of the true mean with 95% probability?
Answer and step-by-step solution          P  (  ∣         X       ˉ          −        μ  ∣    <        2  )    ≥        0.95     means       1.96    ⋅                           n             ​                         10      ​                ≤        2    .
n             ​             ≥                    2                1.96  ×  10      ​                =        9.8    . So       n    ≥        96.04    .
 Round up:       n    =        97    .
Answer:  n = 97

Q13.4  Medium  5 marks  University M.Tech style
X    ∼         Bin   (  200  ,    0.3  )    . Use the normal approximation with continuity correction to find       P  (  X    ≤        50  )    .
Answer and step-by-step solution          n  p    =        60    ,       n  pq    =        200  (  0.3  )  (  0.7  )    =        42    ,       σ    =                42              ​             =        6.4807    .
P  (  X    ≤        50  )    ≈        P  (  Y    ≤        50.5  )    .       z    =                    6.4807                50.5  −  60      ​                =        −  1.466    .
P    ≈        Φ  (  −  1.47  )    =        0.0708    . The exact value is       0.0695    .
Answer:  ≈ 0.0708 (exact 0.0695)

Q13.5  Easy  3 marks  University M.Tech style
X     has mean 10 and variance 4 (distribution unknown). Use Chebyshev to bound       P  (  ∣  X    −        10∣    ≥        6  )    .
Answer and step-by-step solution    Chebyshev:       P  (  ∣  X    −        μ  ∣    ≥        a  )    ≤                     a          2                        σ          2             ​                .
=                    36                4      ​                =                    9                1      ​                ≈        0.111    .
Answer:        ≤                    9                1      ​

Q13.6  Easy  3 marks  University M.Tech style
 A non-negative random variable has mean 20. Use Markov’s inequality to bound       P  (  X    ≥        50  )    .
Answer and step-by-step solution    Markov:       P  (  X    ≥        a  )    ≤                    a                E  [  X  ]      ​                .
=                    50                20      ​                =        0.4    .
Answer:  ≤ 0.4

Q13.7  Easy  2 marks  IISc M.Tech (AI) style
 The sample size is multiplied by 4. The standard error of the sample mean becomes   (A)  4 times
(B)  2 times
(C)  half
(D)  one fourth

Answer and step-by-step solution    Standard error       =                           n             ​                         σ      ​                . With       4  n    :                           4  n              ​                         σ      ​                =                    2                1      ​                ⋅                           n             ​                         σ      ​                .
Answer:  (C) half

Q13.8  Medium  5 marks  University M.Tech style
X    ∼         Poisson   (  36  )    . Use the normal approximation to find       P  (  X    ≥        40  )    .
Answer and step-by-step solution    Mean       =     variance       =        36    , so       σ    =        6    .
P  (  X    ≥        40  )    ≈        P  (  Y    ≥        39.5  )     with continuity correction.       z    =                    6                39.5  −  36      ​                =        0.5833    .
P    ≈        1    −        Φ  (  0.58  )    =        0.281    . The exact value is       0.2737    .
Answer:  ≈ 0.281 (exact 0.2737)

Q13.9  Hard  5 marks  University M.Tech style
 Lifetimes of 36 light bulbs are independent exponential with mean 100 hours. Estimate the probability that the total lifetime exceeds 3800 hours.
Answer and step-by-step solution    Exponential with mean 100:       μ    =        100    ,       σ    =        100    .
 For the sum of 36: mean       =        3600    ,        σ          S     ​              =        100          36              ​             =        600    .
z    =                    600                3800  −  3600      ​                =        0.333    .
P    ≈        1    −        Φ  (  0.33  )    =        0.3707    .
Answer:  ≈ 0.3707

Q13.10  Hard  4 marks  Concept check
 State whether each is true or false. (a) The CLT says the population itself becomes normal as       n     grows. (b) The LLN says               X       ˉ                n     ​               approaches       μ    . (c) CLT needs a finite variance. (d) The standard error of              X       ˉ           does not depend on       n    .
Answer and step-by-step solution    (a) False. The  population  stays as it is. The distribution of the  sample mean  becomes close to normal.
 (b) True.
 (c) True. For the Cauchy distribution the variance is infinite and the CLT fails.
 (d) False. It is       σ  /         n             ​             .
Answer:  (a) F, (b) T, (c) T, (d) F

Chapter 14: Maximum Likelihood Estimation (MLE)  11 questions
All  Easy  Medium  Hard  Show all answers
Q14.1  Easy  3 marks  NPTEL-ML style
 In 30 independent trials there are 12 successes. Find the MLE of the success probability       p     and write the log-likelihood.
Answer and step-by-step solution          L  (  p  )    =         p           12          (  1    −        p   )           18            .
ℓ  (  p  )    =        12    ln    p    +        18    ln  (  1    −        p  )    .
ℓ           ′          (  p  )    =                    p                12      ​                −                    1  −  p                18      ​                =        0    ⇒        12  (  1    −        p  )    =        18  p    ⇒        p    =                    30                12      ​                .
Answer:               p       ^     ​             =        0.4

Q14.2  Easy  3 marks  NPTEL-ML style
 Counts       3  ,    5  ,    4  ,    6  ,    2     are an i.i.d. sample from a Poisson(      λ    ). Find the MLE of       λ    .
Answer and step-by-step solution                 λ       ^          =               x       ˉ          =                    5                3  +  5  +  4  +  6  +  2      ​                =                    5                20      ​                =        4    .
Answer:               λ       ^          =        4

Q14.3  Easy  3 marks  NPTEL-ML style
 The lifetimes of 10 components (exponential) add up to 250 hours. Find the MLE of       λ     and of the mean lifetime.
Answer and step-by-step solution                 λ       ^          =                    ∑     x          i     ​                          n      ​                =                    250                10      ​                =        0.04     per hour.
 By invariance the MLE of the mean                   λ                1      ​                 is                   0.04                1      ​                =        25     hours (which equals              x       ˉ          ).
Answer:               λ       ^          =        0.04    ; mean = 25 h

Q14.4  Medium  4 marks  University M.Tech style
 A normal sample is       10  ,    12  ,    14  ,    16    . Find the MLEs of       μ     and        σ          2           .
Answer and step-by-step solution                 μ       ^     ​             =               x       ˉ          =                    4                10  +  12  +  14  +  16      ​                =        13    .
 Squared deviations:       9  ,    1  ,    1  ,    9    . Sum       =        20    .
σ       ^                2           =                    4                20      ​                =        5    . (The unbiased estimate would be                   3                20      ​                =        6.67    .)
Answer:               μ       ^     ​             =        13  ,               σ       ^                2           =        5

Q14.5  Medium  5 marks  University M.Tech style
 The number of trials needed until the first success was recorded five times:       3  ,    1  ,    2  ,    4  ,    5    . Assume a geometric law       P  (  X    =        x  )    =        (  1    −        p   )           x  −  1          p    . Derive the MLE of       p     and compute it.
Answer and step-by-step solution          L  (  p  )    =        ∏  (  1    −        p   )            x          i     ​            −  1          p    =         p          n         (  1    −        p   )           ∑     x          i     ​            −  n            .
ℓ  (  p  )    =        n    ln    p    +        (  ∑     x          i     ​              −        n  )    ln  (  1    −        p  )    .
ℓ           ′          (  p  )    =                    p                n      ​                −                    1  −  p                ∑     x          i     ​            −  n      ​                =        0    ⇒        n  (  1    −        p  )    =        p  (  ∑     x          i     ​              −        n  )    ⇒        n    =        p    ∑     x          i     ​              .
p       ^     ​             =                    ∑     x          i     ​                          n      ​                =                    15                5      ​                =                    3                1      ​                .
Answer:               p       ^     ​             =                    3                1      ​

Q14.6  Medium  3 marks  University M.Tech style
 A sample from       U  (  0  ,    θ  )     is       1.2  ,    0.7  ,    2.9  ,    2.2    . Find the MLE of       θ     and explain why we cannot use the derivative.
Answer and step-by-step solution          L  (  θ  )    =         θ           −  4             for       θ    ≥        2.9    , and 0 for smaller       θ     (the sample point 2.9 would be impossible).
θ           −  4             decreases with       θ    . So the maximum is at the smallest allowed value, the boundary       θ    =        2.9    . Setting a derivative to zero finds no solution.
Answer:               θ       ^          =        max     x          i     ​              =        2.9

Q14.7  Medium  4 marks  University M.Tech style
 A coin gives 7 heads and 3 tails. Compute the likelihood at       p    =        0.5     and at       p    =        0.7    . Which is higher? What is the MLE?
Answer and step-by-step solution          L  (  p  )    =         p          7         (  1    −        p   )          3           .
L  (  0.5  )    =        0.   5           10            =        0.000977    .
L  (  0.7  )    =        0.   7          7           ×        0.   3          3           =        0.0823543    ×        0.027    =        0.002224    .
 So       p    =        0.7     is about       2.28     times more likely. The MLE is              p       ^     ​             =                    10                7      ​                =        0.7    .
Answer:  L(0.5) = 0.000977; L(0.7) = 0.002224; p̂ = 0.7

Q14.8  Medium  2 marks  IISc M.Tech (AI) style
 The MLE of        σ          2            for a normal sample        x          1     ​            ,    …    ,     x          n     ​               is                   n                1      ​                ∑  (   x          i     ​              −               x       ˉ         )          2           . This estimator is   (A)  unbiased
(B)  biased, with       E  [          σ       ^                2         ]    =                    n                n  −  1      ​               σ          2
(C)  biased, with       E  [          σ       ^                2         ]    =                    n  −  1                n      ​               σ          2
(D)  not consistent

Answer and step-by-step solution    The unbiased version divides by       n    −        1    . Dividing by       n     gives an estimate that is on average too small by the factor                   n                n  −  1      ​                .
 It is still consistent: the bias disappears as       n    →        ∞    .
Answer:  (B) biased, with       E  [          σ       ^                2         ]    =                    n                n  −  1      ​               σ          2

Q14.9  Hard  6 marks  IISc M.Tech (AI) style
 A sample from the density       f  (  x  ;    θ  )    =        θ   x           θ  −  1             for       0    <        x    <        1    ,       θ    >        0    , is       0.5  ,    0.25  ,    0.8  ,    0.4    . Derive and compute the MLE of       θ    .
Answer and step-by-step solution          L  (  θ  )    =        ∏    θ   x          i         θ  −  1      ​              =         θ          n             (  ∏     x          i     ​            )            θ  −  1            .
ℓ  (  θ  )    =        n    ln    θ    +        (  θ    −        1  )    ∑    ln     x          i     ​              .
ℓ           ′          (  θ  )    =                    θ                n      ​                +        ∑    ln     x          i     ​              =        0    ⇒               θ       ^          =        −              ∑     l  n      x          i     ​                          n      ​                .
ln    0.5    =        −  0.6931    ,       ln    0.25    =        −  1.3863    ,       ln    0.8    =        −  0.2231    ,       ln    0.4    =        −  0.9163    . Sum       =        −  3.2188    .
θ       ^          =                    3.2188                4      ​                =        1.2427    .
 Second derivative       −               θ          2                       n      ​                <        0    . It is a maximum.
Answer:  θ̂ ≈ 1.2427

Q14.10  Hard  4 marks  University M.Tech style
 For Poisson data with sample mean              x       ˉ          =        2    , find the MLE of the probability that a future count is zero,       P  (  X    =        0  )    =         e           −  λ            .
Answer and step-by-step solution    MLE has the  invariance  property: the MLE of       g  (  λ  )     is       g  (         λ       ^        )    .
λ       ^          =               x       ˉ          =        2    . So the MLE of        e           −  λ             is        e           −  2            =        0.1353    .
Answer:  0.1353

Q14.11  Hard  6 marks  University M.Tech style
 A sample from a Laplace density       f  (  x  ;    b  )    =                    2  b                1      ​               e           −  ∣  x  ∣/  b             is       −  2  ,    1  ,    3  ,    −  1  ,    −  3    . Derive the MLE of       b     and compute it.
Answer and step-by-step solution          ℓ  (  b  )    =        −  n    ln  (  2  b  )    −                    b                1      ​                ∑    ∣   x          i     ​            ∣    .
ℓ           ′          (  b  )    =        −              b                n      ​                +                     b          2                       1      ​                ∑    ∣   x          i     ​            ∣    =        0    ⇒               b       ^          =                    n                1      ​                ∑    ∣   x          i     ​            ∣    .
∑    ∣   x          i     ​            ∣    =        2    +        1    +        3    +        1    +        3    =        10    ,       n    =        5    .              b       ^          =        2    .
Answer:               b       ^          =        2

📝
Mock Question Papers (Set of 5)
 5 papers × 50 marks with answer keys

Five full papers. Each paper has  50 marks  and a time limit of  90 minutes . Use only the formula sheet and the normal table given in Chapter 12. Do the paper first. Open the answer key only after you finish. Mark yourself and note the weak chapters.
Mock Paper 1  Foundations: probability, Bayes, PMF, CDF, PDF     ⏱ 90 minutes  🎯 50 marks  ❓ 14 questions
Instructions.  Part A: six multiple-choice questions, 2 marks each. Part B: five short problems, 4 marks each. Part C: three long problems, 6 marks each. Show all steps in Parts B and C.
 Part A: Multiple choice (6 × 2 = 12 marks)
Q1  2 marks
A  ,    B     are independent,       P  (  A  )    =        0.6    ,       P  (  B  )    =        0.3    . Then       P  (  A    ∪        B  )    =       (A)        0.72
(B)        0.9
(C)        0.18
(D)        0.3

Q2  2 marks
 Two causes have equal priors. The likelihoods of the evidence are 0.9 and 0.3. The posterior of the first cause is   (A)        0.9
(B)        0.75
(C)        0.5
(D)        0.25

Q3  2 marks
 A PMF is       p  (  x  )    =        k  (  x    +        1  )     for       x    =        0  ,    1  ,    2  ,    3    . The value of       k     is   (A)        0.25
(B)        0.2
(C)        0.1
(D)        0.05

Q4  2 marks
 The CDF of       X     is 0 for       x    <        1    , 0.3 on       [  1  ,    2  )    , 0.7 on       [  2  ,    3  )     and 1 for       x    ≥        3    . Then       P  (  X    =        2  )    =       (A)        0.7
(B)        0.3
(C)        0.6
(D)        0.4

Q5  2 marks
 A PDF is       f  (  x  )    =        k   x          2            on       [  0  ,    1  ]    . The constant       k     is   (A)        3
(B)        1
(C)        2
(D)        0.3333

Q6  2 marks
 An exponential variable has mean 2. Then       P  (  X    >        2  )    =       (A)        0.1353
(B)        0.3679
(C)        0.5
(D)        0.6321

 Part B: Short problems (5 × 4 = 20 marks)
Q7  4 marks
 Two fair dice are rolled. Given that the first die shows an even number, find the probability that the sum is 8.

Q8  4 marks
 Plants 1, 2, 3 produce 40%, 35% and 25% of a product. Their defect rates are 2%, 3% and 4%. A defective item is found. Find the probability that it came from Plant 2.

Q9  4 marks
 A lot has 5 items. Two are defective. Two items are drawn without replacement. Let       X     be the number of defectives drawn. Find the PMF.

Q10  4 marks
 The CDF of       X     is       F  (  x  )    =        0     for       x    <        0    ;       0.1     on       [  0  ,    1  )    ;       0.4     on       [  1  ,    2  )    ;       0.8     on       [  2  ,    3  )    ;       1     for       x    ≥        3    . Find (i)       P  (  X    >        1  )    , (ii)       P  (  1    ≤        X    ≤        3  )    , (iii)       P  (  X    <        2  )    .

Q11  4 marks
 A PDF is       f  (  x  )    =        k  x  (  1    −        x  )     on       [  0  ,    1  ]    . Find       k     and       P  (  X    <                    2                1      ​              )    .

 Part C: Long problems (3 × 6 = 18 marks)
Q12  6 marks
 Three boxes contain red balls in the proportions 30%, 50% and 80% of their balls. A box is chosen at random and one ball is drawn. (i) Find the probability that the ball is red. (ii) The ball is red. Find the probability that it came from the third box.

Q13  6 marks
 A random variable takes the values 0, 1, 2, 3 with probabilities 0.1, 0.2, 0.4, 0.3. (i) Write the CDF. (ii) Find       P  (  1    ≤        X    <        3  )    . (iii) Find       E  [  X  ]     and        Var   (  X  )    .

Q14  6 marks
 A density is       f  (  x  )    =                    2                x      ​                 for       0    ≤        x    ≤        2    . Find (i) the CDF, (ii)       P  (  0.5    <        X    <        1.5  )    , (iii) the mean and variance, (iv) the median.

Answer key with step-by-step solutions     Q1 solution  2 marks
Independent:       P  (  A    ∩        B  )    =        0.6    ×        0.3    =        0.18    .
P  (  A    ∪        B  )    =        0.6    +        0.3    −        0.18    =        0.72    .
Answer:  (A)       0.72

Q2 solution  2 marks
Equal priors cancel:                   0.9  +  0.3                0.9      ​                =                    1.2                0.9      ​                =        0.75    .
Answer:  (B)       0.75

Q3 solution  2 marks
k  (  1    +        2    +        3    +        4  )    =        10  k    =        1    ⇒        k    =        0.1    .
Answer:  (C)       0.1

Q4 solution  2 marks
The jump at 2 is       F  (  2  )    −        F  (  1  )    =        0.7    −        0.3    =        0.4    .
Answer:  (D)       0.4

Q5 solution  2 marks
∫          0        1     ​              k   x          2         d  x    =                    3                k      ​                =        1    ⇒        k    =        3    .
Answer:  (A)       3

Q6 solution  2 marks
λ    =                    2                1      ​                .       P  (  X    >        2  )    =         e           −  λ  ⋅  2            =         e           −  1            =        0.3679    .
Answer:  (B)       0.3679

Q7 solution  4 marks
Given first die even: 3 values       ×     6 = 18 equally likely outcomes.
 Sum 8 with first die even:       (  2  ,    6  )  ,    (  4  ,    4  )  ,    (  6  ,    2  )    . That is 3 outcomes.
P    =                    18                3      ​                =                    6                1      ​
Answer:                    6                1      ​

Q8 solution  4 marks
Products:       0.40    ×        0.02    =        0.0080    ,       0.35    ×        0.03    =        0.0105    ,       0.25    ×        0.04    =        0.0100    . Sum       =        0.0285    .
P  (   Plant 2     ∣        D  )    =                    0.0285                0.0105      ​                =                    19                7      ​                =        0.3684
Answer:  7/19 ≈ 0.3684

Q9 solution  4 marks
Total ways       =          (            2          5      ​            )      =        10    .
p  (  0  )    =                    10                   (             0          2      ​             )        (             2          3      ​             )         ​                =                    10                3      ​                .       p  (  1  )    =                    10                   (             1          2      ​             )        (             1          3      ​             )         ​                =                    10                6      ​                .       p  (  2  )    =                    10                   (             2          2      ​             )        (             0          3      ​             )         ​                =                    10                1      ​                .
 Sum       =        1    . ✓
Answer:  3/10, 6/10, 1/10

Q10 solution  4 marks
(i)       P  (  X    >        1  )    =        1    −        F  (  1  )    =        1    −        0.4    =        0.6    .
 (ii)       P  (  1    ≤        X    ≤        3  )    =        F  (  3  )    −        F  (  0  )    =        1    −        0.1    =        0.9    .
 (iii)       P  (  X    <        2  )    =        F  (  1  )    =        0.4     (since       F  (  1.99  )    =        0.4    ).
Answer:  (i) 0.6, (ii) 0.9, (iii) 0.4

Q11 solution  4 marks
∫          0        1     ​            (  x    −         x          2         )  d  x    =                    2                1      ​                −                    3                1      ​                =                    6                1      ​                . So       k    =        6    .
 By symmetry about                   2                1      ​                ,       P  (  X    <                    2                1      ​              )    =                    2                1      ​                . (Check:       6       [               2                 x          2             ​                −                3                 x          3             ​               ]            0         1/2      ​              =        6      (               8                1      ​                −                24                1      ​               )      =                    2                1      ​                . ✓)
Answer:  k = 6, P = 1/2

Q12 solution  6 marks
(i) Total probability:       P  (  R  )    =                    3                1      ​              (  0.3    +        0.5    +        0.8  )    =                    3                1.6      ​                =                    15                8      ​                ≈        0.5333    .
 (ii) Bayes:       P  (   B          3     ​              ∣        R  )    =                   8/15                          3                1      ​              (  0.8  )     ​                =                   0.5333              0.2667     ​                =        0.5    .
Answer:  (i) 8/15 ≈ 0.5333; (ii) 0.5

Q13 solution  6 marks
(i)       F  (  0  )    =        0.1    ,       F  (  1  )    =        0.3    ,       F  (  2  )    =        0.7    ,       F  (  3  )    =        1    . It is 0 below 0, a step function in between.
 (ii)       P  (  1    ≤        X    <        3  )    =        P  (  X    =        1  )    +        P  (  X    =        2  )    =        0.2    +        0.4    =        0.6    .
 (iii)       E  [  X  ]    =        0    +        0.2    +        0.8    +        0.9    =        1.9    .       E  [   X          2         ]    =        0    +        0.2    +        1.6    +        2.7    =        4.5    .        Var   (  X  )    =        4.5    −        3.61    =        0.89    .
Answer:  (ii) 0.6; (iii) E = 1.9, Var = 0.89

Q14 solution  6 marks
(i)       F  (  x  )    =         ∫          0        x     ​                          2                t      ​              d  t    =                    4                 x          2             ​                 for       0    ≤        x    ≤        2    .
 (ii)       F  (  1.5  )    −        F  (  0.5  )    =                    4                2.25  −  0.25      ​                =        0.5    .
 (iii)       E  [  X  ]    =         ∫          0        2     ​                          2                 x          2             ​              d  x    =                    6                8      ​                =                    3                4      ​                .       E  [   X          2         ]    =         ∫          0        2     ​                          2                 x          3             ​              d  x    =        2    .        Var     =        2    −                    9                16      ​                =                    9                2      ​                ≈        0.2222    .
 (iv)                   4                 m          2             ​                =                    2                1      ​                ⇒        m    =               2             ​             ≈        1.4142    .
Answer:  (ii) 0.5; (iii) 4/3 and 2/9; (iv) √2 ≈ 1.4142

Mock Paper 2  Moments, joint distributions, Binomial and Poisson     ⏱ 90 minutes  🎯 50 marks  ❓ 14 questions
Instructions.  Part A: six multiple-choice questions, 2 marks each. Part B: five short problems, 4 marks each. Part C: three long problems, 6 marks each. Show all steps in Parts B and C.
 Part A: Multiple choice (6 × 2 = 12 marks)
Q1  2 marks
E  [  X  ]    =        4    . Then       E  [  3  X    −        2  ]    =       (A)        12
(B)        14
(C)        10
(D)        6

Q2  2 marks
Var   (  X  )    =        3    . Then        Var   (  2  X    +        5  )    =       (A)        11
(B)        17
(C)        6
(D)        12

Q3  2 marks
Var   (  X  )    =        4    ,        Var   (  Y  )    =        9    ,        Cov   (  X  ,    Y  )    =        3    . Then       ρ    =       (A)        0.5
(B)        0.25
(C)        0.3333
(D)        0.2308

Q4  2 marks
 For       X    ∼         Bin   (  20  ,    0.25  )    ,        Var   (  X  )    =       (A)        5
(B)        3.75
(C)        4.75
(D)        15

Q5  2 marks
X    ∼         Poisson   (  λ  )     with       P  (  X    =        2  )    =        2  P  (  X    =        1  )    . Then       λ    =       (A)        2
(B)        1
(C)        4
(D)        3

Q6  2 marks
X  ,    Y     are uncorrelated. Which statement is always true?   (A)        X  ,    Y     are independent
(B)         Cov   (  X  ,    Y  )    =        0
(C)         Var   (  X    +        Y  )    =         Var     X    −         Var     Y
(D)        X    =        Y

 Part B: Short problems (5 × 4 = 20 marks)
Q7  4 marks
 The joint PMF of       X     and       Y     is
Y=0  Y=1  Y=2
X=0  0.1  0.3  0.1
X=1  0.2  0.1  0.2

Find        Cov   (  X  ,    Y  )    .

Q8  4 marks
 For the table above, are       X     and       Y     independent? Give a reason.

Q9  4 marks
X     and       Y     have        Var   (  X  )    =        9    ,        Var   (  Y  )    =        16    ,       ρ    =        0.5    . Find        Var   (  3  X    −        2  Y  )    .

Q10  4 marks
 A fair 4-option quiz has 8 independent questions answered by guessing (      p    =        0.25    ). Find the probability of exactly 2 correct answers.

Q11  4 marks
 Accidents at a junction occur at an average of 0.8 per week (Poisson). Find the probability of at least 2 accidents in 3 weeks.

 Part C: Long problems (3 × 6 = 18 marks)
Q12  6 marks
 A coin is chosen from two coins: Coin 1 has       P  (   H   )    =        0.5    , Coin 2 has       P  (   H   )    =        0.9    . Each is chosen with probability                   2                1      ​                . The chosen coin is tossed twice. Let       X     be the number of heads. Find (i)       E  [  X  ]    , (ii)        Var   (  X  )     using the law of total variance.

Q13  6 marks
X    ∼         Bin   (  50  ,    0.04  )    . Find       P  (  X    =        3  )     (i) exactly, (ii) by the Poisson approximation, (iii) by the normal approximation with continuity correction. Which approximation is better and why?

Q14  6 marks
 Ten balls are thrown independently and at random into 5 boxes. Find the expected number of  empty  boxes. Do not find the full distribution.

Answer key with step-by-step solutions     Q1 solution  2 marks
3  (  4  )    −        2    =        10    .
Answer:  (C)       10

Q2 solution  2 marks
2          2           ×        3    =        12    . The shift 5 adds nothing.
Answer:  (D)       12

Q3 solution  2 marks
ρ    =                            4  ⋅  9              ​                         3      ​                =                    6                3      ​                =        0.5    .
Answer:  (A)       0.5

Q4 solution  2 marks
n  pq    =        20  (  0.25  )  (  0.75  )    =        3.75    .
Answer:  (B)       3.75

Q5 solution  2 marks
2                 λ          2             ​               e           −  λ            =        2  λ   e           −  λ            ⇒                    2                λ      ​                =        2    ⇒        λ    =        4    .
Answer:  (C)       4

Q6 solution  2 marks
Uncorrelated means        Cov     =        0     by definition. Independence is stronger and does not follow.
Answer:  (B)        Cov   (  X  ,    Y  )    =        0

Q7 solution  4 marks
P  (  X    =        1  )    =        0.5    , so       E  [  X  ]    =        0.5    .       P  (  Y    =        0  )    =        0.3  ,       P  (  Y    =        1  )    =        0.4  ,       P  (  Y    =        2  )    =        0.3    , so       E  [  Y  ]    =        0.4    +        0.6    =        1.0    .
E  [  X  Y  ]    =        1    ⋅        1  (  0.1  )    +        1    ⋅        2  (  0.2  )    =        0.1    +        0.4    =        0.5    .
Cov     =        0.5    −        0.5    ×        1.0    =        0    . They are uncorrelated.
Answer:  Cov = 0

Q8 solution  4 marks
p  (  0  ,    0  )    =        0.1     but        p          X     ​            (  0  )   p          Y     ​            (  0  )    =        0.5    ×        0.3    =        0.15    .
 The values differ. So they are  not independent , even though        Cov     =        0    .
Answer:  No. Uncorrelated but dependent.

Q9 solution  4 marks
Cov     =        0.5    ×        3    ×        4    =        6    .
Var   (  3  X    −        2  Y  )    =        9  (  9  )    +        4  (  16  )    +        2  (  3  )  (  −  2  )  (  6  )    =        81    +        64    −        72    =        73    .
Answer:  73

Q10 solution  4 marks
X    ∼         Bin   (  8  ,    0.25  )    .
P  (  X    =        2  )    =          (            2          8      ​            )    (  0.25   )          2         (  0.75   )          6           =        28    ×        0.0625    ×        0.17798    =        0.3115    .
Answer:  0.3115

Q11 solution  4 marks
λ    =        0.8    ×        3    =        2.4    .
P  (  X    ≤        1  )    =         e           −  2.4          (  1    +        2.4  )    =        3.4    ×        0.090718    =        0.3084    .
P  (  X    ≥        2  )    =        1    −        0.3084    =        0.6916    .
Answer:  0.6916

Q12 solution  6 marks
Given the coin,       X    ∼         Bin   (  2  ,    p  )    : mean       2  p    , variance       2  p  (  1    −        p  )    .
 Coin 1: mean 1, variance 0.5. Coin 2: mean 1.8, variance 0.18.
 (i)       E  [  X  ]    =                    2                1      ​              (  1  )    +                    2                1      ​              (  1.8  )    =        1.4    .
 (ii)       E  [   Var   (  X    ∣        C  )]    =                    2                1      ​              (  0.5  )    +                    2                1      ​              (  0.18  )    =        0.34    .        Var   (  E  [  X    ∣        C  ])    =                    2                1      ​              (  1    −        1.4   )          2           +                    2                1      ​              (  1.8    −        1.4   )          2           =        0.16    .
Var   (  X  )    =        0.34    +        0.16    =        0.5    .
Answer:  (i) 1.4; (ii) 0.5

Q13 solution  6 marks
(i)         (            3          50      ​            )    (  0.04   )          3         (  0.96   )           47            =        19600    ×        0.000064    ×        0.14665    =        0.1842    .
 (ii)       λ    =        n  p    =        2    .       P    =                    6                 e           −  2           2          3             ​                =        0.1804    .
 (iii)       μ    =        2    ,       σ    =                50  (  0.04  )  (  0.96  )              ​             =        1.3856    .       P  (  2.5    <        Y    <        3.5  )    =        Φ  (  1.08  )    −        Φ  (  0.36  )    =        0.2196    .
 Poisson is much closer.       p     is small, so the binomial is skewed to the right. The normal curve is symmetric and fits poorly. Also       n  p    =        2    <        5    .
Answer:  Exact 0.1842; Poisson 0.1804; Normal 0.2196

Q14 solution  6 marks
Let        I          j     ​              =        1     if box       j     is empty. Each ball misses box       j     with probability                   5                4      ​                .
 Balls are independent. So       P  (   I          j     ​              =        1  )    =           (               5                4      ​               )             10            =        0.10737    .
 Number of empty boxes       N    =         I          1     ​              +        ⋯    +         I          5     ​              . By linearity       E  [  N  ]    =        5    ×        0.10737    =        0.5369    .
 Linearity works even though the        I          j     ​               are dependent.
Answer:  0.5369

Mock Paper 3  Normal distribution, CLT and approximations     ⏱ 90 minutes  🎯 50 marks  ❓ 14 questions
Instructions.  Part A: six multiple-choice questions, 2 marks each. Part B: five short problems, 4 marks each. Part C: three long problems, 6 marks each. Show all steps in Parts B and C.
 Part A: Multiple choice (6 × 2 = 12 marks)
Q1  2 marks
X    ∼        N  (  10  ,    4  )    .       P  (  X    >        12  )    =       (A)        0.8413
(B)        0.0228
(C)        0.5
(D)        0.1587

Q2  2 marks
X    ∼        N  (  1  ,    4  )     and       Y    ∼        N  (  2  ,    5  )     are independent. Then       2  X    +        Y     follows   (A)        N  (  4  ,       13  )
(B)        N  (  4  ,       21  )
(C)        N  (  3  ,       9  )
(D)        N  (  4  ,       9  )

Q3  2 marks
 A sample of 100 from a population with       σ    =        20     has standard error   (A)        2
(B)        20
(C)        0.2
(D)        4

Q4  2 marks
 A variable has mean 50 and sd 5. By Chebyshev,       P  (  ∣  X    −        50∣    ≥        10  )    ≤       (A)        0.5
(B)        0.25
(C)        0.1
(D)        0.05

Q5  2 marks
X    ∼         Poisson   (  1.5  )    ,       Y    ∼         Poisson   (  2.5  )     independent.        Var   (  X    +        Y  )    =       (A)        1
(B)        3.75
(C)        4
(D)        2

Q6  2 marks
 The normal approximation to        Bin   (  n  ,    p  )     is usually acceptable when   (A)        n     is small and       p     is near 0
(B)        n  p    ≥        5     and       n  (  1    −        p  )    ≥        5
(C)        p    =        0
(D)        n    =        1

 Part B: Short problems (5 × 4 = 20 marks)
Q7  4 marks
 Daily sales are normal with mean ₹500 and sd ₹50. Sales exceed some level       c     on only 10% of days. Find       c    .

Q8  4 marks
 Two independent jobs take       N  (  120  ,    36  )     and       N  (  70  ,    64  )     minutes. Find the probability that the total exceeds 200 minutes.

Q9  4 marks
 Packets have mean weight 50 g and sd 8 g. A box holds 64 packets. Find the probability that the mean weight of a box exceeds 52 g.

Q10  4 marks
 A fair coin is tossed 400 times. Estimate       P  (   at least 220 heads   )    .

Q11  4 marks
 Scores are       N  (  100  ,    225  )    . Find the probability that a score is within 10 points of the mean.

 Part C: Long problems (3 × 6 = 18 marks)
Q12  6 marks
 The IQ of a population has       σ    =        15    . A sample of 25 people has mean 104. (i) Find the standard error. (ii) Construct a 95% confidence interval for the population mean. (iii) How large a sample is needed to make the interval half as wide?

Q13  6 marks
 The time to repair a machine is exponential with mean 30 minutes. (i) Find the probability that a repair takes more than 40 minutes. (ii) A repair has already taken 20 minutes. Find the probability that it takes more than 20 further minutes. (iii) For 100 independent repairs, estimate the probability that the  average  repair time exceeds 33 minutes.

Q14  6 marks
 A call centre has 120 calls. Each is independently a complaint with probability 0.05. Let       X     be the number of complaints. Find       E  [  X  ]    ,        Var   (  X  )     and approximate       P  (  X    ≥        10  )     by (i) Poisson, (ii) Normal with continuity correction. Compare with the exact value       0.0786    .

Answer key with step-by-step solutions     Q1 solution  2 marks
z    =                    2                12  −  10      ​                =        1    .       P    =        1    −        Φ  (  1  )    =        0.1587    .
Answer:  (D)       0.1587

Q2 solution  2 marks
Mean       =        2  (  1  )    +        2    =        4    . Variance       =         2          2         (  4  )    +        5    =        21    .
Answer:  (B)       N  (  4  ,       21  )

Q3 solution  2 marks
100              ​                         20      ​                =        2    .
Answer:  (A)       2

Q4 solution  2 marks
k    =                    5                10      ​                =        2    . Bound       =                     k          2                       1      ​                =                    4                1      ​                .
Answer:  (B)       0.25

Q5 solution  2 marks
X    +        Y    ∼         Poisson   (  4  )    . Variance       =        λ    =        4    .
Answer:  (C)       4

Q6 solution  2 marks
Both expected successes and expected failures must be reasonably large.
Answer:  (B)       n  p    ≥        5     and       n  (  1    −        p  )    ≥        5

Q7 solution  4 marks
Need       P  (  X    >        c  )    =        0.1    , so       Φ        (               50                c  −  500      ​               )      =        0.9    .       Φ  (  1.2816  )    =        0.9    .
c    =        500    +        50  (  1.2816  )    =        564.08    .
Answer:  ₹564.08

Q8 solution  4 marks
Total       ∼        N  (  190  ,    100  )    ,       σ    =        10    .
z    =                    10                200  −  190      ​                =        1    .       P    =        1    −        Φ  (  1  )    =        0.1587    .
Answer:  0.1587

Q9 solution  4 marks
Standard error       =                            64              ​                         8      ​                =        1    .
z    =                    1                52  −  50      ​                =        2    .       P    =        1    −        Φ  (  2  )    =        0.0228    .
Answer:  0.0228

Q10 solution  4 marks
μ    =        200    ,       σ    =                400    ⋅    0.25              ​             =        10    .
 Continuity correction:       P  (  X    ≥        220  )    ≈        P  (  Y    ≥        219.5  )    .       z    =                    10                19.5      ​                =        1.95    .
P    ≈        1    −        Φ  (  1.95  )    =        0.0256    .
Answer:  0.0256

Q11 solution  4 marks
σ    =        15    .       z    =        ±              15                10      ​                =        ±  0.6667    .
P    =        2Φ  (  0.67  )    −        1    =        2  (  0.7486  )    −        1    =≈        0.495    .
Answer:  0.495

Q12 solution  6 marks
(i)        SE     =                            25              ​                         15      ​                =        3    .
 (ii) 95% interval:              x       ˉ          ±        1.96    ×         SE     =        104    ±        5.88    , that is       (  98.12  ,       109.88  )    .
 (iii) The width is proportional to                          n             ​                         1      ​                . To halve it, multiply       n     by 4:       n    =        100    .
Answer:  (i) 3; (ii) (98.12, 109.88); (iii) n = 100

Q13 solution  6 marks
λ    =                    30                1      ​                .
 (i)       P  (  X    >        40  )    =         e           −  40/30            =         e           −  1.3333            =        0.2636    .
 (ii) Memoryless:       P  (  X    >        40    ∣        X    >        20  )    =        P  (  X    >        20  )    =         e           −  2/3            =        0.5134    .
 (iii)       μ    =        30    ,       σ    =        30    ,       n    =        100    . SE       =                    10                30      ​                =        3    .       z    =                    3                33  −  30      ​                =        1    .       P  (         X       ˉ          >        33  )    ≈        1    −        Φ  (  1  )    =        0.1587    .
Answer:  (i) 0.2636; (ii) 0.5134; (iii) 0.1587

Q14 solution  6 marks
X    ∼         Bin   (  120  ,    0.05  )    . Mean       =        6    . Variance       =        120  (  0.05  )  (  0.95  )    =        5.7    .
 (i) Poisson(6):       P  (  X    ≥        10  )    =        1    −        P  (  X    ≤        9  )    =        0.0839    .
 (ii)       σ    =                5.7              ​             =        2.3875    .       z    =                    2.3875                9.5  −  6      ​                =        1.466    .       P    ≈        1    −        Φ  (  1.47  )    =        0.0713    .
 The Poisson value is closer to the exact answer because       p     is small and the skew is still visible.
Answer:  Poisson 0.0839; Normal 0.0713; exact 0.0786

Mock Paper 4  Maximum Likelihood Estimation and ML links     ⏱ 90 minutes  🎯 50 marks  ❓ 14 questions
Instructions.  Part A: six multiple-choice questions, 2 marks each. Part B: five short problems, 4 marks each. Part C: three long problems, 6 marks each. Show all steps in Parts B and C.
 Part A: Multiple choice (6 × 2 = 12 marks)
Q1  2 marks
 A coin shows 9 heads in 12 tosses. The MLE of       p     is   (A)        0.5
(B)        0.9
(C)        0.3333
(D)        0.75

Q2  2 marks
 Poisson data       1  ,    4  ,    2  ,    5    . The MLE of       λ     is   (A)        3
(B)        2
(C)        4
(D)        12

Q3  2 marks
 Exponential data with       n    =        8     and       ∑     x          i     ​              =        40    . The MLE of       λ     is   (A)        5
(B)        0.2
(C)        8
(D)        0.125

Q4  2 marks
 Maximising the log-likelihood instead of the likelihood gives   (A)  a different maximiser
(B)  the same maximiser, because       ln     is increasing
(C)  the minimum
(D)  the mean of the data

Q5  2 marks
 The MLE of       θ     is 4 for a model. The MLE of        θ          2            is   (A)        4
(B)        8
(C)        16
(D)        2

Q6  2 marks
 For i.i.d. Gaussian noise, maximising the likelihood of a linear model is equivalent to   (A)  maximising the sum of absolute errors
(B)  minimising the sum of squared errors
(C)  minimising the maximum error
(D)  minimising the number of features

 Part B: Short problems (5 × 4 = 20 marks)
Q7  4 marks
 Events are counted over different observation times. In 1, 2 and 4 hours we saw 2, 3 and 7 events. Assume the count in time        t          i     ​               is Poisson(      λ   t          i     ​              ). Derive the MLE of the rate       λ     and compute it.

Q8  4 marks
 A normal sample with  known  variance        σ          2           =        1     is       4.2  ,    5.1  ,    3.9  ,    5.4  ,    4.9  ,    5.5    . Derive the MLE of       μ     and compute it.

Q9  4 marks
 A logistic-regression model predicts               y       ^     ​                   i     ​              =        P  (   y          i     ​              =        1  )    . Show that maximising the Bernoulli likelihood of labels        y          1     ​            ,    …    ,     y          n     ​               is the same as minimising the cross-entropy loss.

Q10  4 marks
 A sample from       U  (  0  ,    θ  )     is       3.1  ,    2.4  ,    3.8  ,    2.9    . Find the MLE of       θ    . Is it biased? (Hint:       E  [  max  ]    =                    n  +  1                n      ​              θ    .)

Q11  4 marks
 Show that for the exponential model the likelihood at       λ     is        λ          n          e           −  λ    ∑     x          i     ​                      . For data       0.3  ,    1.2  ,    0.5  ,    0.9     compute              λ       ^           and the maximised log-likelihood.

 Part C: Long problems (3 × 6 = 18 marks)
Q12  6 marks
 Derive the MLEs of       μ     and        σ          2            for a normal sample. Compute them for the data       2  ,    4  ,    6  ,    8  ,    10    . Show that               σ       ^                2            is biased.

Q13  6 marks
 Data        x          1     ​            ,    …    ,     x          n     ​              ∼        N  (  μ  ,     σ          2         )     with known        σ          2           =        4    . Put a prior       μ    ∼        N  (  0  ,     τ          2         )     with        τ          2           =        1    . For       n    =        4     and              x       ˉ          =        5    , find (i) the MLE of       μ    , (ii) the MAP estimate of       μ    . Comment on the difference.

Q14  6 marks
 In 200 independent trials there are 14 successes. (i) Derive the MLE of       p    . (ii) The Fisher information for one Bernoulli trial is       I  (  p  )    =                    p  (  1  −  p  )                1      ​                . Use        SE   (         p       ^     ​           )    ≈                            n  I  (         p       ^     ​           )              ​                         1      ​                 to compute the standard error. (iii) Give an approximate 95% interval.

Answer key with step-by-step solutions     Q1 solution  2 marks
p       ^     ​             =                    12                9      ​                =        0.75    .
Answer:  (D)       0.75

Q2 solution  2 marks
λ       ^          =               x       ˉ          =                    4                1  +  4  +  2  +  5      ​                =        3    .
Answer:  (A)       3

Q3 solution  2 marks
λ       ^          =                    ∑     x          i     ​                          n      ​                =                    40                8      ​                =        0.2    .
Answer:  (B)       0.2

Q4 solution  2 marks
ln     is a strictly increasing function. It keeps the position of the peak.
Answer:  (B) the same maximiser, because       ln     is increasing

Q5 solution  2 marks
Invariance: the MLE of       g  (  θ  )     is       g  (         θ       ^        )    =         4          2           =        16    .
Answer:  (C)       16

Q6 solution  2 marks
The Gaussian log-likelihood has the term       −              2   σ          2                       1      ​                ∑  (   y          i     ​              −         w          ⊤          x          i     ​             )          2           . Maximising it means minimising the squared error.
Answer:  (B) minimising the sum of squared errors

Q7 solution  4 marks
ℓ  (  λ  )    =        ∑     [  −  λ   t          i     ​              +     x          i     ​              ln  (  λ   t          i     ​            )    −    ln     x          i     ​            !  ]     .
ℓ           ′          (  λ  )    =        −    ∑     t          i     ​              +                    λ                ∑     x          i     ​                ​                =        0    ⇒               λ       ^          =                    ∑     t          i     ​                          ∑     x          i     ​                ​                .
λ       ^          =                    1  +  2  +  4                2  +  3  +  7      ​                =                    7                12      ​                =        1.7143     events per hour.
Answer:  12/7 ≈ 1.7143 per hour

Q8 solution  4 marks
ℓ  (  μ  )    =        −              2                n      ​                ln  (  2  π  )    −                    2                1      ​                ∑  (   x          i     ​              −        μ   )          2           .
ℓ           ′          (  μ  )    =        ∑  (   x          i     ​              −        μ  )    =        0    ⇒               μ       ^     ​             =               x       ˉ          .
∑     x          i     ​              =        29.0    .              μ       ^     ​             =                    6                29.0      ​                =        4.8333    .
Answer:  4.8333

Q9 solution  4 marks
Each label has likelihood               y       ^     ​                   i            y          i     ​                ​            (  1    −                y       ^     ​                   i     ​             )           1  −   y          i     ​                      .
 Independence:       L    =         ∏          i     ​                      y       ^     ​                   i            y          i     ​                ​            (  1    −                y       ^     ​                   i     ​             )           1  −   y          i     ​                      .
ln    L    =         ∑          i     ​               [   y          i     ​              ln            y       ^     ​                   i     ​              +    (  1    −     y          i     ​            )    ln  (  1    −            y       ^     ​                   i     ​            )  ]     .
 Maximising       ln    L     is the same as minimising       −    ln    L    . That is the cross-entropy (log) loss.
Answer:  Cross-entropy loss = negative log-likelihood

Q10 solution  4 marks
θ       ^          =        max     x          i     ​              =        3.8    .
 With       n    =        4    ,       E  [         θ       ^        ]    =                    5                4      ​              θ    <        θ    . So it is  biased downward . A bias-corrected estimate is                   n                n  +  1      ​                max    =        1.25    ×        3.8    =        4.75    .
Answer:  θ̂ = 3.8 (biased low); corrected 4.75

Q11 solution  4 marks
∑     x          i     ​              =        2.9    ,       n    =        4    .              λ       ^          =                    2.9                4      ​                =        1.3793    .
ℓ  (         λ       ^        )    =        n    ln           λ       ^          −               λ       ^          ∑     x          i     ​              =        4    ln  (  1.3793  )    −        4    =        4  (  0.3219  )    −        4    =        −  2.7137    .
Answer:  λ̂ = 1.3793; ℓ = -2.7137

Q12 solution  6 marks
ℓ    =        −              2                n      ​                ln  (  2  π   σ          2         )    −                    2   σ          2                       1      ​                ∑  (   x          i     ​              −        μ   )          2           .
∂          μ     ​            ℓ    =        0    ⇒               μ       ^     ​             =               x       ˉ          .        ∂            σ          2             ​            ℓ    =        0    ⇒                σ       ^                2           =                    n                1      ​                ∑  (   x          i     ​              −               x       ˉ         )          2           .
 Data:              x       ˉ          =        6    . Squared deviations:       16  ,    4  ,    0  ,    4  ,    16    . Sum       =        40    .               σ       ^                2           =                    5                40      ​                =        8    .
 Bias:       ∑  (   x          i     ​              −               x       ˉ         )          2           =        ∑  (   x          i     ​              −        μ   )          2           −        n  (         x       ˉ          −        μ   )          2           . Taking expectations:       n   σ          2           −        n    ⋅                    n                 σ          2             ​                =        (  n    −        1  )   σ          2           . So       E  [          σ       ^                2         ]    =                    n                n  −  1      ​               σ          2           , which is less than        σ          2           .
 The unbiased estimate is                   4                40      ​                =        10    .
Answer:               μ       ^     ​             =        6  ,               σ       ^                2           =        8    ; biased (unbiased version = 10)

Q13 solution  6 marks
(i)               μ       ^     ​                     MLE       ​              =               x       ˉ          =        5    .
 (ii) MAP maximises       ln    L  (  μ  )    +        ln    p  (  μ  )    =        −              2   σ          2                       1      ​                ∑  (   x          i     ​              −        μ   )          2           −                    2   τ          2                        μ          2             ​                .
 Differentiate:                    σ          2                       n  (         x       ˉ        −  μ  )      ​                −                     τ          2                       μ      ​                =        0    ⇒        μ      (                σ          2                       n      ​                +                 τ          2                       1      ​               )      =                     σ          2                       n         x       ˉ            ​                .
μ       ^     ​                     MAP       ​              =                   4/4    +    1/1              4    ⋅    5/4     ​                =                   2              5     ​                =        2.5    .
 The prior pulls the estimate towards 0 (shrinkage). With more data       n     the MAP moves towards the MLE. This is L2 (ridge) regularisation.
Answer:  (i) 5; (ii) 2.5

Q14 solution  6 marks
(i)              p       ^     ​             =                    200                14      ​                =        0.07     (derivation as in Chapter 14).
 (ii)        SE     =                            n                       p       ^     ​           (  1  −         p       ^     ​           )      ​                          ​             =                            200                0.07  ×  0.93      ​                          ​             =        0.018    .
 (iii)              p       ^     ​             ±        1.96     SE     =        0.07    ±        0.0354    , that is       (  0.0346  ,       0.1054  )    .
Answer:  p̂ = 0.07; SE ≈ 0.018; interval (0.0346, 0.1054)

Mock Paper 5  Full syllabus, exam-style mix     ⏱ 90 minutes  🎯 50 marks  ❓ 14 questions
Instructions.  Part A: six multiple-choice questions, 2 marks each. Part B: five short problems, 4 marks each. Part C: three long problems, 6 marks each. Show all steps in Parts B and C.
 Part A: Multiple choice (6 × 2 = 12 marks)
Q1  2 marks
P  (  A  )    =        0.5    ,       P  (  B  )    =        0.4    ,       P  (  A    ∪        B  )    =        0.7    . Then       P  (  A    ∣        B  )    =       (A)        0.2
(B)        0.4
(C)        0.8
(D)        0.5

Q2  2 marks
 A PMF has values       a  ,    2  a  ,    3  a  ,    4  a     on       x    =        1  ,    2  ,    3  ,    4    .       E  [  X  ]    =       (A)        3
(B)        2.5
(C)        2
(D)        3.5

Q3  2 marks
X    ∼        U  (  0  ,    1  )    .        Var   (  X  )    =       (A)                    12                1      ​
(B)                    4                1      ​
(C)                    3                1      ​
(D)                    2                1      ​

Q4  2 marks
 For        Bin   (  n  ,    p  )    , the mean is 6 and the variance is 4.2. Then       n    =       (A)        10
(B)        20
(C)        15
(D)        30

Q5  2 marks
Z    ∼        N  (  0  ,    1  )    .        Var   (   Z          2         )    =       (A)        1
(B)        3
(C)        2
(D)        4

Q6  2 marks
 Exponential data       2  ,    3  ,    5    . The MLE of       λ     is   (A)        3.3333
(B)        3
(C)        0.5
(D)        0.3

 Part B: Short problems (5 × 4 = 20 marks)
Q7  4 marks
 In a class, 60% are boys. 30% of the boys and 10% of the girls wear glasses. A student with glasses is picked. Find the probability that the student is a girl.

Q8  4 marks
 The CDF of       X     is       0     for       x    <        1    ;       0.25     on       [  1  ,    2  )    ;       0.5     on       [  2  ,    4  )    ;       1     for       x    ≥        4    . Find the PMF, the mean and the variance.

Q9  4 marks
 A Poisson variable has mean 2. Find       P  (  X    ≥        2  )     and       P  (  X    =        3    ∣        X    ≥        2  )    .

Q10  4 marks
 Heights are       N  (  70  ,    16  )     inches. Find       P  (  65    <        X    <        75  )    .

Q11  4 marks
 Poisson data       0  ,    2  ,    1  ,    3  ,    2  ,    0  ,    4  ,    2    . Find the MLE of       λ     and the estimated probability of at least one event.

 Part C: Long problems (3 × 6 = 18 marks)
Q12  6 marks
 A random variable       X     has PMF       P  (  X    =        −  1  )    =        0.25    ,       P  (  X    =        0  )    =        0.5    ,       P  (  X    =        1  )    =        0.25    . Let       Y    =         X          2           . (i) Find the PMF of       Y    . (ii) Find       E  [  X  ]    ,       E  [  Y  ]     and        Cov   (  X  ,    Y  )    . (iii) Are       X     and       Y     independent?

Q13  6 marks
 A machine fills bottles. The fill volume has mean 12 and standard deviation 3 (shape unknown). For a random sample of 36 bottles, (i) state the approximate distribution of the sample mean              X       ˉ           and name the theorem you use, (ii) find       P  (         X       ˉ          >        13  )    , (iii) find       P  (  11    <               X       ˉ          <        13  )    .

Q14  6 marks
 A bag has a fair coin and a biased coin with       P  (   Head   )    =                    4                3      ​                . One coin is chosen at random and tossed 4 times, giving 3 heads and 1 tail. (i) Find the probability that the biased coin was chosen. (ii) For the biased coin, find the MLE of       p     from this data (ignore the prior), and compare with                   4                3      ​                .

Answer key with step-by-step solutions     Q1 solution  2 marks
P  (  A    ∩        B  )    =        0.5    +        0.4    −        0.7    =        0.2    .
P  (  A    ∣        B  )    =                    0.4                0.2      ​                =        0.5    .
Answer:  (D)       0.5

Q2 solution  2 marks
10  a    =        1    ⇒        a    =        0.1    .       E  [  X  ]    =        0.1    +        0.4    +        0.9    +        1.6    =        3.0    .
Answer:  (A)       3

Q3 solution  2 marks
12                (  b  −  a   )          2             ​                =                    12                1      ​                .
Answer:  (A)                   12                1      ​

Q4 solution  2 marks
q    =                    6                4.2      ​                =        0.7    ,       p    =        0.3    .       n    =                    0.3                6      ​                =        20    .
Answer:  (B)       20

Q5 solution  2 marks
E  [   Z          4         ]    −        (  E  [   Z          2         ]   )          2           =        3    −        1    =        2    .
Answer:  (C)       2

Q6 solution  2 marks
λ       ^          =                    2  +  3  +  5                3      ​                =        0.3    .
Answer:  (D)       0.3

Q7 solution  4 marks
Products: boys       0.6    ×        0.3    =        0.18    , girls       0.4    ×        0.1    =        0.04    . Sum       =        0.22    .
P  (   girl     ∣        G  )    =                    0.22                0.04      ​                =                    11                2      ​                ≈        0.1818    .
Answer:  2/11 ≈ 0.1818

Q8 solution  4 marks
Jumps:       p  (  1  )    =        0.25    ,       p  (  2  )    =        0.25    ,       p  (  4  )    =        0.5    .
E  [  X  ]    =        0.25    +        0.5    +        2    =        2.75    .
E  [   X          2         ]    =        0.25    +        1    +        8    =        9.25    .        Var     =        9.25    −        7.5625    =        1.6875    .
Answer:  E = 2.75, Var = 1.6875

Q9 solution  4 marks
P  (  X    ≥        2  )    =        1    −         e           −  2          (  1    +        2  )    =        1    −        3   e           −  2            =        0.594    .
P  (  X    =        3  )    =                    6                8      ​               e           −  2            =        0.1804    .
P  (  X    =        3    ∣        X    ≥        2  )    =                    0.594                0.1804      ​                =        0.3038    .
Answer:  0.594 and 0.3038

Q10 solution  4 marks
σ    =        4    .        z          1     ​              =                    4                65  −  70      ​                =        −  1.25    ,        z          2     ​              =                    4                75  −  70      ​                =        1.25    .
P    =        Φ  (  1.25  )    −        Φ  (  −  1.25  )    =        2Φ  (  1.25  )    −        1    =        2  (  0.8944  )    −        1    =        0.7887    .
Answer:  0.7887

Q11 solution  4 marks
∑     x          i     ​              =        14    ,       n    =        8    .              λ       ^          =        1.75    .
 By invariance:              P       ^        (  X    ≥        1  )    =        1    −         e           −  1.75            =        1    −        0.1738    =        0.8262    .
Answer:  λ̂ = 1.75; 0.8262

Q12 solution  6 marks
(i)       P  (  Y    =        0  )    =        0.5    ,       P  (  Y    =        1  )    =        0.25    +        0.25    =        0.5    .
 (ii)       E  [  X  ]    =        −  0.25    +        0    +        0.25    =        0    .       E  [  Y  ]    =        0.5    .       E  [  X  Y  ]    =        E  [   X          3         ]    =        −  0.25    +        0.25    =        0    .        Cov     =        0    −        0    ×        0.5    =        0    .
 (iii)       P  (  X    =        1  ,    Y    =        0  )    =        0     but       P  (  X    =        1  )  P  (  Y    =        0  )    =        0.25    ×        0.5    =        0.125                       =         0    . Not independent, even though        Cov     =        0    .
Answer:  (i) 0.5, 0.5; (ii) 0, 0.5, 0; (iii) dependent

Q13 solution  6 marks
(i) By the Central Limit Theorem              X       ˉ          ≈        N        (   12  ,                   36                9      ​               )      =        N  (  12  ,    0.25  )    . The standard error is 0.5.
 (ii)       z    =                    0.5                13  −  12      ​                =        2    .       P  (         X       ˉ          >        13  )    =        1    −        Φ  (  2  )    =        0.0228    .
 (iii)       P  (  11    <               X       ˉ          <        13  )    =        Φ  (  2  )    −        Φ  (  −  2  )    =        2  (  0.9772  )    −        1    =        0.9545    .
Answer:  (ii) 0.0228; (iii) 0.9545

Q14 solution  6 marks
(i) Likelihoods of exactly 3 heads in 4 tosses: fair       =          (            3          4      ​            )                16                1      ​                =        0.25    . Biased       =        4       (               4                3      ​               )            3                       4                1      ​                =        0.421875    .
 Products with prior                   2                1      ​                :       0.125     and       0.2109375    . Sum       =        0.3359375    .
P  (   biased     ∣         data   )    =                    0.3359375                0.2109375      ​                =        0.6279    .
 (ii) MLE of       p     from 3 heads in 4 tosses:              p       ^     ​             =                    4                3      ​                =        0.75    . It equals the known bias of the biased coin.
Answer:  (i) 0.6279; (ii) 0.75

📚
Reference Books and Notes
 Where to read more

Strang, G.,  Introduction to Linear Algebra , 5th Ed., Wellesley-Cambridge Press, 2016.
 Deisenroth, M. P., Faisal, A. A., and Ong, C. S.,  Mathematics for Machine Learning , Cambridge University Press, 2020. (Chapter 6: Probability and Distributions; Chapter 8: When Models Meet Data.)
 Bishop, C. M.,  Pattern Recognition and Machine Learning , Springer, 2006. (Chapters 1 and 2.)
 Hastie, T., Tibshirani, R., and Friedman, J.,  The Elements of Statistical Learning , 2nd Ed., Springer, 2009.
 Goodfellow, I., Bengio, Y., and Courville, A.,  Deep Learning , MIT Press, 2016. (Chapter 3: Probability and Information Theory; Chapter 5: Machine Learning Basics.)
⭐ About the questions
The worked examples marked “From your class notes” follow the four PDFs you shared. All other questions are  original  and written in the style and difficulty of public GATE-DA, IISc M.Tech (AI), NPTEL and university M.Tech papers. They are not copies of any paper. Practise past papers from the official sites as well.

Made for learners. Practise every day. 🌟
