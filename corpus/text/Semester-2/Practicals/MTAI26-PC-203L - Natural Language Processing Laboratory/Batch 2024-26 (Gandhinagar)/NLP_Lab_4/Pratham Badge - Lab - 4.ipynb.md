---
id: "450f55e10119"
title: "Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › Pratham Badge - Lab - 4"
source_path: "Semester-2/Practicals/MTAI26-PC-203L - Natural Language Processing Laboratory/Batch 2024-26 (Gandhinagar)/NLP_Lab_4/Pratham Badge - Lab - 4.ipynb"
file_name: "Pratham Badge - Lab - 4.ipynb"
file_type: "ipynb"
semester: 2
section: "practicals"
subject_code: "MTAI26-PC-203"
subject_name: "Natural Language Processing"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_4/Pratham%20Badge%20-%20Lab%20-%204.ipynb"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_4/Pratham%20Badge%20-%20Lab%20-%204.ipynb"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Practicals/MTAI26-PC-203L%20-%20Natural%20Language%20Processing%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NLP_Lab_4/Pratham%20Badge%20-%20Lab%20-%204.ipynb"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-203/"
pages: 1
chars: 9969
extraction: "ipynb"
---

# Semester 2 › MTAI26-PC-203 Natural Language Processing › Practicals › Batch 2024-26 Gandhinagar › Pratham Badge - Lab - 4

1. Download a YouTube video’s audio using yt-dlp

```python
import yt_dlp as youtube_dl
audio_file="audio_1.mp3"
```

```python
def get_audio(url):
video_info = youtube_dl.YoutubeDL().extract_info(url = url, download = False)
options = {
'format': 'bestaudio/best',
'keepvideo': False,
'noplaylist': True,
'outtmpl': audio_file,
'postprocessors': [{
'key': 'FFmpegExtractAudio',
'preferredcodec': 'mp3',
'preferredquality': '192',
}]
}
with youtube_dl.YoutubeDL(options) as ydl:
ydl.download([video_info['webpage_url']])
```

```python
x = "https://www.youtube.com/watch?v=H-6c8GSU2d8"
get_audio(x)
```

Output:
```
[youtube] Extracting URL: https://www.youtube.com/watch?v=H-6c8GSU2d8
[youtube] H-6c8GSU2d8: Downloading webpage
[youtube] H-6c8GSU2d8: Downloading tv client config
[youtube] H-6c8GSU2d8: Downloading player c548b3da
[youtube] H-6c8GSU2d8: Downloading tv player API JSON
[youtube] H-6c8GSU2d8: Downloading ios player API JSON
[youtube] H-6c8GSU2d8: Downloading m3u8 information
[youtube] Extracting URL: https://www.youtube.com/watch?v=H-6c8GSU2d8
[youtube] H-6c8GSU2d8: Downloading webpage
[youtube] H-6c8GSU2d8: Downloading tv client config
[youtube] H-6c8GSU2d8: Downloading player c548b3da
[youtube] H-6c8GSU2d8: Downloading tv player API JSON
[youtube] H-6c8GSU2d8: Downloading ios player API JSON
[youtube] H-6c8GSU2d8: Downloading m3u8 information
[info] H-6c8GSU2d8: Downloading 1 format(s): 251
[download] audio_1.mp3 has already been downloaded
[download] 100% of    3.25MiB
[ExtractAudio] Not converting audio audio_1.mp3; file is already in target format mp3

```

2. Transcribe the audio using Whisper.

```python
import warnings
warnings.filterwarnings("ignore", message="FP16 is not supported on CPU; using FP32 instead")
```

```python
import whisper
import torch

# Ensure safe loading
torch.serialization.add_safe_globals({})

def get_result():
"""Get speech recognition model."""

device = "cuda" if torch.cuda.is_available() else "cpu"
model = whisper.load_model("base", device=device)

result = model.transcribe(audio_file)

return result["text"]

```

```python
transcript = get_result()
transcript
```

