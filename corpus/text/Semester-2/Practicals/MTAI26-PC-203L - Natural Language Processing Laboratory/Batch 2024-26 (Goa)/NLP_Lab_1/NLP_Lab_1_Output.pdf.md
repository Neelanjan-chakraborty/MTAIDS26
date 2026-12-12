---
id: "8fc2119918de"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_1_Output"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Goa)/NLP_Lab_1/NLP_Lab_1_Output.pdf"
file_name: "NLP_Lab_1_Output.pdf"
file_type: "pdf"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1/NLP_Lab_1_Output.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1/NLP_Lab_1_Output.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Goa%29/NLP_Lab_1/NLP_Lab_1_Output.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 1704
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Goa › NLP_Lab_1_Output

4/15/25, 1:24 AM                                                                                                                                                                                   NLP_Lab_1.ipynb - Colab

import re

def clean_text(text):

# Remove URLs
text = re.sub(r'http\S+|www\.\S+', '', text)

# Remove email addresses
text = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', '', text)

# Remove special characters (except spaces)
text = re.sub(r'[^A-Za-z0-9\s]', '', text)

# Normalize whitespace
text = re.sub(r'\s+', ' ', text).strip()

return text

# Example Usage
sample_text = """
Hello! You can reach out to us, contact@mysite.com for any inquiries.
Check our website: https://www.mysite.com/products or follow us on social media at http://facebook.com/mysite!
Limited-time offers are available for $19.99 only. Don't miss out - register at www.mysite.com/signup now!
For partnership queries, email us partners@business.com)
"""

cleaned_text = clean_text(sample_text)
print("Cleaned Text:")
print(cleaned_text)

Cleaned Text:
Hello You can reach out to us for any inquiries Check our website or follow us on social media at Limitedtime offers are available for 1999 only Dont miss out register at now For partnership queries email us

https://colab.research.google.com/drive/1uM7uYV_SWajPe1VeOXDMOgGl7TDmbcQ-#scrollTo=vkN7_g6P2_zo&printMode=true                                                                                                                                                                                                                                                                                                                           1/1
