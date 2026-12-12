---
id: "d72bdaeb67d9"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › NLP_Lab_1_Solution"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Gandhinagar)/NLP_Lab_2/NLP_Lab_1_Solution.ipynb"
file_name: "NLP_Lab_1_Solution.ipynb"
file_type: "ipynb"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_2/NLP_Lab_1_Solution.ipynb"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_2/NLP_Lab_1_Solution.ipynb"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_2/NLP_Lab_1_Solution.ipynb"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 2814
extraction: "ipynb"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › NLP_Lab_1_Solution

```python
def analyze_files(file_names):
# Combine text from all files
combined_text = ""
for file_name in file_names:
with open(file_name, 'r') as file:
combined_text += file.read()

# Count the number of lines
total_lines = combined_text.count('\n')

# Count the number of words
total_words = len(combined_text.split())

branch1_consumers = 0
branch_beverages = {'Branch10': set(), 'Branch8': set(), 'Branch1': set()}
icy_cappuccino_branch5 = 0
mild_coffee_consumers = 0

for line in combined_text.splitlines():
parts = line.strip().split(", ")

for part in parts:
word = part.split(",")
if len(word) == 2:
beverage = word[0].strip()
branch = word[1].strip()

# Beverages available in Branch10, Branch8, and Branch1
if branch in branch_beverages:
branch_beverages[branch].add(beverage)

# Count orders for 'Icy Cappuccino' in Branch5
if branch == 'Branch5' and beverage.lower() == 'icy_cappuccino' :
icy_cappuccino_branch5 += 1  # Assuming each line is one order

# Count consumers for 'MILD_COFFEE'
if beverage.upper() == 'MILD_COFFEE':
mild_coffee_consumers += 1

if branch == 'Branch1':
branch1_consumers += 1

print("Analysis Results:")
print(f"Number of lines: {total_lines}")
print(f"Number of words: {total_words}")
print(f"Total consumers for Branch1: {branch1_consumers} ")
print("Beverages available:")

for branch, beverages in branch_beverages.items():
print(branch)
print(beverages)

print(f"'Icy Cappuccino' orders in Branch5: {icy_cappuccino_branch5}")
print(f"Total consumers for 'MILD COFFEE': {mild_coffee_consumers}")

file_names = ["Bev_BranchA.txt","Bev_BranchB.txt","Bev_BranchC.txt"]
analyze_files(file_names)

```

Output:
```
Analysis Results:
Number of lines: 600
Number of words: 600
Total consumers for Branch1: 20
Beverages available:
Branch10
set()
Branch8
{'MED_MOCHA', 'Triple_Lite', 'Cold_LATTE', 'Mild_cappuccino', 'Special_Espresso', 'Mild_Coffee', 'Triple_Espresso', 'Special_Lite', 'Special_MOCHA', 'Double_Espresso', 'Double_cappuccino', 'LARGE_cappuccino', 'MED_Coffee', 'MED_LATTE', 'Special_cappuccino', 'Double_LATTE', 'Double_Coffee', 'MED_Espresso', 'MED_cappuccino', 'Cold_cappuccino', 'SMALL_MOCHA', 'SMALL_Espresso', 'LARGE_Espresso', 'Triple_Coffee', 'LARGE_MOCHA', 'ICY_Coffee', 'ICY_cappuccino', 'LARGE_Coffee', 'SMALL_LATTE', 'Double_MOCHA', 'Cold_Coffee', 'ICY_Lite', 'Triple_cappuccino', 'Cold_Lite', 'Special_LATTE', 'Mild_Espresso', 'SMALL_Lite'}
Branch1
{'MED_MOCHA', 'Triple_MOCHA', 'Cold_LATTE', 'Special_Espresso', 'Triple_LATTE', 'Double_Espresso', 'LARGE_cappuccino', 'Mild_LATTE', 'MED_LATTE', 'Special_cappuccino', 'Mild_Lite', 'SMALL_MOCHA', 'SMALL_Espresso', 'LARGE_Espresso', 'ICY_Espresso', 'SMALL_LATTE', 'Double_MOCHA', 'Cold_Lite', 'ICY_MOCHA', 'Special_Coffee'}
'Icy Cappuccino' orders in Branch5: 3
Total consumers for 'MILD COFFEE': 9

```
