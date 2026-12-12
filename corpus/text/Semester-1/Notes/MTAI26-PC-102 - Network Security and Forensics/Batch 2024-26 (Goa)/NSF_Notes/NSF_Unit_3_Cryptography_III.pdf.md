---
id: "1d8d8ae54866"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_III"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Goa)/NSF_Notes/NSF_Unit_3_Cryptography_III.pdf"
file_name: "NSF_Unit_3_Cryptography_III.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_III.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_III.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_III.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 48
chars: 16829
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_III

## Page 1

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

D-H Key Exchange and ECC

Dr. Lokesh Chouhan
Associate Professor

 E-Mail: Lokeshchouhan@gmail.com, Lokesh.chouhan_goa@nfsu.ac.in
Mob: +91-898924399, 9827235155

## Page 2

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Unit 4

Public Key
Cryptography-III

## Page 3

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Public Key Cryptosystem (PKCS)

BOB

## Page 4

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Encryption / Decryption

## Page 5

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

• First public-key type scheme proposed
• by Diffie & Hellman in 1976 along with the
exposition of public key concepts
– note: now know that Williamson (UK CESG)
secretly proposed the concept in 1970
•  is a practical method for public exchange of a
secret key
• used in a number of commercial products

## Page 6

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

• a public-key distribution scheme
– cannot be used to exchange an arbitrary message
– rather it can establish a common key
– known only to the two participants
• value of key depends on the participants (and their
private and public key information)
• based on exponentiation in a finite (Galois) field
(modulo a prime or a polynomial) - easy
•  security relies on the difficulty of computing discrete
logarithms (similar to factoring) – hard

## Page 7

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Key Exchange

## Page 8

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Setup

•  all users agree on global parameters:
1.  large prime integer or polynomial q
2. a being a primitive root mod q
• each user (eg. A) generates their key
– chooses a secret key (number): xA < q
xA  – compute their public key: yA = a  mod q
• each user makes public that key yA

## Page 9

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Setup

• B user will aslo generates their key
– chooses a secret key (number): xB < q
xB  – compute their public key: yB = a  mod q
• each user makes public that key yB

## Page 10

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

• Shared session key for users A & B is                                        KAB:
– which B can compute
xB
KAB  = yA  mod q
– which A can compute
xA
KAB  = yB  mod q
xA.xB
• ZA=ZB=KAB = a    mod q
•       is used as session key in private-key encryption  KAB
scheme between Alice and Bob
•  if Alice and Bob subsequently communicate, they
will have the same key as before, unless they choose
new public-keys
• attacker needs an x, must solve discrete log

## Page 11

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Color Shades

Try to Identify the colors?

Dr. Lokesh Chouhan || Cyber Security
11
and Digital Forensics

## Page 12

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Color Shades

•       Pink                    Blue

Dr. Lokesh Chouhan || Cyber Security
12
and Digital Forensics

## Page 13

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Color Shades

•       Pink                    Blue

Dr. Lokesh Chouhan || Cyber Security
13
and Digital Forensics

## Page 14

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

Dr. Lokesh Chouhan || Cyber Security
14
and Digital Forensics

## Page 15

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Example

• users Alice & Bob who wish to swap keys:
• agree on prime q=353 and a=3
•  select random secret keys:
– A chooses xA=97,
– B chooses xB=233
• compute respective public keys:
97
(Alice)   – yA=3   mod 353 = 40
233
(Bob)   – yB=3   mod 353 = 248
• compute shared session key as:
xA                     97
(Alice)   – KAB= yB  mod 353 = 248  = 160
xB                   233
(Bob)   – KAB= yA  mod 353 = 40   = 160

## Page 16

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Example

• Global Parameters:
– q=13 and
– a=g=6
• XA=5
• XB=4

• Find
– Public Key
– Private Key
– Shared Session Key

## Page 17

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

## Page 18

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Example

• Global Parameters:
– q=23 and
– a=g=11
• XA=6
• XB=5

• Find
– Public Key
– Private Key
– Shared Session Key

## Page 19

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange

## Page 20

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange Example

• Que: Calculate ZA or KAB
•  p=11,
• a=2,
xA = 9,
xB = 4.

## Page 21

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Diffie-Hellman Key Exchange Ex 1

•  Here p=11, g=2,   = 9,  = 4. So   = 2x  29(mod 11).                    xA     xB       yA   A=
•  You can find this most easily by finding 22=4, 24= 42= 16 (mod 11), 28=
(24)2 52= 25 3 (mod 11), and finally 29= 2 x 28 2 x 3 = 6.
•  So   = 6.      yA
•   Similary, 2x  24= 16 5 (mod 11), so   = 5.            B=                       yB
•  The secret shared key    is the remainder of    x  59(mod 11).                           zA                    yB A=
•  So find 52= 25 3 (mod 11), 54= (52)2 32= 9 (mod 11), 58= (54)2 92= 81 4
(mod 11), 59= 5 x 58 5 x 4 = 20 9 (mod 11).
•  As a check,    is the remainder of    x  64(mod 11).                zB                   yA B=
•  62= 36 3 (mod 11) so 64= (62)2 32= 9 (mod 11), which checks.
•  So  =  = 9.       zA   zB

