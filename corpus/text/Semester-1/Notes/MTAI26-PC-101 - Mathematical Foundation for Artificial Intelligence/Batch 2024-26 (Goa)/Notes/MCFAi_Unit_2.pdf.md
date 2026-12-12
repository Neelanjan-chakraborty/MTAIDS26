---
id: "a271a6e70ec0"
title: "Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › Batch 2024-26 Goa › MCFAi_Unit_2"
source_path: "Semester-1/Notes/MTAI26-PC-101 - Mathematical Foundation for Artificial Intelligence/Batch 2024-26 (Goa)/Notes/MCFAi_Unit_2.pdf"
file_name: "MCFAi_Unit_2.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-101"
subject_name: "Mathematical Foundation for Artificial Intelligence"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_2.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_2.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-101%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence/Batch%202024-26%20%28Goa%29/Notes/MCFAi_Unit_2.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-101/"
pages: 7
chars: 11841
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Notes › Batch 2024-26 Goa › MCFAi_Unit_2

## Page 1

UNIT 2:Matrices and Related Concepts

1  Orthogonal Matrices

1.1  Definition
A matrix Q ∈Rn×n is called orthogonal if its transpose is equal to its inverse:

QT Q = QQT = I

where I is the identity matrix. The rows (or columns) of an orthogonal matrix
are orthonormal vectors, meaning that they are:
     Orthogonal: The dot product of any two distinct rows (or columns) is
zero.

    Normal: The dot product of a row (or column) with itself is 1, implying
that the length of the vector is 1.

1.2  Key Properties
      Preservation of Length and Angles: If x is a vector, the multiplication by
an orthogonal matrix preserves the Euclidean norm:

∥Qx∥= ∥x∥

This property is essential for geometric transformations like rotations and
reflections in Rn.

      Inverse is the Transpose: The inverse of an orthogonal matrix is simply
its transpose:
Q−1 = QT

This simplifies many calculations in linear algebra and numerical algo-
rithms.

     Determinant: The determinant of an orthogonal matrix is either +1 or −1.
If the determinant is +1, the transformation represented by the matrix is a
pure rotation. If the determinant is −1, the transformation is a reflection.

      Eigenvalues: The eigenvalues of an orthogonal matrix lie on the unit circle
in the complex plane.  If Q is real, the eigenvalues are either +1, −1, or
complex numbers of magnitude 1.

1

## Page 2

1.3  Mathematical Examples

1.3.1  Example 1: 2x2 Rotation Matrix

Consider the 2D rotation matrix:

cos θ  −sin θ
Q =
sin θ   cos θ

To verify that it is orthogonal, calculate the transpose:

cos θ    sin θ
QT =
−sin θ  cos θ

Now, check if QT Q = I:

cos θ    sin θ   cos θ  −sin θ     1  0
QT Q =                   =     = I
−sin θ  cos θ   sin θ   cos θ      0  1

Thus, the matrix is orthogonal. This matrix represents a rotation by θ degrees
in 2D.

1.3.2  Example 2: 3D Rotation Matrix

Consider the 3D rotation matrix about the z-axis:

cos θ  −sin θ  0
Q =  sin θ   cos θ   0
           
0      0    1

The transpose is:
 cos θ    sin θ  0
QT =  −sin θ  cos θ  0
           
0      0    1

Now, verify if QT Q = I:

 cos θ    sin θ  0 cos θ  −sin θ  0
QT Q =  −sin θ  cos θ  0    sin θ   cos θ   0     I                                   =
0      0    1     0      0    1

Thus, this is an orthogonal matrix, representing a rotation in 3D space.

1.3.3  Example 3: Verifying a 2x2 Orthogonal Matrix

Consider the matrix:
" √1   √1 #
2                                                  2                 Q =                             √1                    −1√
2     2

First, calculate the transpose:

" √1  −1√ #
2                                                   2                     QT =                         √1                             √1
2      2

2

## Page 3

Now check if QT Q = I:

#                   " √1                            # " √1                               √1                 −1√                                                 1  0                                2                                       2                                               2                                                     2            QT Q =                             =
√1   √1   −1√  √1                                                 0  1
2      2         2     2

Since QT Q = I, the matrix is orthogonal.

1.3.4  Example 4: Permutation Matrix

A permutation matrix is another example of an orthogonal matrix. Consider
the matrix:
0  1
P =
1  0

This matrix swaps the two components of a vector. The transpose of P is:

P T = P

Multiplying P by its transpose:

T      0  1  0  1     1  0              P P =         =     = I
1  0  1  0     0  1

Thus, P is an orthogonal matrix.

1.4  Usage in Machine Learning and AI

Orthogonal matrices play a crucial role in various areas of machine learning
(ML) and artificial intelligence (AI). Below are some key applications:

1.4.1  Principal Component Analysis (PCA)

In PCA, we seek an orthogonal transformation to reduce the dimensionality
of the data while preserving as much variance as possible. The transformation
matrix in PCA consists of the eigenvectors of the covariance matrix, which form
an orthogonal matrix. These eigenvectors allow us to project the data into a
new orthogonal basis where the dimensions are uncorrelated.

1.4.2  Singular Value Decomposition (SVD)

SVD is used in many machine learning algorithms, such as collaborative filter-
ing, natural language processing, and dimensionality reduction. The SVD of a
matrix A is given by:
A = UΣV T

