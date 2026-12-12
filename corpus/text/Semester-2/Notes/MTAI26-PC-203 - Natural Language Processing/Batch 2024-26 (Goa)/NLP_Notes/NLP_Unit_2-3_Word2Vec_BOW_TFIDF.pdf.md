---
id: "c17a94aa67e7"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_2-3_Word2Vec_BOW_TFIDF"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_2-3_Word2Vec_BOW_TFIDF.pdf"
file_name: "NLP_Unit_2-3_Word2Vec_BOW_TFIDF.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2-3_Word2Vec_BOW_TFIDF.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2-3_Word2Vec_BOW_TFIDF.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2-3_Word2Vec_BOW_TFIDF.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 18
chars: 9322
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_2-3_Word2Vec_BOW_TFIDF

## Page 1

How NLP does this task???

Answer is Text Vectorization or Word Embedding

• Text vectorization is a process to convert each text document into a
 numeric vector.
• One hot encoding
• Word embeding

24-02-2024                                            Word Embeding in NLP                                                         1

## Page 2

Why do we need Word Embeddings?

• As we know that many Machine Learning algorithms and almost all Deep
Learning Architectures are not capable of processing strings or plain text in
their raw form.

• In a broad sense, they require numerical numbers as inputs to perform any
sort of task, such as classification, regression, clustering, etc.

• Also, from the huge amount of data that is present in the text format, it is
imperative to extract some knowledge out of  it and build any useful
applications.

24-02-2024                                            Word Embeding in NLP                                                         2

## Page 3

Text Vectorization & Transformation
Text vectorization is two types.

• Frequency-based or Statistical based Word Embedding
• Prediction based Word Embedding

Methods used for text vectorization

• Binary Term Frequency.
• Bag of Words (BoW) Term Frequency.
• TF-IDF
• Word2Vec
• Glove embedding

24-02-2024                                            Word Embeding in NLP                                                         3

## Page 4

One-Hot Encoding (OHE)

Sentence: I am teaching NLP in Python
Disadvantages of One-hot Encoding
A word in this sentence may be “NLP”, “Python”,
“teaching”, etc.                                                        1. One of the disadvantages of One-hot
Since a dictionary is defined as the list of all unique                                              encoding is that the Size of the vector
words present in the sentence.                                                               is equal to the count of unique words in
the vocabulary.
So, a dictionary may look like –
Dictionary: [‘I’, ’am’, ’teaching’,’ NLP’,’ in’,                                                        2. One-hot encoding does not capture
’Python’]                                                    the  relationships  between  different
Therefore, the vector representation in this format                                               words. Therefore,  it does not convey
according to the above dictionary is                                                 information about the context.

Vector for NLP: [0,0,0,1,0,0]
Vector for Python: [0,0,0,0,0,1]

24-02-2024                                            Word Embeding in NLP                                                         4

## Page 5

Count Vectorizer
• It creates a document term matrix, which is a set of dummy variables that indicates
if a particular word appears in the document.

• Count vectorizer will  fit and learn the word vocabulary and try to create a
document term matrix in which the individual cells denote the frequency of that
 word in a particular document, which is also known as term frequency, and the
columns are dedicated to each word in the corpus.

• Matrix Formulation
✓Consider a Corpus C containing D documents {d1,d2…..dD} from which we
extract N unique tokens.
✓Now, the dictionary consists of these N tokens, and the size of the Count Vector
matrix M formed is given by D X N.
✓Each row in the matrix M describes the frequency of tokens present in the
document D(i).

24-02-2024                                            Word Embeding in NLP                                                         5

## Page 6

Count Vectorizer
Document-1: He is a smart boy. She is also smart.
Document-2: Chirag is a smart person.
The dictionary created contains the list of unique tokens(words) present in the
corpus
Unique Words: [‘He’, ’She’, ’smart’, ’boy’, ’Chirag’, ’person’]
Here, D=2, N=6
So, the count matrix M of size 2 X 6 will be represented as –

He      She     smart   boy      Chirag   person

D1      1       1       2       1       0       0

D2      0       0       1       0       1       1

 Vector for ‘smart’ is [2,1],
 Vector for ‘Chirag’ is [0, 1], and so on.

24-02-2024                                            Word Embeding in NLP                                                         6

## Page 7

Bag-of-Words (BoW)

• This vectorization technique converts the text content to numerical
feature vectors.

• Bag of Words takes a document from a corpus and converts it into a
 numeric vector by mapping each document word to a feature vector
for the machine learning model.

• It follows two steps
✓Tokenization
✓Vectors Creation

24-02-2024                                            Word Embeding in NLP                                                         7

## Page 8

Bag-of-Words (BoW)

