---
id: "424e481fe9f3"
title: "Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Practicals › Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition,_multiplication,_and_dot_products_"
source_path: "Semester-1/Practicals/MTAI26-PC-101L - Mathematical Foundation for Artificial Intelligence Laboratory/Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition,_multiplication,_and_dot_products_.ipynb"
file_name: "Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition,_multiplication,_and_dot_products_.ipynb"
file_type: "ipynb"
semester: 1
section: "practicals"
subject_code: "MTAI26-PC-101"
subject_name: "Mathematical Foundation for Artificial Intelligence"
category: "Program Core"
lab: true
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Practicals/MTAI26-PC-101L%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence%20Laboratory/Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition%2C_multiplication%2C_and_dot_products_.ipynb"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Practicals/MTAI26-PC-101L%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence%20Laboratory/Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition%2C_multiplication%2C_and_dot_products_.ipynb"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Practicals/MTAI26-PC-101L%20-%20Mathematical%20Foundation%20for%20Artificial%20Intelligence%20Laboratory/Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition%2C_multiplication%2C_and_dot_products_.ipynb"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-101/"
pages: 1
chars: 3310
extraction: "ipynb"
---

# Semester 1 › MTAI26-PC-101 Mathematical Foundation for Artificial Intelligence › Practicals › Manipulate_basic_vectors_and_matrices_using_NumPy_to_understand_core_operations_like_addition,_multiplication,_and_dot_products_

```python
import numpy as np
```

```python
print("numpy Version" , np.__version__)
```

Output:
```
numpy Version 2.4.6

```

```python
v=np.array([2,4,6,8,9])
```

```python
print("Numpy Array",v)
```

Output:
```
Numpy Array [2 4 6 8 9]

```

```python
print("Dimension",v.ndim)
```

Output:
```
Dimension 1

```

```python
print("Shape",v.shape)
```

Output:
```
Shape (5,)

```

```python
print("Number of Elemnts",v.size)
```

Output:
```
Number of Elemnts 5

```

```python
print("Data Type",v.dtype)
```

Output:
```
Data Type int64

```

Create a Vector and Do Vector Calculations

```python
a=np.array([10,11,12])
b=np.array([1,2,3])
```

```python
print("Vector Addition",a+b)
print("Vector Subtraction",a-b)
print("Vector Multiplication",a*b)
print("Vector Division",a/b)
print("Vector Dot Product",a**b)
```

Output:
```
Vector Addition [11 13 15]
Vector Subtraction [9 9 9]
Vector Multiplication [10 22 36]
Vector Division [10.   5.5  4. ]
Vector Dot Product [  10  121 1728]

```

Create Matrices

```python
A=np.array([[1,2,3],[2,3,4],[4,5,6]])
```

```python
print("Matrices \n",A)
```

Output:
```
Matrices
 [[1 2 3]
 [2 3 4]
 [4 5 6]]

```

```python
print("Dimension", A.ndim)
```

Output:
```
Dimension 2

```

```python
print("Shape",A.shape)
```

Output:
```
Shape (3, 3)

```

```python
print("Number of Elements",A.size)
```

Output:
```
Number of Elements 9

```

# Matrix Construction

```python
print("Zeros: \n",np.zeros((2,3)))
```

Output:
```
Zeros:
 [[0. 0. 0.]
 [0. 0. 0.]]

```

```python
print("Ones: \n",np.ones((2,3)))
```

Output:
```
Ones:
 [[1. 1. 1.]
 [1. 1. 1.]]

```

```python
print("Identity: \n",np.eye(3))
```

Output:
```
Identity:
 [[1. 0. 0.]
 [0. 1. 0.]
 [0. 0. 1.]]

```

```python
print("Reshape: \n",np.arange(1,10).reshape(3,3))
```

Output:
```
Reshape:
 [[1 2 3]
 [4 5 6]
 [7 8 9]]

```

Create this matrix using np.array():
\[
B = \begin{bmatrix} 2 & 4 \\ 6 & 8 \\ 10 & 12 \end{bmatrix}
\]
Print its shape. How many rows and columns does it have?

```python
M=np.array([[2,4],[6,8],[10,12]])
```

```python
print(M)
```

Output:
```
[[ 2  4]
 [ 6  8]
 [10 12]]

```

```python
print("Elements Count:",M.size)
```

Output:
```
Elements Count: 6

```

```python
print("Shape :",M.shape)
print("Rows :",M.shape[0])
print("Columns :",M.shape[1])
```

Output:
```
Shape : (3, 2)
Rows : 3
Columns : 2

```

5. Access elements, rows, columns, and slices

```python
M = np.array([
[10, 20, 30],
[40, 50, 60],
[70, 80, 90]
])

print("Element at row 1, column 2:", M[0, 1])  # indices start at 0
print("First row:", M[0, :])
print("Second column:", M[:, 1])
print("Top-left 2x2 block:\n", M[:2, :2])
```

Output:
```
Element at row 1, column 2: 20
First row: [10 20 30]
Second column: [20 50 80]
Top-left 2x2 block:
 [[10 20]
 [40 50]]

```

Exercise 4 — Indexing challenge
Using M above:
1. Print 60.
2. Print the last row.
3. Print the first column.
4. Extract the bottom-right 2×2 block

```python
print("1.Element :",M[1,2])
```

Output:
```
1.Element : 60

```

```python
print("Last Row :",M[2,:])
```

Output:
```
Last Row : [70 80 90]

```

```python
print("First Column:", M[:,0])
```

Output:
```
First Column: [10 40 70]

```

```python
print("Bottom Right 2x2 Block : \n", M[1:,1:])
```

Output:
```
Bottom Right 2x2 Block :
 [[50 60]
 [80 90]]

```
