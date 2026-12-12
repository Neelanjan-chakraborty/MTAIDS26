---
id: "49a725a9d6cf"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Regular_Expression"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
file_name: "NLP_Unit_1_Regular_Expression.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Regular_Expression.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 19
chars: 6316
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Regular_Expression

## Page 1

Regular Expression

24-02-2024                                                          Regular expression                                                          1

## Page 2

Regular Expression

• A regular expression is a set of characters or pattern which is used to
find substring in given string.

• Example:
✓Extracting hashtags from a given string
✓Getting Email Id or phone number from a larger unstructured text
 content

24-02-2024                                                          Regular expression                                                          2

## Page 3

Basics of Regular Expression

• Bracket( [] )
• Dash ( – )
• Caret (^)
• Question Mark (?)
• Period ( . )

24-02-2024                                                          Regular expression                                                          3

## Page 4

Basics of Regular Expression

1.  Brackets ([]) :
• They are used to specify a disjunction of characters.
• For instance using brackets to put w/W allow us to return W or w.

• Example
✓/[Ww]oodchuck/ -> Woodchuck or woodchuck
✓/[abc]/ -> ‘a’ or ‘b’ or ‘c’
✓/[1234567890]/ -> Any digit

24-02-2024                                                          Regular expression                                                          4

## Page 5

Basics of Regular Expression
2. Dash (-)
• To specify a range.
• For instance putting A-Z in brackets allows R to return all matches of an upper
case letters.

• Example
✓[0-9] -> matches single digit
✓/[A-Z]/ ->matches uppercase letters
✓/[a-z]/-> matches lower case letters

24-02-2024                                                          Regular expression                                                          5

## Page 6

Basics of Regular Expression
3. Caret (^)
• It can be used for negation or just to mean ^.
Example
✓/[^A-Z]/-> not an upper case letters
✓/[^a-z]/-> not an lower case letters
✓/[^Ss]/-> Neither S nor s
✓/[^\.]/-> Not a period
✓/[e^]/->Either e or ^
✓/[a^b]/-> The pattern a^b

24-02-2024                                                          Regular expression                                                          6

## Page 7

Basics of Regular Expression

4.  Question marks (?)
• It marks optionality of the previous expression.
• For instance putting a? at the end of chucks returns results for woodchuck
(without an s) and woodchucks (with an s)

• Example
✓/woodchucks?/ -> woodchuck/woodchucks
✓/colou?r/ -> color or colour

24-02-2024                                                          Regular expression                                                          7

## Page 8

Basics of Regular Expression

5. Period(.)
• Used to specify any characters between expressions
• For instance putting beg.n will return begin or began

• Example
✓/beg.n -> match any characters between a to z

24-02-2024                                                          Regular expression                                                          8

## Page 9

Anchor

• They are used to assert something about string or the matching process.

• Example: ^ and $
• ^The : Matches any string that starts with ‘The’.
• End$: Matches any string that ends with ‘End’.

24-02-2024                                                          Regular expression                                                          9

## Page 10

Character Classes

\d           Returns a match where the string contains digits (numbers from 0-9)

\D           Returns a match where the string DOES NOT contain digits

\w           Returns a match where the string contains any word characters
(characters from a to Z, digits from 0-9, and the underscore _
character)

\W          Returns a match where the string DOES NOT contain any word
characters

\s            Returns a match where the string contains a white space character

\S           Returns a match where the string DOES NOT contain a white space
character

\Z           Returns a match if the specified characters are at the end of the string

\A           Returns a match if the specified characters are at the beginning of the
string

24-02-2024                                                          Regular expression                                                         10

## Page 11

Quantifier ( * + ? And {} )

 • abc* : ab followed by zero or more c.
 • abc+ : ab followed by one or more c.
 • abc? : ab followed by one or zero c.
 • abc{2} : ab followed by 2c.
 • abc{2,} : ab followed by 2 or more c.
 • abc{2,5} : ab follower by 2 up to 5c.
 • A{bc}* : a followed by zero or more copies of the sequence bc.

24-02-2024                                                          Regular expression                                                         11

## Page 12

Program 1

import re
txt = "The rain in Spain"
x = re.search("^The.*Spain$", txt)
print (x)

24-02-2024                                                          Regular expression                                                         12

## Page 13

Program 2

import re

 txt = "The rain in Spain"
 x = re.search("\s", txt)

 print("The first white-space character is located in position:", x.start())

24-02-2024                                                          Regular expression                                                         13

## Page 14

Program 3

import re

txt = "The rain in Spain"
x = re.search("Portugal", txt)
print(x)

24-02-2024                                                          Regular expression                                                         14

## Page 15

Program 4

import re

txt = "The rain in Spain"
x = re.split("\s", txt)
print(x)

24-02-2024                                                          Regular expression                                                         15

## Page 16

Program 5

import re

txt = "The rain in Spain"
x = re.findall("ai", txt)
print(x)

24-02-2024                                                          Regular expression                                                         16

## Page 17

Program 6

24-02-2024                                                          Regular expression                                                         17

## Page 18

Program 7

24-02-2024                                                          Regular expression                                                         18

## Page 19

THANK YOU

24-02-2024                                                          Regular expression                                                         19