Output:
```
" Elon Musk's artificial intelligence startup XAI has showed off its updated GROC-3 model. Technology that the billionaire says is quote, the smartest AI on Earth. Matt Blockson from Bloomberg Intelligence joins me now to assess whether or not that claim is true. How big, then, Matt, is this moment for the release in terms of AI? In terms of moving things forward, has GROC done it? Has it moved the dial on the developments and innovations around AI? Yeah, I think it's definitely moved the dial, but how much we'll just have to wait and see. I mean, this is like a very early stage. It was only launched within the last hour or two and access to it is going to be limited initially to really, plus subscribers on the X platform, which is a $22 a month subscription. But certainly some of the claims they're making and the demonstration that they gave earlier is pretty impressive. Given his love of Spacey, he asked GROC to plot a course for a rocket from Earth to Mars and back again. So keeping things relevant to SpaceX there. And they're claiming that it matches and beats the other popular models like Claude and ChatGPT on a lot of complex reasoning and calculation issues. So yeah, it's the next step forward. Yeah, and as you say, we'll have to see whether independent assessments verify the claim that Musk is making, that it beats many of its competitors, talking of which, of course, OpenAI is prominently amongst them. Does this put Sam Altman on the back foot to some extent? Is Sam Altman of OpenAI now playing catch up to Musk? Yeah, a little bit, but I think this is a bit like a kind of multi-dimensional game of ping pong. So somebody hits them all. And then it's up to somebody else to kind of take things forward. And we've seen that there recently with DeepSeat launching. And now we have GROC 3. There's a chat GPT in the pipes. I'm sure we're going to see further developments from Metro on Lama 2 and Google Gemini. So, you know, I think this isn't the kind of the definit
```

3. Text Summarization: Generate a concise summary.

> summarizer = pipeline("summarization") <br>
> summary = summarizer(text, max_length=150, min_length=50, do_sample=False) <br>

```python
from transformers import pipeline

device = 0 if torch.cuda.is_available() else -1

summarizer = pipeline("summarization", model="sshleifer/distilbart-cnn-12-6", revision="a4f8f3e", device = device)

summary = summarizer(transcript, max_length=150, min_length=50, do_sample=False)

print(summary)
```

Output:
```
Device set to use cuda:0

```

Output:
```
[{'summary_text': " Elon Musk's artificial intelligence startup XAI has showed off its updated GROC-3 model . Technology that the billionaire says is quote, the smartest AI on Earth . Matt Blockson from Bloomberg Intelligence joins us to assess whether or not that claim is true ."}]

```

4. Named Entity Recognition (NER): Extract important entities (names, locations, dates, etc.).

```python
import nltk
# nltk.download('punkt')
# nltk.download('averaged_perceptron_tagger')
# nltk.download('maxent_ne_chunker')
# nltk.download('words')
```

```python
import spacy

# Load spaCy model for Named Entity Recognition
nlp = spacy.load("en_core_web_sm")

doc = nlp(transcript)
named_entities = [(ent.text, ent.label_) for ent in doc.ents]
print("Named Entities:\n", named_entities, "\n")
```

Output:
```
Named Entities:
 [('GROC-3', 'PERSON'), ('AI', 'GPE'), ('Earth', 'LOC'), ('Matt Blockson', 'PERSON'), ('Bloomberg Intelligence', 'ORG'), ('Matt', 'PERSON'), ('AI', 'GPE'), ('AI', 'GPE'), ('the last hour', 'TIME'), ('two', 'CARDINAL'), ('22', 'MONEY'), ('Spacey', 'ORG'), ('Earth', 'LOC'), ('Mars', 'LOC'), ('Claude', 'PERSON'), ('OpenAI', 'ORG'), ('Sam Altman', 'PERSON'), ('Sam Altman', 'PERSON'), ('OpenAI', 'GPE'), ('DeepSeat', 'ORG'), ('3', 'CARDINAL'), ('GPT', 'ORG'), ('Metro', 'FAC'), ('Lama 2', 'DATE'), ('Janice Fei', 'PERSON'), ('Musk', 'PERSON')]

```

