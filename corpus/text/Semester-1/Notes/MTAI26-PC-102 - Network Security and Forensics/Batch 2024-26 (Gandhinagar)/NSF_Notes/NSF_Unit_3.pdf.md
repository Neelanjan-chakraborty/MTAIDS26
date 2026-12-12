---
id: "12a51f696248"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_3"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Gandhinagar)/NSF_Notes/NSF_Unit_3.pdf"
file_name: "NSF_Unit_3.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_3.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_3.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_3.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 86
chars: 26496
extraction: "pdf-text+ocr"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_3

## Page 1

Cryptography

Unit-3

## Page 2

Cryptography

## Page 3

Ancient Cryptography

## Page 4

Ancient Cryptography

Hn {
UU TLL

Fig. 2. Symbols used by Ancient Egypt

## Page 5

Need for Security

• Earlier computers
had no or a best
very little security
• This continued for
 number of years.
• Need for Security
realized when
financial and
personal data needs
security and privacy.

## Page 6

Need for Security

• Provide a user identification and password
to every user, and use that information to
authenticate a user.
• Encode information stored in the
databases in some fashion, so that it is not
visible to users who do not have the right
permission.

What are the various Security Holes?

## Page 7

Security Holes

• Intruder can capture the credit card details
• Merchant database can be hacked
• Example: Russian attacker (maxim)
 managed to intrude merchant site and
obtained 300,000 credit card members.
 Demanded protection money $100,000
from the merchant

## Page 8

Modern Nature of Attacks

Automating attacks

## Page 9

Distance does not matter

## Page 10

Principle of Security

¢ Let us assume that a person A wants to send
a check worth $100 to another person B.
Normally, what are the factors that A and B
will think of, in such a case? A will write the
check for $100, put it inside an envelope, and
send it to B.

What can be the possible ways we can
enforce security?

## Page 11

Principle of Security

* Let us assume that a person A wants to send a check worth $100 to
another person B. Normally, what are the factors that A and B will
think of, in such a case? A will write the check for $100, put it inside
an envelope, and send it to B.

-— Awilllike to ensure that no one except B gets the envelope, and even if

someone else gets it, he/ she does not come to know about the details of the
check.

— B would like to be assured that the check has indeed come from A, and not
from someone else posing as A (as it could be a fake check in that case).

- A and Bwill further like to make sure that no one can tamper with the contents
of the check (such as its amount, date, signature, name of the payee, etc.).

— What will happen tomorrow if B deposits the check in his/her account, the
money is transferred from A's account to B's account, and then A refuses
having written/sent the check? The court of law will use A's signature to
disallow A to refute this claim, and settle the dispute.

## Page 12

Figure 30.1 Cryptography components

 30.12

## Page 13

Basic Terminology

•  plaintext - the original message
•  ciphertext - the coded message
•  cipher - algorithm for transforming plaintext to ciphertext
• key - info used in cipher known only to sender/receiver
• encipher (encrypt) - converting plaintext to ciphertext
• decipher (decrypt) - recovering ciphertext from plaintext
• cryptography - study of encryption principles/methods
•  cryptanalysis (codebreaking) - the study of principles/
methods of deciphering ciphertext without knowing key
•  cryptology - the field of both cryptography and
cryptanalysis

## Page 14

Requirements

• two requirements for secure use of
symmetric encryption:
– a strong encryption algorithm
– a secret key known only to sender / receiver
Y = EK(X)
X = DK(Y)
• assume encryption algorithm is known
• implies a secure channel to distribute key

## Page 15

Types of encryption

• Symmetric Encryption
• Asymmetric Encryption

## Page 16

Figure 30.3 Symmetric-key cryptography

 30.16

## Page 17

Symmetric Encryption

• A systems where by knowing the algorithm and the key,
you can both encrypt and decrypt a message. This kind
of encryption is known as symmetric encryption.
• The big advantage of this kind of encryption is that  it is
easy because  it does not require complex math and
much calculation to execute.
• On the other hand,  it makes critical the key exchange
moment and key management. In fact, the key has to be
exchanged before the transmission can start between
the parties, and it has to be done securely.

## Page 18

Symmetric Encryption

• As  for  the  key management  problem,
since both parties know the same secret
(in fact, this kind of cryptography is also
called shared secret), if you have multiple
people  that have  to communicate  with
each other, you will need n(n-1)/2 keys
• This means that in a group of 20 people,
you’ll need 190 keys.

## Page 19

Symmetric Encryption

• The types of symmetric encryption that are used are as
follows:
– Stream cipher (ex, RC4) (WEP, WPA, SSL, TSL)
– Block cipher (AES, DES, 3DES)

## Page 20

Note

In symmetric-key cryptography, the
same key is used by the sender
(for encryption)
and the receiver (for decryption).
The key is shared.

30.20

## Page 21

Cryptography

• can characterize by:
– type of encryption operations used
• substitution / transposition / product
– number of keys used
• single-key or private / two-key or public
– way in which plaintext is processed
• block / stream

## Page 22

Figure 30.7 Traditional ciphers

 30.22

## Page 23

Monoalphabetic Ciphers

We first discuss a group of substitution ciphers called the monoalphabetic ciphers. In
monoalphabetic substitution, a character (or a symbol) in the plaintext is always
changed to the same character (or symbol) in the ciphertext regardless of its position in
the text. For example, if the algorithm says that letter A in the plaintext is changed to
letter D, every letter A is changed to letter D. In other words, the relationship between
letters in the plaintext and the ciphertext is one-to-one.

In monoalphabetic substitution, the relationship between a symbol in the plaintext to a
symbol in the ciphertext is always one-to-one.

## Page 24

Figure 3.8 Representation of plaintext and ciphertext characters in Z46

Plaintext—>| a} b|c|d/elflg

