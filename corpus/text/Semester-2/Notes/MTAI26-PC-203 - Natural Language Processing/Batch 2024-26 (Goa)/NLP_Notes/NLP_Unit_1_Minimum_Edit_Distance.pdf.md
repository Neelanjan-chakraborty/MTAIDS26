---
id: "c4ddd723f8be"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Minimum_Edit_Distance"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_1_Minimum_Edit_Distance.pdf"
file_name: "NLP_Unit_1_Minimum_Edit_Distance.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Minimum_Edit_Distance.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Minimum_Edit_Distance.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Minimum_Edit_Distance.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 20
chars: 5478
extraction: "pdf-text+ocr"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Minimum_Edit_Distance

## Page 1

Minimum Edit
Distance

## Page 2

Application

e Spell correction ¢ Computational Biology eer arg 5

e The user typed “graffe” e Align two sequences of nucleotides

a. 5
Which is closest: AGGCTATCACCTGACCTCCAGGCCGATGCCC

° graf TAGCTATCACGACCGCGGTCGATTTGCCCGAC
e. . .
eran e Resulting alignment:
° grai
e giraffe —AGGCTATCACCTGACCTCCAGGCCGA--TGCCC---

TAG-CTATCAC—-—-GACCGC--GGTCGATTTGCCCGAC

e Also for Machine Translation, Information Extraction, Speech Recognition

## Page 3

Edit Distance

e The minimum edit distance between two strings
e ls the minimum number of editing operations

e Insertion
¢ Deletion

e Substitution
e Needed to transform one into the other

## Page 4

Meaning of Edit Operation

intention

aN

del ins subst

a NN

ntentlion intecntion iInxentilon

## Page 5

Minimum Edit Distance

¢ Two strings and their alignment:

INTE*NTION

* EXECUTION

## Page 6

Gc

toot ot

ae)

L O

n

+ delete /
<+— substitute n by e
<+— substitute t by x

<— insert U

* substitute n by c

n

## Page 7

Example

Minimum Edit Distance
INTExNTION

* EXECUTION

dss is

e |f each operation has cost of 1

e Distance between these is 5

e lf substitutions cost 2 (Levenshtein)

¢ Distance between them is 8

## Page 8

How to find Minimum Edit Distance

e Searching for a path (sequence of edits) from the start string to
the final string:
¢ Initial state: the word we’re transforming
¢ Operators: insert, delete, substitute
¢ Goal state: the word we’re trying to get to

¢ Path cost: what we want to minimize: the number of edits
intention

a |r.
Del Ins Sub
ao v ™

8 ntention eintention entention

## Page 9

Minimum Edit as Search

e But the space of all edit sequences is huge!
¢ We can’t afford to navigate naively
e Lots of distinct paths wind up at the same state.
¢ We don’t have to keep track of all of them
e Just the shortest path to each of those revisted states.

## Page 10

Defining Minimum Edit Distance

e For two strings
¢ X of length n
¢ Y of length m
¢ We define D(i,/)
¢ the edit distance between X[1../] and Y[1../]
e j.e., the first i characters of X and the first / characters of Y

¢ The edit distance between X and Y is thus D(n,m)

## Page 11

Dynamic Programming for Minimum Edit Distance

## Page 12

Defining Minimum Edit Distance (LAVENSHTEIN)

## Page 13

Dii-1, j| +del-cost(sourceli|)
Dii, j] =min¢ Dji, j- 1) + ins-cost(targer{))
D\i-1, j-1]+sub-cost(source|i], target|j))

Dii-1,j)+1
Dii,j—1) +1

Dii, j] = min
Dii-1,j-11+4

2; if sourceli] 4 target| |
0; if sourceli] = target| |

## Page 14

function MIN-EDIT-DISTANCE(source, target) returns min-distance

n+ LENGTH(source)
m<— LENGTH(tfarget)
Create a distance matrix D/n+J/,m+/]

