---
id: "d778d2b35388"
title: "Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › Batch 2024-26 Goa › MCFAi_Unit_1"
source_path: "Semester-1/Notes/MTAI26-PC-101 - Mathematical Foundation for Artificial Intelligence/Batch 2024-26 (Goa)/Notes/MCFAi_Unit_1.pdf"
file_name: "MCFAi_Unit_1.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-101"
subject_name: "Mathematical Foundation for Artificial Intelligence"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_1.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_1.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_1.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-101/"
pages: 14
chars: 19414
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › Batch 2024-26 Goa › MCFAi_Unit_1

## Page 1

UNIT 1:Introduction to Vector Spaces and
Related Concepts

Introduction to Vector Spaces and Related Con-
cepts

In this unit, we explore the foundational concepts of linear algebra, which form
the basis for understanding various mathematical and applied problems. This
section introduces and connects the key ideas of vector spaces, linear indepen-
dence, basis, dimensions, matrix representation of data, inner products, norms,
lengths, and angles.

Vector Spaces

A vector space (or linear space) is a set of objects called vectors, which can be
added together and multiplied (”scaled”) by numbers, called scalars.  Scalars
are typically real numbers, but can also be complex numbers or elements of
any field. Vector spaces must satisfy certain properties, such as closure under
addition and scalar multiplication, associativity, commutativity, the existence
of an additive identity and additive inverses, and the distributive properties of
scalar and vector addition.

Linear Independence

A set of vectors in a vector space is said to be linearly independent if no vector
in the set can be expressed as a linear combination of the others. For a set of
vectors {v1, v2, . . . , vn} to be linearly independent, the equation:

c1v1 + c2v2 + · · · + cnvn = 0

must imply that all the coefficients c1, c2, . . . , cn are zero. This concept is crucial
for determining the minimal set of vectors needed to span a vector space.

Basis and Dimensions

A basis of a vector space is a set of linearly independent vectors that spans the
entire space. Every vector in the space can be uniquely expressed as a linear
combination of the basis vectors. The number of vectors in a basis is called

1

## Page 2

the dimension of the vector space, which provides a measure of the ”size” or
”complexity” of the space.

Matrix Representation of Data

Matrices are powerful tools in linear algebra for representing and manipulating
data. A matrix can be thought of as a collection of vectors arranged in rows or
columns. The matrix representation of a linear transformation between vector
spaces provides a concrete way to compute and analyze the effect of the trans-
formation. Operations such as matrix multiplication, determinant calculation,
and finding inverses are essential in solving systems of linear equations and other
applications.

Inner Products and Norms on a Vector Space

The concept of an inner product introduces a way to measure angles and lengths
in a vector space. An inner product generalizes the dot product in Rn and defines
a notion of orthogonality between vectors. The norm of a vector, derived from
the inner product, measures its length. Together, the inner product and norm
provide a framework for defining geometric concepts such as distance and angle
within a vector space.

Lengths and Angles

Using the norm and inner product, we can define the length (or magnitude) of
a vector and the angle between two vectors. The length of a vector v is given
by its norm ∥v∥, and the angle θ between two vectors u and v can be found
using the inner product:
⟨u, v⟩
cos(θ) =
∥u∥∥v∥

These concepts are essential in many applications, including projections, or-
thogonal decompositions, and optimization problems.
Understanding vector spaces and the associated concepts of linear indepen-
dence, basis, dimensions, matrix representation, inner products, norms, lengths,
and angles is essential for exploring deeper topics in linear algebra and its ap-
plications. These fundamental ideas provide the mathematical foundation for a
wide range of disciplines, including computer science, physics, engineering, and
economics.

Vector Space: Mathematical Concept

A vector space V over a field F is a set equipped with two operations:

     Vector Addition: u + v for u, v ∈V

     Scalar Multiplication: cv for c ∈F and v ∈V

2

## Page 3

The following axioms must hold for all u, v, w ∈V and a, b ∈F:

1. Associativity of Addition: (u + v) + w = u + (v + w)

2. Commutativity of Addition: u + v = v + u

3. Identity Element of Addition: There exists a vector 0 ∈V such that
v + 0 = v for all v ∈V .

4. Inverse Elements of Addition: For every v ∈V , there exists a vector
−v ∈V such that v + (−v) = 0.

