---
id: "e0d4f1bed641"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Notes_SEE_Muki"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Gandhinagar)/NLP_Notes/NLP_Notes_SEE_Muki.pdf"
file_name: "NLP_Notes_SEE_Muki.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Notes_SEE_Muki.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Notes_SEE_Muki.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Notes_SEE_Muki.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 23
chars: 26648
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Notes_SEE_Muki

## Page 1

midst   NLP

Ethiial
i  mainn
are               of NLP               data                     challenges
1
Ambiguity         contextual     Pragmai    ell shabd do arth     understanding    T.amLangv99                                                                  multilingual                             stince
my                              Iain      Yangtage   11word2meaning
eg minguish
syntatic
liwogdammmmt.pe

semantic
IT
ka positive liun do                       challenges

Future of NLP
IntegrationIdataset Etf           decision     multitanguages                                                           bias
making                  waggeries

Language modeling  Backbone of NLP
It  predicts  next   word       h                         Uya
i                                                           1
 Grammar                                          Statiscal
model
It uses  grammar                                                     Basedon probability rules of  the              language

Parsing Technique                                           inunigom   Eachwordindependent
P
1 Topdown     start w                                                 2 Bigram  one prev wordsentence  ka  root word                                      p

## Page 2

break  into  small   unit                                          3 Trigram 2prev word
Sa NP VP                          P
words to Jodke              4 Neural  2 Bottoms up                                               Language  uses deep
sentence  banata  hai                       learning arch
NP sup  S                                                                computational                                       limit huge
 3  CYK Algo                                                 resources
use Urea hai Dynamicprog
i    t.tn      1
Probabilistic approaches

DMLE
PC
smoothing technique
Adds1 to word count
Ty
Adjust probabilitywww.nscen                                 lng
3 Back off
4 Interpolation

Evaluation   metrics

Perplexity PPL                       Cross Entropy
 Measureshow well a model           Measures      bits to encode                                         ang                    a
predicts seq of words             message
performance
ph

Finite   state   Automata  FSA
model Used to recognise  patterns  Abstracted computational

State  Q     Set  of  Finite  state
E            alphabet  Alphabet      input
start  state             007    initial   state
validate  Accepting state  IF   Accept the string
Transition Function  S    Rule defining bln transistions

## Page 3

English morphology
Focuses on   structure 4  formation   of  words
akela word             lenical

stand  alone
morphemes       Book                        Functional
smallest  word
Bounded
attached  to   other                                             Demitional
words                       walk  walked
suffin prefire
hotah
in tethylnapiness
words into   morphological   parsing  Analysing         morphology
tent    words     Touenisation

morphological    words   morphemes
segmentation

Ka   root   morpheme    identifying morpheme
Tagging

of     Reconstructing   combining meaning   morphemes
meaning

Tools                         challenges
Porter stemmer                        Ambiguity
Spacy                                 complex
Lancaster stemmer                                               Irregular form

## Page 4

FSA   accept reject   input   output
Finite  state   Transducer      FST          output    to                               maps              input

FST   structure                          Transistion  notation
Q    start ha  set                    q  current state
Ein            alphabet                         a         input                                                   input symbol
Eout            alphabet              b         output                              output symbol
start  stale                                9   Next state
F   Final  state
5   Transistion function

Tokenisation

Text  to   small  units  mein break Urta h

Types
NLP is cool         NIP    is  1001   word  Tenet to word

Hi   How are you     sentence      text   to  sentence    Hi How areyou

happiness    sub word   word to word    unhappiness      un
character    text     individual  char     nap      n        l   p
special   special symbol handle  krta  hai      fit     ii

Techniques
tokenize Krta  hai      Rule    Pre defined  rules pe

Statiscal   Training data he  basis pe probability

dL  na use  Krta   hai   Neural

## Page 5

FSA              FST
 Accepts  rejects strings      converts  ilp  string to 0 1
