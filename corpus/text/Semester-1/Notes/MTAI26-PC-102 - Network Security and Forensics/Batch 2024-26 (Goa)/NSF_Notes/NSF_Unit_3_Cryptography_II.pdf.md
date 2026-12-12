---
id: "b9cfa65efaf0"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_II"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Goa)/NSF_Notes/NSF_Unit_3_Cryptography_II.pdf"
file_name: "NSF_Unit_3_Cryptography_II.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_II.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_II.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_II.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 53
chars: 17192
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_II

## Page 1

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Essentials of Cyber Security and Cyber Warfare

Dr. Lokesh Chouhan
Associate Professor

E-Mail: Lokeshchouhan@gmail.com, Lokesh.chouhan_goa@nfsu.ac.in
Mob: +91-898924399, 9827235155

## Page 2

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Information Security
CSD-410

 Instructor: Dr. Lokesh Chouhan
Assistant Professor
 Computer Science and Engineering (CSE) Department
National Institute of Technology (NIT)
Hamirpur (H.P.) INDIA
E-Mail: Lokeshchouhan@gmail.com, lokesh@nith.ac.in
Mob: +91-898924399, 9827235155

## Page 3

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Unit 4

Public Key
Cryptography

## Page 4

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Private-Key Cryptography

traditional private/secret/single key
cryptography uses one key
shared by both sender and receiver
if this key is disclosed communications are
compromised
also is symmetric, parties are equal
hence does not protect sender from receiver
forging a message & claiming is sent by sender

4

## Page 5

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Cryptography

• probably most significant advance in the 3000
year history of cryptography
• uses two keys – a public & a private key
• asymmetric since parties are not equal
• uses clever application of number theoretic
concepts to function
• complements rather than replaces private key
crypto

5

## Page 6

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Why Public-Key Cryptography?

• developed to address two key issues:
– key distribution – how to have secure
communications in general without having to trust
a KDC with your key
– digital signatures – how to verify a message
comes intact from the claimed sender
• public invention due to Whitfield Diffie &
Martin Hellman at Stanford Uni in 1976
– known earlier in classified community

6

## Page 7

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Cryptography

• public-key/two-key/asymmetric cryptography involves
the use of two keys:
– a public-key, which may be known by anybody, and can be
used to encrypt messages, and verify signatures
– a related private-key, known only to the recipient, used to
decrypt messages, and sign (create) signatures
•  infeasible to determine private key from public
•  is asymmetric because
– those who encrypt messages or verify signatures cannot
decrypt messages or create signatures

7

## Page 8

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Cryptography

8

## Page 9

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Symmetric vs Public-Key

9

## Page 10

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Cryptosystems

10

## Page 11

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Applications

• can classify uses into 3 categories:
– encryption/decryption (provide secrecy)
– digital signatures (provide authentication)
– key exchange (of session keys)
• some algorithms are suitable for all uses,
others are specific to one

11

## Page 12

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Requirements

• Public-Key algorithms rely on two keys where:
– it is computationally infeasible to find decryption key
knowing only algorithm & encryption key
– it is computationally easy to en/decrypt messages when
the relevant (en/decrypt) key is known
– either of the two related keys can be used for encryption,
with the other used for decryption (for some algorithms)
• these are formidable requirements which only
a few algorithms have satisfied

12

## Page 13

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

One-way functions

• Most common functions are invertible; for any
F(x) = y, there is an F-1(y) = x.
– Multiplication and division
– DES
• A function which is easy to compute in one
direction, but hard to compute in the other, is
known as a one-way function.
– Hashing, modular arithmetic.
• A one-way function that can be easily inverted
with an additional piece of knowledge is called a
trapdoor one-way function.

13

## Page 14

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

One-way functions

• Public key encryption is based on the
existence of trapdoor one-way functions.
– Encryption with the public key is easy.
– Decryption is computationally hard.
– Knowledge of the private key opens the trapdoor,
making inversion easy.
• Password systems also use one-way functions.

14

## Page 15

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public-Key Requirements

• need a trapdoor one-way function
• one-way function has
– Y = f(X) easy
– X = f–1(Y) infeasible
• a trap-door one-way function has
– Y =      easy, if k and X are known           fk(X)
– X =  –1(Y) easy, if k and Y are known             fk
– X =  –1(Y) infeasible, if Y known but k not known             fk
• a practical public-key scheme depends on a
suitable trap-door one-way function

15

## Page 16

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Modular Arithmetic

• RSA’s security is based on modular
arithmetic.
a = b (mod n) <-> there is a q such that a-b=qn
b is the remainder after dividing a by n
23 = 3 (mod 5)
• A set {0,1,…,n-1} is closed under modular
addition and multiplication.
• (a(mod n) + b(mod n))(mod n) = (a+b) (mod n)
• (ab)(mod n) = (a(mod n) b(mod n))(mod n)

16

## Page 17

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Identities and Inverses

• An identity is a number that maps a number to
itself under some operation.
0 in normal addition, 1 in multiplication.
• An inverse is a number (within the input set) and
maps a given number to the identity
X * 1/X, X + -X in integer math
• We are particularly interested in multiplicative
inverses for modular arithmetic.
(ab) = 1 (mod n)

