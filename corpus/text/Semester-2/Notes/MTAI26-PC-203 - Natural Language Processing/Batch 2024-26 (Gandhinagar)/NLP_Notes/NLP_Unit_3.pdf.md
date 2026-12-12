---
id: "1b69743c0f89"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_3"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Gandhinagar)/NLP_Notes/NLP_Unit_3.pdf"
file_name: "NLP_Unit_3.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_3.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_3.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Unit_3.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 67
chars: 81235
extraction: "pdf-text+ocr"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Unit_3

## Page 1

Exploring Syntactic Analysis: Foundations
and Techniques

A Comprehensive Overview of Grammar, Parsing, and Sentence Structures

## Page 2

Table of contents

Introduction to Syntactic Analysis

Context-Free Grammars (CFG)

Grammar Rules for English

Noun Phrases and Modifiers

Verb Phrases and Subcategorization

Treebanks and Grammar Normalization

Dependency Grammar

Parsing Techniques

Probabilistic and Lexicalized Parsing

Feature Structures and Unification

CFG Examples

## Page 3

Introduction to Syntactic Analysis

Overview of Syntactic Analysis

Syntactic analysis is the process of assigning a syntactic structure to
structure to sentences in natural language.

It utilizes formal systems like Context-Free Grammars (CFG) to model
constituent structures, which are essential for understanding the
grammatical organization of language.

1 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 4

Context-Free Grammars (CFG)

Components of CFGs

Non-Terminal Symbols: Variables that can be
Definition and Importance
replaced by sequences of terminal and/or non-
Context-Free Grammars (CFGs) are formal          terminal symbols.
formal systems used to model the
Common examples include S (sentence), NP
constituent structure of languages.
(noun phrase), VP (verb phrase), and PP
 They play a crucial role in syntactic parsing,         (prepositional phrase).
enabling the assignment of syntactic                                                  Terminal Symbols: The basic, indivisible
structures to sentences.                                               elements of a CFG that represent the actual
symbols of the language.

They serve as the leaves of the parse tree and
cannot be replaced or expanded further.  Production Rules

Production rules define how non-terminal
symbols can be replaced with combinations        Start Symbol
of non-terminals and terminals.                The start symbol is a designated non-
terminal in a CFG that serves as the entry
Each rule is typically expressed in the form A                                                  entry point for generating strings.
 → β, where A is a non-terminal symbol and
β is a string of symbols from the set of               All derivations begin from this symbol,
terminal and non-terminal symbols.              ensuring that every valid string can be traced
back to it.

## Page 5

CFG Components: Non-Terminal Symbols

CFG Components: Non-Terminal Symbols

Definition and Role

Production Rules

Importance in Parsing Techniques

3 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 6

CFG Components: Terminal Symbols

 Definition of Terminal Symbols                  Role in Grammar Structure

Terminal symbols are the basic,                                             Terminal symbols serve as the leaves of
indivisible elements of a context-free                                               leaves of the parse tree, forming the final
free grammar (CFG).                                                       final output of the grammar.

They represent the actual symbols of                                        They are essential for generating strings
the language being defined and cannot                                                    in the language, contributing to the
be replaced or expanded further.                                            formation of sentences and phrases.

Distinction from Non-Terminal          Examples of Terminal Symbols
Symbols
Common examples of terminal symbols
Unlike non-terminal symbols, which can
include individual words, punctuation
be replaced by sequences of terminal
marks, and other symbols that appear in
and/or non-terminal symbols, terminal
the language.
symbols are fixed and represent the
concrete elements of the language.             These symbols are the building blocks of
sentences, allowing for the construction
This distinction is crucial for
of meaningful expressions in the
understanding the hierarchical structure
language.
of language parsing.
4
/

## Page 7

CFG Components: Production Rules

Overview of Production Rules

Production rules are the fundamental building blocks of Context-Free
Grammars (CFGs).

They define how non-terminal symbols can be replaced with
combinations of non-terminals and terminals, facilitating the
generation of complex language constructs.

5 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 8

CFG Components: Start Symbol

Definition of Start Symbol   Significance in Grammar    Role in Syntactic Analysis
Structure                   Analysis

The start symbol is a           All derivations in a CFG     The start symbol facilitates
designated non-terminal in  begin from the start        the parsing process by
a context-free grammar     symbol, ensuring that       providing a clear starting
(CFG) that serves as the     every valid string can be     point for the application of
entry point for generating   traced back to it.           production rules.
strings in the language
This foundational role is        It guides the generation of
defined by the grammar.
crucial for the syntactic      sentences and their
structure of the grammar.    structures within the
framework of syntactic
analysis.

6 Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 9

Grammar Rules for English

Overview of Grammar Rules

Grammar rules are formal systems that define how sentences are
structured in English.

They are essential for understanding the syntax and semantics of the
language.

7 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 10

Declarative Sentence Structures

Definition and Structure

Declarative sentences are statements that convey information or
express an idea.

They typically follow a subject-verb-object (SVO) structure, which is
fundamental in English syntax.

This structure allows for clear communication of facts or opinions.

8 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 11

Imperative Sentence Structures

Definition of Imperative Sentences      Examples of Imperative Sentences
Sentences

Imperative sentences are            Show me the cheapest fare.
commands or requests that instruct
Give me Sunday’s flights arriving in
someone to perform a specific
Las Vegas from New York City.
action.
These examples illustrate the
They typically begin with a verb
directness and clarity of imperative
phrase and do not include a subject,
sentences, effectively conveying
as the subject is often implied to be
requests without the need for
'you.'
additional context.

9 Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 12

Yes-No Question Structures

Overview of Yes-No Questions

Yes-no questions are structured to elicit a response of 'yes' or 'no' from
the listener.

They are a fundamental part of conversational exchanges and are
essential for gathering information or confirming details.

23 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 13

WH-Question Structures

 Introduction to WH-Questions             Structure of WH-Questions               Types of WH-Questions

 WH-questions are designed to elicit       The typical structure of a WH-            WH-questions can be categorized into
 specific information from the listener.      question consists of a WH-word            categorized into various types,
followed by a noun phrase (NP) and a       primarily focusing on information -
 They begin with a WH-word, which        verb phrase (VP).                          information-seeking inquiries.
 serves as a prompt for the type of
 information being requested.               This structure allows for the           Common WH-words include 'who,'
