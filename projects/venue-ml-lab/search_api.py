"""Local, extractive search over fictional venue rules. No external services."""
from collections import Counter
from threading import Lock
from time import perf_counter
from fastapi import FastAPI
from pydantic import BaseModel, Field, ConfigDict
from sklearn.feature_extraction.text import TfidfVectorizer

DOCS = {
    'access': 'Request a replacement access badge at the accreditation counter with photo identification.',
    'booking': 'Change a room booking through the reservations desk before noon.',
    'parking': 'Collect a parking permit at the west vehicle gate.',
    'delivery': 'Book a loading bay slot for furniture deliveries with logistics.',
    'audio': 'Report microphone or speaker faults to the audiovisual desk.',
    'lost': 'Take lost personal items to the reception counter.',
    'wifi': 'Ask reception for the guest internet WiFi password.',
    'food': 'Confirm dietary requirements with the catering team before the event.',
    'seating': 'Request extra chairs or a revised seating plan from the setup team.',
    'refund': 'Send a refund request and payment receipt to accounts.',
}
word = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
chars = TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 5))
W, C = word.fit_transform(DOCS.values()), chars.fit_transform(DOCS.values())
THRESHOLD = .15

def rank(query, hybrid=True):
    scores = (W @ word.transform([query]).T).toarray().ravel()
    if hybrid:
        scores = .55 * scores + .45 * (C @ chars.transform([query]).T).toarray().ravel()
    return sorted(((round(float(s), 6), key) for key, s in zip(DOCS, scores) if s > 0), reverse=True)

def answer(query):
    hits = rank(query)
    if not hits or hits[0][0] < THRESHOLD:
        return {'status': 'review', 'source': None, 'text': None}
    score, key = hits[0]
    return {'status': 'match', 'source': key, 'text': DOCS[key], 'score': score}

app = FastAPI(title='Venue policy retrieval', version='1.0')
counts, lock = Counter(), Lock()

class Request(BaseModel):
    model_config = ConfigDict(extra='forbid', str_strip_whitespace=True)
    query: str = Field(min_length=2, max_length=400)

@app.post('/search')
def search(body: Request):
    start = perf_counter()
    result = answer(body.query)
    with lock:
        counts[result['status']] += 1
        counts['total_ms'] += (perf_counter() - start) * 1000
    return result

@app.get('/metrics')
def metrics():
    with lock:
        return dict(counts)