5. Language Detection & Translation: Detect the language and translate it into Spanish.

detected_lang = detect(text) <br>
translated_text=GoogleTranslator(source="auto",target=target_lang).translate(text)<br>

```python
from langdetect import detect
from deep_translator import GoogleTranslator

def detect_and_translate(text, target_lang):
# Detect the language of the text
detected_lang = detect(text)

# Translate the text to the target language
translated_text = GoogleTranslator(source='auto', target=target_lang).translate(text)

print(f"Detected Language: {detected_lang}")
print(f"Translated Text: {translated_text}")

detect_and_translate(transcript, 'es')
```

Output:
```
Detected Language: en
Translated Text: La startup de inteligencia artificial de Elon Musk, Xai, ha mostrado su modelo actualizado de Germ-3. La tecnología que dice el multimillonario es cita, la IA más inteligente de la Tierra. Matt Blockson de Bloomberg Intelligence se une a mí ahora para evaluar si esa afirmación es cierta o no. ¿Qué tan grande, entonces, Matt, es este momento para el lanzamiento en términos de IA? En términos de avanzar, ¿Groc lo ha hecho? ¿Ha movido el dial sobre los desarrollos e innovaciones en torno a la IA? Sí, creo que definitivamente ha movido el dial, pero cuánto tendremos que esperar y ver. Quiero decir, esto es como una etapa muy temprana. Solo se lanzó dentro de la última hora o dos y el acceso a él se limitará inicialmente a realmente, además de suscriptores en la plataforma X, que es una suscripción de $ 22 por mes. Pero ciertamente algunas de las afirmaciones que están haciendo y la demostración que dieron anteriormente es bastante impresionante. Dado su amor por Spacey, le pidió a Grock que planeara un curso para un cohete desde la Tierra hasta Marte y de regreso. Así que mantener las cosas relevantes para SpaceX allí. Y afirman que coincide y supera a los otros modelos populares como Claude y Chatgpt en muchos problemas de razonamiento y cálculo complejos. Así que sí, es el siguiente paso adelante. Sí, y como usted dice, tendremos que ver si las evaluaciones independientes verifican la afirmación que Musk está haciendo, que supera a muchos de sus competidores, hablando de los cuales, por supuesto, OpenAi está prominentemente entre ellos. ¿Esto pone a Sam Altman en el pie trasero hasta cierto punto? ¿Sam Altman de Operai ahora está jugando a Musk? Sí, un poco, pero creo que esto es un poco como una especie de juego multidimensional de Ping Pong. Entonces alguien los golpea a todos. Y luego depende de otra persona llevar adelante las cosas. Y lo hemos visto recientemente con el lanzamiento de Deepseat. Y ahora tenemos Groc 3. Hay un
```

6. Topic Classification: Categorize the text into predefined topics (e.g., technology, politics, health, sports, etc.).

> classifier = pipeline("zero-shot-classification")

> candidate_labels = ["technology", "health", "sports", "education", "politics", "entertainment"]

> result = classifier(text, candidate_labels)

```python
from transformers import pipeline

device = 0 if torch.cuda.is_available() else -1

# Initialize the zero-shot classification pipeline with a suitable model
classifier = pipeline("zero-shot-classification", model="facebook/bart-large-mnli", device=device)

# Define the candidate labels
candidate_labels = ["Technology", "Health", "Sports", "Education", "Politics", "Entertainment"]

# Perform the classification
result = classifier(transcript, candidate_labels)

# Print the results
print("Topic Classification:")
for label, score in zip(result["labels"], result["scores"]):
print(f"{label}: {score}")
```

Output:
```
Device set to use cuda:0

```

Output:
```
Topic Classification:
Technology: 0.7734097242355347
Entertainment: 0.06303556263446808
Politics: 0.05011872202157974
Sports: 0.04983419179916382
Education: 0.033371273428201675
Health: 0.030230598524212837

```
