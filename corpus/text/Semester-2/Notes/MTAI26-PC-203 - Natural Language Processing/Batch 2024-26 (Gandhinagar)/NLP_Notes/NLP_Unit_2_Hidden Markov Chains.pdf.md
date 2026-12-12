---
id: "bd3f9f4aa5dd"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_2_Hidden Markov Chains"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Gandhinagar)/NLP_Notes/NLP_Unit_2_Hidden Markov Chains.pdf"
file_name: "NLP_Unit_2_Hidden Markov Chains.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_2_Hidden%20Markov%20Chains.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_2_Hidden%20Markov%20Chains.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_2_Hidden%20Markov%20Chains.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 40
chars: 11846
extraction: "pdf-text+ocr"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_2_Hidden Markov Chains

## Page 1

HIDDEN MARKOV MODELS
UNIT – 2

Prepared By, Param Ahir

## Page 2

TOPICS

Markov Chain

Hidden Markov Chains

Likelihood Computation

HMM Training

## Page 3

MARKOV CHAINS

Markovian Assumption states that the past doesn’t give a piece of valuable information. Given

the present, history is irrelevant to know what will happen in the future.

Markov Chain is a stochastic process that follows the Markovian Assumption.

## Page 4

MARKOV CHAINS

## Page 5

MARKOV CHAINS

Sentence 1: I am a Boy.

Sentence 2: I am a Girl.

Sentence 3: I am a Star.

## Page 6

MARKOV CHAINS

Sentence 1: I am a Boy.

Sentence 2: I am a Girl.

Sentence 3: I am a Star.

## Page 7

Current State

Read Like this : Probability of 'am' coming after 'I'

Read Like this : After
‘’ which word(s) has
appeared?
Only one word that
is ‘am’ so the
probability will be 1

Jj

| 33
33
33
am a Boy Girl Star
1 |0 1 0 9) 0 0
am| 0 0 1 ) 0 0
a |0 0 0 1 1 1
Boy| 0 0 0 0 0 0
Girl} 0 0 0 0 0 0
Star 0 0 0 0 0 0

Next State

*

Read Like this : After

‘a’ which word(s) has

appeared?

3 words appeared
‘Boy’, Girl’’Star’.
So out of these 3
word what is the
probability of those
3 words appearing
after a? Ans 1/2

## Page 8

MARKOV MODEL

Markov Model ( = Markov Chain)

e Asequence of random variables visiting a set of states

e Transition probability specifies the probability of
transiting from one state to the other.

e Language Model!

e Markov Assumption: next state depends only on the
current state and independent of previous history.

Pr(X,41 = z|Xy = 2, XQ = To,.--,X, = Ta) = Pr( X41 = z|X, = Ta)-

## Page 9

MARKOV MODEL

Sample Markov Model for POS

0.05

P(PropNoun Werb Det Noun) = ?

## Page 10

MARKOV MODEL

Sample Markov Model for POS

0.05

P(Prop™Noun Werb Det Noun) => 0.4*0.8* 0.25* 0.95*0.1—0.0076

## Page 11

HIDDEN MARKOV MODEL

e Probabilistic generative model for sequences.

e HMM Definition with respect to POS tagging:
e States = POS tags
e Observation = a sequence of words
e Transition probability = bigram model for POS tags
e Observation probability = probability of generating each

token (word) froma given POS tag

e “Hidden” means the exact sequence of states (a
sequence of POS tags) that generated the
observation (a sequence of words) are hidden.

## Page 12

HIDDEN MARKOV MODEL

tao

Parameters of the model are 6 = (TT, A, B), with:

© the initial state vector TT of elements p(h,4)
* the state transition matrix A of probabilities p(h, | hy4)

* the emission or observation matrix B of elements p(o, | h,)

## Page 13

HIDDEN MARKOV MODEL

## Page 14

PARAMETERS OF HIDDEN MARKOV MODEL

O= di@q2.--
A = @11qd)1>.

O=>ojo2..

B= b;(o;)

qWo-dF

-GN

--Gn) ---Gnn

-OT

a set of N states

a transition probability matrix A. each a;; rep-

resenting the probability of moving from state 7
- 7 ‘

to state j,s.t. }0j_, aij = 1 Vi

a sequence of 7 observations, each one drawn

from a vocabulary V = v1.Vv2..... Vy

a sequence of observation likelihoods, also
called emission probabilities, each expressing
the probability of an observation o; being gen-
erated from a state 7

a special start state and end (final) state that are
not associated with observations, together with
transition probabilities @91@o2-..-@o,, out of the
start state and @|Ffa2F --.@nF into the end state

## Page 15

PARAMETERS OF HIDDEN MARKOV MODEL

Three important problems in HMM

Problem 1 (Likelihood): Given an HMM A = (A,B) and an observation se-
quence O, determine the likelihood P(O|A ).

Problem 2 (Decoding): | Given an observation sequence O and an HMM A =
(A,B), discover the best hidden state sequence Q.