formation of questions that seek            'what,' 'where,' 'when,' 'why,' and
detailed responses.                         'how,' each targeting different aspects
of information.

 Examples of WH-Questions              Importance in Syntactic Analysis

 Examples include:                       Understanding WH-question
structures is crucial for syntactic
 'What airlines fly from Burbank to           analysis as they illustrate how
 Denver?' (seeking information about       information is organized and
airlines)                                requested in natural language.

 'Where did you put the keys?'            They highlight the grammatical
 (inquiring about the location of the         relationships between components in
 keys)                                 a sentence.

24 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 14

Clauses and Sentences

Clauses and Sentences

Definition and Structure: Clauses are fundamental components of sentences that express complete thoughts. They can be categor ized
can be categorized into different types based on their function and structure. A declarative clause typically follows the str ucture: S →
the structure: S → NP VP (e.g., "A plane left."). This structure consists of a noun phrase (NP) followed by a verb phrase (VP ).
phrase (VP).

Types of Clauses:

Declarative Clauses: These clauses make statements and convey information. For example, "The flight departs at noon."

Embedded Clauses: These are clauses that function within another clause, such as "I said that there were two flights to Denver." They
often follow verbs and provide additional information.

Complex Sentences: A complex sentence contains one independent clause and at least one dependent clause. For instance,
"Although it was raining, we decided to go for a walk." Here, "Although it was raining" is the dependent clause, while "we decided to
go for a walk" is the independent clause.

Role of Clauses in Sentence Formation: Clauses can appear on both sides of a rule in context-free grammars (CFGs), allowing for the
construction of more intricate sentence structures. Understanding clauses is essential for parsing and syntactic analysis.

Examples of Sentence Structures: Declarative Sentence: "The flight should be eleven a.m. tomorrow." Yes-No Question: "Do any of
these flights have stops?" WH-Question: "What airlines fly from Burbank to Denver?"

## Page 15

Noun Phrases: Pronouns

Definition of Pronouns                                 Types of Pronouns

Pronouns serve as substitutes for nouns within            Personal Pronouns: These include words like 'I,'
noun phrases, helping to avoid repetition and                'you,' 'he,' 'she,' 'it,' 'we,' and 'they,' which refer to
maintain clarity in sentences.                                 specific individuals or groups.

Demonstrative Pronouns: Examples include 'this,'
'that,' 'these,' and 'those,' which point to specific
entities in context.

Function in Noun Phrases                             Examples of Pronouns in Use

Pronouns can replace noun phrases to streamline         "She booked a flight." (Personal pronoun)
communication and enhance readability, ensuring
"This is the best option." (Demonstrative pronoun)    that sentences remain clear and concise.

/
26  Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 16

Noun Phrases: Proper Nouns

Proper Nouns

Definition of Proper Nouns: Proper nouns are specific names that
identify individual entities, such as people, places, or organizations.
They are always capitalized in English.

Examples of Proper Nouns in Noun Phrases: "United Airlines" as in
"United Airlines flight."; "Denver" in the phrase "Denver's mayor's
mother’s canceled flight."

Role in Noun Phrases: Proper nouns serve as the head of noun phrases,
providing clear and specific references that enhance the clarity and
precision of communication.

27 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 17

Noun Phrases: Determiners

 Introduction to Determiners in Noun            Types of Determiners
 Phrases

 Determiners are words that introduce noun      Simple Lexical Determiners: These include
 phrases and provide context regarding the        basic forms such as 'a stop,' 'the flights,'
 noun.                                   and 'this flight.' They are straightforward
and commonly used in everyday language.
 They play a crucial role in specifying the
 reference of the noun, helping to clarify        Complex Expressions: This category
 whether it is definite, indefinite, or specific.     encompasses possessive constructions,
such as 'United’s flight' and 'Denver’s
mayor’s mother’s canceled flight.' These
expressions add layers of specificity and
context to the noun phrases they modify.

28  Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 18

Noun Phrases: Nominals

Definition and Structure of Nominals

Nominals are components of noun phrases that can consist of a head
a head noun and various modifiers.

They follow determiners and can range from simple to complex
constructions, enhancing the specificity of the noun phrase.

29 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 19

Nominal Constructions

Definition of Nominal               Components of Nominals             Types of Modifiers
Constructions

