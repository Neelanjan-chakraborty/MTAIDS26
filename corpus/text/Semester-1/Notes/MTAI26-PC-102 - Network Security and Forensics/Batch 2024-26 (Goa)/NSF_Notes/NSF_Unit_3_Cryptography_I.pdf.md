---
id: "2b79c5ea0ac5"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_I"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Goa)/NSF_Notes/NSF_Unit_3_Cryptography_I.pdf"
file_name: "NSF_Unit_3_Cryptography_I.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_I.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_I.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_I.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 72
chars: 20335
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_I

## Page 1

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Unit -4 Cryptography-I

Dr. Lokesh Chouhan
Associate Professor

E-Mail: Lokeshchouhan@gmail.com, Lokesh.chouhan_goa@nfsu.ac.in
Mob: +91-898924399, 9827235155

## Page 2

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Symmetric Encryption

or conventional / private-key / single-key

sender and recipient share a common key

all classical encryption algorithms are private-
key

was only type prior to invention of public-key in
1970’s                                                                                             2

## Page 3

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Basic Terminology

plaintext                •the original message

ciphertext                •the coded message

cipher                   •algorithm for transforming plaintext to ciphertext

key                     •info used in cipher known only to sender/receiver

encipher (encrypt)              •converting plaintext to ciphertext

decipher (decrypt)              •recovering ciphertext from plaintext

cryptography               •study of encryption principles/methods

•- the study of principles/ methods of deciphering ciphertext
cryptanalysis (codebreaking)
without knowing key

cryptology                •the field of both cryptography and cryptanalysis                                                                                           3

## Page 4

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Symmetric Cipher Model

4

## Page 5

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Requirements

two requirements for secure use of symmetric
encryption:

 • a strong encryption algorithm
 • a secret key known only to sender / receiver
• Y = EK(X)
• X = DK(Y)

assume encryption algorithm is known

implies a secure channel to distribute key

5

## Page 6

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Cryptography

• can characterize by:
– type of encryption operations used
• substitution / transposition / product
– number of keys used
• single-key or private / two-key or public
– way in which plaintext is processed
• block / stream

6

## Page 7

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Types of Cryptanalytic Attacks

ciphertext only

 • only know algorithm / ciphertext, statistical, can identify plaintext

known plaintext

 • know/suspect plaintext & ciphertext to attack cipher

chosen plaintext

 • select plaintext and obtain ciphertext to attack cipher

chosen ciphertext

 • select ciphertext and obtain plaintext to attack cipher

chosen text

7 • select either plaintext or ciphertext to en/decrypt to attack cipher

## Page 8

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Brute Force Search

• always possible to simply try every key
• most basic attack, proportional to key size
• assume either know / recognise plaintext

8

## Page 9

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

More Definitions

computational
 unconditional security
security

• no matter how much      • given limited
computer power is         computing resources
available, the cipher         (eg time needed for
cannot be broken            calculations is greater
since the ciphertext         than age of universe),
provides insufficient         the cipher cannot be
information to             broken
uniquely determine
the corresponding
plaintext
9

## Page 10

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Classical Substitution Ciphers

• where letters of plaintext are replaced by
other letters or by numbers or symbols
• or if plaintext is viewed as a sequence of bits,
then substitution involves replacing plaintext
bit patterns with ciphertext bit patterns

10

## Page 11

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Caesar Cipher
• earliest known substitution cipher
• by Julius Caesar
•  first attested use in military affairs
• replaces each letter by 3rd letter on
• example:
meet me after the toga party
PHHW PH DIWHU WKH WRJD SDUWB

11

## Page 12

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Caesar Cipher

• can define transformation as:
a b c d e f g h i j k l m n o p q r s t u v w x y z
D E F G H I J K L M N O P Q R S T U V W X Y Z A B C
• mathematically give each letter a number
a b c d e f g h i j k  l  m
0 1 2 3 4 5 6 7 8 9 10 11 12
n  o  p  q  r  s  t  u  v  w  x  y  Z
13 14 15 16 17 18 19 20 21 22 23 24 25
• then have Caesar cipher as:
C = E(p) = (p + k) mod (26)
p = D(C) = (C – k) mod (26)