only yes no                   produces  new 0 P
o p pairs                                                 on    ilp   state    transistion             state   transisti
checking   pattern                             breakingword  spell                             morphological analysis
 matching                   tent   translation
check  if   cat  is valid  of  change   running     run ting Eg
neat state   current state  iip olp       neat   state  currén'tinput

NLP pipelineremedial    Ravo Text
Tokenisation               top   Text  cleaning       lower  casing                    Remying
1    Dependent NER                   a                          pos        emmetisation                                                  stemming
Parsing                         tagging
Vectorisation

cleaning cutting  looking             like    Just                             Easy         Ray
like   search  pattern     Helps  find  match  replace  Re                                        words  numbers                                                             patterns
re  search 11   re  find All      re replaces
first  match       all matches    replaces
symbolsangi                     nor                     sIigt          ftp.me.iipemod.ititip.Eds
I have a cat's    Tomottacg    immap.it    search     cat
print   match  groups
to  find    all
matches    re  find  all    l  a   banana   y  occurrences

## Page 6

Error detection
Identifying wrong word    suggesting right word

Error                                                         correction                I         Errorgetection
Saki  word suggest
Urna                                     nona       identify

contextual
error
Typingsue                         cognizitile                                                      error                                 error
Fone phone                           incorrectknowledge

for  Error                          for                    Technique       Techniques                                                   correction             error  detection
 Dictionary         IIndted adf.iqanniurpayega   MED   uam changes artahai
words  k N Aram  wordsequence ha pattern check  urta has_continual  Nearest
correction    his ab  se
Editdistance minimum possible                         changesYantai
noisy    Bayesianinterference Neural DLmodels such as transformers                                         channelmodel ka use Kone
correction
Probabalistic   Error to en     comm  mannu   e                          noisy
Transformer           through generate urea hai              Neuralspell
correction                saise                                               seq 2sep
DL tech use usta  has

## Page 7

of N  words
 Group           units
N  Gram                 help in predicting the   next   item

unsmoothened       Smoothened

It can     0 probab             Improve by redistributing      yield
 for  unseen    events                probability

P   Phone  Please  turn  off          cell                          your
uni    P   Phone     Bigram  P Phone   cell     Tri  Phone  yourcell

How   to  handle                              unseen   probability

Smoothening
Agar Noi  data                        mein ht  aus   wo           aatage                     training                                                  testing
hota   nai     h wo   unseen probab

D Laplace  Add   on
1  add  Kiya Tata   hai         Has  word    ki frequency  mein
Good                                       of   unseen   events             Turing   adjust probability                                                       redistribute       across                 hey    Probabability        offesar   Bay                                              grain    levels

na   to    Agar   Trigram                              paye   toh                           use                                  bigram  unigram
na  no  toh   Agar  Bigram                           unigram

ex   level   niche    Basilally   back off   urne

## Page 8

Interpolation
from    tri   bi                                                                               a      combine  probability                                  unigram    to  get
better             guess

 POS             1 Assigns word  classes to token for        tagging                                        synatic
analysis
Helps us   understand   sentence structure  disambiguate                                                                word meaning
penn  tree  bank                            common    pos  tagging technique
AppM  machine   translation

Method of POS                      tagging
Rule Based    Pre  defined              rules                            grammar
stochastic       Probability   based models
Transformation    rules       stochastic   ha    combination

POS              category

Noun           Verb      Adjective      Adverb    open
new  wordProper immon   main
add no  sakta             Fy                                                                                      nai
Preposition     Pronoun      Article    conjuction 3  closed
fixed   words

Rule  based  POS                      tagging
 stage  1      uses  dictionary

stage  2       uses  large  list  of  handcrafted rules

## Page 9

rule Tagging
nillalo  Rule  1                                                              tag           Agar previous word  article  to   toh  Saare verb

 Rule  2   Agar   next  verb tag no    saare  verb    nikato

