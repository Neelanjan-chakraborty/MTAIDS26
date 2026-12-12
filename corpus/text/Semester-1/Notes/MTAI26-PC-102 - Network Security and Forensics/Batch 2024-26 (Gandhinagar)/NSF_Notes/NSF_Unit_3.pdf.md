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
chars: 10803
extraction: "pdf-text"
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

## Page 11

Principle of Security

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

_(no text on this page)_

## Page 24

_(no text on this page)_

## Page 25

Additive Cipher/Shift Cipher/Caesar Cipher

## Page 26

_(no text on this page)_

## Page 27

_(no text on this page)_

## Page 28

_(no text on this page)_

## Page 29

_(no text on this page)_

## Page 30

Note

The shift cipher is sometimes referred to
 as the Caesar cipher. (monoalphabetic)

30.30

## Page 31

CryptAnalysis
BruteForce Attack

## Page 32

_(no text on this page)_

## Page 33

Crypt-Analysis
Statistical Attack

## Page 34

_(no text on this page)_

## Page 35

_(no text on this page)_

## Page 36

Polyalphabetic Ciphers

## Page 37

Vigenère Cipher

## Page 38

_(no text on this page)_

## Page 39

Transposition Ciphers

## Page 40

Keyless Transposition Cipher

## Page 41

Keyless Transposition Cipher

## Page 42

Key Transposition Cipher

## Page 43

Combination Transposition
Cipher

## Page 44

XOR cipher

 30.44

## Page 45

Rotation cipher

 30.45

## Page 46

S-box (substitution box)

 30.46

## Page 47

P-boxes (permutation box): straight, expansion, and compression

30.47

## Page 48

DES (Data Encryption Standard)

 30.48

## Page 49

One round in DES ciphers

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

_(no text on this page)_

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

_(no text on this page)_

## Page 71

_(no text on this page)_

## Page 72

_(no text on this page)_

## Page 73

SHA-512 Overview

## Page 74

Some well-known hash
functions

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

## Page 80

Digital Signature

## Page 81

Digital Signature

•  A digital signature needs a public-key system. The signer signs with her private key; the verifier verifies
with the signer’s public key.
•  A cryptosystem uses the public and private keys of the receiver; a digital signature uses the private and
public keys of the sender.

## Page 82

Digital Signatures

## Page 83

Digital Signatures

## Page 84

Digital Signatures

## Page 85

Digital Signatures

## Page 86

Demo

• https://learn.pkiindia.in/index.html