12

## Page 13

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Caesar Cipher

13

## Page 14

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Cryptanalysis of Caesar Cipher

• only have 26 possible ciphers
– A maps to A,B,..Z
• could simply try each in turn
• a brute force search
• given ciphertext, just try all shifts of letters
• do need to recognize when have plaintext
• eg. break ciphertext "GCUA VQ DTGCM"

14

## Page 15

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Monoalphabetic Cipher

• rather than just shifting the alphabet
• could shuffle (jumble) the letters arbitrarily
• each plaintext letter maps to a different random
ciphertext letter
• hence key is 26 letters long

Plain:  abcdefghijklmnopqrstuvwxyz
Cipher: DKVQFIBJWPESCXHTMYAUOLRGZN

Plaintext:  ifwewishtoreplaceletters
Ciphertext: WIRFRWAJUHYFTSDVFSFUUFYA

15

## Page 16

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Monoalphabetic Cipher Security

• now have a total of 26! = 4 x 1026 keys
• with so many keys, might think is secure
• but would be !!!WRONG!!!
• problem is language characteristics

16

## Page 17

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
 Language Redundancy and Cryptanalysis

• human languages are redundant
• eg "th lrd s m shphrd shll nt wnt"
•  letters are not equally commonly used
•  in English e is by far the most common letter
• then T,R,N,I,O,A,S
• other letters are fairly rare
•  cf. Z,J,K,Q,X
• have tables of single, double & triple letter
frequencies

17

## Page 18

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

English Letter Frequencies

18

## Page 19

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Use in Cryptanalysis

• key concept - monoalphabetic substitution ciphers
do not change relative letter frequencies
• discovered by Arabian scientists in 9th century
•  calculate letter frequencies for ciphertext
• compare counts/plots against known values
•  if Caesar cipher look for common peaks/troughs
– peaks at: A-E-I triple, NO pair, RST triple
– troughs at: JK, X-Z
•  for monoalphabetic must identify each letter
– tables of common double/triple letters help

19

## Page 20

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Example Cryptanalysis

• given ciphertext:
UZQSOVUOHXMOPVGPOZPEVSGZWSZOPFPESXUDBMETSXAIZ
VUEPHZHMDZSHZOWSFPAPPDTSVPQUZWYMXUZUHSX
EPYEPOPDZSZUFPOMBZWPFUPZHMDJUDTMOHMQ
• count relative letter frequencies (see text)
• guess P & Z are e and t
• guess ZW is th and hence ZWP is the
• proceeding with trial and error finally get:
it was disclosed yesterday that several informal but
direct contacts have been made with political
representatives of the Viet cong in moscow

20

## Page 21

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Playfair Cipher

• not even the large number of keys in a
monoalphabetic cipher provides security
• one approach to improving security was to
encrypt multiple letters
• the Playfair Cipher is an example
• invented by Charles Wheatstone in 1854, but
 named after his friend Baron Playfair

21

## Page 22

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Playfair Key Matrix

• a 5X5 matrix of letters based on a keyword
•  fill in letters of keyword (sans duplicates)
•  fill rest of matrix with other letters
• eg. using the keyword MONARCHY
MONAR
CHYBD
EFGIK
LPQST
UVWXZ

22

## Page 23

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Encrypting and Decrypting

•   plaintext encrypted two letters at a time:
1.   if a pair is a repeated letter, insert a filler like 'X',    eg.
"balloon" encrypts as "ba lx lo on"
2.   if both letters fall in the same row, replace each with
letter to right (wrapping back to start from end),    eg.
“ar" encrypts as "RM"
3.   if both letters fall in the same column, replace each with
the letter below it (again wrapping to top from bottom),
eg. “mu" encrypts to "CM"
4.  otherwise each letter is replaced by the one in its row in
the column of the other letter of the pair, eg. “hs"
encrypts to "BP", and “ea" to "IM" or "JM" (as desired)

23

## Page 24

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

PLAYFAIR EXAMPLE

24

## Page 25

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

• Encrypting the message
– "Hide the gold in the tree stump" (note the null
"X" used to separate the repeated "E"s) :
• HI DE TH EG OL DI NT HE TR EX ES TU MP

