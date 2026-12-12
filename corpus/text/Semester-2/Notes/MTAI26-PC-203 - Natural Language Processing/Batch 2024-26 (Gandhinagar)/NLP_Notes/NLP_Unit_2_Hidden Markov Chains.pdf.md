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
chars: 3944
extraction: "pdf-text"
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

MARKOV CHAINS

## Page 8

MARKOV MODEL

## Page 9

MARKOV MODEL

## Page 10

MARKOV MODEL

## Page 11

HIDDEN MARKOV MODEL

## Page 12

HIDDEN MARKOV MODEL

## Page 13

HIDDEN MARKOV MODEL

## Page 14

PARAMETERS OF HIDDEN MARKOV MODEL

## Page 15

PARAMETERS OF HIDDEN MARKOV MODEL

## Page 16

PARAMETERS OF HIDDEN MARKOV MODEL

## Page 17

HMM DECODING  - VITERBI ALGORITHM

## Page 18

HMM DECODING  - VITERBI ALGORITHM

## Page 19

HMM DECODING  - VITERBI ALGORITHM

## Page 20

HMM DECODING  - VITERBI ALGORITHM

## Page 21

HMM DECODING  - VITERBI ALGORITHM

## Page 22

HMM DECODING  - VITERBI ALGORITHM

## Page 23

HMM DECODING  - VITERBI ALGORITHM

## Page 24

HMM DECODING  - VITERBI ALGORITHM

## Page 25

HMM DECODING  - VITERBI ALGORITHM

## Page 26

HMM DECODING  - VITERBI ALGORITHM

## Page 27

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 28

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 29

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 30

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 31

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 32

HMM LIKELIHOOD  - FORWARD ALGORITHM

## Page 33

HMM LIKELIHOOD  - FORWARD ALGORITHM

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