## Page 22

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Key Exchange Protocols

• users could create random private/public D-H
keys each time they communicate
• users could create a known private/public D-H
key and publish in a directory, then consulted
and used to securely communicate with them
• both of these are vulnerable to a meet-in-the-
Middle Attack
• authentication of the keys is needed

## Page 23

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Man-in-the-Middle Attack

1.  Darth prepares by creating two private / public keys
2.  Alice transmits her public key to Bob
3.  Darth intercepts this and transmits his first public key to Bob.
Darth also calculates a shared key with Alice
4.  Bob receives the public key and calculates the shared key (with
Darth instead of Alice)
5.  Bob transmits his public key to Alice
6.  Darth intercepts this and transmits his second public key to
Alice. Darth calculates a shared key with Bob
7.  Alice receives the key and calculates the shared key (with Darth
instead of Bob)
  Darth can then intercept, decrypt, re-encrypt, forward all
messages between Alice & Bob

## Page 24

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Man-in-the-Middle Attack

## Page 25

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 26

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Man-in-the-Middle Attack Example

## Page 27

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Man-in-the-Middle Attack Example

## Page 28

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Elliptic Curve Cryptography
• majority of public-key crypto (RSA, D-H) use
either integer or polynomial arithmetic with
very large numbers/polynomials
• imposes a significant load in storing and
processing keys and messages
• an alternative is to use elliptic curves
• offers same security with smaller bit sizes
• newer, but not as well analysed

## Page 29

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Real Elliptic Curves
• an elliptic curve is defined by an equation in
two variables x & y, with coefficients
• variables and coefficients are restricted to
elements in a finite field (in Cryptography)
• consider a cubic elliptic curve of form
– y2 = x3 + ax + b
– where x,y,a,b are all real numbers
– also define Zero Point O
• consider set of points E(a,b) that satisfy
• have addition operation for elliptic curve
– geometrically sum of P+Q is reflection of the
intersection R

## Page 30

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Real Elliptic Curves
• Elliptic curves are not  ellipses. They are so
 named because they are described by cubic
equations, similar to those used for calculating
the circumference of an ellipse.
• For  our  purpose,  we  can  consider  cubic
equations for elliptic curves of the form shown
here.
• An elliptic curve is a single element denoted O
and called the point at infinity or the zero point.

## Page 31

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Real Elliptic Curves
• Now, consider the set of points E(a, b) consisting
of all of the points (x, y) that satisfy this equation
together with the element O.
• Using a different value of the pair (a, b) results in
a different set E(a, b).
• Can derive an algebraic interpretation of addition,
based on computing gradient of tangent and then
solving for intersection with curve. There is also
an algebraic description of additions over elliptic
curves (refer Book).

## Page 32

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Real Elliptic Curve Example

## Page 33

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Real Elliptic Curve Example
•  If three points on an elliptic curve lie on a straight
line, their sum is O. hence define addition as:
1. O    serves    as    the     additive     identity.
Thus O = –O; for any point P on the elliptic curve,
P + O = P. In what follows, we assume P <> O and Q
<> O.
2. The negative of a point P is the point with the same
x coordinate but the negative of the y coordinate;
that is,          if P = (x, y), then –P = (x, –y). These two
points can be joined by a vertical line & that P + (–P)
= P – P = O.

## Page 34

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Real Elliptic Curve Example
3. To add two  points P and Q  with  different x
coordinates, draw a straight line between them and
find the third point of intersection R.
4. There  is a unique point R that  is the point of
intersection (unless the line is tangent to the curve
at  either  P  or  Q,  in  which  case we  take
R = P or R = Q, respectively).
5. To form a group  structure, we need to define
addition on these three points as follows:
P + Q = –R. ie. P + Q to be the mirror image (with
respect to the x  axis) of the  third point of
intersection as shown on slide.

## Page 35

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Real Elliptic Curve Example

6. The geometric interpretation of the preceding
item also applies to two points, P and –P, with
the same x coordinate. The points are joined by
a vertical line, which can be viewed as also
intersecting the curve at the infinity point. We
therefore have P + (–P) = O, consistent with item
(2).
7.To double a point Q, draw the tangent line and
find the other point of intersection S.
Then Q + Q = 2Q = –S.
• With the preceding list of rules, it can be shown
that the set E(a, b) is an abelian group.

## Page 36

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Finite Elliptic Curves