25

## Page 26

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

26

## Page 27

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

27

## Page 28

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

28

## Page 29

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

29

## Page 30

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

30

## Page 31

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

31

## Page 32

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

More Examples
•Key:
Example
•Plaintext:
we will meet at the exit

32

## Page 33

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 Keyword Matrix

33

## Page 34

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

• Plaintext Pairs

34

## Page 35

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

35

## Page 36

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

36

## Page 37

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

37

## Page 38

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

38

## Page 39

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

39

## Page 40

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

40

## Page 41

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

41

## Page 42

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

42

## Page 43

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

43

## Page 44

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

44

## Page 45

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

45

## Page 46

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Example

• Keyword: adjoin
• Message: Jammu and Kashmir becomes two
UTs

• Find out the cipher text?

Dr. Lokesh Chouhan || Cyber Security
46
and Digital Forensics

## Page 47

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Security of the Playfair Cipher

•  security much improved over monoalphabetic
• since have 26 x 26 = 676 digrams
• would need a 676 entry frequency table to analyse
(verses 26 for a monoalphabetic)
• and correspondingly more ciphertext
• was widely used for many years (eg. US & British
military in WW1)
•  it can be broken, given a few hundred letters
• since still has much of plaintext structure

47

## Page 48

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Polyalphabetic Ciphers

• another approach to improving security is to use
multiple cipher alphabets
•  called polyalphabetic substitution ciphers
• makes cryptanalysis harder with more alphabets to
guess and flatter frequency distribution
• use a key to select which alphabet is used for each
letter of the message
• use each alphabet in turn
• repeat from start after end of key is reached

48

## Page 49

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Vigenère Cipher

• simplest polyalphabetic substitution cipher is
the Vigenère Cipher
• effectively multiple caesar ciphers
• key is multiple letters long K = k1 k2 ... kd
•  ith letter specifies ith alphabet to use
• use each alphabet in turn
• repeat from start after d letters in message
• decryption simply works in reverse

49

## Page 50

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Example

• write the plaintext out
• write the keyword repeated above it
• use each key letter as a caesar cipher key
• encrypt the corresponding plaintext letter
• eg using keyword deceptive
• Message: We are discovered save yourself

key:       deceptivedeceptivedeceptive

plaintext: wearediscoveredsaveyourself

ciphertext:ZICVTWQNGRZGVTWAVZHCQYGLMGJ

50

## Page 51

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Aids

• simple aids can assist with en/decryption
• a Saint-Cyr Slide is a simple manual aid
– a slide with repeated alphabet
– line up plaintext 'A' with key letter, eg 'C'
– then read off any mapping for key letter
• can bend round into a cipher disk
• or expand into a Vigenère Tableau (see text
Table 2.3)

51

## Page 52

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Security of Vigenère Ciphers

• have multiple ciphertext letters for each
plaintext letter
• hence letter frequencies are obscured
• but not totally lost
• start with letter frequencies
– see if look monoalphabetic or not
•  if not, then need to determine number of
alphabets, since then can attach each

52

## Page 53

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Kasiski Method

• method developed by Babbage / Kasiski
•  repetitions in ciphertext give clues to period
• so find same plaintext an exact period apart
• which results in the same ciphertext
• of course, could also be random fluke
• eg repeated “VTW” in previous example
• suggests size of 3 or 9
• then attack each monoalphabetic cipher individually
using same techniques as before

53

## Page 54

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Autokey Cipher

•  ideally want a key as long as the message
• Vigenère proposed the autokey cipher
• with keyword is prefixed to message as key
• knowing keyword can recover the first few letters
• use these in turn on the rest of the message
• but still have frequency characteristics to attack
•  eg. given key deceptive
key:       deceptivewearediscoveredsav
plaintext: wearediscoveredsaveyourself
ciphertext:ZICVTWQNGKZEIIGASXSTSLVVWLA

54

## Page 55

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

One-Time Pad

•  if a truly random key as long as the message is
used, the cipher will be secure
• called a One-Time pad
•  is unbreakable since ciphertext bears no
statistical relationship to the plaintext
• since for any plaintext & any ciphertext there
exists a key mapping one to other
• can only use the key once though
• have problem of safe distribution of key