where U and V are orthogonal matrices, and Σ is a diagonal matrix containing
the singular values. The orthogonality of U and V ensures that the transforma-
tion preserves geometric properties like distances and angles between vectors.

3

## Page 4

1.4.3 QR Decomposition

QR decomposition is a factorization of a matrix A into an orthogonal matrix Q
and an upper triangular matrix R:

A = QR

This decomposition is widely used in numerical algorithms, such as solving linear
systems, least squares regression, and eigenvalue problems.  The orthogonal
matrix Q preserves numerical stability, which is crucial in machine learning
algorithms involving large datasets.

1.4.4  Gradient Descent Optimization

In some advanced optimization methods, such as orthogonal gradient descent
or stochastic gradient descent (SGD) on Riemannian manifolds, orthogonal ma-
trices are used to maintain orthonormality constraints during the optimization
process.  This can be important in training neural networks with orthogonal
weight matrices, as they help prevent issues like vanishing and exploding gradi-
ents.

1.4.5  Orthogonal Initialization in Neural Networks

In deep learning, initializing weights with orthogonal matrices has been shown
to improve convergence during training. Orthogonal initialization ensures that
the weight matrix does not amplify or diminish the input signals too much as
they propagate through the layers, which helps in preserving the stability of the
gradients.

2  Gram-Schmidt Process

The Gram-Schmidt process is a method for converting a set of linearly indepen-
dent vectors into an orthonormal set.

2.1  Process

Given a set of linearly independent vectors v1, v2, . . . , vn, the Gram-Schmidt
process generates an orthonormal set q1, q2, . . . , qn as follows:
1. Set q1 = ∥v1∥.v1
v n
u
|v| = u            X v2i                t
i=1

2. For each k = 2, . . . , n:

k−1
qk = vk − X projqi(vk)
i=1

4

## Page 5

where the projection projqi(vk) is given by:

qTi vk
projqi(vk) =      qi
qTi qi

3. Normalize each qk after subtracting the projections.

2.2  Example

1        1
Consider two vectors v1 =  1      v2 =  0                   and     .
0            1

1. Step 1: Normalize v1:

1 
v1     1
q1 = ∥v1∥= √ 2 1                                             0

2. Step 2: Orthogonalize v2 against q1:

qT1 v2    √12(1 + 0) 1 1    1 1                            √                                                  1                               q1 =               projq1(v2) =                                                                                    1                             = 2 1                                               2                         qT1 q1                                                  0                                                          0

Subtract the projection from v2:

1    1   12 
1= −12                 q2 = v2 −projq1(v2) = 0 −12 
1       0      1

3. Step 3: Normalize q2:

 √1 
6                                 q2                         −1√                           q2 =                                                       6                         ∥q2∥=  √2   
6

Thus, q1 and q2 form an orthonormal set.

3  Gram-Schmidt Process

Given a set of linearly independent vectors v1, v2, . . . , vn, the Gram-Schmidt
process transforms them into an orthogonal set of vectors u1, u2, . . . , un and
then into an orthonormal set by normalizing them.

5

## Page 6

3.1  Problem Setup
Consider the following set of vectors in R3:

1       1
v1 =  1     v2 =  0                       ,      
0           1

We want to use the Gram-Schmidt process to construct an orthonormal basis
from these vectors.

3.2  Step 1: First Orthogonal Vector

The first orthogonal vector u1 is simply v1, as it will form the first basis vector:

1
u1 = v1 =  1                             
0

3.3  Step 2: Second Orthogonal Vector

To obtain u2, we subtract the projection of v2 onto u1 from v2:

u2 = v2 −proju1(v2)

The projection of v2 onto u1 is given by:

v2 · u1
proju1(v2) =       u1                                   u1 · u1

First, compute the dot products:

1  1 
v2 · u1 =                                       0 · 1 = (1 · 1) + (0 · 1) + (1 · 0) = 1
1    0

1 1
u1 · u1 =  1    1     (1 · 1) + (1 · 1) + (0 · 0) = 2                 ·  =
0    0

Now, the projection is:

1   1 
1                     21
proju1(v2) =                                      1=  2                                    2 
0     0

Now, subtract the projection from v2 to get u2:

1    1   1 −12    21                                                                             21
u2 =                                         0 −  2 = 0 −12 = −12 
1     0      1 −0      1

6

## Page 7

3.4  Step 3: Normalization of Vectors

To form an orthonormal basis, we need to normalize u1 and u2.
First, normalize u1:
√
∥u1∥= p12 + 12 + 02 =  2

1   √12                               1
1    √1                                   ˆu1 = √                                                     2                                2  =                                   0      0

Next, normalize u2:

s      2           2
1                + −1  + 12 = r 1 + 1 + 1 = r 3         ∥u2∥=
2        2            4   4         2

1                                    √                                   1                                                  1                                                                                            √                                                                                                                                                                  6                                   2                                                  2                       1                                    2                                     √                             −1                    √                     −1                              −1                        ˆu2 =                                                               6                                    2                                                   2                                    √                                    =                                                    =                              3           q                                    3                                                                                                                                                                                                              2                                    √                            1                                        1                              2
3

3.5  Final Orthonormal Basis

Thus, the orthonormal basis for the subspace spanned by v1 and v2 is:

 √12        √16 
1                                 √                          −1                      √                                ˆu1 =                                                        6                                √                                                         2 ,   ˆu2 =                                                                                                                            2                                √                             0
3

7
