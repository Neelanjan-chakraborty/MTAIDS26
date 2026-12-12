---
id: "cc693499bd1d"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_IV_Polynius_DES_AES"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Goa)/NSF_Notes/NSF_Unit_3_Cryptography_IV_Polynius_DES_AES.pdf"
file_name: "NSF_Unit_3_Cryptography_IV_Polynius_DES_AES.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_IV_Polynius_DES_AES.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_IV_Polynius_DES_AES.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Notes/NSF_Unit_3_Cryptography_IV_Polynius_DES_AES.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 110
chars: 34192
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_3_Cryptography_IV_Polynius_DES_AES

## Page 1

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Network Security

Dr. Lokesh Chouhan
Dean Academics and Associate Professor

E-Mail: Lokeshchouhan@gmail.com, Lokesh.chouhan_goa@nfsu.ac.in
Mob: 9827235155

## Page 2

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Polybius Square Cipher
• A  Polybius  Square  is  a  table  that  allows
someone to convert letters into numbers.
• To make the encryption little harder, this table
can  be  randomized  and  shared  with  the
recipient.
• In order to fit the 26 letters of the alphabet into
the 25 cells created by the table, the letters  ‘i’
and  ‘j’ are usually combined into a single cell.
Originally there was no such problem because
the Greek alphabet has 24 letters.

Dr. Lokesh Chouhan || Cyber Security and Digital
2
Forensics

## Page 3

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University
Polybius Square Cipher

Dr. Lokesh Chouhan || Cyber Security and Digital
3
Forensics

## Page 4

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University
Polybius Square Cipher
• Plaintext:
• ICC

• Ciphertext
• 241313

• Plaintext
• World Cup
• ?

Dr. Lokesh Chouhan || Cyber Security and Digital
4
Forensics

## Page 5

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Cryptographic
 Techniques

## Page 6

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Modern Block Ciphers

• will now look at modern block ciphers
• one of the most widely used types of cryptographic algorithms
• provide secrecy and/or authentication services
• in particular will introduce DES (Data Encryption Standard)

## Page 7

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Block vs Stream Ciphers

• block ciphers process messages in into blocks, each of which is
then en/decrypted
• like a substitution on very big characters
– 64-bits or more
• stream ciphers process messages a bit or byte at a time when
en/decrypting
• many current ciphers are block ciphers
• hence are focus of course

## Page 8

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 9

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Block Cipher Principles

• most symmetric block ciphers are based on a Feistel Cipher Structure
• needed since must be able to decrypt ciphertext to recover messages
efficiently
• block ciphers look like an extremely large substitution
• would need table of 264 entries for a 64-bit block
• instead create from smaller building blocks
• using idea of a product cipher

## Page 10

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Claude Shannon and Substitution-
Permutation Ciphers
•  in 1949 Claude Shannon introduced idea of
substitution-permutation (S-P) networks
– modern substitution-transposition product cipher
• these form the basis of modern block ciphers
• S-P networks are based on the two primitive
cryptographic operations we have seen before:
– substitution (S-box)
– permutation (P-box)
• provide confusion and diffusion of message

## Page 11

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Confusion and Diffusion
• cipher needs to completely obscure statistical properties of
original message
• a one-time pad does this
• more practically Shannon suggested combining elements to
obtain:
• diffusion – dissipates statistical structure of plaintext over bulk
of ciphertext
• confusion – makes relationship between ciphertext and key as
complex as possible

## Page 12

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Feistel Cipher Structure

• Horst Feistel devised the feistel cipher
– based on concept of invertible product cipher
• partitions input block into two halves
– process through multiple rounds which
– perform a substitution on left data half
– based on round function of right half & subkey
– then have permutation swapping halves
• implements Shannon’s substitution-permutation (SP) network
concept

## Page 13

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Feistel Cipher Structure

## Page 14

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Feistel Cipher Decryption

## Page 15

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Feistel Cipher Design Principles

• block size
– increasing size improves security, but slows cipher
• key size
– increasing size improves security, makes exhaustive key searching harder, but may slow cipher
• number of rounds
– increasing number improves security, but slows cipher
• subkey generation
– greater complexity can make analysis harder, but slows cipher
• round function
– greater complexity can make analysis harder, but slows cipher
•  fast software en/decryption & ease of analysis
– are more recent concerns for practical use and testing