5. Distributivity of Scalar Multiplication with respect to Vector
Addition: a(u + v) = au + av

6. Distributivity of Scalar Multiplication with respect to Field Ad-
dition: (a + b)v = av + bv

7. Compatibility of Scalar Multiplication with Field Multiplication:
a(bv) = (ab)v

8. Identity Element of Scalar Multiplication: 1v = v for all v ∈V ,
where 1 is the multiplicative identity in F.

Proofs of Properties

1. Associativity of Addition

(u + v) + w = u + (v + w)

Proof: By definition of vector addition in V , let

u = (u1, u2),  v = (v1, v2), w = (w1, w2)

Then,
(u + v) + w = ((u1 + v1), (u2 + v2)) + (w1, w2)
= ((u1 + v1) + w1, (u2 + v2) + w2)

On the other hand,

u + (v + w) = (u1, u2) + ((v1 + w1), (v2 + w2))

= (u1 + (v1 + w1), u2 + (v2 + w2))

By the associativity of addition in the field F, we have

(u1 + v1) + w1 = u1 + (v1 + w1)

and
(u2 + v2) + w2 = u2 + (v2 + w2)

Thus,
(u + v) + w = u + (v + w)

proving the associativity of vector addition.

3

## Page 4

2. Commutativity of Addition

u + v = v + u

Proof: Using the same vectors as above, we have:

u + v = (u1 + v1, u2 + v2)

and
v + u = (v1 + u1, v2 + u2)

Since addition is commutative in the field F,

u1 + v1 = v1 + u1  and  u2 + v2 = v2 + u2

Hence,
u + v = v + u

proving the commutativity of vector addition.

3. Identity Element of Addition

There exists a vector 0 ∈V such that v + 0 = v for all v ∈V.
Proof: Let 0 = (0, 0) be the zero vector in R2. Then for any v = (v1, v2) ∈V ,

v + 0 = (v1 + 0, v2 + 0) = (v1, v2) = v

This proves that 0 is the additive identity.

4. Inverse Elements of Addition

For every v ∈V, there exists a vector −v ∈V such that v + (−v) = 0.

Proof: Let v = (v1, v2) and define −v = (−v1, −v2). Then,

v + (−v) = (v1 + (−v1), v2 + (−v2)) = (0, 0) = 0

Thus, −v is the additive inverse of v.

5.  Distributivity of Scalar Multiplication with respect to
Vector Addition

a(u + v) = au + av

Proof: Let u = (u1, u2), v = (v1, v2), and a ∈F. Then,

u + v = (u1 + v1, u2 + v2)

a(u + v) = a(u1 + v1, u2 + v2) = (a(u1 + v1), a(u2 + v2))

4

## Page 5

On the other hand,

au = (au1, au2),  av = (av1, av2)

au + av = (au1 + av1, au2 + av2)

By the distributive property in F, we have

a(u1 + v1) = au1 + av1  and  a(u2 + v2) = au2 + av2

Therefore,
a(u + v) = au + av

proving the distributive property with respect to vector addition.

6.  Distributivity of Scalar Multiplication with respect to
Field Addition

(a + b)v = av + bv

Proof: Let v = (v1, v2) and a, b ∈F. Then,

(a + b)v = ((a + b)v1, (a + b)v2)

On the other hand,

av = (av1, av2),  bv = (bv1, bv2)

av + bv = (av1 + bv1, av2 + bv2)

By the distributive property in F, we have

(a + b)v1 = av1 + bv1  and  (a + b)v2 = av2 + bv2

Thus,
(a + b)v = av + bv

proving the distributive property with respect to field addition.

7. Compatibility of Scalar Multiplication with Field Mul-
tiplication

a(bv) = (ab)v

Proof: Let v = (v1, v2) and a, b ∈F. Then,

bv = (bv1, bv2)

a(bv) = a(bv1, bv2) = (a(bv1), a(bv2))

On the other hand,
(ab)v = ((ab)v1, (ab)v2)

5

## Page 6

By the associativity of multiplication in F,

a(bv1) = (ab)v1  and  a(bv2) = (ab)v2

Thus,
a(bv) = (ab)v

proving the compatibility of scalar multiplication with field multiplication.