h} i k}|1l]/m|n]}/o|/p|q]/r tlu|vjJw]x]y]z
Ciphertext >| A]B|}C|D|E|F/G/H|1I]J/K|L|M|N/O/P/Q|R/|S/T/U|V/W/x]Y|Z
Value —>|00]01]02|03/04}05]06|07/08}09}10]11|12]13}14]15|16]17}18]19/20|21|22/23|24|25

## Page 25

Additive Cipher/Shift Cipher/Caesar Cipher

## Page 26

Use the additive cipher with key = 15 to encrypt the message “hello”.

## Page 27

Use the additive cipher with key = 15 to encrypt the message “hello”.

Plaintext: h > 07 Encryption: (07 + 15) mod 26 Ciphertext: 22 — W
Plaintext: e > 04 Encryption: (04 + 15) mod 26 Ciphertext: 19 > T
Plaintext: 1 — 11 Encryption: (11 + 15) mod 26 Ciphertext: 00 > A
Plaintext: 1 — 11 Encryption: (11 + 15) mod 26 Ciphertext: 00 > A
Plaintext: 0 > 14 Encryption: (14 + 15) mod 26 Ciphertext: 03 > D

The result is “WTAAD”. Note that the cipher is monoalphabetic because two instances of the
same plaintext character (1’s) are encrypted as the same character (A).

## Page 28

Use the additive cipher with key = 15 to decrypt the message “WTAAD”.

## Page 29

We apply the decryption algorithm to the plaintext character by character:

Ciphertext: W > 22 Decryption: (22 — 15) mod 26 Plaintext: 07 > h
Ciphertext: T — 19 Decryption: (19 — 15) mod 26 Plaintext: 04 > e
Ciphertext: A — 00 Decryption: (00 — 15) mod 26 Plaintext: 11 > 1
Ciphertext: A — 00 Decryption: (00 — 15) mod 26 Plaintext: 11 > 1

Ciphertext: D > 03 Decryption: (03 — 15) mod 26 Plaintext: 14-0

## Page 30

Note

The shift cipher is sometimes referred to
 as the Caesar cipher. (monoalphabetic)

30.30

## Page 31

CryptAnalysis
BruteForce Attack

Eve has intercepted the ciphertext “UVACLYFZLJBYL”. Show how she can use a brute-force
attack to break the cipher.

## Page 32

Eve has intercepted the ciphertext “UVACLYFZLJBYL”. Show how she can use a brute-force
attack to break the cipher.

Eve tries keys from 1 to 7. With a key of 7, the plaintext is “not very secure”, which makes sense.

Ciphertext: UVACLYFZLJBYL

Plaintext: tuzbkxeykiaxk
Plaintext: styajwdxjhzwj
Plaintext: rsxzivcwigyvi
Plaintext: qrwyhubvhfxuh
Plaintext: pqvxgtaugewtg
Plaintext: opuwfsztfdvsf
Plaintext: notverysecure