55

## Page 56

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Transposition Ciphers

• now consider classical transposition or
permutation ciphers
• these hide the message by rearranging the
letter order
• without altering the actual letters used
• can recognise these since have the same
frequency distribution as the original text

56

## Page 57

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Rail Fence cipher

• write message letters out diagonally over a
number of rows
• then read off cipher row by row
• Message: meet me after toga party
• eg. write message out as:
m e m a t r h t g p r y
e t e f e t e o a a t
• giving ciphertext
MEMATRHTGPRYETEFETEOAAT

57

## Page 58

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Rail Fence cipher

• eg. write message out as:
m e m a t r h t g p r y
e t e f e t e o a a t
• Ciphertext (redaing row one by one):
• m e m a t r h t g p r y e t e f e t e o a
a t

• giving ciphertext
MEMATRHTGPRYETEFETEOAAT

58

## Page 59

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Row Transposition Ciphers
• a more complex scheme
• write letters of message out in rows over a
specified number of columns
• then reorder the columns according to some
key before reading off the rows
Ex.

attack postponed until two am  Message:

Key:          3 4 2 1 5 6 7

59

## Page 60

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Row Transposition Ciphers

Key:       3 4 2 1 5 6 7

Plaintext: a t t a c k p
o s t p o n e                                 attack postponed
d u n t i l t         until two am
w o a m x y z

60

## Page 61

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Row Transposition Ciphers

Key:       3 4 2 1 5 6 7

Plaintext: a t t a c k p
o s t p o n e                                 attack postponed
d u n t i l t         until two am
w o a m x y z

Ciphertext: TTNA APTM TSUO AODW COIX KNLY PETZ
3   4   2   1    5   6   7

61

## Page 62

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Product Ciphers

• ciphers using substitutions or transpositions are not
secure because of language characteristics
• hence consider using several ciphers in succession to
make harder, but:
– two substitutions make a more complex substitution
– two transpositions make more complex transposition
– but a substitution followed by a transposition makes a new
much harder cipher
•  this is bridge from classical to modern ciphers

62

## Page 63

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Rotor Machines

• before modern ciphers, rotor machines were most
common product cipher
• were widely used in WW2
– German Enigma, Allied Hagelin, Japanese Purple
• implemented a very complex, varying substitution
cipher
• used a series of cylinders, each giving one
substitution, which rotated and changed after each
letter was encrypted
• with 3 cylinders have 263=17576 alphabets

63

## Page 64

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Four-Rotor Enigma coding machine

• A  Bombe   electromechanical
codebreaking machine  built  at
the  Naval  Computing  Machine
Laboratory  in the National Cash
Register plant, Dayton, Ohio.
•  The  Bombe  shown  was   in
operation  in 1943  at  the Navy
Communications   Supplementary
Activity  on  Nebraska  Ave.   in
Washington, D.C.
• Bombes   simulated   the   rotor
movents   of   the   four-rotor
Enigma coding machine carried
by German submarines.
•  As the war progressed the Bombes
were supplanted by much faster
all-electronic    machines    with
electronic ring counters simulating
the rotors.                                       Dr. Lokesh Chouhan || Cyber Security                                                                                                64
and Digital Forensics

## Page 65

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 Rotor Machines

65

## Page 66

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Modern Rotor Machines 2002

66

## Page 67

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Rotor Machines

67

## Page 68

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Steganography

• an alternative to encryption
• hides existence of message
– using only a subset of letters/words in a longer
message marked in some way
– using invisible ink
– hiding in LSB in graphic image or sound file
• has drawbacks
– high overhead to hide relatively few info bits

68

## Page 69

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Steganography

69

## Page 70

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Latest Chanrayaan3 Image

Dr. Lokesh Chouhan || Cyber Security
70
and Digital Forensics

## Page 71

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 1.

• 2

71

## Page 72

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Summary

• have considered:
– classical cipher techniques and terminology
– monoalphabetic substitution ciphers
– cryptanalysis using letter frequencies
– Playfair ciphers
– polyalphabetic ciphers
– transposition ciphers
– product ciphers and rotor machines
– stenography

72