8. Identity Element of Scalar Multiplication

1v = v

Proof: Let v = (v1, v2). The identity element for multiplication in F  is 1.
Then,
1v = (1v1, 1v2) = (v1, v2) = v

Thus,
1v = v

proving that 1 is the multiplicative identity for scalar multiplication in V .

Example 1: The Set of All 2D Vectors

Set: R2 with standard addition and scalar multiplication.
Solution: The set R2 satisfies all vector space properties (closure, associa-
tivity, commutativity, identity, inverses, distributive properties, compatibility,
and identity for scalar multiplication). Therefore, R2 is a vector space.

Example 2: The Set of All 2x2 Matrices

Set: M2x2(R), the set of all 2 × 2 matrices with real entries.
Solution: The set M2x2(R) with matrix addition and scalar multiplication
satisfies all vector space properties. Therefore, M2x2(R) is a vector space.

Example 3: The Set of Positive Real Numbers

Set: R+ with standard addition and scalar multiplication.
Solution: For R+, the set is not closed under scalar multiplication when
the scalar is negative. For example, (−1) × 2 ∈R \ R+. Therefore, R+ is not a
vector space.

6

## Page 7

Example 4: The Set of All Polynomials of Degree
Less than or Equal to 2

Set: P2, the set of all polynomials of degree ≤2 with coefficients in R.
Solution: The set P2 is closed under polynomial addition and scalar mul-
tiplication.  It satisfies all vector space properties.  Therefore, P2 is a vector
space.

Example 5: The Set of All Solutions to a Homo-
geneous Linear Equation

Set: The set of all solutions to the homogeneous linear equation ax + by = 0.
Solution: The set of solutions forms a subspace of R2 (since it’s closed
under addition and scalar multiplication), satisfying all vector space properties.
Therefore, this set is a vector space.

Example 6: The Set of All Continuous Functions
on [0, 1]

Set: C[0, 1], the set of all continuous functions on the interval [0, 1] with stan-
dard function addition and scalar multiplication.

Examples of Sets That Are Not Vector Spaces

Example 1: The Set of Positive Real Numbers

Set: R+ with standard addition and scalar multiplication.
Issue: The set R+ is not closed under scalar multiplication when the scalar
is negative. For example, (−1) × 3 = −3, but −3 /∈R+.
Conclusion: R+ is not a vector space because it fails the closure property
under scalar multiplication.

Example 2: The Set of All 2D Vectors with a
Modified Addition

Set: R2 with a modified addition defined by u + v = (u1 + v1, u2 −v2).
Issue: This set does not satisfy the commutative property. For example, let
u = (1, 2) and v = (3, 4):

u + v = (1 + 3, 2 −4) = (4, −2)

v + u = (3 + 1, 4 −2) = (4, 2)

7

## Page 8

Since (4, −2)̸ = (4, 2), the commutative property fails.
Conclusion: This modified R2 is not a vector space because it fails the
commutative property of addition.

Example 3: The Set of Non-Negative Real Num-
bers

Set: R+0 = {x ∈R | x ≥0} with standard operations.
Issue: The set R+0 does not have an additive inverse for each element. For
example, the additive inverse of 2 is −2, but −2 /∈R+0 .
Conclusion: R+0  is not a vector space because it lacks an additive inverse
for each element.

Example 4: The Set of All Polynomials of Degree
Exactly 2

Set: P2∗ , the set of all polynomials of degree exactly 2.
Issue: This set is not closed under addition. For example, let p(x) = x2
and q(x) = −x2 + 1. Both are in P2∗ , but their sum:

p(x) + q(x) = x2 + (−x2 + 1) = 1

is a constant polynomial (degree 0), which is not in P2∗ .
Conclusion: P 2∗ is not a vector space because it is not closed under addition.

Linear Independence

Definition of Linear Independence

A set of vectors {v1, v2, . . . , vn} in a vector space V  is said to be linearly
independent if the only solution to the equation

c1v1 + c2v2 + · · · + cnvn = 0

is c1 = c2 = · · · = cn = 0. In other words, no vector in the set can be written as
a linear combination of the others.  If there exist non-zero scalars c1, c2, . . . , cn
such that the above equation holds, the vectors are said to be linearly dependent.
Linear independence is a crucial concept in understanding the structure of
vector spaces, as it determines whether a set of vectors can serve as a basis for
the space.