## Page 16

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Data Encryption Standard (DES)

• most widely used block cipher in world
• adopted in 1977 by NBS (now NIST)
– as FIPS PUB 46
• encrypts 64-bit data using 56-bit key
• has widespread use
• has been considerable controversy over its security

## Page 17

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES History

• IBM developed Lucifer cipher
– by team led by Feistel
– used 64-bit data blocks with 128-bit key
• then redeveloped as a commercial cipher with input from NSA
and others
• in 1973 NBS issued request for proposals for a national cipher
standard
• IBM submitted their revised Lucifer which was eventually
accepted as the DES

## Page 18

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

DES Design Controversy

• although DES standard is public
• was considerable controversy over design
– in choice of 56-bit key (vs Lucifer 128-bit)
– and because design criteria were classified
• subsequent events and public analysis show in fact design was
appropriate
• DES has become widely used, esp in financial applications

## Page 19

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Encryption

 Data                          Key
an initial permutation of
- an initial                                          the key (PC1) which
permutation                                        selects 56-bits in two 28-
(IP)                                                                    bit halves

- 16 rounds of a
complex key
dependent
round function
involving
substitution                                                                        - 16 stages to generate the subkeys
and                                                         using a left circular shift and a
permutation                                                 permutation
functions

- a final
permutation,
being the inverse
of IP

## Page 20

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय               DES Round Structure
National Forensic Sciences University

Left Half i-1                                              Right Half i-1                                    Left Half Key i-1                       Right Half Key i-1

28                              28

32                                      Left Shift(s) i                              Left Shift(s) i

Expansion Permutation
Contraction Permutation
(permuted choice 2)
48
48
48

Round Key i

48

Keyed Substitution (8 S-Boxes)

32

Transposition (P-Box)

32
Mangler
Function
F
32

Mangled Right Half i-1

32

32

 Left Half i                                                Right Half i                                     Left Half Key i-1                       Right Half Key i-1

## Page 21

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

21

## Page 22

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

22

## Page 23

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Initial Permutation IP

•  first step of the data computation
• IP reorders the input data bits
• even bits to LH half, odd bits to RH half
• quite regular in structure (easy in h/w)
• see text Table 3.2
• example:

IP(675a6967 5e5a6b5a) = (ffb2194d 004df6fb)

## Page 24

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 25

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Initial Permutation IP

 Dr. Lokesh Chouhan || Cyber Security and Digital
25
Forensics

## Page 26

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Initial Permutation IP

## Page 27

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Inverse Initial Permutation
• The Inverse Initial Permutation is:

Dr. Lokesh Chouhan || Cyber Security and Digital
27
Forensics

## Page 28

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
IP-1

## Page 29

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 30

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Expansion Function (E)

32       1       2         3        4        5

4        5       6         7        8        9

8        9       10        11       12       13

12       13      14        15       16       17

16       17      18        19       20       21

20       21      22        23       24       25

24       25      26        27       28       29

28       29      30        31       32       1

## Page 31

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Expansion Function (E)

32       1       2         3        4        5

4        5       6         7        8        9

8        9       10        11       12       13

12       13      14        15       16       17

16       17      18        19       20       21

20       21      22        23       24       25

24       25      26        27       28       29

28       29      30        31       32       1

## Page 32

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Expansion Function (E)

Dr. Lokesh Chouhan || Cyber Security and Digital
32
Forensics

## Page 33

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Permutation

## Page 34

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Permutation Box P

S1             S2             S3             S4             S5             S6             S7             S8

 11   22   33   44   55   66   77   88   99  1010  1111  1212  1313  1414  1515  1616  1717  1818  1919  2020  2121  2222  2323  2424  2525  2626  2727  2828  2929  3030  3131  3232

1616  77  2020  2121  2929  1212  2828  1717  11  1515  2323  2626  55   1818  3131  1010   22   88   2424  1414  3232  2727   33   99  1919  1313  3030  66  2222  1111  44  2525

P-box applied at end of each round
Increases diffusion/avalanche effect

## Page 35

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Round Structure

• uses two 32-bit L & R halves
• as for any Feistel cipher can describe as:
Li = Ri–1
Ri = Li–1 xor F(Ri–1, Ki)
• takes 32-bit R half and 48-bit subkey and:
– expands R to 48-bits using perm E
– adds to subkey
– passes through 8 S-boxes to get 32-bit result
– finally permutes this using 32-bit perm P