Problem 3 (Learning): = Given an observation sequence O and the set of states
in the HMM, learn the HMM parameters A and B.

## Page 16

PARAMETERS OF HIDDEN MARKOV MODEL

Three important problems in HMM

Problem 1 (Likelihood): Given an HMM A = (A.B) and an observation se-
quence O, determine the likelihood P(O|A ).

Problem 2 (Decoding): Given an observation sequence O and an HMM A =
(A,B), discover the best hidden state sequence Q.

Problem 3 (Learning): Given an observation sequence O and the set of states
in the HMM, learn the HMM parameters A and B.

e Problem 1 (Likelihood) = Forward Algorithm
e Problem 2 (Decoding) > Viterbi Algorithm
e Problem 3 (Learning) = Forward-backward Algorithm

## Page 17

HMM DECODING -VITERBI ALGORITHM

e Decoding finds the most likely sequence of states that
produced the observed sequence.
e A sequence of states = pos-tags
e Asequence of observation = words

e Naive solution: brute force search by enumerating all
possible sequences of states.

=> problem?
e Dynamic Programming!
e Standard procedure is called the Viterbi algorithm
(Viterbi, 1967) and has O(N?T) time complexity.

## Page 18

HMM DECODING -VITERBI ALGORITHM

« Students/V need/V another/V

_-* Students/N need/N another/N

“Ss students/P need/P another/P

\estudents/ART “—¥ need/ARTY

3 break/V

YY 4 break/N

another/ART YS break/ART

## Page 19

HMM DECODING -VITERBI ALGORITHM

7.6 * 10°6

students/V another/V LA break/V

00725

ya students/N
hee 0)
students/P

another/N NG, break/N

o/

Ay another/P i i break/P

need/P

0

students/ART / need/ART another/ART “—Y break/ART

## Page 20

HMM DECODING -VITERBI ALGORITHM

7.6 * 10° .0003 |
students/V another/V 4 break/V
00725 y
Fs students/N another/N 44-4 break/N
v/)—_ 9
students/P another/P break/P
students/ART / need/ART ! another/ART “—¥ break/ART

## Page 21

HMM DECODING -VITERBI ALGORITHM

7.6 * 10° .0003 | 0

students/V 7 need/V another/V
= need/N : A

4 break/V

00725

Fos students/N

i students/P CY

students/ART /

L2'* 10”

another/N ¢ \\ J { break/N

0002

need/P

0

another/P \¥ break/P

()
need/ART ¢

another/ART “Yi break/ART

i
if /
if

## Page 22

HMM DECODING -VITERBI ALGORITHM

7.6 * 10°° .0003 1 () 2.6 * 10°
students/V . need/V another/V break/V
00725 11.3*105 KX 1.2*107 4.3 * 10%
F students/N need/N another/N Vy break/N
Yr 0 MX, .0002 0 \ 0
students/P HOY need/P another/P ¥break/P
0 Y~\. 0 WN 72*105 W\\ 0
students/ART 4 need/ART # another/ART # break/ART

## Page 23

HMM DECODING -VITERBI ALGORITHM

7.6 * 10°° 0003 | 0 2.6 * 10°
students/V  _»—g_ need/V A another/V ‘ break/V

00725 12*107 xX K4.3 * 10°°
Fas students/N need/N another/N — ¢-\yF-4break/N
o/o N 0 0002 0 Af, 9
students/P need/P another/P J 4 break/P

wr
ay i

\ \y
Ys A \\

yy ’

\ 0
J break/ART

students/ART © # need/ART?

another/ART

## Page 24

HMM DECODING -VITERBI ALGORITHM

Le * 10% .0003 | 0) 2.6 * 10°?
students/V \ need/V another/V \ break/V

1.3% 108 WY 1.2* 107
A) need/N € Y i

4% another/N

‘ iT 4 break/N
WV \ h ¥

Wi

00725
7 students/N

Fg 0
students/P

¥V

9) 0002

need/P

0
another/P

0 Wa
students/ART #

0 fA 72* 105

need/ART & another/ART 7 break/ART

## Page 25

HMM DECODING -VITERBI ALGORITHM

7.6 * 10° .0003 1 0 2.6 * 10°
students/V need/V another/V break/V
00725 1 1.3* 10-5 12*107 YW(43* 10-6
Pr students/N need/N another/N 4 break/N
YN 0 0002 0 0
students/P need/P another/P 4 break/P
students/ART © need/ART# another/ART ¥ break/ART

## Page 26

HMM DECODING -VITERBI ALGORITHM

7.6 * 10° .0003 | 0) 2.6 * 10°
students/V need/V another/V break/V

1.2 i?

another/N

V4 break/N

00725

a students/N

ie 0)
students/P

students/ART ©

—a need/N HY

o/p 0002

need/P Oh \

0 MK 0
another/P = Cf ¥ break/P

E another/ART i | break/ART