8

## Page 9

Examples of Linear Independence
Example 1: Linearly Independent Vectors in R2
1             0
Consider the vectors v1 =     and v2 =      in R2. We want to check if
0             1
these vectors are linearly independent. Assume that

c1v1 + c2v2 = 0.

This implies
1       0      0
c1   + c2   =         .
0       1      0

This gives the system of equations:

c1 = 0,   c2 = 0.

Since the only solution is c1 = 0 and c2 = 0, the vectors are linearly independent.
Example 2: Linearly Dependent Vectors in R2
1            2
Consider the vectors v1 =     and v2 =      in R2. We check if they are
2            4
linearly independent by assuming:

c1v1 + c2v2 = 0.

This leads to:
1       2      0
c1   + c2   =         .
2       4      0

This gives the system of equations:

c1 + 2c2 = 0,   2c1 + 4c2 = 0.

Solving this, we find c1 = −2c2.  If c2̸ = 0, then c1̸ = 0, indicating that there
are non-zero solutions. Therefore, v1 and v2 are linearly dependent.

Examples to Solve
Problem 1: Determine Linear Independence in R3
 1    1       1
Given the vectors v1 =  1   v2 =  2   and v3 =  3   determine if they               ,    ,      ,
1         3             6
are linearly independent.
Solution:
Assume that:
c1v1 + c2v2 + c3v3 = 0.

This leads to the system of equations:

c1 + c2 + c3 = 0,

9

## Page 10

c1 + 2c2 + 3c3 = 0,
c1 + 3c2 + 6c3 = 0.
Solving this system, we find c1 = c2 = c3 = 0. Therefore, the vectors are linearly
independent.
Problem 2: Check for Linear Dependence in R3
 2     4       1 
Consider the vectors u1 =  −1   u2 =  −2   and u3 =  0   Determine                 ,     ,      .
4           8              2
if they are linearly dependent.
Solution:
Assume that:
d1u1 + d2u2 + d3u3 = 0.
This gives the system of equations:

2d1 + 4d2 + d3 = 0,

−d1 −2d2 + 0 · · · = 0,
4d1 + 8d2 + 2d3 = 0.
By inspection or row reduction, it’s clear that there are non-zero solutions for
d1, d2, d3. Therefore, the vectors are linearly dependent.

Definition of Basis

A basis for a vector space V  is a set of vectors {v1, v2, . . . , vn} in V  that
satisfies two conditions:
    The vectors are linearly independent.
    The vectors span the vector space V .

In other words, any vector in the space can be written as a linear combination
of the basis vectors, and no vector in the basis can be expressed as a linear
combination of the others.

R2Example 1: Basis of

Consider the vector space R2, which consists of all 2-dimensional vectors. A
standard basis for R2 is:
1           0
e1 =         ,   e2 =
0           1

These vectors are linearly independent and span the entire space R2. Any vector
v ∈R2 can be written as:
x1
v = x1e1 + x2e2 =
x2

where x1 and x2 are real numbers.

10

## Page 11

R3Example 2: Basis of

Consider the vector space R3. A standard basis for R3 is:

1     0    0
e1 =  0     e2 =  1     e3 =  0              ,     ,     
0           0           1

These vectors are linearly independent and span the entire space R3. Any vector
v ∈R3 can be written as:

 x1 
v = x1e1 + x2e2 + x3e3 =  x2                          
x3

where x1, x2, and x3 are real numbers.

R3Example 3: Finding a Basis in a Subspace of

Let V be the subspace of R3 defined by the plane x + y + z = 0. We need to
find a basis for V .
Consider the vectors:

 1       0 
v1 =                                     −1,  v2 =  1 
0          −1

These vectors lie on the plane x + y + z = 0. We can check if they are linearly
independent:
   c1    0 
c1v1 + c2v2 =                                                 −c1 + c2 = 0 
−c2        0

This gives the system of equations:

c1 = 0,  −c1 + c2 = 0,  −c2 = 0

The only solution is c1 = 0 and c2 = 0, which means that v1 and v2 are linearly
independent.
Thus, {v1, v2} is a basis for the subspace V . The dimension of V  is 2.