Hidden   Markov  model  HMM      Generative model

statistical    model  used for                               sequences
POS tags  hidden    observe larger  se         Hidden  state
waste                                         midden                            engine                     same                 compedia          operation
Transistion      one   state   to     another
Emission    midden  se        Parameter    I                            observationances
initial                                         starting  state  hi prob  distribution
 Transistion prob                                     Emission prob
17P       at         at  tag     Itag                             P  word at t         at  t                                                      Itag P   ti
P Wi
Goal   Find  the  most                    of                the words                           likely  sequence   tags  given

Assigns probability without
anybias  only on known  Maximum              markov  model              entropy                                                 data
4 model  P      context            tag
independence assumption  like in HMM No strong

 Advantage                              Eg
if previous word   the   next  can use        overlapping features        many
noun  Better for complex  Lang patterns     word likely
Appin
3  Text  to  4  machine           1             2 speech
speech  translation API     ftp.ntysi      recog
6  music                91 DNA                       Analysis

## Page 10

beminHmm
th1            used  to find  hidden   state
pViterbi  Algo     uses  DP        O  NT    time                                                     complexity
 Initialprobabilityassign
 Transistion     emission  probab  calculate
Bestes        find out  Urke  output seg  find out  Karo         path

Forward Algo    TN    likelihood T
used to   est             of   observation                   probab                                         sequence
calculate    total                   probab   of   different   possible    state
sequence   of  HMM

Forward  Backward                     Algo  leading
hua  ton   uses   supervised  I         unsupervised
we  use  MIE                           it  is  true HMM case
Gn                                        five me  forward Balkwusteps
Algo    Initial       est        prob
calculate transistion  Emission probab
Reestimate              prob
Repeat   till  convergence

## Page 11

units

FG   content   free                   grammar
set  of   rules    that  help   build sentences        like a recipe
replace honge             s    sentence                                     VP  verb phrase
Non  terminals      up   noun phrase
Terminals    Ars        catete
Rules    that  show   non   terminals   break179 Production  rules
s    NP  VP       noun  followed       verb                                         by
made of  determines         NP     Det  N      noun  phrase
noun

syntatic   syntane pe  focus  urta  hai
Treebank                      p semantic    Focus on  word meaning      relationshis
collection of  sentences   that've been             into                                        parsed         tree

structures

Pern  Treebank   is   a  famous treebank   17   contains   thousands
of   sentences    each                         drawn    as    a   tree   with  NP UP  etc

FIntriting
Cfu    so   that         production rule  is                               every                  simple

terminal      A  BC     A  non   terminal  produces two non
terminal              a    A  non    terminal   produces  a    At

useful  because      it  makes   rule   binary    predictable

## Page 12

RUS ka  start                                                    sym  How  to  convert   CFG to  CNF
null                                                                        value  nikolo                            Tm              lminate                                                                                               al ninato            TempannondaNont    T              emptyspace
Binarize   the
Replace  mined                                                   rules
rules              useless
nut
EBminal                     SR   a Eg                                                    a              Wgr                        AB  staff
Cra                      sultanas       statable
2        mix  rule
1    R      a     5   RA                                                                               to  non T             By     converting terminal
X   AB 21                            Binarising
Fff

Greibach   normal   form  GNI
 Every   rule   must   start   with   terminal       non  terminals                                by
A        a B
Temfnal­.my

A   BC
I
A     a
other   Terminal           Prepe     or  any            Terminalma.aqamama

CYK       Algo   Refer to PPT

## Page 13

Parsing Techniques                                     start   from s  to generate ilp string
down  Parsing       root    terminal  Top                               S T NP V1
NP  detN   VPTND

Bottom up parsing       start  from  the  input  string
Build  tree from word upward

Det  N V

Passing   After              resultDynamic                 parsing            store  hota immed
 to    avoid    redundant                          computation

 Shallow                            Bina  parse  tree  he          Passing   chunking
 sidha     extract                      info       Fast               meaningful

