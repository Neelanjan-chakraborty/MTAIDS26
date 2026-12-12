---
id: "870c6da6ded2"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › NLP_Lab_1_Code"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Gandhinagar)/NLP_Lab_1/NLP_Lab_1_Code.pdf"
file_name: "NLP_Lab_1_Code.pdf"
file_type: "pdf"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_1/NLP_Lab_1_Code.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_1/NLP_Lab_1_Code.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_1/NLP_Lab_1_Code.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 10
chars: 11519
extraction: "pdf-text+ocr"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › NLP_Lab_1_Code

## Page 1

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

1 #%% md

2 # Basic

3

4 > Take file name as input.

5 >

6 > Combine text of all the files.

7 >

8 > Open the file, read its content, and store it in
one variable.

9 >

10 > Find out the number of lines.

11 >

12 > Find out the number of words.

13 >

14 > What is the total number of consumers for Branch1?

15 >

16 > What are the beverages available on Branch10,

17
18

19
20

21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37

Branch8, and Branch1?
>

> How many times was the Icy Cappuccino ordered in

Branch 5?
>

> What are the total number of people who ordered the

MILD COFFEE?
>

4%
# Take file name as input

import os

from sympy.integrals.intpoly import distance_to_side

file_1 = 'Bev_BranchA.txt'
file_2 = 'Bev_BranchB.txt'
file_3 = 'Bev_BranchC.txt'
# file_1= input("Enter the name of the first file: ")

# file_2= input("Enter the name of the first file: ")
# file_3= input("Enter the name of the first file: ")

Page 1 of 10

## Page 2

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

38 files=[file_1, file_2, file_3]

39 files

40 #%%

41 # Combine text of all the files.

42

43 file_4 = 'Bev_Branch_All.txt'

44

45 with open(file_4, 'w') as out_file:

46 for file in files:

47 if os.path.exists(file):

48 with open(file, 'r') as in_file:
49 out_file.write(in_file.read())
50 4%%

51 # Open the file, read its content, and store it in
one variable.

52

53 with open(file_4, 'r') as file:
54 file_content = file.read()
55

56 print(file_content)

57

58 #%%

59 # Find out the number of lines.
60

61 files.append(file_4)
62 print(files)

63

64 for file in files:

65 with open(file,'r') as simple_file:

66 lines = simple_file.readlines()

67 print(f"There are {lLen(lines)} in the file {
file}.")

68

69 #%%

70 # Find out the number of words.
71 import re

72

73 for file in files:

74 if os.path.exists(file):

75 with open(file, 'r') as simple_file:
76 global words

Page 2 of 10

## Page 3

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

77
78
79
80

81
82
83
84
85
86
87
88
89

90
91
92

93
94
95
96
97
98
99

100
101
102
103
104
105

106
107
108
109
110

111

words = simple_file.read().strip()

words = re.split(r'[,\s+]',words)

#print (words)

print(f'Number of words in {file}: {len(
words)}')
#%%
# What is the total number of consumers for Branchi?