Nominal constructions consist of a     The structure of nominal              Pre-Head Modifiers:
head noun accompanied by             constructions is outlined.
Quantifiers (e.g., 'many fares')various modifiers.
Emphasizes the head noun and the
Adjectives (e.g., 'the longestModifiers can include determiners,     modifiers that can precede or
layover')adjectives, and postmodifiers.          follow it.

Numbers (e.g., 'two friends')They serve to provide detailed          Modifiers can include quantifiers,
information about the noun.             adjectives, and prepositional
phrases.

Examples of NominalComplex Noun Phrases
Constructions

Complex noun phrases incorporate      Examples include phrases like 'all
various postmodifiers for                       'all flights from Cleveland to
specificity.                            Newark'.

Examples include relative clauses       Another example is 'the earliest
(e.g., 'the flight that serves            American Airlines flight that I can
breakfast').                                   get'.

Gerundive forms (e.g., 'flights          These illustrate the complexity and
arriving after eleven a.m.') are also       richness of nominal constructions
included.                                   in language.

## Page 20

Pre-Head Noun Modifiers

Definition and Importance

Pre-head noun modifiers are elements that precede the head
noun in a noun phrase, providing essential information and
context.

They enhance the specificity and clarity of the noun being
modified.

31
Syntactic Analysis: Foundations and Techniques 1 /Exploring

## Page 21

Post-Head Noun Modifiers

Introduction to Post-Head Noun Modifiers                Types of Post-Head Modifiers

Prepositional Phrase Postmodifiers: These
Post-head noun modifiers are grammatical                 modifiers consist of a preposition followed by a
structures that follow the head noun in a noun          noun phrase, offering details about location,
noun phrase, providing additional information and          direction, or time. Example: "all flights [from
information and specificity about the noun.                Cleveland] [to Newark]."

Relative Clauses: Introduced by relative pronouns
(e.g., "that," "who"), these clauses provide
essential information about the noun. Example: "a
flight that serves breakfast."

Non-Finite Clause Postmodifiers: These include
Complex Noun Phrases                                 gerundive forms that describe actions related to
the noun. Example: "any flights [arriving after
eleven a.m.]."
Noun phrases can combine various postmodifiers,
increasing their complexity and specificity.
Example: "a flight [from Phoenix to Detroit]
[leaving Monday evening]."

Importance of Post-Head Modifiers

Post-head modifiers enhance the descriptive detail
detail of noun phrases, allowing for more precise
precise communication and understanding in
in syntactic analysis.

## Page 22

Prepositional Phrase Postmodifiers

Prepositional Phrase Postmodifiers

Definition and Structure

Prepositional phrase postmodifiers consist of a preposition followed by
a noun phrase (NP).

They modify nouns within a sentence, providing additional information
about location, direction, or time.

Examples of Usage

"All flights [from Cleveland] [to Newark]."

33 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 23

Gerundive Postmodifiers

Definition of Gerundive          Rules for Constructing           Examples of Gerundive
 Postmodifiers                  Gerundive Phrases               Postmodifiers

 Gerundive postmodifiers consist  The structure for gerundive     Common examples include
of verb phrases that begin with    phrases can be defined as         phrases such as:
 the gerundive (-ing) form of the    follows:
any flights [arriving after eleven  verb.
GerundVP → GerundV NP         a.m.]
 They serve to provide additional
GerundVP → GerundV PP           flights [arriving within thirty information about the noun they
minutes of each other] modify.                             GerundVP → GerundV
These examples illustrate how
GerundVP → GerundV NP PP                                                                 gerundive postmodifiers
enhance the specificity and
detail of noun phrases.

34  Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 24

Infinitive and -ed Postmodifiers

Definition and Structure

Infinitive postmodifiers consist of verb phrases that begin with the
infinitive form of the verb. They provide additional information about
the noun they modify.

-ed postmodifiers are formed from past participles and describe nouns
in a more specific manner, enhancing clarity and detail in noun phrases.

35 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 25

Relative Clauses

Definition of Relative Clauses                                   Structure of Relative Clauses

Relative clauses are clauses that provide additional                Typically, a relative clause follows the noun it modifies.
information about a noun.
It can be restrictive, meaning it is essential for the
They are often introduced by relative pronouns such as        meaning of the sentence, or non-restrictive, providing
'that,' 'who,' or 'which.'                                         extra information that can be omitted without changing
the sentence's core meaning.

Examples of Relative Clauses                                 Function of Relative Clauses

Restrictive: 'The flight that serves breakfast is delayed.'          Relative clauses enhance sentences by adding
(The clause specifies which flight is being referred to.)           descriptive detail, allowing for more complex and
informative statements.
Non-restrictive: 'My brother, who lives in New York, is
visiting.' (The clause adds information about my brother        They help clarify which specific noun is being discussed,
but is not essential to identify him.)                          improving the overall clarity of communication.

36 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 26

Combining Postnominal Modifiers

Overview of Postnominal Modifiers

Postnominal modifiers enhance noun phrases by providing additional
information about the head noun.

They can include various types of modifiers that follow the noun,
contributing to the complexity and specificity of the phrase.

37 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 27

Predeterminers in Noun Phrases

 Definition of Predeterminers        Function in Noun Phrases        Common Examples

 Predeterminers are modifiers that   Predeterminers serve to specify     Frequent predeterminers include
 combine with determiners to        the extent or amount of the noun    terms such as 'all,' 'both,' 'half,'
 enhance specificity and clarity in     being referred to.                and 'many.'
 noun phrases.
For example, phrases like 'all the     These words help to convey
 They indicate totality or quantity,      flights' or 'both the tickets'           precise information about the
 providing additional context to the    illustrate how predeterminers can    quantity or totality of the nouns
 noun.                                     clarify the meaning of the noun      they modify, enhancing the overall
phrase.                           understanding of the noun phrase.

38 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 28

Complex Noun Phrases

Complex Noun Phrases

Definition and Structure

Types of Modifiers

Examples of Complex Noun Phrases

Importance in Syntactic Analysis

39 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 29

Verb Phrases: Basic Structures

Common Constituents of Verb Phrases

Noun Phrases (NP): These can serve as the subject or
or object of the verb, providing clarity on who is
performing the action or receiving it. For example, in 'I
in 'I prefer a morning flight,' 'I' is the subject NP.
Prepositional Phrases (PP): These phrases add additional              Definition of Verb Phrases
context, often indicating location or time. An example is
'leave Boston in the morning,' where 'in the morning'     A verb phrase consists of the verb and its
modifies the verb 'leave.' accompanying constituents, which can include noun
Sentential Complements: Entire embedded sentences    phrases (NP), prepositional phrases (PP), and
that follow a verb within a verb phrase, such as in 'I think               sentential complements.
I would like to take the nine thirty flight,' where the This structure is essential for conveying actions and
clause 'I would like to take the nine thirty flight'               states within sentences.
complements the verb 'think.'

## Page 30

Verb Phrases: Sentential Complements

Definition of Sentential Complements

Sentential complements are entire embedded sentences that follow a
verb within a verb phrase.

They provide additional information about the action or state
expressed by the verb.

41 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 31

Verb Phrases: Subcategorization

Definition of Subcategorization         Examples of Subcategorization

Subcategorization refers to the           Transitive Verbs: These verbs
classification of verbs based on the       require a direct object to complete
 types of complements they can           their meaning. For example, in the
take.                                 sentence "She booked a flight," the
verb "booked" is transitive, as it
This classification distinguishes
needs the object "a flight" to convey
 between transitive and intransitive
a complete thought.
verbs, which is essential for
 understanding how verbs interact         Intransitive Verbs: These verbs do
 with their arguments in sentences.      not take a direct object. An example
is "The plane landed," where
"landed" does not require an object
to complete its meaning.

42 Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 32

Treebanks: An Overview

Types of Treebanks