passing
Lenical             Accurate    Because     direct    lexicons           Parsing                      ye

 No             Karta   hail     parse

Collins   Parser    Probability  parser           lenicalised                                    using
CFG    rule     Enhance   Enhancing accuracy

## Page 14

CRY Algo
 It is a bottom up  Argo
inCNFRequires grammar

 Probabilistic CRY Algo

## Page 15

word    word    relation  not  phrase
Dependency  Grammar         each word depends  on  another word
Economic   news  had    little  effect eg
sub    Verb                                       obj
it  had     verb         it  is  the  root    All  others  depend on

has   multiple               when   one   sentence
Ambiguity                               trees               parse

for                       blu two          unit  14         Relationship                             things
I         Eye     likes   coffee
x   coffee            Shreya
 1                gain
I
like                            coffee
I                                     likes     x   coffee                       x     2M  Girls           I
I

## Page 16

4                 Human
p                                              likes                               wikhi                                 FOL                                                         ee      Nfhi  x
logical components                           x                       s                          Ffl  connective       Least              symbol                    a
NOT                  FOL Liquid                            7
WHS                                 IMPLIES                   R US
x                                      Boys e   liked
IF AND ONLY  IF IBOYS  YTD   First   Order          KOL                 Logic                              DOL
components
 7   constants        27   variables       3  Predicates
represent arbitaryobi       Relationships b w themspecificobjects
n  4,2          Human John    John is  a  1John  Apple
human

41 Functions                         5  Quantifiers
i                p   give o p Function  takes
1   universal       t       for   all
Father  John     David  David is                                        2    Existenial          for some
John's Father
nv
likes  the  sun                  are intelligent              Every gardenerTome boys

x  sun       x  boys    a intelligent  x           tx gardener1 1        I   likes
Toby          Implies so me Tobject     and            a                                              1                                      In                                  9

SOME          You can fool     all  of  the                                                        of  the  time                                    people
Ft         personext n time   t      can be fooled  x  t

AX    At

## Page 17

Requirement of  knowledge  rep   in NLP

efficientexpressiveness                                         clarity       is calablity                            reason                                                clear            arge   data            ideas   complex          Gogica
easily               deduction

Modularity   consistency
no  contradiction      knowledge can
allowed            be updated easily

multiple                       Nand  long                                                  are ambiguous   meanings FOL   for
semantic meaning                      FOL gives a  mathematical  structure
machine    Helps
understand   reason better

 Thematic          agents

a hammer                       the  window  with            Broke    John
d              entstrument
Ag'ent                   Patient
theme

1                                                a book     He flew from    Mary               felt happy     John gave many
India  to USA
P   experiences                                  sobre                                                          hood

Syntax   driven                                   Semantic Attachment
semantic               analysis
Attach  semantic meaning  assigning meaning to sentence
based   on               structure                               financial             syntactic                                  Buy   trigger                      with   book  John  saw  many                                     decision
the bookwe   know   who  has

## Page 18

semantic                          Pragmatic
of words         Based  meaning                             on  content
contentual    decontentual   underst                  understanding
Bank    financial  inst      can      pass the   salt                                you
Urea     not    a  ques
word  meaning
Used  in   chatbot                          trans   used  in   machine

Test  for common sense in AI
Harder   than toring

real  world knowledse                                      using           Willfulambiguitydrawingconclusion
logically                not   just  patterns

 need for machine
to think  like human
d
winograd
Effen

Description       DL              Logic
used to   combine             of  both  For      set                        aspects                    theory

 Key Features

classes                    roles             Axioms     concept
b hind   collection of  individual     Relationship                                                     Terminoligital Box
objects            9  haschild          Humans  subclass  of
works At                                                       Animal

## Page 19

Enisistenial   qualif  77             universal   Qualif
class                                            R  C