count = 0
for i in words:
if i == "Branchi1":
count+=1
print(f"The total number of consumers for Branch1
are {count}.")

#%%
# What are the beverages available on Branch10,
Branch8, and Branch1?

beverages = []

if os.path.exists(file_4):
with open (file_4,"r") as simple_file:
for i in simple_file.readlines():
if "Branchi0" in i or "Branch8" in i or
"Branchi" in i:
beverages.append(i.split(",")[0])

# sort and remove repeated beverages
beverages = sorted(set (beverages) )

print(f"The beverages available on Branch10, Branch8
, and Branchi1 are:")
for i in range((len(beverages))):

print(f"{i+1}. {beverages[i]}")

#O%
# How many times was the Icy Cappuccino ordered in
Branch 5?

Page 3 of 10

## Page 4

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

112
113
114
115
116
117

118
119
120

121
122

123
124
125
126
127
128
129
130
131

132
133
134
135
136
137
138
139
140
141
142
143
144
145
146
147
148

count = 0

if os.path.exists(file_4):
with open(file_4,'r') as simple_file:
for i in simple_file.readlines():
if "ICY_cappuccino" in i and "Branch5"
in i:
count+=1

print(f"The Icy Cappuccino was ordered {count} times
in Branch 5.")

#%%

# What are the total number of people who ordered
the MILD COFFEE?

count = 0
if os.path.exists(file_4):

with open(file_4,"r") as simple_file:

for i in simple_file.readlines():
if "Mild_Coffee" in i:
count+=1

print(f"The total number of people who ordered the
MILD COFFEE are {count}")
#%% md
# Advance Task
Find out the top 10 most frequent words.
Create a visualization of word frequencies.
What is the most consumed beverage per branch?
What is the most consumed beverage overall?

How many times was USpecial Lite ordered overall?

GUI to upload file.

VV VV VV VV VV VV OV

Find the most important word.

Page 4 of 10

## Page 5

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

149 #%%

150 # Find out the top 10 most frequent words.
151

152 from nltk.tokenize import word_tokenize
153 from collections import Counter

154

155 if os.path.exists(file_4):

156 with open(file_4,'r') as simple_file:

157 t_words = simple_file.read().strip()

158 t_words = word_tokenize(t_words)

159 t_words = [word for word in t_words if word
=o" "]

160

161 # Count the frequency of each word

162 word_freq = Counter(t_words)

163 top_10 = word_freq.most_common(10)

164

165 print("Top 10 most frequent words:")

166 for word, count in top_10:

167 print(f"{word}: {count}")

168

169

170

171 4%%

172 # Create a visualization of word frequencies.
173 import matplotlib.pyplot as plt

174 import numpy as np

175

176 if os.path.exists(file_4):

177 with open(file_4,'r') as simple_file:

178 t_words = simple_file.read().strip()

179 t_words = word_tokenize(t_words)

180 t_words = [word for word in t_words if word
=o" "]

181

182 # Count the frequency of each word

183 word_freq = Counter(t_words)

184 top_10 = word_freq.most_common(10)

185

186 # Plot the top 10 words

187 plt.figure(figsize=(10,5))

Page 5 of 10

## Page 6

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

188

189
190
191
192
193
194
195
196
197
198
199
200
201
202
203
204
205
206
207
208
209
210
211
212
213
214
215
216
217
218
219
220
221
222
223

224

225

plt.bar([word for word, count in top_10], [
count for word, count in top_10], color='skyblue',)

plt.xticks(rotation=90, fontsize=12)

X = np.arange(len(top_10) )

y = [count for word, count in top_10]

# Line plot for the top 10 words
plt.plot(x, y, color='red')

plt.xLabel ("Words")

plt.ylabel("Frequency")
plt.title("Top 10 most frequent words")
plt.show()
#H%
# What is the most consumed beverage per branch?
branch = []
beverage = []
Branchi = []
Branch2 = []
Branch3 = []
Branch4 = []
Branchs = []
Branché = []
Branch7 = []
Branchs = []
Branch9 = []
# Check if the file exists

if os.path.exists(file_4):
with open(file_4, "r") as simple_file:
for words in simple_file.readlines():
words = words.strip() # Remove leading/
trailing whitespaces
beverage_name, branch_name = words.split

c",")

Page 6 of 10

## Page 7

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

226
227
228
229

230
231
232
233
234
235
236
237
238
239
240
241
242
243
244
245
246
247
248
249
250

251

252

253

254

255

256

257

branch. append(branch_name)
beverage. append(beverage_name)
# Distribute beverages into the respective
branches
for i in range(len(branch)):
if branch[i] == "Branchi":
Branch1.append(beverage[i])
elif branch[i] == "Branch2":
Branch2.append(beverage[i])
elif branch[i] == "Branch3":
Branch3.append(beverage[i])
elif branch[i] == "Branch4":
Branch4.append(beverage[i])
elif branch[i] == "Branch5":
Branch5.append(beverage[i]l)
elif branch[i] == "Branché":
Branché.append(beverage[i])
elif branch[i] == "Branch7":
Branch7.append(beverage[i])
elif branch[i] == "Branch8":
Branch8.append(beverage[i]l)
elif branch[i] == "Branch9":
Branch9.append(beverage[i])
# Print frequency counts for each branch to
debug
# print("Branch1 frequencies:", Counter(Branch1
))
# print("Branch2 frequencies:", Counter(Branch2
))
# print("Branch3 frequencies:", Counter(Branch3
))
# print("Branch4 frequencies:", Counter(Branch4
))
# print("Branch5 frequencies:", Counter(Branch5
))
# print("Branché frequencies:", Counter(Branché
))
# print("Branch7 frequencies:", Counter(Branch7
))