## Page 36

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Round Function

## Page 37

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Round Structure

## Page 38

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 39

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Substitution Boxes S

• have eight S-boxes which map 6 to 4 bits
• each S-box is actually 4 little 4 bit boxes
– outer bits 1 & 6 (row bits) select one rows
– inner bits 2-5 (col bits) are substituted
– result is 8 lots of 4 bits, or 32 bits
• row selection depends on both data & key
– feature known as autoclaving (autokeying)
• example:
S(18 09 12 3d 11 17 38 39) = 5fd25e03

## Page 40

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 41

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
S-Box Example
Input:     011011
Outer bit:  011011 => 01
Middle Bits 011011 => 1101

Middle 4 bits of input

0000   0001   0010   0011   0100   0101   0110   0111   1000   1001   1010   1011   1100   1101   1110   1111 S5
00   0010   1100   0100   0001   0111   1010   1011   0110   1000   0101   0011   1111   1101   0000   1110   1001

01    1110   1011   0010   1100   0100   0111   1101   0001   0101   0000   1111   1010   0011   1001   1000   0110Outer
 bits        10   0100   0010   0001   1011   1010   1101   0111   1000   1111   1001   1100   0101   0110   0011   0000   1110

11    1011   1000   1100   0111   0001   1110   0010   1101   0110   1111   0000   1001   1010   0100   0101   0011

For example, an input "011011" has outer bits
"01" and inner bits "1101"; the corresponding
output would be "1001".

41

## Page 42

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Key Schedule

• forms subkeys used in each round
• consists of:
– initial permutation of the key (PC1) which selects
56-bits in two 28-bit halves
– 16 stages consisting of:
• selecting 24-bits from each half
• permuting them by PC2 for use in function f,
• rotating each half separately either 1 or 2 places
depending on the key rotation schedule K

## Page 43

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Key Generation

## Page 44

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Key Schedule

64-bit key with parity bits

1   2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28  29  30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56  57  58  59  60  61  62  63  64

 permuted
choice 1

57  49  41  33  25  17   9   1   58  50  42  34  26  18  10   2   59  51  43  35  27  19  11   3   60  52  44  36  63  55  47  39  31  23  15   7   62  54  46  38  30  22  14   6   61  53  45  37  29  21  13   5   28  20  12   4

 56-bit key    1   2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28  29  30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56

1   2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28          29  30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56
Left
Shift
2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28   1           30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56  29

1   2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28  29  30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48  49  50  51  52  53  54  55  56

permuted
choice 2

14  17  11  24   1   5   3   28  15   6   21  10  23  19  12   4   26   8   16   7   27  20  13   2                   41  52  31  37  47  55  30  40  51  45  33  48  44  49  39  56  34  53  46  42  50  36  29  32

 48-bit subkey        1   2   3   4   5   6   7   8   9   10  11  12  13  14  15  16  17  18  19  20  21  22  23  24  25  26  27  28  29  30  31  32  33  34  35  36  37  38  39  40  41  42  43  44  45  46  47  48

## Page 45

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Key 64 to 56
Every eighth bit is ignored and produces 56
bits.

Dr. Lokesh Chouhan || Cyber Security and Digital
45
Forensics

## Page 46

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Key 56

 Dr. Lokesh Chouhan || Cyber Security and Digital
46
Forensics

## Page 47

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Permutation Choice one (PC-1)

• 56 bits pass through a permutation Choice one (PC-1) and
displays as follows:

Dr. Lokesh Chouhan || Cyber Security and Digital
47
Forensics

## Page 48

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
PC-1

## Page 49

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

PC-2

## Page 50

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
DES Decryption

• decrypt must unwind steps of data computation
• with Feistel design, do encryption steps again
• using subkeys in reverse order (SK16 … SK1)
• note that IP undoes final FP step of encryption
•  1st round with SK16 undoes 16th encrypt round
• ….
• 16th round with SK1 undoes 1st encrypt round
• then final FP undoes initial encryption IP
• thus recovering original data value

## Page 51

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University
DES Example

## Page 52

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Avalanche Effect

• key desirable property of encryption alg
• where a change of one input or key bit results in changing
approx half output bits
• making attempts to “home-in” by guessing keys impossible
• DES exhibits strong avalanche