has child  human                haschild human
For     set theory
combination

Individual concept      sole
Cobject  classes              relationship
6                                                   real    entities             properties  collection
of objects

AXIOMS
defination                 Assertions                 Rules                                ABox    Tboy

First  order L      Description  L

concepts    attrishi  General rep  of facts Grules      Special knowledge  for

Very impressive                Less expressive
complex  hard to automate         simpler optimal
uses  variables  quantifiers        uses classes  roles  individuals
x                                      DogIt Animal        DogIX   Animal
Harder to  decide                  Easier Automated
General A2  Expert sys          semantic  web

## Page 20

mIingful
sections splitting   tent.in
A     of   sentences    that   areDiscourse                        grp           segmentation
connected   each  sentence     a  coherent  unitlogically

news   article     intro   event   details eg

Boundaries Én9                   shiftingTopic                                                             Differentwriting

Ambiguous  sentence        context  Understanding

news  detection   casestudy     fake
fake  news     Problem   Automatically detecting
faced      lack of progression     challenges
mile  unrelated  events
contradicted omitted contex                                   contains

a                                                              scientist  in       example       vaccine hr sideeffects  Also
discovered Alien DNA in  vaccine                 Norway
connected    It requires                           not logically
discourse                                   analysis

Coherence

## Page 21

it    is used   to   test  the   output   quality
it  should   show   relation    bin    utterances
Relationship  bin entity
unsupervised
Discourse           segmentation        supervised

 Unsupervised  Discourse           supervised
no   labels                                      labelled training data
It show where  exactfinds  topic  change  naturally
topic changes
uses    lexical    cohesion                                             use  we  words
howeter     because
related            sticking
words         together
 Tent    coherence
he   will  be  punished    Result        Rahul   is  late
drunk                                   w friend  He was                      Rahul  fought Explaination
He  wants  food  She  want                                     money   Parallel
Both  want   smth   at   same  time
fromdelhi                 Rohan  is from  delhi  Ram  is
Elaboration                                                       related                 Both   mean   smth   but  no
and  give   clear  explaination
he        to rohan  occassion        Rahul  took money     gave
81    inferred    from   50

## Page 22

occasion                                 57 952

52  leads   to

53    emplaination

golal                                     55                                              parallel

53                                          sa   explain
51

53           st

s
BigAH   detail as us def temp

he          it                     when  we  see Reference   Resolution
refer  to                            what  does  it

He   His     Rahul

Antecedant      First  time  it being
whom we AUG                      mentionedReferent
to                6  ref   2 word            to same                                                    refering
words having multiple meanings
ntinancialT.IE                                               sed               universide       dia.tk    In
Semi supervise                                 unsupervised      why  Important
correct           Improves                  Alwrate                                             Bs
Translation       h    sentiment           understanding
analysis

## Page 23

Tools

Porter    temmer             Lemmatizes

also     stemming algo                  Pos tagging
reducing word to  its               off   suffix      chops                                                  dictionary form
ing       ly    ed                     am  be     is    be                                     eg_
playing   playeg                                               running       run
faster     fast
More  accurate  but
 Very  fast  but                                         slower
not a icerate

 code                             code
 from  nitic stem importPortstemmer      from nithstem import Wordnetlemmatise
 Stemmer  Portstemmeril              lemmatiser  WordnetLemmatiser 1
words         7               words        3
 stems   Stemmer stem word  for      lemmas   lemmatiser lemmatose word
word  in words                                      pos  v   for wordin  words

 Wordnet             Browncorpus        Framenet
large lexical database       Firsttext corporain        Semantic Project
of                          eng    eng
Howwordevokes       words into             1 million words  Group           synsets                                                   frames
categorisedbytopics   set of       synonyms                                   eg  commerce buy                       Used  for
Providerelationships                                 include buyer seller
lang modelling            goods                                                                     prie
 synonym antonymetel     POS Tagging
