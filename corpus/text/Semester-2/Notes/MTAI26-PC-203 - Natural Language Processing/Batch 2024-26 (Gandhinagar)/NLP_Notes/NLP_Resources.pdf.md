---
id: "9553b1c10133"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Resources"
source_path: "Semester-2/Notes/MTAI26-PC-203 - Natural Language Processing/Batch 2024-26 (Gandhinagar)/NLP_Notes/NLP_Resources.pdf"
file_name: "NLP_Resources.pdf"
file_type: "pdf"
semester: 2
section: "notes"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Resources.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Resources.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/MTAI26-PC-203%20-%20Natural%20Language%20Processing/Batch%202024-26%20%28Gandhinagar%29/NLP_Notes/NLP_Resources.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 10
chars: 3293
extraction: "pdf-text"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Notes › Batch 2024-26 Gandhinagar › NLP_Resources

## Page 1

Resources:NLP

## Page 2

Porter Stemmer                         A stemmer reduces words to
their word stem (e.g.,
"running" → "run").
from nltk.stem import PorterStemmer

stemmer = PorterStemmer()

words = ["running", "jumps", "easily", "flying"]

stems = [stemmer.stem(word) for word in words]

print(stems)

## Page 3

Lemmatizer
Lemmatization returns the
base or dictionary form of
from nltk.stem import WordNetLemmatizer
a word.

lemmatizer = WordNetLemmatizer()

words = ["running", "better", "cats"]

lemmas = [lemmatizer.lemmatize(word, pos='v') for word in words]

print(lemmas)

## Page 4

Penn Treebank POS Tagging
Penn Treebank defines a tag
set for Parts of Speech (POS).import nltk

nltk.download('punkt')

nltk.download('averaged_perceptron_tagger')

sentence = "The quick brown fox jumps over the lazy dog"

tokens = nltk.word_tokenize(sentence)

pos_tags = nltk.pos_tag(tokens)

print(pos_tags)

## Page 5

Brill Tagger is a rule-based POS tagger (less commonly used now, but
still educational).
Brill's Tagger

from nltk.tag import brill, brill_trainer                      templates = brill.fntbl37()

from nltk.tag import UnigramTagger, DefaultTagger
trainer =
from nltk.corpus import treebank
brill_trainer.BrillTaggerTrainer(initial_t
nltk.download('treebank')
agger=unigram_tagger,
templates=templates, trace=3)
train_data = treebank.tagged_sents()[:3000]

default_tagger = DefaultTagger('NN')                         brill_tagger =
unigram_tagger = UnigramTagger(train_data, backoff=default_tagger)      trainer.train(train_data[:100])

print(brill_tagger.tag(['This', 'is', 'a',
'test']))

## Page 6

WordNet

from nltk.corpus import wordnet

nltk.download('wordnet')

word = "bank"

synsets = wordnet.synsets(word)

for s in synsets:

print(f"Synset: {s.name()}, Definition: {s.definition()}, Example: {s.examples()}")

## Page 7

PropBank (Proposition Bank)

from nltk.corpus import propbank

nltk.download('propbank')

instances = propbank.instances()[:3]

for i in instances:

print(f"Roleset ID: {i.roleset}, Sentence ID:
{i.fileid}")

## Page 8

FrameNet : A rich lexical database that links words to semantic frames.

import nltk
A rich lexical
nltk.download('framenet_v17')                                                   database that links
from nltk.corpus import framenet as fn                   words to semantic
frames.

frame = fn.frame_by_name('Commerce_buy')

print(f"Frame name: {frame.name}")

print(f"Definition: {frame.definition}")

print(f"Lexical Units: {[lu.name for lu in frame.lexUnit.values()]}")

## Page 9

Brown Corpus : Categorized texts from a wide variety of sources.

from nltk.corpus import brown

nltk.download('brown')

print("Categories:", brown.categories())

print("Sample Words (News):",
brown.words(categories='news')[:20])

## Page 10

British National Corpus (BNC)

Not bundled with NLTK due to its licensing. You can access parts via BNC XML or BNC Baby, or use the bnc Python package (if locally
available).

Accessing and using the British National Corpus (BNC) in Python requires downloading it separately (because it’s not bundled with
NLTK due to licensing). However, you can still analyze BNC if you have access to either:

 ❏  BNC XML Edition (downloaded from http://www.natcorp.ox.ac.uk/)
 ❏  BNC Baby – a smaller version for educational use
 ❏   Or you can use BNC via the bnc package if you have a local installation or database.