ARR RA AR
Saannone

blibidids

## Page 33

Crypt-Analysis
Statistical Attack

Table 3.1 Frequency of occurrence of letters in an English text

Letter | Frequency | Letter | Frequency | Letter | Frequency | Letter | Frequency

E 12.7 H 6.1 WwW 2.3 K 0.08
T 9.1 R 6.0 F 2.2 J 0.02
A 8.2 D 4.3 G 2.0 Q 0.01
O 7.5 L 4.0 Y 2.0 x 0.01
I 7.0 C 2.8 P 1.9 Z 0.01
N 6.7 U 2.8 B 1.5

S 6.3 M 2.4 V 1.0

## Page 34

Eve has intercepted the following ciphertext. Using a statistical attack, find the plaintext.

XLILSYWIMWRSAJSVWEPIJSVJSY VQMPPMSRHSPPEVWMXMWASVX-LQSVILY-
VVCFIJSVIXLIWIPPIVVIGIMZIWQSVISJJIVW

## Page 35

Eve has intercepted the following ciphertext. Using a statistical attack, find the plaintext.

XLILSYWIMWRSAJSVWEPIJSVJSY VQMPPMSRHSPPEVWMXMWASVX-LQSVILY-
VVCFIJSVIXLIWIPPIVVIGIMZIWQSVISJJIVW

When Eve tabulates the frequency of letters in this ciphertext, she gets: 1=14, V =13, S =12, and
so on. The most common character is I with 14 occurrences. This shows that character I in the
ciphertext probably corresponds to the character e in plaintext. This means key = 4. Eve deci-
phers the text to get

the house is now for sale for four million dollars it is worth more hurry before the seller
receives more offers

## Page 36

Polyalphabetic Ciphers

Polyalphabetic Ciphers

In polyalphabetic substitution, each occurrence of a character may have a different
substitute. The relationship between a character in the plaintext to a character in the
ciphertext is one-to-many. For example, “a” could be enciphered as “D” in the begin-
ning of the text, but as “N” at the middle. Polyalphabetic ciphers have the advantage of
hiding the letter frequency of the underlying language. Eve cannot use single-letter fre-
quency statistic to break the ciphertext.

## Page 37

Vigenere Cipher

One interesting kind of polyalphabetic cipher was designed by Blaise de Vigenere, a
sixteenth-century French mathematician. A Vigenere cipher uses a different strategy to
create the key stream. The key stream is a repetition of an initial secret key stream of
length m, where we have 1 < m < 26. The cipher can be described as follows where (k,,
kp, ..., ky) is the initial secret key agreed to by Alice and Bob.

P=P)P>P3... C=C)C,C3... K=[(,, hk, ..., Kin)» (ky, kp, «.-5 Km), ++]

Encryption: C; = P;+ k; Decryption: P;= C; — k;

## Page 38

Let us see how we can encrypt the message “She is listening” using the 6-character keyword
“PASCAL”. The initial key stream is (15, 0, 18, 2, 0, 11). The key stream is the repetition of this
initial key stream (as many times as needed).