• Elliptic curve cryptography (ECC) uses curves
whose variables & coefficients are finite
• have two families commonly used:
1. prime curves Ep(a,b) defined over Zp
• use integers modulo a prime
• best in software
2.  binary curves E2m(a,b) defined over GF(2n)
• use polynomials with binary coefficients
• best in hardware

## Page 37

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Elliptic Curve Cryptography

• ECC addition is analog of modulo multiply
• ECC repeated addition is analog of modulo
exponentiation
• need “hard” problem equiv to discrete log
– Q=kP, where Q,P belong to a prime curve
– is “easy” to compute Q given k,P
– but “hard” to find k given Q,P
– known as the elliptic curve logarithm problem
• Certicom example: E23(9,17)

## Page 38

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
•  Consider the group E23(9, 17).
•  This is the group defined by the equation
y2 mod 23 = (x3 + 9x + 17) mod 23.
•  What is the discrete logarithm k of Q = (4, 5) to the base P =
(16, 5)? The brute-force method is to compute multiples of P
until Q is found.
•  Thus P = (16, 5);
• 2P = (20, 20);
• 3P = (14, 14);
• 4P = (19, 20);
• 5P = (13, 10);
• 6P = (7, 3);
• 7P = (8, 7);
• 8P = (12, 17) ;
• 9P = (4, 5).
•  Because 9P = (4, 5) = Q, the discrete logarithm Q = (4, 5) to the
base P = (16, 5) is k = 9. In a real application, k would be so
large as to make the brute-force approach infeasible.

## Page 39

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

ECC Diffie-Hellman

• can do key exchange analogous to D-H
• users select a suitable curve Eq(a,b)
• select base point G=(x1,y1)
– with large order n s.t. nG=O
• A & B select private keys nA<n, nB<n
• compute public keys: PA=nAG, PB=nBG
• compute shared key: K=nAPB, K=nBPA
– same since K=nAnBG
• attacker would need to find k, hard

## Page 40

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

ECC Encryption/Decryption (ElGamal)

•  several alternatives, will consider simplest
• must first encode any message M as a point on the
elliptic curve Pm
•  select suitable curve & point G as in D-H
• each user chooses private key nA<n
• and computes public key PA=nAG
• to encrypt          Pm : Cm={kG, Pm+kPb}, k random
• decrypt   compute:        Cm
Pm+kPb–nB(kG) = Pm+k(nBG)–nB(kG) = Pm

## Page 41

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

ECC Security

• relies on elliptic curve logarithm problem
• fastest method is “Pollard rho method”
• compared to factoring, can use much smaller
key sizes than with RSA etc
• for equivalent key lengths computations are
roughly equivalent
• hence for similar security ECC offers significant
computational advantages

## Page 42

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Pros and Cons

• Pros
– Shorter Key Length
• Same level of security as RSA achieved at a much shorter key
length
– Better Security
• Secure because of the ECDLP
• Higher security per key-bit than RSA
– Higher Performance
• Shorter key-length ensures lesser power requirement – suitable in
wireless sensor applications and low power devices
• More computation per bit but overall lesser computational
expense or complexity due to lesser number of key bits

## Page 43

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Pros and Cons

• Cons
– Relatively newer field (not new now a days)
• Idea prevails that all the aspects of the topic may not have been
explored yet – possibly unknown vulnerabilities
• Doesn’t have widespread usage
– Not perfect
• Attacks still exist that can solve ECC (112 bit key length has been
publicly broken)
• Well known attacks are the Pollard’s Rho attack (complexity O(√n)
), Pohlig’s attack, Baby Step,Giant Step etc

## Page 44

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 Comparable Key Sizes for Equivalent Security

Symmetric       ECC-based       RSA/DSA
scheme        scheme                               (modulus size in
(key size in bits)  (size of n in bits)         bits)

56            112            512

80            160           1024

112            224           2048

128            256           3072

192            384           7680

256            512           15360

## Page 45

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 Pseudorandom Number Generation (PRNG) based
on Asymmetric Ciphers

asymmetric encryption algorithm produce
apparently random output
hence can be used to build a pseudorandom
number generator (PRNG)
much slower than symmetric algorithms
hence only use to generate a short
pseudorandom bit sequence (eg. key)

## Page 46

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

PRNG based on RSA

have Micali-Schnorr PRNG using RSA
in ANSI X9.82 and ISO 18031

## Page 47

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

PRNG based on ECC

• dual elliptic curve PRNG
– NIST SP 800-9, ANSI X9.82 and ISO 18031
• some controversy on security /inefficiency
• algorithm
for i = 1 to k do
set si = x(si-1 P )
set ri  = lsb240 (x(si Q))
end for
return r1 , . . . , rk
• only use if just have ECC

## Page 48

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Summary

• have considered:
– Diffie-Hellman key exchange
– ElGamal cryptography
– Elliptic Curve cryptography
– Pseudorandom Number Generation (PRNG) based
on Asymmetric Ciphers (RSA & ECC)
