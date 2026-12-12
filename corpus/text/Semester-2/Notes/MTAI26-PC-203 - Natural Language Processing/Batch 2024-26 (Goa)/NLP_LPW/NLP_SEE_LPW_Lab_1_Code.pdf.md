---
id: "c939fc7aa384"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_SEE_LPW_Lab_1_Code"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_LPW/NLP_SEE_LPW_Lab_1_Code.pdf"
file_name: "NLP_SEE_LPW_Lab_1_Code.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_LPW/NLP_SEE_LPW_Lab_1_Code.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_LPW/NLP_SEE_LPW_Lab_1_Code.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_LPW/NLP_SEE_LPW_Lab_1_Code.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 1355
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_SEE_LPW_Lab_1_Code

Lab 1: Analysis of Tokenization and N-grams in Natural
keyboard_arrow_down
Language Processing\

 import nltk
 nltk.download('punkt')

 from nltk.tokenize import word_tokenize
 from nltk.util import ngrams
 from nltk.probability import FreqDist

 # Sample document
 document = "Natural language processing (NLP) is a subfield of artificial intelligence (AI)

 # Tokenization
 tokens = word_tokenize(document.lower())

 # Total number of tokens
 total_tokens = len(tokens)

 # Number of unique tokens
 unique_tokens = set(tokens)
 num_unique_tokens = len(unique_tokens)

 # Token frequency distribution
 token_freq = FreqDist(tokens)

 # Generate N-grams
 n = 2  # Change to desired n-gram size
 n_grams = list(ngrams(tokens, n))

 # N-gram frequency distribution
 n_gram_freq = FreqDist(n_grams)

 # Report
 print("Total number of tokens:", total_tokens)
 print("Number of unique tokens:", num_unique_tokens)

 print("\nToken frequency distribution:")
 for token, freq in token_freq.items():
print(f"{token}: {freq}")

 print("\nTop 5 Tokens:")
 for token, freq in token_freq.most_common(5):
print(f"{token}: {freq}")

 print("\nN-gram frequency distribution:")
 for n_gram, freq in n_gram_freq.items():
print(f"{' '.join(n_gram)}: {freq}")

 print("\nTop 5 Bi-grams:")
 for n_gram, freq in n_gram_freq.most_common(5):
print(f"{' '.join(n_gram)}: {freq}")