Plaintext: s h e i s 1 i s t e on i n g
P’s values: 18 07 04 O08 18 11/08 #%18 #+%19 #04 13 O08 |13 06
Keystream: |15 00 18 02 00 11 |15 00 18 02 O00 11 \1I5 00
C’svalues: |07 07 22 10 18 22/23 18 11 6 13 19 |02 06
Ciphertext: |H H W K S W/sX S L G N T {|C G

## Page 39

Transposition Ciphers

3.3 TRANSPOSITION CIPHERS

A transposition cipher does not substitute one symbol for another, instead it changes
the location of the symbols. A symbol in the first position of the plaintext may appear
in the tenth position of the ciphertext. A symbol in the eighth position in the plaintext

may appear in the first position of the ciphertext. In other words, a transposition cipher
reorders (transposes) the symbols.

Keyless Transposition Ciphers

Simple transposition ciphers, which were used in the past, are keyless. There are two
methods for permutation of characters. In the first method, the text is written into a
table column by column and then transmitted row by row. In the second method, the
text is written into the table row by row and then transmitted column by column.

## Page 40

Keyless Transposition Cipher

A good example of a keyless cipher using the first method is the rail fence cipher. In this cipher,
the plaintext is arranged in two lines as a zigzag pattern (which means column by column); the
ciphertext is created reading the pattern row by row. For example, to send the message “Meet me
at the park” to Bob, Alice writes

m e m a t e a k
NAN AN AN AN AN AN ZA
e t e t h p r

ciphertext “MEMATEAKETETHPR”

## Page 41

Keyless Transposition Cipher

Alice and Bob can agree on the number of columns and use the second method. Alice writes the
same plaintext, row by row, in a table of four columns.

meee t
mea _t
t h e p
a r k

the ciphertext “MMTAEEHREAEKTTP”

## Page 42

Key Transposition Cipher

Alice needs to send the message “Enemy attacks tonight” to Bob. Alice and Bob have agreed to
divide the text into groups of five characters and then permute the characters in each group. The
following shows the grouping after adding a bogus character at the end to make the last group the
same size as the others.

e nem gy at t ace k s t on ig ht z

The key used for encryption and decryption is a permutation key, which shows how the
character are permuted. For this message, assume that Alice and Bob used the following key:

. 1 5 .
Encryption J 3 5 tT Decryption

The third character in the plaintext block becomes the first character in the ciphertext block;
the first character in the plaintext block becomes the second character in the ciphertext block; and
so on. The permutation yields

E EMYN T A AC T T KON S HITZHG

Alice sends the ciphertext “EEMYNTAACTTKONSHITZG” to Bob. Bob divides the cipher-
text into 5-character groups and, using the key in the reverse order, finds the plaintext.

## Page 43

Combination Transposition
Cipher

## Page 44

XOR cipher

Input

Output

30.44

## Page 45

Rotation cipher

Input

Output

30.45

## Page 46

S-box (substitution box)

N input bits

M output bits

30.46

## Page 47

P-boxes (permutation box): straight, expansion, and compression

30.47

## Page 48

DES (Data Encryption Standard)

 30.48

## Page 49

One round in DES ciphers

a. Encryption round b. Decryption round

30.49

## Page 50

Triple DES (to resolve the short key issue for DES)

 30.50

## Page 51

Asymmetric Encryption

•  Asymmetric encryption has some core differences from symmetric
encryption.
•  The  first that you can immediately notice  is that in asymmetric
encryption there are two keys: one public key to encrypt and a
private key to decrypt.
•  From this concept, one of the names of asymmetric encryption is
derived: public key encryption.
•  This approach does simplify greatly the key exchange and key
management. For the key management, you only need a pair of
keys (private/public) for each person. So if you have 20 people that
have to communicate between themselves, you'll only need 20 pairs
of keys.

## Page 52

Figure 30.4 Asymmetric-key cryptography

 30.52

## Page 53

Figure 30.6 Comparison between two categories of cryptography

 30.53

## Page 54

RSA: Choosing keys

1. Choose two large prime numbers p, q.
(e.g., 1024 bits each)
2. Compute n = pq,  = (p-1)(q-1)
3. Choose e (with e<n) that has no common factors
with . (e,  are “relatively prime”).
4. Choose d such that ed-1 is  exactly divisible by .
(in other words: ed mod  = 1 ).

5. Public key is (n,e).  Private key is (n,d).
+            K                     -                  B             K                                      B

## Page 55

RSA: Encryption, decryption

0.  Given (n,e) and (n,d) as computed above

1. To encrypt bit pattern, m, compute
e c = m  mod  n                             e          (i.e., remainder when m   is divided by n)
2. To decrypt received bit pattern, c, compute
d m = c  mod  n                            d           (i.e., remainder when c   is divided by n)

e        d    Magic          m =  (m  mod  n)   mod  n
happens!                   c

## Page 56

RSA example:

Bob chooses p=5, q=7. Then n=35,  =24.
e=5  (so e,  relatively prime).
d=29 (so ed-1 exactly divisible by ).

e         letter m    me       c = m mod  nencrypt:                   l     12  1524832      17

d                       m = c mod  n  letter         c     cddecrypt:                             481968572106750915091411825223071697        17                  12                                                                       l
Computational very extensive

## Page 57

Note

In RSA, e and n are announced to the
public; d and  are kept secret.

Public cryptography is very
computational expensive.

30.57

## Page 58

Public Key Cryptography for Encryption/Decryption

## Page 59

Public Key Cryptography for Digital Signatures

Demo: https://learn.pkiindia.in/asymmetric.html

## Page 60

comparison

Domain                   Symmetric                 Asymmetric
Able to grant                      Confidential                       Confidential,  Offering  Integrity,
Authentication,    and    Non-
repudiation
Needed keys              A single shared key          A public Key and A private Key
Key Exchange                Complex                      Simple
Scalability                     Not  scalable,  keys  increase  Scalable
exponentially
Key Size                        small                           Big
Implementation Speed           Fast                        Slow
Best for                        Bulk Data                      Small  amount  of  data,  key
exchange,   digital  envelopes,
digital  signatures  and   digital
certificate

## Page 61

Hash Functions

## Page 62

Data Integrity and Source
Authentication

•  Encryption does not protect data from modification
by another party.
•  Need a way to ensure that data arrives at
destination in its original form as sent by the sender
and it is coming from an authenticated source.

## Page 63

Hash Function

•  The hash value represents
concisely the longer
message
–  may called the message
digest

•  A message digest is as a
``digital fingerprint'' of the
original document

condenses arbitrary message to fixed size
h = H(M)

63

## Page 64

Chewing functions

Hashing function as “chewing” or “digest” function

## Page 65

Hashing V.S. Encryption

k     Hello, world.                                     NhbXBsZSBzZW50ZW5jZS
 A sample sentence to                  E                 B0byBzaG93IEVuY3J5cHR
show encryption.                                           pb24KsZSBzZ

k     Hello, world.                                                   NhbXBsZSBzZW50ZW5jZS
 A sample sentence to              D                                                       B0byBzaG93IEVuY3J5cHR
show encryption.                                                             pb24KsZSBzZ

  Encryption is two way, and requires a key to encrypt/decrypt

This is a clear text that
can easily read                                           52f21cf7c7034a20
h without using the key.                                    17a21e17e061a863
The sentence is longer
 than the text above.

–  Hashing is one-way. There is no 'de-hashing’

## Page 66

Password Verification

Store Hashing Password           Verification an input password against the stored hash

Iam#4VKU         Iam#4VKU
Passwor
d store

h                      h

 661dce0da2bc       661dce0da2bc          661dce0da2bc
b2d8              b2d8                 b2d8
 2884e0162acf       2884e0162acf           2884e0162acf
8194              8194                  8194
Hash Matching
Exactly?
Passwor
Yes     No
d store                                           Deny                          Grant

## Page 67

Same
inputs

Slightly
different
inputs

Hello! —>

Hello! — >

Hello —_¥»

334d016£755cd6dc
58c53a86e183882f
8ec14£52£b053458
87c8a5edd42c87b7

334d016£755cdédc
58c53a86e183882f
8ec14f£52£b053458
87c8a5edd42c87b7

185f£8db32271fe25
£56la6fc938b2e26
4306ec304eda5180
07d1764826381969

Same hash
(property 1)

Totally different
hashes (2) but
same size (3)

## Page 68

Hash Function Properties

•  Arbitrary-length message to fixed-length digest

•  Preimage resistant (One-way property)

•  Second preimage resistant (Weak collision resistant)

•   Collision resistant (Strong collision resistance)

## Page 69

Properties : Fixed length

661dce0da2bc
b2d8    Hello, world                        h                                        2884e0162acf8
This is a clear
194
text that can                                            Fixed length L
easily read                            52f21cf7c7034a
without using                              20
h
the key. The                         17a21e17e061a
sentence is                              863
longer than the
text above.
• Arbitrary-length message to fixed-
length digest

Demo: https://www.fileformat.info/tool/hash.htm

## Page 70

Collision resistance

You have only the cryptographic hash function at hand. It’s hard to find two different inputs that result in
the same hash.

Different

SHA256

V7
X

Collision resistance

## Page 71

Pre-image resistance

You have the hash function and a hash. It’s hard to find a pre-image of that hash.

o

SHA256

334d016£755cd6dc
58c53a86e183882f
8ec14f£52£b053458
87c8a5edd42c87b7

Pre-image resistance

## Page 72

Second-pre-image resistance

You have the hash function and a pre-image (and thus the hash of that pre-image). It’s hard to find another

pre-image with the same hash.

Hello! =

| |

SHA256

\ ¢

334d016£755cd6dc
58c53a86e183882f
8ec14£52£b053458
87c8a5edd42c87b7

Second-pre-image resistance

## Page 73

512 bits

SHA-512 Overview

Augmented message: multiple of 1024-bit blocks

A

Block 1

512 bits

Initial
value

L___

Vv

Block 2 Block N

512 bits see 512 bits] —>[512 bits]

