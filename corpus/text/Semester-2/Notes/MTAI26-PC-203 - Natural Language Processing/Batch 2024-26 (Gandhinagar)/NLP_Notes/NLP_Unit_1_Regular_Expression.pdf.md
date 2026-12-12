---
id: "7ba20afe95a2"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_1_Regular_Expression"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Gandhinagar)/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
file_name: "NLP_Unit_1_Regular_Expression.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 20
chars: 5475
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_1_Regular_Expression

## Page 1

Regular
Expressions

## Page 2

What is Regular Expression

A Regular Expression (RegEx) is a sequence of characters that defines a
search pattern. For example,

^a……s$

The above code defines a RegEx pattern. The pattern is: any eight
letter string starting with a and ending with s.

## Page 3

Python has a module named re to work with regular expression. Here’s an example:

import re

pattern = ‘^a…s$’
test_string = ‘abyss’
Result = re.match(pattern, test_string)

if result:
print(“Search successful.”)
else:
print(“Search unsuccessful”)

Here, we used re.match function to grab pattern within the test_string.
The method returns a match object if the search is successful. If not, it
returns No

## Page 4

Specify Pattern Using RegEx:
To specify regular expressions, metacharacters are used. In the above example, ^ and meta
characters.

Meta characters:
Metacharacters are characters that are interpreted specially by a RegEx engine.
Here's a list of metacharacters:  []. ^ $ *

[] – Square brackets:
Square brackets specify a set of characters you wish to match.

## Page 5

Above, [abc] will match if the string you are trying to match contains any
of the a, b or c.

You can also specify a range of chara ters using – inside square brackets.
o [a-e] is the same as [abcde]. c
o [1-4] is the same as [1234].
o [0-39] is the same as [01239].

You can complement (invert) the character set by using caret ^ symbol at
the start of a square-bracket.         r
o [^abc] means any character except a or b or c.
o [^0-9] means any non-digit character.

## Page 6

– Period:
 period matches any single character (except newline ’\n’).

## Page 7

^ – Caret:
The caret symbol ^ is used to check if a string starts with a certain character.

## Page 8

$ – Dollar:
The dollar symbol $ is used to check if a string ends  with a certain character.

## Page 9

+ – Plus:
The plus symbol + matches one or  more occurrences of the pattern left to it.

## Page 10

Python RegEx

Python has a module named re to work with regular expressions. To use it,
we need to import the module.

import re

The module defines several functions and constants to work with RegEx.

## Page 11

re.findall()

The re.findall() method returns a list of strings containing all matches

Example:

#program to extract numbers from a string

string = 'hello 12 hi 89. Howdy 34'
pattern = '\d+’ #[0-9]+
result = re.findall(pattern, string)
print(result)

If the pattern is no found, re.findall() returns an empty list.

## Page 12

re.split()

The re.split method splits the string where there is a match and returns a list
of strings where the splits have occurred.

Example:

import re

string = 'Twelve:12 Eighty nine:89'
pattern = '\d+'
result = re.split(pattern, string)
print(result)

If the pattern is no found, re.split() returns a list containing an empty string.

## Page 13

re.sub()

The syntax of re.sub() is:

re.sub(pattern, replace, string)

Example:

#program to remove all white spaces

import re
string = ‘abc 12\ de 23 \n f4   6’

#matches all whitespace characters
pattern = ‘\s+’ #’

#empty string
replace = ‘’
e
new_string = re.sub(pattern, replace, string)
n
If the pattern is no found, re.sub() retur  s the original string.

## Page 14

re.sub()

The re.subn() is similar to re.sub() expect it returns a tuple of 2 items
containing the new string and the number of substitutions made.

Example:

 #program to remove all whitespac s
 import re
#multiline string
string = ‘abc 12\ de 23 \n f45 6’

 # matches all whitespace characters
pattern = ‘\s+’

 #empty string
replace = ‘ ’
 new_string = re.subn(pattern, replace, string)
print(new_string)

 #Output: ( ‘abc12de23f456’, 4 )

## Page 15

re.search()

The re.search() method takes two arguments: a pattern and a string. The
method looks for the first location wher e the RegEx pattern produces a match
with the string. If the search is successful, re.search()  returns a match object;
if not, it returns None.

match = re.search(pattern, str)

abababababa

## Page 16

Example:

import re
String = “Python is fun”

 #check if ‘Python’ is at the beginning
 match = re.search(‘\APython’, string)

if match:
print(“pattern found inside the string”)
else:
print(“pattern not found”)

 #Output : pattern found inside the string

Here, match contains a match object.

## Page 17

Math Object

You can get methods and attributes of a match object using dir() function.
Some of the commonly used methods and attributes of match objects are:

 Import re
 String = ‘ 39801 356, 2102 1111 ’

 #Three digit number followed by space followed by two digit number
 Pattern = ‘ (\d{3}) (\d{2}) (\d{5}) ’

 #match variable contains a Match object.
 Match = re.search(pattern, string)

If match:
print(match.group())
 Else:
print(“ pattern not found ”)
 # Output: 801 35

## Page 18

Here, match variable contains a match object.
our pattern (\d{3}) (\d{2}) has two subgroups (\d{3}) and (\d{2}). You can
get th art of the string of these parenthesized subgroups. Here's how:

 >>> match.group(1)
‘801’

 >>> match.group(2)
‘35’

 >>> match.group(3)
(‘801’, ‘35’)

 >>> match.group()
(‘801’, ‘35’)

## Page 19

match.start(), match.end() and match.span()

The start() function returns the index of the matched substring. Similarly,
end() returns the end index of the matched substring.

>>> match.start()
2
>>>match.end()
8

The span() function returns a tuple containing start and end index of the
matched part.

>>> match.span()
(2, 8)

## Page 20

match.re and match.string

The re attribute of a matched object ret urns a regular expression object.
Similarly, string attribute returns the passed string.

 >>> match.re
Re.compile(‘ (\\d{3}) (\\d{2}) ’

 >>> match.string
‘ 39801 356, 2102 1111 ’
