---
id: "e700929a025e"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_2_N_Gram_Model"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_2_N_Gram_Model.pdf"
file_name: "NLP_Unit_2_N_Gram_Model.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2_N_Gram_Model.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2_N_Gram_Model.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_2_N_Gram_Model.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 26
chars: 5827
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_2_N_Gram_Model

## Page 1

NGram Language Model
Log of Probabilities
Laplace Smoothing
Perplexity

19-02-2024                                                 N-Gram Model                                                            1

## Page 2

19-02-2024                                                 N-Gram Model                                                            2

## Page 3

19-02-2024                                                 N-Gram Model                                                            3

## Page 4

19-02-2024                                                 N-Gram Model                                                            4

## Page 5

19-02-2024                                                 N-Gram Model                                                            5

## Page 6

19-02-2024                                                 N-Gram Model                                                            6

## Page 7

19-02-2024                                                 N-Gram Model                                                            7

## Page 8

19-02-2024                                                 N-Gram Model                                                            8

## Page 9

19-02-2024                                                 N-Gram Model                                                            9

## Page 10

19-02-2024                                                 N-Gram Model                                                           10

## Page 11

19-02-2024                                                 N-Gram Model                                                           11

## Page 12

19-02-2024                                                 N-Gram Model                                                           12

## Page 13

19-02-2024                                                 N-Gram Model                                                           13

## Page 14

19-02-2024                                                 N-Gram Model                                                           14

## Page 15

19-02-2024                                                 N-Gram Model                                                           15

## Page 16

19-02-2024                                                 N-Gram Model                                                           16

## Page 17

Laplace Smoothing
Corpus                                     Word                    Frequency

<S>                    7
<S> I am Henry </S>                          </S>                    7

<S>I like college</S>                                              I                       6
am                     2<S>Do Henry like college</S>
Henry                  5<S>Henry I am</S>
like                     5
<S>Do I like Henry</S>
college                  3
<S>Do I like college</S>
Do                     4
<S>I do like Henry</S>

Features : <S>, </S>, I, am, Henry, like, college, Do
Total number of unique words : 8
But we exclude <S> as it is not used in bigram.
So, total unique word is 7.

Give19-02-2024the following bi-gram probabilitiesN-GramestimatedModel   by Laplace model.                     17

## Page 18

Add one Smoothing

19-02-2024                                                 N-Gram Model                                                           18

## Page 19

Word               Frequency

I                   4

am                 3                                        2
P(Sam|am) =  (Bigram Model)
3
do                 1

3
not                1                       P(Sam|am) =   (Bigram Model with add-one smoothing)
14
like                1

green              1

eggs               1

Sam                4

and19-02-2024             1                             N-Gram Model                                                           19

## Page 20

Language Model Evaluation

• LM is better if it is assigning a high probability to the real, frequently observed
and grammatical sentence over false, rarely observed and ungrammatical
sentences.
• Two different criteria for evaluation
✓Extrinsic
✓Intrinsic
• Extrinsic Evaluation
• It evaluates the language model when solving a specific task.
• Ex: Speech recognition accuracy, Machine translation accuracy, spelling
correction accuracy
• Compare 2 or more models and check which one is better.
• Disadvantages

19-02-2024                                                 N-Gram Model                                                           20   ✓Expensive and Time consuming

## Page 21

Language Model Evaluation

• Intrinsic Evaluation:
• The language model is best when it predicts an unseen test set.
• Definition of Perplexity
• It is the inverse probability of the test data which is normalized by the
 number of words.
• Lower the value of perplexity : Better model
• More value of perplexity : Confused for prediction

19-02-2024                                                 N-Gram Model                                                           21

## Page 22

Perplexity (Intrinsic Evaluation model)

• The language model is best when it predicts an unseen test set.

Definition of Perplexity:
• It is the inverse probability of the test data which is normalized by the number of words.

1
𝑁                  PP(w) = P(w1,w2,w3,w4,…,…,wN)

• Lower the value of perplexity : Better model
• More value of perplexity : Confused for prediction
19-02-2024                                                 N-Gram Model                                                           22

## Page 23

19-02-2024                                                 N-Gram Model                                                           23

## Page 24

19-02-2024                                                 N-Gram Model                                                           24

## Page 25

19-02-2024                                                 N-Gram Model                                                           25

## Page 26

THANK YOU

19-02-2024                                                 N-Gram Model                                                           26