Message
digest

## Page 74

Some well-known hash

Name

SHA256

SHAS12

RIPEMD160

SHA-1

MDS

Bits

256

512

160

160

128

functions

Secure so far?

Yes

Yes

Yes
No. A collision has been found.

No. Collisions can be trivially created. The algorithm is also
vulnerable to pre-image attacks, but not trivially.

Used in

Bitcoin?

Yes

Yes, in some
wallets

Yes
No

No

## Page 75

Patterns of Hashing Data

• Independent hashing
• Repeated hashing
• Combined hashing
• Sequential hashing
• Hierarchical hashing

Courtesy: Blockchain Basics: A Non-Technical Introduction in 25 Steps by Daniel Drescher

## Page 76

Types of Hashing

• Independent hashing

• Repeated hashing

## Page 77

Types of Hashing

• Combined hashing

• Sequential hashing

## Page 78

Types of Hashing

• Hierarchical hashing

## Page 79

Digital Signatures

Physical
.
Person Signature
Digital
098dfe2e4dlca96d INxAs70FDr80ywy4bt5uY
a810e7deldbbf945 Piv/09£fIMW+04U3sJUfgV
e5b529650b8cae2a 39A2k8BKZoFRHBXm8AJeQ
59d045c98c8c96c9 wnroNb7gagg90Mj7Vp2we
l+c=