Definition of Treebanks                                    Semantic Treebanks: Represent the semantic structure
of sentences, focusing on meaning and relationships.
Examples include the Robot Commands Treebank and
Structured corpora of machine-readable text paired                                                            Geoquery.
with syntactic and semantic annotations.
Syntactic Treebanks: Focus on formal language
Serve as essential resources for linguistic research,                                                                 expressions derived from parsed data, producing
illustrating the relationships among words in sentences.                                                                  predicate logic-based meaning representations. Notable
examples are the Penn Arabic Treebank and Columbia
Arabic Treebank.

Significance of the Penn Treebank                             Role in Syntactic Analysis

The most cited treebank for the English language,              Treebanks provide annotated data that helps in
containing 4.5 million words.                                 understanding syntactic relationships and structures
within language.
Utilizes 36 part-of-speech tags along with additional
tags for punctuation and symbols, making it a crucial          They are instrumental in training and evaluating parsing
resource for syntactic analysis.                                  algorithms, enhancing the accuracy of syntactic analysis
in natural language processing tasks.

10 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 33

Treebanks: Semantic and Syntactic

Treebanks: Semantic and Syntactic

Definition of Treebanks: Treebanks are structured corpora of machine-readable text that are paired with
paired with syntactic and semantic annotations. They serve as essential resources for linguistic research and
research and natural language processing.

Types of Treebanks:

Semantic Treebanks: These represent the semantic structure of sentences, focusing on the meaning and
relationships between words. Examples include the Robot Commands Treebank and Geoquery, which vary in the
depth of their semantic representation.

Syntactic Treebanks: These focus on formal language expressions derived from parsed data, illustrating syntactic
relationships among words. Notable examples include the Penn Arabic Treebank and Columbia Arabic Treebank,
which produce predicate logic-based meaning representations.

Significance of the Penn Treebank: The Penn Treebank is the most cited treebank for the English language,
containing 4.5 million words and utilizing 36 part-of-speech tags. It serves as a crucial resource for
understanding syntactic structures and relationships in English.

## Page 34

Penn Treebank

 Overview of the Penn Treebank        Components and Significance

 The Penn Treebank is the most cited    The treebank utilizes 36 part- of -
 treebank for the English language,       of - speech (POS) tags, along with
providing a rich resource for            with additional tags for punctuation
linguistic research and syntactic         punctuation and symbols,
analysis.                                      facilitating detailed syntactic
annotation.
It contains 4.5 million words of
 American English, making it a               Its significance lies in its role as a
 comprehensive dataset for studying      structured corpus that illustrates
 language structure and usage.          the relationships among words,
aiding in the development of
parsing algorithms and natural
language processing applications.

44 Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 35

Chomsky Normal Form (CNF)

Definition of Chomsky Normal Form (CNF)

A context-free grammar is in Chomsky Normal Form if it is ε-free and
each production is either of the form A → B C (where A, B, and C are
non-terminals) or A → a (where a is a terminal).

CNF grammars are characterized by binary branching, which is essential
for parsing algorithms.

45 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 36

Steps to Convert CFG to CNF

Remove Null, Unit,                                                   Replace Terminals
and Useless                                                        with New Non-
Productions                                                           Terminals

Identify and eliminate
Decompose                                                      eliminate any                                                                                            If a production
Eliminate the Start                                                    Productions with                                                    productions that                                                         contains terminals
Symbol from the                                           More than Two Non-                                                      derive ε (null                                                        appearing alongside
Right-Hand Side                                                        Terminals                                                       productions).                                                            non-terminals, replace
Introduce a new start                                                   For any production                 the terminal with a
Remove productions
symbol to ensure that                                                      that has more than             new non-terminal.
of the form A → B
the original start                                               two non-terminals on                                                           (unit productions).                                                     For example, convert a
symbol does not                                                       the right-hand side,                                                                                                                        production like S → aA
appear on the right-                  Eliminate any non-                  break it down into                                                                                                                               to S → RA and R → a.
hand side of any                     terminals that do not                 multiple productions.
production.                          contribute to the                                                           This step ensures that
Each production must                                                       derivation of terminal                                                                      all productions adhere
This step is crucial for                                              conform to the CNF                                                            strings (useless                                                          to the CNF
maintaining the                                                          format, which allows                                                       productions).                                                          requirements, where
integrity of the                                                          only binary branching                                                                                                                         productions can only
This streamlining is              grammar during                                                        (A → B C).                                                                                                         be of the form A → B C
essential for                 conversion.                                                                                                                           or A → a.
simplifying the
grammar.

46 /Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 37

Steps to Convert CFG to CNF

Rules for CNF:
1.Each production rule must be of one of the two forms:
1. Binary rule: A→B C (where BBB and CCC are non-terminals)

Eliminate the Start Symbol         2. Terminal rule: A→a (where aaa is a terminal)
Symbol from the Right-Hand               Remove Null, Unit, and                      Decompose Productions with                   Replace Terminals with New
2.No ε (epsilon)Hand Side  productions (rules likeUselessA→ϵ):Productions                       More than Two Non-Terminals                  Non-Terminals

Introduce a new start symbol to                                                                          For any production that has more                                        If a production contains terminals         1.  If A→ϵ exists, remove it by adjusting other rules.                                                                              appearing alongside non-terminals,                     ensure that the original start                                                                          than two non-terminals on the
replace the terminal with a new non-
symbol does not appear on the                                                                              right-hand side, break it down   3.No unit productions (rules like A→B):                                                                                                                                terminal.
right-hand side of any                                                                                           into multiple productions.
For                                                                                                                                                                                                                 example,                                                                                                                                                                                                                                   convert                                                                                                                                                                                                                         a                                                                                                                                                                                                                                          production                                                                                                                                                                                                                                                                                                                     like S                       production.         1. Replace               them with the rules of BBB.                                                                                                         → aA                                                                                                                                                                                                                                    to S → RA                                                                                                                                                                                                        and R                                                                                                                   →                                                                                                                                                                                                                                                                                                  a.                                                                                                                     Each production must conform to

This step ensures that all productions   4.No mixedThis steprulesis crucial for(rules like A→Ba):                                                    the CNF format, which allows                       maintaining the integrity of the                                                                             only binary branching (A → B C).                        adhere to the CNF requirements, where
1. Replacegrammar during terminalsconversion.    in mixed rules with new non-terminals.                                                           productionsB C or A → a.can only be of the form A →
5.No long right-hand sides (rules like A→BCDA \to B C DA→BCD):
1. Break them into binary rules (e.g., A→BX, X→CD).