17

## Page 18

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Multiplicative Inverses

• 3 and 2 are multiplicative inverses mod 5.
• 7 and 6 are multiplicative inverses mod 41.
• 5 and 2 are multiplicative inverses mod 9.

• For n > 1, if a and n are relatively prime,
there is a unique x such that
– ax = 1 (mod n)

18

## Page 19

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

More preliminaries

• Fermat’s Little Theorem:
– If p is prime, then for all a:
•  ap-1 = 1 (mod p)

• Chinese Remainder Thm (corollary)
If p and q are prime, then for all x and a:
x = a(mod p) and x = a(mod q) iff x=a mod(pq)

• These are needed to prove RSA’s correctness.

19

## Page 20

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA

by Rivest, Shamir & Adleman of MIT in 1977
best known & widely used public-key scheme
based on exponentiation in a finite (Galois) field over
integers modulo a prime
nb. exponentiation takes O((log n)3) operations (easy)
uses large integers (eg. 1024 bits)
security due to cost of factoring large numbers
nb. factorization takes O(e log n log log n) operations (hard)

20

## Page 21

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

The RSA Algorithm

•  Pick two large (100 digit) primes p and q.
• Let n = pq
•  Select a relatively small integer d that is prime to
(p-1)(q-1)
• Find e, the multiplicative inverse of d mod (p-1)(q-1)
•  (d,n) is the public key. To encrypt M, compute
– En(M) = Me(mod n)=C
•  (e,n) is the private key. To decrypt C, compute
– De(C) = Cd(mod n)=M

21

## Page 22

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA En/decryption

• to encrypt a message M the sender:
– obtains public key of recipient PU={e,n}
– computes: C = Me mod n, where 0≤M<n
• to decrypt the ciphertext C the owner:
– uses their private key PR={d,n}
– computes: M = Cd mod n
• note that the message M must be smaller
than the modulus n (block if needed)

22

## Page 23

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Why RSA Works

• because of Euler's Theorem:
– aø(n)mod n = 1 where gcd(a,n)=1

•  in RSA have:
n=p.q
ø(n)=(p-1)(q-1)
carefully chose e & d to be inverses mod ø(n)
hence e.d=1+k.ø(n) for some k

• hence :
Cd = Me.d = M1+k.ø(n) = M1.(Mø(n))k
= M1.(1)k = M1 = M mod n

23

## Page 24

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Correctness of RSA
• To show RSA is correct, we must show that
encryption and decryption are inverse
functions:
En(De(M)) = De(En(M)) = M = Med (mod n)
Since d and e are multiplicative inverses, there
is a k such that:
ed=1+ kn = 1 + k(p-1)(q-1)
Med = M1+k(p-1)(q-1) = M*(Mp-1)k(q-1)
By Fermat: Mp-1=1(mod p)
Med = M(1)k(q-1)(mod p) = M(mod p)

24

## Page 25

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Correctness of RSA

• Med = M(1)k(q-1)(mod p) = M(mod p)
• Med = M(1)k(q-1)(mod q) = M(mod q)
• By Chinese Remainder Thm, we get:
• Med = M (mod p) M (mod q) =
M (mod pq) = M (mod n)

• Therefore, RSA reproduces the original
message and is correct.

25

## Page 26

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA Example - Key Setup

1.  Select primes: p=17 & q=11
2.  Calculate    n = pq =17 x 11=187
3.  Calculate    ø(n)=(p–1)(q-1)=16x10=160
4.  Select e: gcd(e,160)=1; choose e=7
5.  Determine d: de=1 mod 160 and d < 160
Value is d=23 since 23x7=161= 10x160+1
6.  Publish public key PU={7,187}
7.  Keep secret private key PR={23,187}

26

## Page 27

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA Example - En/Decryption

sample RSA encryption/decryption is:
given message M = 88 (nb. 88<187)
encryption:
C = 887 mod 187 = 11

decryption:
M = 1123 mod 187 = 88

27

## Page 28

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Question

• p = 11, q = 13
• M=42
Obtain:
1) Public Key
2) Private key
3) Cipher Text

Dr. Lokesh Chouhan || Cyber Security
28
and Digital Forensics

## Page 29

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA example 1
• Let p = 11, q = 13
• n = pq = 143
• (p-1)(q-1) = 120 = 3 x 23 x 5
• Possible d: 7, 11, 13, 17, … (let’s use 7)
• Find e: e*7 = 1(mod 120) = 103
• Public key: (7, 143)
• Private key: (103, 143)
• En(42) = 427 (mod 143) = 81
• De(81) = 81103(mod 143) = 42

## Page 30

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

30

## Page 31

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Question

• p = 61, q = 53
• M=4
Obtain:
1) Public Key
2) Private key
3) Cipher Text

Dr. Lokesh Chouhan || Cyber Security
31
and Digital Forensics

## Page 32

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

32

## Page 33

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA example 2
• Let p = 11, q = 3, M=7
• Find
Public, Private, cihertext and Decihpertext?

