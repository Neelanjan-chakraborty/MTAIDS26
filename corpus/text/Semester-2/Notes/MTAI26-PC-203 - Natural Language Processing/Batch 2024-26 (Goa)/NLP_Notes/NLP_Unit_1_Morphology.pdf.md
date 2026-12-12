---
id: "a7fe425b0cb0"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Morphology"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Goa)/NLP_Notes/NLP_Unit_1_Morphology.pdf"
file_name: "NLP_Unit_1_Morphology.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Morphology.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Morphology.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Goa%29/NLP_Notes/NLP_Unit_1_Morphology.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 17
chars: 6997
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Goa › NLP_Unit_1_Morphology

## Page 1

Morphological Parsing

24-02-2024                                                                    Lexical Parsing                                                            1

## Page 2

Morphological Parsing
• It is used to identify and find the number of morphemes in a given word.

• Morphemes are the smallest indivisible meaningful units of a language which
builds a word.
Word
Unhappy                    (Two types of morphemes)             Mangoes
• Example

Stem                     Affixes       Mango
Un                               es                                                  Happy             (root word)               (prefix,         (Stem)             +                    +                                                   (prefix)                                      (Suffix)                                                            (stem)                                           Suffix,
Infix)

• Steps to design Morphological parser
✓Lexicon
✓Morphotactic
✓Orthographic Rules.
24-02-2024                                                                    Lexical Parsing                                                            2

## Page 3

Morphological Parsing

Lexicon            Morphotactic       Orthographic rules
✓Stores basic information    ✓Set of rules to make a         Set of rules used to decide spelling
about a word.                   decisions                      changes.
✓Word is stem or affix       ✓Decides a word appear/not   For example
Baby + S =Babys✓If Stem, then whether a verb    appear before, after or in
Baby+s = Babies
stem or noun stem.           between other words.
✓If affix, then whether a     ✓For example
prefix, infix or suffix           Use  able  ness

Useableness  (Valid rule)

Able   use     ness

Ableuseness  (Invalid rule)

24-02-2024                                                                    Lexical Parsing                                                            3

## Page 4

Morphological Analysis

• Morphology means study of word / making of word.
• Some words has their own meaning.
• Example
Camera      Board       Pen   Table

• Some words are there which when divided into different words, those new words
have their own meaning.
 Example
Showcase                              Cocktail

Show        case               Cock                      tail

24-02-2024                                                                    Lexical Parsing                                                            4

## Page 5

Morphological Analysis
• Some words are there which does not have their own meaning but when they are
 combined with other words, they become meaningful.
Example:
ing

Killing   Booking                                    Running    Playing

24-02-2024                                                                    Lexical Parsing                                                            5

## Page 6

Finite State Automata

• A finite state automata is defined as M = {Q,Ʃ, 𝛿,    F}                                                        q0,
a
Where
Transition Diagram
✓Q: Finite Non-empty Set of States                             q1
a              b
✓Ʃ : Finite Set of Input symbols
✓𝛿:Transition Mapping: Q × Ʃ   Q
q0                        q2
Initial State of the Finite Automata✓q0:
Start                    Stop✓F : Finite Set of Final States
Example = a+b

Q = {q0,q1,q2}
Ʃ = {a,b}

24-02-2024                                                                    Lexical Parsing                                                            6

## Page 7

Finite State Automata

24-02-2024                                                                    Lexical Parsing                                                            7

## Page 8

Algorithm for FSA

24-02-2024                                                                    Lexical Parsing                                                            8

## Page 9

24-02-2024                                                                    Lexical Parsing                                                            9

## Page 10

Finite State Automata for Morphology

Word
(Two types of morphemes)

Stem                     Affixes
(root word)               (prefix,
Suffix,
Infix)

24-02-2024                                                                    Lexical Parsing                                                           10

## Page 11

24-02-2024                                                                    Lexical Parsing                                                           11

## Page 12

STEM CHANGES
• Some irregular word requires stem changes.
• Example
✓Goose -> geese
✓Mouse ->Mice
✓Teach -> Taught
✓Go -> went

 Reg-noun            Irreg-pl-noun         Irreg –sg -noun       plural

 rat                geese              goose                   -s

 cat                 taught              teach

 dog               mice             mouse

24-02-2024                                                                    Lexical Parsing                                                           12

## Page 13

24-02-2024                                                                    Lexical Parsing                                                           13

## Page 14

RECOGNITION vs ANALYSIS

• Finite State Automata can recognize/accept a string, but they cannot tell its
internal structure.
• Thus, a machine is required to map/transduce the input string into an output
string that encodes its internal structure.
• Finite State Transducers has two tapes for input and output as:
Lexical Tape and Surface Tape.
Any one of the two tape can be either input tape or output tape.

24-02-2024                                                                    Lexical Parsing                                                           14

## Page 15

Finite State Transducer

• A formal language is not the natural language, but it can be used to model part
of natural languages such as phonology, morphology, etc.
•  FSTs are FSAs with two tapes.
•  AFST is 7 tuple, T= (Q,Ʃ, Г, q0, F, 𝛿, λ) where
✓Q: Finite Set of States
✓Ʃ : Finite set of Input Symbols
✓Г : Finite set of output symbols
: Initial State  ✓q0
✓F : Set of final states
✓𝛿 : Transition Function Mapping 𝛿:Q x Ʃ -> 2Q
✓λ : Output Function Mapping λ :Q x{Ʃ U ɛ} -> Q x{ГU ɛ}

24-02-2024                                                                    Lexical Parsing                                                           15

## Page 16

Example on FST

• Q =       ,      {q0  q1}
• Ʃ = {a, b}
• Г = {x, y, z}
• {Ʃ U ɛ }= {a, b, ɛ}
• {Г U ɛ }= {x, y, z, ɛ}
• λ :       <0,a> , <0,b>, <0,c>, < 0, ɛ >        <0,x> , <0,y>, <0,z>, < 0, ɛ >
x                                                   <1,x> , <1,y>, <1,z>, <1, ɛ >         <1,a> , <1,b>, <1,c>, <1, ɛ >

24-02-2024                                                                    Lexical Parsing                                                           16

## Page 17

THANK YOU

24-02-2024                                                                    Lexical Parsing                                                           17