46 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 38

Steps to Convert CFG to CNF

A →aB

Eliminate the Start Symbol                                                             Decompose Productions with
Symbol from the Right-Hand               Remove Null, Unit, and                         with More than Two Non-                      Replace Terminals with New   S →a
Hand Side                                     Useless Productions                             Terminals                          New Non-Terminals

Introduce a new start symbol to                                                                          For any production that has more                                        If a production contains terminals
ensure that the original start                                                               more than two non- terminals on                         appearing alongside non- terminals,
terminals, replace the terminal with a
symbol does not appear on the                                                                              terminals on the right -hand side,                        a new non-terminal.
right-hand side of any                                                                                                  side, break it down into multiple  A→SBproduction.                                                                                                 multiple productions.                                      For example, convert a production like S
→ aA to S → RA and R → a.
This step is crucial for                                                                              Each production must conform to                           This step ensures that all productions
maintaining the integrity of the                                                                         the CNF format, which allows                           adhere to the CNF requirements, where
grammar during conversion.                                                                               only binary branching (A → B C).                          productions can only be of the form A →
B C or A → a.
A→Ba

A→BS

46 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 39

Dependency Grammar

01                                                  02

Definition and Principles                                     Representation of Dependency Relations

Dependency grammar is a formal system that defines         Dependency relations are illustrated through directed
the relationships between words in a sentence,                 directed links in a parse tree, where nodes represent
emphasizing binary asymmetrical relations.                    represent words and arrows indicate the relationships
relationships between them.
Each word is dependent on another, with the verb
serving as the central element of the clause structure.           This structure highlights how words connect to form
meaningful sentences.

03                                                  04

Examples of Dependency Relations                          Importance in Syntactic Analysis

In the sentence 'Economic news had little effect on             Understanding dependency grammar is crucial for
on financial markets,' the verb 'had' connects to its               for syntactic analysis as it provides insights into the
its subject 'news' and object 'effect,' showcasing the            the grammatical structure of sentences.
the hierarchical structure of dependencies.
It aids in parsing techniques and enhances the clarity of
Other relationships include subject (SBJ) and object              relationships among words, facilitating better
(OBJ) connections.                                       comprehension of language.

13 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 40

Dependency Relations in Grammar

Dependency Relations in Grammar

Definition of Dependency Relations: Dependency relations are defined as the
defined as the connections between words in a sentence, represented through
through directed links in a parse tree. In this structure, nodes symbolize words,
symbolize words, while arrows indicate the relationships between them, such as
them, such as subject (SBJ) and object (OBJ) connections.

Central Role of the Verb: The verb acts as the core element of the clause
structure, linking other words (dependencies) to it. This hierarchical organization
emphasizes binary asymmetrical relations, where each word is dependent on
another, showcasing the importance of the verb in establishing the grammatical
framework of a sentence.

Examples of Dependency Structures: For instance, in the sentence 'Economic
news had little effect on financial markets,' the verb 'had' connects to its subject
'news' and object 'effect,' illustrating the dependency structure. This example
highlights how dependency relations clarify the roles of different words within a
47                                           sentence, enhancing understanding of their grammatical functions.   /

## Page 41

Normal Forms for Grammar

Normal Forms for Grammar

Definition of Normal Forms: Normal forms are standardized
representations of grammars that ensure productions follow specific
formats, facilitating efficient parsing and disambiguation in natural
language processing.

11 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 42

Syntactic Parsing Techniques

Overview of Syntactic Parsing Techniques

Syntactic parsing involves the assignment of syntactic structures to
sentences, utilizing formal systems like Context-Free Grammars
(CFG).

Various techniques are employed to achieve this, each with distinct
methodologies and applications.

14 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 43

Ambiguity in Parsing

 Understanding Structural Ambiguity   Types of Ambiguity                  Impact on Parsing Techniques

 Structural ambiguity occurs when a     Attachment Ambiguity: This type       Ambiguity poses significant
 single sentence can be represented      arises when it is unclear which part of   challenges for parsing techniques.
 by multiple parse trees, leading to      part of a sentence a modifier is
Necessitating the use of advanced different interpretations.               associated with.
methods such as Probabilistic
 This phenomenon complicates the      For example, in the sentence "I saw     Context-Free Grammars (PCFGs) to
 parsing process and can affect the      the man with the telescope," it is       aid in disambiguation.
 overall understanding of the          ambiguous whether "with the
By assigning probabilities to different sentence.                             telescope" modifies "the man" or the
parse trees, these techniques help                                         action of "saw."
identify the most likely interpretation
Coordination Ambiguity: This occurs     of ambiguous sentences.
when a sentence can be parsed in
more than one way due to the
presence of conjunctions.

An example is "I want to eat, and to
sleep," which can imply different
groupings of the actions.
15 / Exploring Syntactic Analysis: Foundations and Techniques

## Page 44

Top-Down Parsing

 Definition and Overview                        Process of Top-Down Parsing

 Top-down parsing is a method that starts       The parsing process begins with the start
 with the root of the parse tree and works       symbol of the grammar, typically denoted
 downwards to derive the structure of a          as S.
 sentence.
The parser selects production rules based
It utilizes production rules to break down       on the current non-terminal symbols,
 the structure until terminal symbols that         progressively expanding the tree until it
 match the input are reached.                   reaches terminal symbols that correspond
to the input string.

This method aims to match the input string
with the grammar rules, ensuring a
structured representation of the sentence.

48  Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 45

Bottom-Up Parsing

Bottom-Up Parsing

Definition of Bottom-Up Parsing: A parsing technique that begins with input
symbols (words) and constructs the parse tree by combining these symbols into
larger constituents until the start symbol is reached. This method requires the
grammar to be in Chomsky Normal Form (CNF), ensuring that each production rule
is either of the form A → B C (two non-terminals) or A → a (one terminal).

Parsing Process: The process involves creating a table to store intermediate results,
which allows the parser to efficiently determine if a given string belongs to the
language defined by the grammar. For example, in parsing the sentence 'Book the
flight through Houston,' the CKY algorithm indexes the words and fills the table
based on applicable grammar rules, ultimately leading to the construction of the
complete parse tree for the sentence.

