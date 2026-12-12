---
id: "62109c4a2be8"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_2_Output"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Goa)/NLP_Lab_2/NLP_Lab_2_Output.pdf"
file_name: "NLP_Lab_2_Output.pdf"
file_type: "pdf"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_2/NLP_Lab_2_Output.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_2/NLP_Lab_2_Output.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_2/NLP_Lab_2_Output.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 1024
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_2_Output

4/15/25, 1:33 AM                                                NLP_Lab_2 - Colab

import re

def tokenize_and_detect_sentences(text):
# Handle abbreviations
text = re.sub(r"([A-Z]\.)+", lambda m: m.group(0).replace(".", ""), text)

# Split text into potential sentences
sentences = re.split(r'(?<!\w\.\w.)(?<![A-Z][A-Z])(?<=\.|\?|\!)', text)

# Tokenize words in each sentence
tokenized_sentences = []
for sentence in sentences:
words = re.findall(r'\w+|[^\s\w]', sentence)
tokenized_sentences.append(words)

return tokenized_sentences

# Example usage
text = "Explore the universe today! What's beyond our galaxy? The U.S.A. and Canada are in North America."
tokenized_sentences = tokenize_and_detect_sentences(text)

for sentence in tokenized_sentences:
print(" ".join(sentence))

Explore the universe today !
What ' s beyond our galaxy ?
The USA and Canada are in North America .

https://colab.research.google.com/drive/1fL0td0zAhgke3-lPkl3AyX-pQYtnMeGQ#scrollTo=9NkQU77Y4uw4&printMode=true                          1/1