Page 7 of 10

## Page 8

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

258

259

260
261
262
263
264

265
266
267
268

269
270
271
272
273
274
275
276
277
278
279
280
281
282
283
284

285
286

# print("Branch8 frequencies:", Counter(Branch8

))

# print("Branch9 frequencies:", Counter(Branch9

))

# Function to get the most common beverage
def most_common_beverage(branch_lList) :

if branch_list:

return Counter(branch_List) .most_common(

1)[0] [8]

return None

# Print the most common beverage
print(f"The most common beverage
most_common_beverage(Branch1) }")
print(f"The most common beverage
most_common_beverage(Branch2) }")
print(f"The most common beverage
most_common_beverage(Branch3)}")
print(f"The most common beverage
most_common_beverage(Branch4) }")
print(f"The most common beverage
most_common_beverage(Branch5) }")
print(f"The most common beverage
most_common_beverage(Branché) }")
print(f"The most common beverage
most_common_beverage(Branch7) }")
print(f"The most common beverage
most_common_beverage(Branch8) }")
print(f"The most common beverage
most_common_beverage(Branch9) }")

#%%

for each branch

in

in

in

in

in

in

in

in

in

Branch1

Branch2

Branch3

Branch4

Branch5

Branché

Branch7

Branch8

Branch9

#What is the most consumed beverage overall?

from collections import Counter
import os

if os.path.exists(file_4):

with open (file_4,"r") as simple_file:
beverages = simple_file.read().strip()

is {
is {
is {
is {
is {
is {
is {
is {

is {

Page 8 of 10

## Page 9

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

287
288

289

290
291
292
293

294

295
296
297
298
299
300
301
302
303

304
305
306
307
308

309
310
311
312
313
314
315
316
317
318
319
320
321

beverages = word_tokenize(beverages)

beverages = [word for word in beverages if
word != ","]

beverages = [i for i in beverages if "Branch
"not in i]

# Count the frequency of each beverage
beverage_freq = Counter(beverages)
most_common_beverage = beverage_freq.
most_common(1) [0] [0]
print(f"The most common beverage overall is
{most_common_beverage}")
#4%
# How many times was Special Lite ordered overall?

count = 0
if os.path.exists(file_4):
with open(file_4,"r") as simple_file:
beverages = simple_file.read().strip(Q)

beverages = word_tokenize (beverages)
beverages = [word for word in beverages if
word != ","]

for i in range(len(beverages) -1):
if beverages[i] == "Special_Lite":
count+=1
print(f"The Special_Lite was ordered {count}
times overall.")
#H%
#GUI to upload file.

import tkinter as tk
from tkinter import filedialog

def upload_file():
file_path = filedialog.askopenfilename()
print(f"File uploaded: {file_path}")

root = tk.Tk()
root.title("File Upload")
root. geometry ("400x200")

Page 9 of 10

## Page 10

File - C:\Users\ROG\PycharmProjects\NLP\NLP_Lab_1\NLP_Lab_1.ipynb

322
323

324
325
326
327
328
329
330
331
332
333
334
335
336
337
338
339
340
341
342

343
344
345
346
347

348
349
350
351
352
353
354
355

356

upload_button = tk.Button(root, text="Upload File",
command=upload_file)
upLoad_button. pack()

root .mainloop()
#%%
# Find the most important word.

from nltk.corpus import stopwords

from nltk.tokenize import word_tokenize
from collections import Counter

import os

# Initialize set of stopwords
stop_words = set(stopwords.words("english") )

# Initialize dictionary to store words
word_freq = {}

# Check if the file exists
file_4 = 'Bev_Branch_All.txt' # Replace with the
actual file
if os.path.exists(file_4):
with open(file_4, "r") as simple_file:
text = simple_file.read().stripQ
words = word_tokenize(text)
words = [word for word in beverages if word

I= mo

# Count the frequency of each word
word_freq = Counter(words)

# Find the most important word

most_important_word = word_freq.most_common(
1) [0] [0]

print(f"The most important word is \"{
most_important_word}\".")

Page 10 of 10