Dynamic Programming Approach: Bottom-up parsing employs a dynamic
programming technique that enhances efficiency by recording discovered
constituents for reuse in subsequent derivations. This approach allows for the
efficient handling of complex sentences and reduces the need for reanalysis,
making it a powerful tool in syntactic analysis.
49
/

## Page 46

CKY Parsing Algorithm

Preparation                                                                                                    Filling the Table
Ensure that the context-free                     InitializationCreate a table to store                              Iterate through the words of

free grammar (CFG) is in                       intermediate results. The                       the input string and apply

Chomsky Normal Form                         table will have dimensions                     the grammar rules. For each

(CNF). This is crucial as the                   dimensions corresponding                       substring of the input, check

the CKY algorithm requires                    corresponding to the length                       for applicable grammar

requires all productions to                     length of the input string,                         rules and fill in the table

to be either of the form A →                       string, allowing for the                         with the non-terminal

A → B C (where A, B, and C                     systematic filling of non-                      symbols that can generate

C are non-terminals) or A →                    terminal symbols that can                      the substring. This step

A → a (where a is a terminal                  can generate substrings of                        involves systematically

terminal symbol). This                          of the input. Each cell in the                   combining smaller

normalization facilitates the                   the table represents a                            constituents into larger

the parsing process by                          potential parse for a specific                    ones, building up the parse

maintaining a consistent                          specific substring of the                          tree from the leaves to the

structure.                                        input.                                              root.

50 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 47

CKY Parsing Algorithm

Example: Parsing a Simple Sentence
We have the following context-free grammar (CFG) in Chomsky Normal Form (CNF):
S— NPVP
NP — Det N
VP—V NP
Det — ”the”
N — ”cat” | dog”

V — ”chased” |” saw”

## Page 48

CKY Parsing Algorithm

Input Sentence

Let's parse the sentence:

"the cat chased the dog"

Step 1: Construct the CYK Table

We create a triangular table for the sentence:

Word the cat chased the
1 Det N Vv Det
2 NP - vP NP
3 - S - S
4 - - S -

## Page 49

CKY Parsing Algorithm

Step 2: Fill the Table
3. For length 3
1. For individual words (Length = 1)

° “the” > Det * "cat chased the” > (no valid production)

° "cat" +N e “chased the dog" — VP (since VP + V NP)

e "chased" — V

4. For length 4

e "the" — Det ; ;
* "the cat chased” — (no valid production)
e "dog" —N
2. For length 2 (Pairs of words) * "cat chased the dog" - S (since. § + NP VP)
e “the cat" > NP (since NP — Det N) 5. For full sentence (length 5)

e "chased the" — (no valid production)

* "the cat chased the dog" = S (since $ + NP VP)
e "the dog" > NP

e “cat chased" — (no valid production) Since $ appears in the top-right cell, the sentence is valid according to the grammar.

## Page 50

Probabilistic Context-Free Grammar (PCFG)

Overview of PCFGs

PCFGs extend standard context-free grammars (CFGs) by incorporating
incorporating probabilities into production rules.

This probabilistic framework aids in disambiguation and language
modeling by estimating the likelihood of different parse trees for a
given sentence.

18 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 51

PCFG for Disambiguation

Introduction to PCFGs                       Joint Probability Calculation              Disambiguation Process

Probabilistic Context-Free Grammars      The relationship P(T, S) = P(T)P(S|T) is     PCFGs assign probabilities to parse
(PCFGs) extend standard context-free       P(T)P(S|T) is utilized to evaluate            trees based on the grammar rules and
grammars by incorporating                  different interpretations of ambiguous     the observed frequency of structures
probabilities into production rules.        ambiguous sentences.                       in training data.

This probabilistic framework aids in         This calculation helps in assigning         By comparing the probabilities of
disambiguation and language               probabilities to each parse tree,          competing parse trees, the most
modeling by estimating the likelihood      allowing for the selection of the most      probable structure can be identified,
of different parse trees for a given            likely interpretation.                     enhancing parsing accuracy.
sentence.

Advantages of Using PCFGs
Applications in Natural Language
Language Processing                                   The incorporation of probabilities
probabilities allows for a morePCFGs are widely used in various NLP
nuanced understanding of language,tasks, including syntactic parsing,
language, accommodating thewhere they help resolve ambiguities
inherent ambiguities present inin sentence structure.
natural language.
They are particularly effective in
PCFGs improve the efficiency ofscenarios where multiple
parsing algorithms by guiding theinterpretations exist, ensuring that
selection of parse trees, ultimatelythe most contextually appropriate
leading to better performance inparse is chosen.
language processing applications.

## Page 52

Probabilistic CKY Algorithm

Initialization                                                          Filling the Table                 Backpointer                         Final Output
Reconstruction                                                        Iterate through the                                                                                                    The final output is               Begin by creating a
the input sentence,              After filling the table,              the most probable                 table to store                                                  sentence, filling the                                                                                                      utilize backpointers to              parse tree for the                  probabilities and                                                the table with                                                                                     trace back through the             input sentence,                backpointers for                                                        probabilities for each                                                                                      table and reconstruct              derived from the                 reconstructing the                                             each possible parse.                                                                              the most probable                 backpointer              most probable parse                                                     parse.                                                                               parse tree.                          reconstruction.                  tree.
For each substring,                                                                                      This process identifies               This tree represents               Each cell in the table                                               check applicable                                                                              the sequence of rules              the syntactic               corresponds to a                                         grammar rules and                                                                                     that led to the highest               structure of the                 substring of the                                              update the table                                                                                        probability parse.                  sentence.                input sentence.                                                with the highest
Allows for the                       Highlights the              The probabilities for                 probabilities for non-
construction of a                    relationships              each non-terminal                 terminals that can
coherent syntactic               between its              symbol that can                  generate the
structure from the               components based               generate that                       substring.
probabilities stored in            on the probabilistic                 substring are                                                     This step involves                                                                              the table.                           context-free                    initialized based on                                              combining                                                                                               grammar used in the               the grammar rules.                                                        probabilities from                                                                                                                        algorithm.
previously computed
values to ensure
51 /Exploring Syntactic Analysis: Foundations and Techniquesefficient parsing.
/

