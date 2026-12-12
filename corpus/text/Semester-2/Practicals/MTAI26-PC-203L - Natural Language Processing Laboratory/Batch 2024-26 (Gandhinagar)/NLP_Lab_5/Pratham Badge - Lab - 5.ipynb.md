---
id: "8bfbda1dc6ca"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › Pratham Badge - Lab - 5"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Gandhinagar)/NLP_Lab_5/Pratham Badge - Lab - 5.ipynb"
file_name: "Pratham Badge - Lab - 5.ipynb"
file_type: "ipynb"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_5/Pratham%20Badge%20-%20Lab%20-%205.ipynb"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_5/Pratham%20Badge%20-%20Lab%20-%205.ipynb"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_5/Pratham%20Badge%20-%20Lab%20-%205.ipynb"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 1227
extraction: "ipynb"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › Pratham Badge - Lab - 5

```python
import nltk
from nltk import CFG, ChartParser

grammar = CFG.fromstring("""
S -> NP VP
NP -> Det N | N
VP -> V NP | V
Det -> 'the' | 'a'
N -> 'dog' | 'cat' | 'park' | 'man' | 'woman' | 'ball'
V -> 'chased' | 'saw' | 'barked' | 'kicked' | 'found' | 'held'
""")

parser = ChartParser(grammar)
sentence = "The dog chased a cat"
words = nltk.word_tokenize(sentence.lower())

for tree in parser.parse(words):
print(tree)
tree.pretty_print()
break
else:
print("Sentence does not conform to the grammar.")
```

```python
from nltk import PCFG, ViterbiParser

grammar = PCFG.fromstring("""
S -> NP VP [1.0]
NP -> Det N [0.5] | N [0.5]
VP -> V NP [0.7] | V [0.3]
Det -> 'the' [0.6] | 'a' [0.4]
N -> 'dog' [0.3] | 'cat' [0.3] | 'park' [0.2] | 'man' [0.1] | 'woman' [0.1]
V -> 'chased' [0.4] | 'saw' [0.3] | 'barked' [0.3]
""")

parser = ViterbiParser(grammar)
sentence = "The dog chased a cat"
words = nltk.word_tokenize(sentence.lower())

for tree in parser.parse(words):
tree.pretty_print()

```

1. For the Given Text file Implement CFG and PCFG based Parsing for grammer checking and calculate percentage of correctness in text file.

2. For the same text and for some other examples explore gramformer's grammer correction
