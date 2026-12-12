---
id: "e8b4cc6301a9"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Language_Model"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_1_Language_Model.pdf"
file_name: "NLP_Unit_1_Language_Model.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Language_Model.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Language_Model.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Language_Model.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 15
chars: 7236
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Language_Model

## Page 1

Language Model in NLP

09-02-2024                                           LM in NLP                                                              1

## Page 2

What is language model in NLP?

• It is a model which knows our language.

• A model of the probability of a sequence of words.

• It estimates the relative likelihood of different phases and are useful in many NLP
applications.

• The goal of probabilistic language model is to calculate the probability of a
sentence of sequence of words.
P(w)=P(w1, w2, w3, w4, …, wn)
• It can be used to find the probability of the next word in the sentence.
P(ws)=P(ws|w1, w2, w3, w4, …, ws-1)

09-02-2024                                           LM in NLP                                                              2

## Page 3

Language Model

I am the king of the …………..world

Input           Predicted Word

I am the king of the world       of

Input                Predicted Word

Example: keyboard of Mobile phone

09-02-2024                                           LM in NLP                                                              3

## Page 4

Advantages of LM

✓It can predict what words are likely to come next in a text.
Ex: Suggest completions for an email o text message.

✓Capable to compute more probable alterations to a text

Ex: Suggest spelling or Grammar corrections

✓With a pair of models, we can compute the most probable translation of sentences.

✓With some example questions/answer pairs as training data, we can compute the
most likely answer to a question.

09-02-2024                                           LM in NLP                                                              4

## Page 5

Corpus

• corpus is a collection of texts, on which we can perform various
natural language processing (NLP) functions.

• In simplest terms, a corpus is a folder of text files on your computer,
 and corpus readers process all these text files at once, though each
file can be called on individually.

## Page 6

Feature, Document and Corpus
Feature
Every unique word in the corpus is considered as a feature.

Document
A document is a single text data point (a text file, book, blog, article, webpage).

Tokenization
It is the process of breaking text into pieces (called tokens).

Corpus
It a collection of all the documents present in our dataset.

Example :
Dog hates a cat. It loves to go out and play. Cat loves to play with a ball.

Corpus = “Dog hates a cat. It loves to go out and play. Cat loves to play with a ball.”
Documents = [ 1. dog hates a cat.
2. it loves to go out and play.
3. cat loves to play with a ball. ]

Features= [‘and’, ‘ball’, ‘cat’, ‘dog’, ‘go’, ‘hates’, ‘it’, ‘loves’, ‘out’, ‘play’, ‘to’, ‘with’]

## Page 7

Types of Language Model

• The bag-of-words model
• N-gram word models
• Other n-gram models
• Smoothing n-gram models
• Word representations
• Parts-of-speech (POS ) tagging
• Grammar based Language modelling
• Statistical language modelling

09-02-2024                                           LM in NLP                                                              7

## Page 8

N-gram Language Modelling (Probabilistic Model)

• n-gram : sequence of n words                 Example: I am the king
• 1-gram (Unigram)(having no history word)
[I] [am] [the] [king]
• 2-gram (Bigram) (having one history word)
• 3-gram(Trigram) (having three history word)                                                              [I am] [am the] [the king]
• N-gram (having n-1 history word)
[I am the] [am the king]

09-02-2024                                           LM in NLP                                                              8

## Page 9

N-gram Language Modelling (Probabilistic Model)

𝑐𝑜𝑢𝑛𝑡(𝑤)
• Unigram Probability   P(w) =
𝑁

𝑃(𝐴∩𝐵)
• Bayes Rule       P(A|B)=
𝑃(𝐵)

𝑐𝑜𝑢𝑛𝑡(𝑤𝑖−1,𝑤𝑖)• Bigram Probability            =                          P(wi|wi-1)                                       𝑐𝑜𝑢𝑛𝑡(𝑤𝑖−1)

𝑐𝑜𝑢𝑛𝑡(𝑤𝑖−2,𝑤𝑖−1,𝑤𝑖)• Trigram Probability             =                         P(wi|wi-2,wi-1)                                        𝑐𝑜𝑢𝑛𝑡(𝑤𝑖−2𝑤𝑖−1)

09-02-2024                                           LM in NLP                                                              9

## Page 10

N-gram Language Modelling (Probabilistic Model)
Example : For Unigram
• Corpus                                                                       P(the)=0.6
The girl bought a chocolate                                  P(girl)=0.3
P(bought)=0.2
P(a)=0.2The boy ate the chocolate
P(chocolate)=0.2
The girl bought a toy                                       P(boy)=0.1
The girl played with the toy                               P(ate)=0.1                                                                        P(toy)=0.2
P(played)=0.1
P(with)=0.1
• Vocabulary/Feature
{the, girl, bought, a, chocolate, boy, ate, toy, played, with}
N=No of features = 10

09-02-2024                                           LM in NLP                                                             10

## Page 11

N-gram Language Modelling (Probabilistic
Model)
the = 0
• Input : The                                                                                                 girl = 0.5                                                                                  bought=0
• Output: The girl                                                        a=0chocolate =0.166
boy=0.166                𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑔𝑖𝑟𝑙)  3
ate=0.166• P(girl|the) =            =  = 0. 5
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒)    6                                       toy=0
played=0               𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑏𝑜𝑦)  1
with=0• P(boy|the)=            =                 𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒)   6=0.166
• Probabilities for our vocabulary for input: The ………….

09-02-2024                                           LM in NLP                                                             11

## Page 12

N-gram Language Modelling (Probabilistic Model)

 • Input : The girl
 • Output: The girl bought
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑔𝑖𝑟𝑙,𝑏𝑜𝑢𝑔ℎ𝑡)  2
 • P(bought|the,girl) =                 =  = 0.67
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒𝑔𝑖𝑟𝑙)      3
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑔𝑖𝑟𝑙,𝑝𝑙𝑎𝑦𝑒𝑑) 1
 • P(played|the ,girl) =                 =                              𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑔𝑖𝑟𝑙)    3=0.33
 • Probabilities for our vocabulary for input: The girl ………….
The = 0
Girl = 0
Bought=o.67
A=0
Chocolate =0
Boy=0
Ate=0
Toy=0
Played=0.33
09-02-2024           With=0                       LM in NLP                                                             12

## Page 13

N-gram Language Modelling (Probabilistic Model)

 • Input : The boy
 • Output: The boy ate
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒,𝑏𝑜𝑦,𝑎𝑡𝑒)  1
 • P(ate|the,boy) =              =  = 1
𝑐𝑜𝑢𝑛𝑡(𝑡ℎ𝑒𝑏𝑜𝑦)    1
 • Probabilities for our vocabulary for input: The boy ………….

the = 0
girl = 0
bought=0
a=0
chocolate =0
boy=0
ate=1
toy=0
played=0
with=0

09-02-2024                                           LM in NLP                                                             13

## Page 14

N-gram Language Modelling (Probabilistic Model)

 Disadvantages of N-Grams

1. It has too many features.

2. Due  to  too many  features,  the  feature  set becomes  too  dense  and  is
computationally expensive.

3. Choose the optimal value of N is not that easy task.

09-02-2024                                           LM in NLP                                                             14

## Page 15

THANK YOU

09-02-2024                                           LM in NLP                                                             15