## Page 53

Probabilistic CKY Algorithm

Initialization                                                          Filling the Table                 Backpointer                         Final Output
Reconstruction                                                        Iterate through the                                                                                                    The final output is               Begin by creating a                                                the input sentence,                                                                                                               the most probable                 table to store                                                  sentence, filling the                                                                                                                 parse tree for the                  probabilities and                                                the table with                                                                                                                      input sentence,                backpointers for                                                        probabilities for each                                                                                                                  derived from the                 reconstructing the                                             each possible parse.                                                                                                                  backpointer              most probable parse                                                     parse.                                                                                                                          reconstruction.                  tree.
For each substring,                                                                                                                           This tree represents               Each cell in the table                                               check applicable                                                                                                               the syntactic               corresponds to a                                         grammar rules and                                                                                                                          structure of the                 substring of the                                              update the table                                                                                                                   sentence.                input sentence.                                                with the highest
Highlights the              The probabilities for                 probabilities for non-
relationships              each non-terminal                 terminals that can
between its              symbol that can                  generate the
components based               generate that                       substring.
on the probabilistic                 substring are                                                     This step involves                                                                                                                         context-free                    initialized based on                                              combining                                                                                               grammar used in the               the grammar rules.                                                        probabilities from                                                                                                                        algorithm.
previously computed
values to ensure
51 /Exploring Syntactic Analysis: Foundations and Techniquesefficient parsing.
/

## Page 54

Probabilistic CKY Algorithm

Initialization                                                        Filling the Table                 Backpointer                         Final Output
Reconstruction                                                       Iterate through the                                                                                                   The final output is              Begin by creating a                                                 input sentence,                                                                                                              the most probable               table to store                                                                  filling the table with                                                                                                               parse tree for the                probabilities and                                                      probabilities for each                                                                                                                    input sentence,               backpointers for                                                   possible parse.                                                                                                                 derived from the               reconstructing the
For each substring,                                               backpointer            most probable parse
check applicable                                                     reconstruction.                 tree.
grammar rules and                                                                                                                         This tree represents             Each cell in the table                                            update the table                                                                                                              the syntactic              corresponds to a                                               with the highest                                                                                                                         structure of the               substring of the                                                      probabilities for non-                                                                                                                  sentence.               input sentence.                                                  terminals that can
Highlights the             The probabilities for               generate the
relationships             each non-terminal                  substring.
between its             symbol that can                                                    This step involves                                                                                                  components based              generate that                                             combining                                                                                              on the probabilistic               substring are                                                      probabilities from                                                                                                                       context-free                  initialized based on                                                   previously computed                                                                                              grammar used in the              the grammar rules.                                                 values to ensure                                                                                                                      algorithm.
efficient parsing.

## Page 55

Probabilistic CKY Algorithm

Initialization                                                        Filling the Table                 Backpointer                         Final Output
Reconstruction                                                       Iterate through the                                                                                                   The final output is              Begin by creating a                                                 input sentence,                                                                                                              the most probable               table to store                                                                  filling the table with                                                                                                               parse tree for the                probabilities and                                                      probabilities for each                                                                                                                    input sentence,               backpointers for                                                   possible parse.                                                                                                                 derived from the               reconstructing the
For each substring,                                               backpointer            most probable parse
check applicable                                                     reconstruction.                 tree.
grammar rules and                                                                                                                         This tree represents             Each cell in the table                                            update the table                                                                                                              the syntactic              corresponds to a                                               with the highest                                                                                                                         structure of the               substring of the                                                      probabilities for non-                                                                                                                  sentence.               input sentence.                                                  terminals that can
Highlights the             The probabilities for               generate the
relationships             each non-terminal                  substring.
between its             symbol that can                                                    This step involves                                                                                                  components based              generate that                                             combining                                                                                              on the probabilistic               substring are                                                      probabilities from                                                                                                                       context-free                  initialized based on                                                   previously computed                                                                                              grammar used in the              the grammar rules.                                                 values to ensure                                                                                                                      algorithm.
efficient parsing.

## Page 56

Probabilistic CKY Algorithm

Initialization                                                        Filling the Table                 Backpointer                         Final Output
Reconstruction                                                       Iterate through the                                                                                                   The final output is              Begin by creating a                                                 input sentence,                                                                                                              the most probable               table to store                                                                  filling the table with                                                                                                               parse tree for the                probabilities and                                                      probabilities for each                                                                                                                    input sentence,               backpointers for                                                   possible parse.                                                                                                                 derived from the               reconstructing the
For each substring,                                               backpointer            most probable parse
check applicable                                                     reconstruction.                 tree.
grammar rules and                                                                                                                         This tree represents             Each cell in the table                                            update the table                                                                                                              the syntactic              corresponds to a                                               with the highest                                                                                                                         structure of the               substring of the                                                      probabilities for non-                                                                                                                  sentence.               input sentence.                                                  terminals that can
Highlights the             The probabilities for               generate the
relationships             each non-terminal                  substring.
between its             symbol that can                                                    This step involves                                                                                                  components based              generate that                                             combining                                                                                              on the probabilistic               substring are                                                      probabilities from                                                                                                                       context-free                  initialized based on                                                   previously computed                                                                                              grammar used in the              the grammar rules.                                                 values to ensure                                                                                                                      algorithm.
efficient parsing.

## Page 57

Probabilistic CKY Algorithm

Initialization                                                        Filling the Table                 Backpointer                         Final Output
Reconstruction                                                       Iterate through the                                                                                                   The final output is              Begin by creating a                                                 input sentence,                                                                                                              the most probable               table to store                                                                  filling the table with                                                                                                               parse tree for the                probabilities and                                                      probabilities for each                                                                                                                    input sentence,               backpointers for                                                   possible parse.                                                                                                                 derived from the               reconstructing the
For each substring,                                               backpointer            most probable parse
check applicable                                                     reconstruction.                 tree.
grammar rules and                                                                                                                         This tree represents             Each cell in the table                                            update the table                                                                                                              the syntactic              corresponds to a                                               with the highest                                                                                                                         structure of the               substring of the                                                      probabilities for non-                                                                                                                  sentence.               input sentence.                                                  terminals that can
Highlights the             The probabilities for               generate the
relationships             each non-terminal                  substring.
between its             symbol that can                                                    This step involves                                                                                                  components based              generate that                                             combining                                                                                              on the probabilistic               substring are                                                      probabilities from                                                                                                                       context-free                  initialized based on                                                   previously computed                                                                                              grammar used in the              the grammar rules.                                                 values to ensure                                                                                                                      algorithm.
efficient parsing.