need/ART?

## Page 27

HMM LIKELIHOOD - FORWARD ALGORITHM

e Given a sequence of observations, O, and a model
with a set of parameters, A, what is the probability

that this observation was generated by this model:
P(O| A) ?

## Page 28

HMM LIKELIHOOD - FORWARD ALGORITHM

e Due to the Markov assumption, the probability of
being in any state at any given time t only relies on
the probability of being in each of the possible
states at time ft—1.

e Forward Algorithm: Uses dynamic programming to
exploit this fact to efficiently compute observation
likelihood in O(TN7?) time.

e Compute a forward trellis that compactly and implicitly
encodes information about all possible state paths.

## Page 29

HMM LIKELIHOOD - FORWARD ALGORITHM

Forward Probabilities

e Let a,(/) be the probability of being in state / after
seeing the first t observations (by summing over all
initial paths leading to /).

a,C/) = P(O,,02,---O;, qd; =; | A)

## Page 30

HMM LIKELIHOOD - FORWARD ALGORITHM

Forward Step

e Consider all possible ways of
getting to s; at time t by coming
from all possible states s; and
determine probability of each.

e Sum these to get the total
probability of being in state s; at
time t while accounting for the
first t —1 observations.

e Then multiply by the probability
of actually observing o, in s;

## Page 31

HMM LIKELIHOOD - FORWARD ALGORITHM

om 17) the previous forward path probability from the previous time step
ai; the transition probability from previous state g; to current state gq,
b;(or) the state observation likelihood of the observation symbol o; given

the current state /

00 o.6N)
“Any * e>—_ + - thy a
, Can) Any) a,@= 2; a.4() aj bo) ~~
— —s L —
a = =
o - =
3) (3) ; \

oe GLa Agj \ a
da - eS ‘ Gs

a, 32 , a,_,(2) 21 \ —

is; Ge tj 2 \ Ge

201) =, (1) - J ;
Gn 3 (a1) G1 / a4

## Page 32

HMM LIKELIHOOD - FORWARD ALGORITHM

Forward Trellis

e Continue forward in time until reaching final time
point and sum probability of ending in final state.

## Page 33

HMM LIKELIHOOD - FORWARD ALGORITHM

Forward Computational Complexity

e Requires only O(TN2) time to compute the probability
of an observed sequence given a model.

e Exploits the fact that all state sequences must merge
into one of the N possible states at any point in time
and the Markov assumption that only the last state
effects the next one.

## Page 34

HMM LIKELIHOOD  - FORWARD ALGORITHM

Supervised Learning:
All training sequences are completely labeled (tagged).
That is, nothing is really “hidden” strictly speaking.
Learning is very simple → by MLE estimate

Unsupervised Learning:
All training sequences are unlabeled (tags are unknown)
We do assume the number of tags, i.e. states
True HMM case.
Forward-Backward Algorithm

## Page 35

HMM LIKELIHOOD  - FORWARD - BACKWARD ALGORITHM

1.  Start  with  initial  probability  estimates  [A,B].  Initially  set  equal
probabilities or define them randomly.
2. Compute expectation of how often each transition/emission has
been used. We will estimate latent variables [ ξ,γ ] (This is common
approach for EM Algorithm)
3.  Re-estimate the probabilities [A,B] based on those estimates (latent
variable).
4.  Repeat until convergence

## Page 36

HMM LIKELIHOOD  - FORWARD - BACKWARD ALGORITHM

1) Assume an HMM with N states.
2) Randomly set its parameters λ=(A,B) (making sure they represent
legal distributions)
3)  Until converge (i.e. λ no longer changes) do:
E Step: Use the forward/backward procedure to determine the
probability of various possible state sequences for generating the
training data
M Step: Use these probability estimates to re-estimate values for
all of the parameters λ

## Page 37

APPLICATIONS

Detection of DNA regions
• Observation: DNA sequence
• Hidden state: gene, transcription factor, protein-coding region...
• Learning: EM
• Validation often against known regions, and then through biological
experiment

## Page 38

APPLICATIONS

Music composition
• Observations: notes played
• States: chords
• Learning: music by one composer, labelled with correct chords, used for
maximum likelihood learning
• Model ”composes” by sampling chords and notes from the model
• If successful, new music is generated “in the style” of the composer

## Page 39

APPLICATIONS

Speech recognition
• Observations: sound wave readings
• States: phonemes
• Learning: use labelled data to initialize the model, then EM with a much
larger set of speakers to further adapt the parameters
• Transcription system: use inference to determine the most likely state
sequence, which provides the transcription of the word
• HMMs are the state-of-art speech recognition technology
• Can be coupled with classification, if desired, to improve recognition
performance

## Page 40

APPLICATIONS

Classification of time series
• Use one HMM for each class, and learn its parameters from data
• When given a new observation sequence, compute its likelihood under
each HMM
• The example is assigned the label of the class that yields the highest
likelihood