# Initialization: the zeroth row and column is the distance from the empty string
D[0,0] = O
for each row i from 1 to 1 do
D{i,0O] — D{i-1,0] + del-cost(source{[i])
for each column ; from | to mdo
D[0,j]<— D[0, 7-1] + ins-cost(target|j])

# Recurrence relation:
for each row i from 1 to n do
for each column j from 1 to m do
D[i, 7] << MIN( D[i—1,/] + del-cost(source[i]),

D{i—1,j—1] + sub-cost(source{[i), target|j]),
D{i,7—1] + ins-cost(target|j]))

# Termination

return D[n,m]

Seay

## Page 15

Source string = n       Target = m                  j

Src/Tar   #        E       X        E       C      U       T              I      O     N

#

I

i
N

T

E

N

T

I

O

N

11×11

## Page 16

INSERT             DELETE

Src/Tar   #        E       X        E       C      U       T              I      O     N

#             0       1       2       3       4       5       6       7       8       9

I              1

N             2

T             3

E             4

N             5

T             6

I              7

O             8

N             9

11×11

## Page 17

INSERT             DELETE

Src/Tar   #        E       X        E       C      U        T             I      O     N

#             0       1       2       3       4        5       6       7       8       9

I              1       2       3       4       5        6       7       6       7       8

N             2

T             3

E             4

N             5

T             6

I              7

O             8

N             9

11×11

## Page 18

Src\Tar | # | e | x e c u t i 0 n
#)/ 0); 1 | 2 3 4 5 6 7 8 9
i, 1) 2) 3 4 5 6 7 6 7 8
nj/)2)3 ] 4 5 6 7 8 7 8 7
t |) 3 | 4 | 5 6 7 8 7 8 9 8
e | 4) 3 | 4 5 6 7 8 9 | 10 9
nj} 5 | 4 | 5 6 7 8 9 10 | II 10
t | 6 | 5 | 6 7 8 9 8 9 | 10 | 11
i} 7 | 6 | 7 8 9 10 9 8 9 10
o | 8 | 7 |] 8 9 | 10 | Il 10 9 8 9
n/}9 | 8 | 9 10 | 11 12 | 11 10 9 8

Computation of minimum edit distance between intention and execution with
the algorithm of Fig. 2.17, using Levenshtein distance with cost of | for insertions or dele-
tions, 2 for substitutions.

## Page 19

£ e x e c u t i 0

O; «1l}| <2 + 3 «4 —~5/ <6 7 + 8
t1}X\et 2) X43] Net 4] Xet5] Xt 6] Ne 7 \ 6 «7
t2 Net 3} Xt 4] Net 5] Net 6] Ket 7} Xt 8 +7| Xt 8
t3[\et 4} Net 5] Xt 6} Ket 7] Ne 8] NT] 8) Xt 9
«+4|/ <5 «6 ~—7T} <t8] \<t9/X-4 10
t3]  t4)Xet5] Xt 6] Ket 7] Ket 8B] Net 9] Ret 10] Xe 11
t6] +5} X\et6] \at7] X78] X19 NB «9} «10
47) tO|Ner7] Net 8] Xt 9] Rat 10] 49 \8 «9
+8 +7) Nar 8} Net 9] Net lO} Xe 11] + 10 +9 \ 8| <9
Ret 9] Nes 10} Xe 11} Xe 12] 4 11 + 10 +9 8
uve) When entering a value in each cell, we mark which of the three neighboring
cells we came from with up to three arrows. After the table is full we compute an alignment
(minimum edit path) by using a backtrace, starting at the 8 in the lower-right corner and

following the arrows back. The sequence of bold cells represents one possible minimum cost
alignment between the two strings. Diagram design after Gusfield (1997).

Oller) a) ele) a] | te
—_—>
a
J
fund

=
—_—>
\o
—,
ioe)

## Page 20

THANK YOU