Private key Digital signature

## Page 80

Diaital Sianature

Alice’s | M: Message Alice’s
private key, S: Signature

t

I 1
1
Sa (M, S) Pe
Alice
: Alice’s M: Message Alice’s
‘ M private key | S: Signature | public key

Digest } s Digest }

Sign ' | Verify

## Page 81

Digital Signature

•  A digital signature needs a public-key system. The signer signs with her private key; the verifier verifies
with the signer’s public key.
•  A cryptosystem uses the public and private keys of the receiver; a digital signature uses the private and
public keys of the sender.

## Page 82

Digital Signatures

A private key is Private key Publickey You need to give your public = Fred keeps your
a huge random isusedto isusedto key to Fred beforehand. Fred _ public key and
number. create verify needs to know that this public remembers
signatures. signatures. key is actually yours. that it’s yours.
Fred
y Pub,
Use the Verify the
private key | Hi Fred! Here's the cat a signature.
to calculate picture | promised you. Here
the public is my digital signature for it: :
key. t 2) v ro
Geauae |/ Digital C3 )
Sign the cat — deiiiaia attached
picture. Attachment: Catjpg cat picture

4

Email from you to Fred

## Page 83

Digital Signatures

Preparation:
Generate key pair

59d045c98c8c96c9

Huge secret random number;
extremely hard to guess

Impossible to go backward
from public key to private key

ye John’s public key:

O) esmcnice
098dfe2e4dica9ed 035541a13851a3742
[-— a8loe7deldbb£945 ——>] 44, [> 489fdddeef21bel3c
generator e5b529650b8cae2a ¥ = y labb85e053222c0d
59d045c98c8c96c9 CONE ED b£3703ba218dc1£3
Store safe and secure . dies . Thanks
on John’s hard drive. = edie John! I'll
J h Name Public key \ my public +
key. write it
Cafe R
098dfe2e4d1ca96d
a810e7deldbb£945 John Lg
@5b529650b8caeza

Lisa keeps all public of

keys in a table.

2)

Sign

10CT to Caf

Later: John wants a cookie

sa, please move

/John

Email to Lisa ~

Message:

1, Lisa, please move 10CT

Verify

to Cafe. /John

cn ee

Signature:

Signing function
needs a message
and a private key.

INxAs70FDr80ywy4bt 5uYP
Iv/09fIMW+04U3sJU£gV39
A2k8BKzoFRHBXm8AJeQwnr
oNb7qagg90Mj 7Vp2wel+c=

Lisa

## Page 84

Preparation:
Generate key pair

Random

Store safe and secure

Huge secret random number;
extremely hard to guess

Digital Signatures