## Page 34

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA example 2
• Let p = 11, q = 3, M=7
• n = pq = 33
• (p-1)(q-1) = 20
• Possible d: 3, 7, 11, 13, 17, … (let’s use 7)
• Find e: e*3 = 1(mod 20) = 7
• Public key: (3, 33)
• Private key: (7, 33)
• En(7) = 73 (mod 33) = 13
• De(13) = 137(mod 33) = 7

## Page 35

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA example 3
• Let P = 53 and Q = 59,
• Now we will encrypt “HI” :

## Page 36

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
RSA example 3
• Convert letters to numbers :
H = 8 and I = 9
M=89

• Choose e= 3

## Page 37

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA example 3

• Public Key (e,n) =
Public Key (and e = 3, n = 3127 ) and
• Private Key(d,n)
Private Key(d = 2011, 3127)
• Cipher Text = 89e mod 3127
C= 1394
• Decipher = 1394d mod3127
M=89

## Page 38

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Exponentiation

• can use the Square and Multiply Algorithm
• a fast, efficient algorithm for exponentiation
• concept is based on repeatedly squaring base
• and multiplying in the ones that are needed to
compute the result
• look at binary representation of exponent
• only takes       n) multiples for number n            O(log2
– eg. 75 = 74.71 = 3.7 = 10 mod 11
– eg. 3129 = 3128.31 = 5.3 = 4 mod 11

38

## Page 39

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Exponentiation

c = 0; f = 1
for i = k downto 0
do c = 2 x c
f = (f x f) mod n
if bi == 1 then
c = c + 1
f = (f x a) mod n
return f

39

## Page 40

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Efficient Encryption

• encryption uses exponentiation to power e
• hence if e small, this will be faster
– often choose e=65537 (216-1)
– also see choices of e=3 or e=17
• but if e too small (eg e=3) can attack
– using Chinese remainder theorem & 3 messages
with different modulii
•  if e fixed must ensure gcd(e,ø(n))=1
– ie reject any p or q not relatively prime to e

40

## Page 41

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Efficient Decryption

• decryption uses exponentiation to power d
– this is likely large, insecure if not
• can use the Chinese Remainder Theorem
(CRT) to compute mod p & q separately. then
combine to get desired answer
– approx 4 times faster than doing directly
• only owner of private key who knows values
of p & q can use this technique

41

## Page 42

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA Key Generation

• users of RSA must:
– determine two primes at random p, q
– select either e or d and compute the other
• primes p,q must not be easily derived from
modulus n=p.q
– means must be sufficiently large
– typically guess and use probabilistic test
• exponents e, d are inverses, so use Inverse
algorithm to compute the other

42

## Page 43

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Security of Public Key Schemes

like private key schemes brute force exhaustive
search attack is always theoretically possible
but keys used are too large (>512bits)
security relies on a large enough difference in
difficulty between easy (en/decrypt) and hard
(cryptanalyse) problems
more generally the hard problem is known, but is
made hard enough to be impractical to break
requires the use of very large numbers
hence is slow compared to private key schemes

43

## Page 44

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

RSA Security

• possible approaches to attacking RSA are:
– brute force key search - infeasible given size of
numbers
– mathematical attacks - based on difficulty of
computing ø(n), by factoring modulus n
– timing attacks - on running of decryption
– chosen ciphertext attacks - given properties of RSA

44

## Page 45

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Factoring Problem

• mathematical approach takes 3 forms:
– factor n=p.q, hence compute ø(n) and then d
– determine ø(n) directly and compute d
– find d directly
•  currently believe all equivalent to factoring
– have seen slow improvements over the years
• as of May-05 best is 200 decimal digits (663) bit with LS
– biggest improvement comes from improved algorithm
•  cf QS to GHFS to LS
– currently assume 1024-2048 bit RSA is secure
• ensure p, q of similar size and matching other constraints

45

## Page 46

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Strengths of RSA

• No prior communication needed
• Highly secure (for large enough keys)
• Well-understood
• Allows both encryption and signing

46

## Page 47

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Weaknesses of RSA

• Large keys needed (1024 bits is current
standard)
• Relatively slow
– Not suitable for very large messages
• Public keys must still be distributed safely.

47

## Page 48

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University

Progress in Factoring

48

## Page 49

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Progress in
 Factoring

49

## Page 50

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Timing Attacks

• developed by Paul Kocher in mid-1990’s
•  exploit timing variations in operations
– eg. multiplying by small vs large number
– or IF's varying which instructions executed
•  infer operand size based on time taken
• RSA exploits time taken in exponentiation
• countermeasures
– use constant exponentiation time
– add random delays
– blind values used in calculations

50

## Page 51

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Chosen Ciphertext Attacks

RSA is vulnerable to a Chosen Ciphertext
Attack (CCA)
attackers chooses ciphertexts & gets
decrypted plaintext back
choose ciphertext to exploit properties of RSA
to provide info to help cryptanalysis
can counter with random pad of plaintext
or use Optimal Asymmetric Encryption
Padding (OASP)

51

## Page 52

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Optimal
Asymmetric
Encryption
Padding (OASP)

52

## Page 53

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Summary

• have considered:
– principles of public-key cryptography
– RSA algorithm, implementation, security

53
