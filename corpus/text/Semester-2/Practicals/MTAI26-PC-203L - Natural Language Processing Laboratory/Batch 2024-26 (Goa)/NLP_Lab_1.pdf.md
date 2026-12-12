---
id: "74e02426226d"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_1"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Goa)/NLP_Lab_1.pdf"
file_name: "NLP_Lab_1.pdf"
file_type: "pdf"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 13
chars: 4750
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_1

## Page 1

Familiar with nltk package
Lab-1

09-02-2024                                                            Introduction to NLP                                                          1

## Page 2

Topics to be covered…..
• Tokenizing text into sentences

• Tokenizing sentences into words

• Tokenizing sentences using regular expressions

• Filtering stop words in a tokenized sentence

• Stemming words

• Lemmatizing words

• Parts of Speech Tagging

• Named Entity Recognition

09-02-2024                                                            Introduction to NLP                                                          2

## Page 3

NLTK Package

• NLTK  is the Natural Language Toolkit, a comprehensive Python library for
natural language processing and text analytics.

• Tokenization is a method of breaking up a piece of text into many pieces, and is
an essential first step for recipes.

• WordNet is a dictionary designed for programmatic access by natural language
processing systems.

• NLTK includes a WordNet corpus reader.

 09-02-2024                                                            Introduction to NLP                                                          3

## Page 4

Installing nltk

• pip install nltk

09-02-2024                                                            Introduction to NLP                                                          4

## Page 5

Sentence Tokenizer

from nltk.tokenize import sent_tokenize
para = "Hello World. It's good to see you. Thanks for buying this book.“
Print(sent_tokenize(para) )

o/p
['Hello World.', "It's good to see you.", 'Thanks for buying this book.']

09-02-2024                                                            Introduction to NLP                                                          5

## Page 6

Word Tokenizer

from nltk.tokenize import word_tokenize
para = "Hello World. It's good to see you. Thanks for buying this book.“
Print(word_tokenize(para) )

o/p
['Hello', 'World', '.', 'It', "'s", 'good', 'to', 'see', 'you', '.', 'Thanks', 'for',
'buying', 'this', 'book', '.']

09-02-2024                                                            Introduction to NLP                                                          6

## Page 7

09-02-2024                                                            Introduction to NLP                                                          7

## Page 8

Stop words

from nltk.corpus import stopwords

print(stopwords.words("english"))

 09-02-2024                                                            Introduction to NLP                                                          8

## Page 9

Conversion (Upper case to lower case)

import re
text = "Natural language processing is an exciting area. Huge budget
have been allocated for this."
text = re.sub(r"[^a-zA-Z0-9]", " ", text.lower())
words = text.split()
print(words)

09-02-2024                                                            Introduction to NLP                                                          9

## Page 10

Stemming

from nltk.stem.porter import PorterStemmer
# Reduce words to their stems
words = "Natural language processing is an exciting area. Huge budget
have been allocated for this."

stemmed = [PorterStemmer().stem(w) for w in words]
print(stemmed)

09-02-2024                                                            Introduction to NLP                                                         10

## Page 11

Lemmetization

from nltk.stem.wordnet import WordNetLemmatizer
# Reduce words to their root form
words = "Natural language processing is an exciting area. Huge budget have been allocated for this."

lemmed = [WordNetLemmatizer().lemmatize(w) for w in words]
print(lemmed)

09-02-2024                                                            Introduction to NLP                                                         11

## Page 12

POS Taggingimport nltk
from nltk.corpus import stopwords
nltk.download('punkt')
nltk.download('averaged_perceptron_tagger')
from nltk.tokenize import word_tokenize, sent_tokenize
stop_words = set(stopwords.words('english'))
txt = "Natural language processing is an exciting area. Huge budget have been allocated for this."
tokenized = sent_tokenize(txt)
for i in tokenized:
 # Word tokenizers is used to find the words and punctuation in a string
 wordsList = nltk.word_tokenize(i)
 # removing stop words from wordList
 wordsList = [w for w in wordsList if not w in stop_words]
 # Using a Tagger. Which is part-of-speech tagger or POS-tagger.
 tagged = nltk.pos_tag(wordsList)
 print(tagged)

09-02-2024                                                            Introduction to NLP                                                         12

## Page 13

Thank You

09-02-2024                                                            Introduction to NLP                                                         13