• Tokenization
It is the process of dividing each sentence into words or smaller parts, which are
known as tokens. After the completion of tokenization, we will extract all the unique
words from the corpus. Here corpus represents the tokens we get from all the
documents and used for the bag of words creation.

• Create vectors for each Sentence
Here the vector size for a particular document is equal to the number of unique
words present in the corpus. For each document, we will fill each entry of a vector
with the corresponding word frequency in a particular document.

24-02-2024                                            Word Embeding in NLP                                                         8

## Page 9

Bag-of-Words (BoW)

This burger is very tasty and affordable   Corpus this burger is very tasty and affordable.
This burger is not tasty and is affordable        this burger is not tasty and is affordable.
This burger is very very delicious                 this burger is very very delicious.

Tokenization
[[1,1,0,1,0,1,1,1,1],
Unique words: [“and”, “affordable.”,              [1,1,0,2,2,2,2,2,0],
“delicious.”, “is”, “not”, “burger”,              [0,0,1,1,0,1,0,1,2]]
“tasty”, “this”, “very”]

and   affordable    delicious   is        not       burger    tasty       this       very

D1       1     1           0        1        0        1        1        1        1

D2       1     1           0        2        1        1        1        1        0

D3       0     0           1        1        0        1        0        1        2
24-02-2024                                            Word Embeding in NLP                                                         9

## Page 10

• corpus = [ 'the quick brown fox jumped over the brown dog.’,
'the quick brown fox.’,
'the brown brown dog.’,
'the fox ate the dog.' ]

[0, 2, 1, 1, 1, 1, 0, 2],
[0, 1, 0, 1, 0, 0, 1, 1],
[0, 2, 1, 0, 0, 0, 0, 1],
[1, 0, 1, 1, 0, 0, 0, 2]

24-02-2024                                            Word Embeding in NLP                                                       10

## Page 11

Bag-of-Words (BoW)

Disadvantages

• This method doesn’t preserve the word order.

• It does not allow to draw of useful inferences for downstream NLP
tasks.

24-02-2024                                            Word Embeding in NLP                                                       11

## Page 12

TF-IDF Vectorization

• As we discussed in the above techniques that the BOW method is simple and works well,
but the problem with that  is that  it treats  all words equally. As a result,  it cannot
distinguish very common words or rare words. So, to solve this problem, TF-IDF comes
into the picture!

• Term frequency-inverse document frequency ( TF-IDF) gives a measure that takes the
importance of a word into consideration depending on how frequently  it occurs in a
document and a corpus.

• Term frequency (TF) : the frequency of a word in a document
• Inverse document frequency (IDF) : It measures how common a particular word is across
all the documents in the corpus.

24-02-2024                                            Word Embeding in NLP                                                       12

## Page 13

𝑁𝑢𝑚𝑏𝑒𝑟𝑜𝑓𝑡𝑖𝑚𝑒𝑠𝑡𝑒𝑟𝑚𝑎𝑝𝑝𝑒𝑎𝑟𝑖𝑛𝑎𝑑𝑜𝑐𝑢𝑚𝑒𝑛𝑡
• TF(term)=
𝑡𝑜𝑡𝑎𝑙𝑛𝑢𝑚𝑏𝑒𝑟𝑜𝑓𝑖𝑡𝑒𝑚𝑠𝑖𝑛𝑡ℎ𝑒𝑑𝑜𝑐𝑢𝑚𝑒𝑛𝑡

𝑇𝑜𝑡𝑎𝑙𝑛𝑢𝑚𝑏𝑒𝑟𝑜𝑓𝑑𝑜𝑐𝑢𝑚𝑒𝑛𝑡
• IDF (term) = log
𝑁𝑢𝑚𝑏𝑒𝑟𝑜𝑓𝑑𝑜𝑐𝑢𝑚𝑒𝑛𝑡𝑤𝑖𝑡ℎ𝑡𝑒𝑟𝑚𝑖𝑛𝑖𝑡

• TFIDF (term) = TF(term) * IDF(term)

 24-02-2024                                            Word Embeding in NLP                                                       13

## Page 14

24-02-2024                                            Word Embeding in NLP                                                       14

## Page 15

24-02-2024                                            Word Embeding in NLP                                                       15

## Page 16

Words    Word        IDF          IDF
frequency
in all
documents
I           2             log(2/2)     0
Will       1             log(2/1)      0.69
Go        2             log(2/1)      0.69
To         2             log(2/2)     0
Mumbai   2             log(2/2)     0
Then      1             log(2/1)      0.69
Pune      1             log(2/1)      0.69
Yesterda  1             log(2/2)     0
y
Went      1             log(2/1)      0.69

24-02-2024                                            Word Embeding in NLP                                                       16

## Page 17

24-02-2024                                            Word Embeding in NLP                                                       17

## Page 18

Thank You

24-02-2024                                            Word Embeding in NLP                                                       18