## Page 58

CKY Algorithm

Initialization                                                           Filling the Table                 Backpointer                         Final Output
ReconstructionThe     Cat     Sees    a      Dog                                                          Iterate through the
Begin by creating a                                                 the input sentence,
a table to store                                                   sentence, filling the
probabilities and                              1        Det(0.6  N(0.5)   V(1.0)   Det(0.4  N(0.5)                                                 the table with
backpointers for                                                         probabilities for each                    )                                     )
reconstructing the                                              each possible parse.
most probable parse                            2       NP(0.9            V(1.0)   NP(0.9                                                      parse.
parse tree.                                                   *0.5)                       *0.5)
For each substring,
Each cell in the table
check applicable       3       NP(0.9           VP(0.8
corresponds to a                                          grammar rules and
substring of the                                               *0.5)           5 *0.5)                                               update the table
input sentence.
with the highest        4                           S(1.0
The probabilities for                 probabilities for non-                                                                                        *0.9*0.
each non-terminal                 terminals that can
5*0.85               symbol that can                  generate the
generate that                       substring.                                          *0.5)
substring areThe cat sees a Thisdog.step involves                                                    5                     initialized based on                                               combining
the grammar rules.                                                                          S                                                         probabilities from
previously computed
values to ensure
efficient parsing.

## Page 59

Dynamic Programming Parsing

Overview of Dynamic Programming Parsing

Dynamic programming parsing is an efficient method that leverages the
leverages the context-free nature of grammar rules to improve parsing
parsing efficiency.

It systematically stores intermediate results to avoid redundant
computations, enhancing the overall speed of the parsing process.

16 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 60

Shallow Parsing

Introduction to Shallow Parsing                                   Applications and Differences from Full Parsing

Shallow parsing, also known as partial parsing or                 Shallow parsing is commonly used in various natural
chunking, focuses on identifying and extracting                  language processing tasks, including information
meaningful phrases or chunks from sentences without              extraction, text classification, and sentiment analysis.
generating complete parse trees.
Unlike full parsing, which analyzes the complete
This technique is essential for quickly analyzing text and is         grammatical structure of a sentence, shallow parsing
particularly useful in applications where full syntactic                identifies segments likely to contain valuable information,
analysis is not necessary.                                     such as noun phrases, verb phrases, and prepositional
phrases, thereby enhancing efficiency in processing large
volumes of text.

17 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 61

Lexicalized Parsing

 Overview of Lexicalized Parsing

Lexicalized parsing enhances the expressiveness of
 grammars by annotating non-terminals in parse trees with
their lexical heads.
This modification allows for a more nuanced representation
of sentence structures, improving the accuracy of parsing.

Exploring Syntactic Analysis: Foundations and
52
/ Techniques

## Page 62

Collins Parser

Overview of the Collins Parser                              Significance in Natural Language Processing

The Collins parser is a well-known probabilistic             This parser plays a crucial role in disambiguating
parser that utilizes lexicalized context-free                sentences by evaluating different interpretations,
grammar (CFG) rules to enhance parsing accuracy.        making it a valuable tool in various natural language
processing tasks.
It incorporates head annotations, which allow for
more precise parsing by including both the                      Its ability to improve parsing accuracy and efficiency
headword and part-of-speech tags in the rules.                 is particularly important in applications that require
a deep understanding of syntactic structures.

53 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 63

Charniak Parser

Overview of the Charniak Parser

The Charniak parser is a probabilistic parser that utilizes lexicalized
lexicalized context-free grammar (CFG) to enhance parsing
parsing accuracy.

It incorporates head annotations to improve the expressiveness of
grammar rules, allowing for more precise parsing of natural
language sentences.

54 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 64

Feature Structures in Grammar

Feature Structures in Grammar

Definition of Feature Structures: Feature structures
are representations used in grammar to capture the
syntactic and semantic properties of linguistic
elements. They consist of attributes and their
corresponding values, allowing for a more detailed
description of grammatical components.

22 /Exploring Syntactic Analysis: Foundations and Techniques

## Page 65

Unification of Feature Structures

 Definition and Process                            Significance in Syntactic Analysis

 Unification refers to the process of merging       Unification enhances the expressiveness of
 two or more feature structures into a single     grammars by enabling the representation
 structure that retains all the information          of complex relationships between syntactic
 from the original structures.                    elements.

 This process is crucial in syntactic analysis            It plays a vital role in resolving ambiguities
 as it allows for the integration of various        and ensuring consistency in feature
linguistic features, such as agreement and        representations across different
 case.                                    components of a sentence.

For example, unification can form complete
verb phrases by integrating features from
different syntactic components.

12  Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 66

Summary of Syntactic Analysis

 Context-Free Grammars
Parsing Techniques                  Ambiguity in Parsing
 (CFGs)

CFGs are formal systems that          Various parsing methods,            Ambiguity arises when a
define the structure of                 including top-down and                single sentence can be
sentences through a set of           bottom-up approaches, are           represented by multiple
production rules, enabling            are utilized to analyze                parse trees, leading to
the assignment of syntactic           sentence structures, with the          different interpretations,
structures to sentences in            the CKY algorithm being a           which can complicate
natural language.                   a notable example that                 syntactic analysis.
requires grammars to be in
in Chomsky Normal Form
(CNF).

83 Exploring Syntactic Analysis: Foundations and Techniques
/

## Page 67

Summary of Syntactic Analysis

Probabilistic Context- Free
Treebanks
Free Grammars (PCFGs)

PCFGs extend standard CFGs          Treebanks are structured
CFGs by incorporating                corpora that provide
probabilities into production           syntactic and semantic
production rules, aiding in             annotations, such as the
in disambiguation and              Penn Treebank, which
enhancing language                  contains 4.5 million words
modeling capabilities.              words and is widely used for83
/                                                                for linguistic research and
and analysis.