## Page 53

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Avalanche in DES

original

modified

## Page 54

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Strength of DES – Key Size

• 56-bit keys have 256 = 7.2 x 1016 values
• brute force search looks hard
• recent advances have shown is possible
– in 1997 on Internet in a few months
– in 1998 on dedicated h/w the Electronic Frontier Foundation (EFF) in
a few days
– in 1999 above combined in 22hrs!
•  still must be able to recognize plaintext
• now considering alternatives to DES

## Page 55

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Strength of DES – Timing Attacks

## Page 56

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

## Page 57

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Strength of DES – Timing Attacks

• attacks actual implementation of cipher
• use knowledge of consequences of implementation to derive
knowledge of some/all subkey bits
• specifically use fact that calculations can take varying times
depending on the value of the inputs to it
• particularly problematic on smartcards

## Page 58

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Strength of DES – Analytic Attacks
• now have several analytic attacks on DES
• these utilise some deep structure of the cipher
– by gathering information about encryptions
– can eventually recover some/all of the sub-key bits
– if necessary then exhaustively search for the rest
• generally these are statistical attacks
• include
– differential cryptanalysis
– linear cryptanalysis
– related key attacks

## Page 59

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis

• one of the most significant recent (public) advances in
cryptanalysis
• known by NSA in 70's cf DES design
• Murphy, Biham & Shamir published 1990
• powerful method to analyse block ciphers
• used to analyse most current block ciphers with varying
degrees of success
• DES reasonably resistant to it, cf Lucifer

## Page 60

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis

• a statistical attack against Feistel ciphers
• uses cipher structure not previously used
• design of S-P networks has output of function f influenced by
both input & key
• hence cannot trace values back through cipher without
knowing values of the key
• Differential Cryptanalysis compares two related pairs of
encryptions

## Page 61

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis Compares Pairs of
Encryptions
• with a known difference in the input
• searching for a known difference in output
• when same subkeys are used

## Page 62

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis

• have some input difference giving some output difference with
probability p
•  if find instances of some higher probability input / output
difference pairs occurring
• can infer subkey that was used in round
• then must iterate process over many rounds (with decreasing
probabilities)

## Page 63

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis

## Page 64

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Differential Cryptanalysis

•  perform attack by repeatedly encrypting plaintext pairs with known input XOR until
obtain desired output XOR
• when found
– if intermediate rounds match required XOR have a right pair
– if not then have a wrong pair, relative ratio is S/N for attack
•  can then deduce keys values for the rounds
– right pairs suggest same key bits
– wrong pairs give random values
•  for large numbers of rounds, probability is so low that more pairs are required than
exist with 64-bit inputs
•  Biham and Shamir have shown how a 13-round iterated characteristic can break the
full 16-round DES

## Page 65

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Linear Cryptanalysis

• another recent development
• also a statistical method
• must be iterated over rounds, with decreasing probabilities
• developed by Matsui et al in early 90's
• based on finding linear approximations
• can attack DES with 247 known plaintexts, still in practise
infeasible

## Page 66

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Linear Cryptanalysis

• find linear approximations with prob p != ½
P[i1,i2,...,ia](+)C[j1,j2,...,jb] =
K[k1,k2,...,kc]
where ia,jb,kc are bit locations in P,C,K
• gives linear equation for key bits
• get one key bit using max likelihood alg
• using a large number of trial encryptions
• effectiveness given by: |p–½|

## Page 67

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Block Cipher Design Principles

• basic principles still like Feistel in 1970’s
• number of rounds
– more is better, exhaustive search best attack
• function f:
– provides “confusion”, is nonlinear, avalanche
• key schedule
– complex subkey creation, key avalanche

## Page 68

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Modes of Operation

• block ciphers encrypt fixed size blocks
•  eg. DES encrypts 64-bit blocks, with 56-bit key
• need way to use in practise, given usually have arbitrary amount of
information to encrypt
• four were defined for DES in ANSI standard ANSI X3.106-1983 Modes of
Use
• subsequently now have 5 for DES and AES
• have two types of modes:
1.  block and (two block modes)
2.  stream modes (three stream modes)

## Page 69

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Electronic Codebook Book (ECB)

• message is broken into independent blocks
which are encrypted
• each block is a value which is substituted, like
a codebook, hence name
• each block is encoded independently of the
other blocks
Ci = DESK1 (Pi)