R3Numerical Problem 1: Finding a Basis in

1     4     7 
Given the vectors a =  2  b =  5   and c =  8   determine if they form            ,    ,      ,
3         6             9
a basis for R3.

11

## Page 12

First, we check if these vectors are linearly independent by setting up the
equation:
 0
c1a + c2b + c3c =  0                        
0

This leads to the system of equations:

c1 + 4c2 + 7c3 = 0

2c1 + 5c2 + 8c3 = 0

3c1 + 6c2 + 9c3 = 0

This system is homogeneous. The augmented matrix is:

1  4  7    |  0 
2  5  8    |  0
       
3  6  9    |  0

We can perform row operations to reduce this to row echelon form:

 1   4    7     |  0
0  −3  −6    |  0
         
0   0    0     |  0

This reveals that there is a free variable (the third column corresponds to a free
variable), which implies that the vectors are linearly dependent. Hence, they
do not form a basis for R3.

Subspace and Span

Definition of Subspace

A subspace W of a vector space V  is a subset of V that is itself a vector space
under the operations of vector addition and scalar multiplication defined on V .
For W to be a subspace of V , it must satisfy three conditions:

1. The zero vector of V  is in W.

2. W is closed under vector addition:  if u, v ∈W, then u + v ∈W.

3. W is closed under scalar multiplication:  if v ∈W and c ∈R (or C), then
cv ∈W.

12

## Page 13

Example 1: Subspace of R3

a
Consider the set W of all vectors in R3 of the form   b   where a and b are                            ,
0
real numbers. To check if W  is a subspace of R3, we need to verify the three
conditions:

0 
1. Zero vector: The zero vector  0     clearly in W.                    is
0

 a1      a2 
2. Closed under addition: Let u =   b1      v =   b2     any two                       and    be
0              0
vectors in W. Then their sum is:

 a1  a2   a1 + a2 
u + v =   b1        b2        b1 + b2                 +  =     
0       0         0

Since a1 + a2 and b1 + b2 are real numbers, u + v ∈W.

a
3. Closed under scalar multiplication: Let c be a scalar and u =                                                                           b ∈                                    
0
W. Then:
a  ca
cu = c
                                         b =  cb 
0       0

Since ca and cb are real numbers, cu ∈W.

Thus, W is a subspace of R3.

Example 2: Subspace of Polynomials

Let P2 be the vector space of all polynomials of degree at most 2. Consider the
set W of all polynomials p(x) ∈P2 such that p(1) = 0. We will check if W is a
subspace of P2:

1. Zero polynomial: The zero polynomial p(x) = 0 satisfies p(1) = 0, so it
is in W.

2. Closed under addition: Let p(x) and q(x) be polynomials in W, so
p(1) = 0 and q(1) = 0. Then:

(p(x) + q(x))(1) = p(1) + q(1) = 0 + 0 = 0

Therefore, p(x) + q(x) ∈W.

13

## Page 14

3. Closed under scalar multiplication: Let c be a scalar and p(x) ∈W.
Then:
(cp(x))(1) = c · p(1) = c · 0 = 0

So cp(x) ∈W.

Thus, W is a subspace of P2.

Span of a Set of Vectors

Given a set of vectors {v1, v2, . . . , vn} in a vector space V , the span of these
vectors is the set of all possible linear combinations of the vectors. The span is
denoted by span{v1, v2, . . . , vn} and is defined as:

span{v1, v2, . . . , vn} = {c1v1 + c2v2 + · · · + cnvn | c1, c2, . . . , cn ∈R}

Example 3: Span in R2

1             3
Consider the vectors v1 =     and v2 =      in R2. The span of {v1, v2} is
2             4
the set of all vectors of the form:

1       3       c1 + 3c2
c1v1 + c2v2 = c1   + c2   =
2       4      2c1 + 4c2

where c1 and c2 are real numbers. This span forms a subspace of R2.

Example 4: Span in R3

 1      0
Consider the vectors v1 =                                      0and v2 =  1in R3. The span of {v1, v2} is
0             0
the set of all vectors of the form:

1    0  c1 
c1v1 + c2v2 = c1  0     c2  1       c2                   +  =  
0        0       0

This span represents the xy-plane in R3, which is a subspace of R3.

14