Impossible to go backward
from public key to private key

John’s private key:
098dfe2e4dlca96da

number |——* a810e7deldbb945 ——>|
generator e5b529650b8cae2a C = y
59d045c98c8c96c9 CENTRED

T san public key:

035541a13851a3742
[— _ 489fdddeef21bel3c
labb85e053222c0d

bf£3703ba218dc1f£3

Hello
Lisa! Here's

Thanks

, ‘ ‘
on John’s hard drive. Nene ROplokey ( rm pubes John! ! i]
key write it
Cafe ra070sdsedzabervesarez30077i2
098dfe2e4dlca96da
a810e7deldbb£945 John rectus =
e5b529650b8cae2a
59d045c98c8c96c9 Lisa keeps all public at
keys in a table. Lisa
== == "Later Jehg wants a cookie
- ane =~
a
7 sa, please move C3]
0 10CT to Cafe. /John
1 A Email to Li §®
mail to Lisa
YY \ Verify
Si
| “on Message: 4 I
\, Lisa, please move 10CT
\ to Cafe. /John
Signature: LZ
N INxAs70FDr80ywy4bt 5uYP:
Iv/09fJMW+04U3sJUFGYS9 ;
Signing function A2k8BKzoFRHBXm8ggeQwnr Lisa
needs a message ~ ONb7qaggQOMi/p2wel+c=
and a private key. —=—

Lisa,
10CT to Cafe

Keeps the signature
short no matter the ——~__,
length of the message

John reads this from
his hard drive.

\

\

John’s private key:
098dfe2e4dlca96d
a810e7deldbbf945 ——————_+|
e5b529650b8cae2a
59d045c98c8c96c9

please move
/John

Email to Lisa

!

Encrypt

Message:

Lisa, please move 10CT
to Cafe. /John

>

<[

Signature:

INxAs70FDr80ywy4bt 5uYP
Iv/09fJMW+04U3sJUfgV39
A2k8BKZoFRHBXm8AJeQwnr
oNb7qagg90Mj 7Vp2wel+c=

Only John could have
created this signature.
He’s the only one with

access to his private key.

INxAs70FDr80ywy4bt 5uYP
Iv/09£JMW+04U3sJU£gV39
A2k8BKzoFRHBXm8AJeQwnr
oNb7qagg90QMj 7Vp2wel+c=

## Page 85

Digital Sianatures

Preparation:
Generate key pair

Huge secret random number;
extremely hard to guess

Impossible to go backward
from public key to private key

T san public key:

o John’s private key:
Random 098dfe2e4dica96d 035541a13851a3742
number |———* a810e7deldbbf945 ——>] 4. 489fdddeef21be13c
generator e5b529650b8caeza u = y labb85e053222c0d
59d045c98c8c96c9 CENTRED bf£3703ba218dc1£3
Store safe and secure ¢ diene Thanks
n John’s hard drive. isal Here's 1"
on John’s hard drive Name Public key | my public eee

Loe down.

Cafe
098dfe2e4dica96d

a810e7deldbbf945 John

e5b529650b8cae2a

59d045c98c8c96c9 Lisa keeps all

public ws

keys in a table.

Lisa

Later: John wants a

(2) isa, please move
10CT to Cafe. /John"

Email to Lisa \
y

cookie

John’s public key decrypts the

!
Name Public key hash that John encrypted They match! The
with his private key. signature was made
\ with John’s private key!
John terion? Decrypt + Se — \
_— Email to Lisa
Compare
Message: 4
Lisa, please move 10CT i] (A} o {
to Cafe. /John = ZB
Signature: v Adefins
INxAs70FDr80ywy4bt 5uYP
Iv/09£JMW+04U3sJU£gV39
A2k8BKzoFRHBXm8AJeQwnr

oNb7qagg9QMj 7Vp2wel+c= ©

Verify
i T
Sion Message: \ |
\, Lisa, please hove 10CT ]
to Cafe. /Johne =
Signature:
INXAs70FDr80ywy4bt 3uXg -
Iv/09£IMW+04U3SJUEGV39™ | ey >...
Signing function A2k8BKzoFRHBXm8AJeQwnr =-_— Lisa
needs a message ONb7qagg90Mj 7Vp2welt+c=
and a private key.

## Page 86

Demo

• https://learn.pkiindia.in/index.html