• uses: secure transmission of single values

## Page 70

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Electronic Codebook Book (ECB)

70

## Page 71

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Electronic Codebook Book (ECB)

## Page 72

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of ECB
• repetitions in message may show in ciphertext
– if aligned with message block
– particularly with data such graphics
– or with messages that change very little, which become a code-book
analysis problem
• weakness due to encrypted message blocks being independent
• main use is sending a few blocks of data

## Page 73

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Electronic Codebook Book (ECB)

Encrypted using• Original image
ECB mode

Dr. Lokesh Chouhan || Cyber Security and Digital
73
Forensics

## Page 74

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of ECB

ECB

Electronic Codebook

Encryption parallelizable:                                  Yes

Decryption parallelizable:                                  Yes

Random read access:                                      Yes

Dr. Lokesh Chouhan || Cyber Security and Digital
74
Forensics

## Page 75

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Cipher Block Chaining (CBC)

• message is broken into blocks
• but these are linked together in the encryption operation
• each previous cipher blocks is chained with current plaintext
block, hence name
• use Initial Vector (IV) to start process
Ci = DESK1(Pi XOR Ci-1)
C-1 = IV

• uses: bulk data encryption, authentication

## Page 76

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

76

## Page 77

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Cipher Block Chaining (CBC)

## Page 78

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Cipher Block Chaining (CBC) Example

## Page 79

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Message Padding
at end of message must handle a possible last
short block
which is not as large as blocksize of cipher
pad either with known non-data value (eg nulls)
or pad last block along with count of pad size
• eg. [ b1 b2 b3 0 0 0 0 5]
• means have 3 data bytes, then 5 bytes pad+count
this may require an extra entire block over those in
message
there are other, more esoteric modes, which
avoid the need for an extra block

## Page 80

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CBC

•  each ciphertext block depends on all message blocks
•  thus a change in the message affects all ciphertext blocks after the change as well as
the original block
•  need Initial Value (IV) known to sender & receiver
– however if IV is sent in the clear, an attacker can change bits of the first block,
and change IV to compensate
– hence either IV must be a fixed value (as in EFTPOS) or it must be sent encrypted
in ECB mode before rest of message
•  at end of message, handle possible last short block
– by padding either with known non-data value (eg nulls)
– or pad last block with count of pad size
• eg. [ b1 b2 b3 0 0 0 0 5] <- 3 data bytes, then 5 bytes pad+count

## Page 81

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CBC

CBC

Cipher Block Chaining

Encryption parallelizable:                          No

Decryption parallelizable:                                  Yes

Random read access:                                      Yes

## Page 82

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Stream Modes of Operation
• block modes encrypt entire block
• may need to operate on smaller units
– real time data
• convert block cipher into stream cipher
1)  cipher feedback (CFB) mode
2) output feedback (OFB) mode
3) counter (CTR) mode
• use block cipher as some form of pseudo-
random number generator

## Page 83

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Cipher FeedBack (CFB)
• message is treated as a stream of bits
• added to the output of the block cipher
•  result is feed back for next stage (hence name)
• standard allows any number of bit (1,8 or 64 or
whatever) to be feed back
– denoted CFB-1, CFB-8, CFB-64 etc
•  is most efficient to use all 64 bits (CFB-64)
Ci = Pi XOR DESK1(Ci-1)
C-1 = IV
• uses: stream data encryption, authentication

## Page 84

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University
Cipher FeedBack (CFB)

## Page 85

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
 National Forensic Sciences University
Cipher FeedBack (CFB)

## Page 86

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CFB

• appropriate when data arrives in bits/bytes
• most common stream mode
• limitation is need to stall while do block encryption after every
n-bits
• note that the block cipher is used in encryption mode at both
ends
• errors propogate for several blocks after the error

## Page 87

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CFB

CFB

Cipher Feedback

Encryption parallelizable:                          No

Decryption parallelizable:                                  Yes

Random read access:                                      Yes

## Page 88

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Output FeedBack (OFB)

• message is treated as a stream of bits
• output of cipher is added to message
• output is then feed back (hence name)
• feedback is independent of message
• can be computed in advance
Ci = Pi XOR Oi
Oi = DESK1(Oi-1)
O-1 = IV
• uses: stream encryption over noisy channels

## Page 89

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Output FeedBack (OFB)

## Page 90

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Output FeedBack (OFB)

## Page 91

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
 Advantages and Limitations of OFB
•  used when error feedback a problem or where need to
encryptions before message is available
•  superficially similar to CFB
•  but feedback is from the output of cipher and is independent
of message
•  a variation of a Vernam cipher
– hence must never reuse the same sequence (key+IV)
•  sender and receiver must remain in sync, and some recovery
method is needed to ensure this occurs
•  originally specified with m-bit feedback in the standards
•  subsequent research has shown that only OFB-64 should ever
be used

## Page 92

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
 Advantages and Limitations of OFB

OFB

Output Feedback

Encryption parallelizable:                          No

Decryption parallelizable:                          No

Random read access:                             No

## Page 93

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Counter (CTR)

• a “new” mode, though proposed early on
• similar to OFB but encrypts counter value rather than any
feedback value
• must have a different key & counter value for every plaintext
block (never reused)
Ci = Pi XOR Oi
Oi = DESK1(i)
• uses: high-speed network encryptions

## Page 94

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Counter (CTR)

## Page 95

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Counter (CTR)

## Page 96

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CTR

• efficiency
– can do parallel encryptions
– in advance of need
– good for bursty high speed links
• random access to encrypted data blocks
• provable security (good as other modes)
• but must ensure never reuse key/counter values, otherwise
could break (cf OFB)

## Page 97

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Advantages and Limitations of CTR

CTR

Counter

Encryption parallelizable:                                  Yes

Decryption parallelizable:                                  Yes

Random read access:                                      Yes

## Page 98

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Multiple DES

 The major criticism of DES regards  its key length.
Fortunately DES is not a group. This means that we
 can use double or triple DES to increase the key size.

Topics discussed in this section:

Double DES
Triple DES

## Page 99

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Multiple Encryption & DES

• clear a replacement for DES was needed
– theoretical attacks that can break it
– demonstrated exhaustive key search attacks
• AES is a new cipher alternative
• prior to this alternative was to use multiple encryption with
DES implementations
• Triple-DES is the chosen form

## Page 100

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Double DES
A substitution that maps every possible input to every
possible output is a group.

Composition of mapping

## Page 101

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Double-DES?

• could use 2 DES encrypts on each block
– C = EK2(EK1(P))
• issue of reduction to single stage
• “meet-in-the-middle” attack (Diffie in 1977)
– works whenever use a cipher twice
– since X = EK1(P) = DK2(C)
– attack by encrypting P with all keys and store
– then decrypt C with keys and match X value
– can show takes O(256) steps

## Page 102

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Meet-in-the-Middle Attack

However, using a known-plaintext attack called meet-in-
the-middle attack proves that double DES improves this
vulnerability slightly (to 257 tests), but not tremendously
(to 2112).

## Page 103

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Meet-in-the-middle attack for double DES

## Page 104

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

 Meet-in-the-Middle Attack

Tables for meet-in-the-middle attack

## Page 105

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Triple-DES with Two-Keys

• hence must use 3 encryptions
– would seem to need 3 distinct keys
• but can use 2 keys with E-D-E sequence
– C = EK1(DK2(EK1(P)))
– nb encrypt & decrypt equivalent in security
– if K1=K2 then can work with single DES
• standardized in ANSI X9.17 & ISO8732
• no current known practical attacks
– several proposed impractical attacks might
become basis of future attacks

## Page 106

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Triple DES - More Secure

## Page 107

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Triple DES

Figure 6.16 Triple DES with two keys

6.107

## Page 108

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Triple DES with Three Keys

• The possibility of known-plaintext attacks
on triple DES with two keys has enticed
some applications to use triple DES with
three keys.
•  Triple DES with three keys  is used by
many applications such as PGP.

## Page 109

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University
Summary

• have considered:
• block cipher design principles
• DES
– details
– strength
• Differential & Linear Cryptanalysis
• Modes of Operation
– ECB, CBC, CFB, OFB, CTR

## Page 110

राष्ट्रीय न्याययक विज्ञान विश्िविद्यालय
National Forensic Sciences University

Dr. Lokesh Chouhan
NFSU Goa
Lokesh.chouhan_goa@nfsu.ac.in

Dr. Lokesh Chouhan NFSU || Network Security and
110
Forensics
