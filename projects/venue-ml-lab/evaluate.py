"""Compare a word baseline with word + character retrieval on a fixed smoke set."""
from search_api import rank, THRESHOLD
import json

CASES = {
'access':['replacement badge','lost access badge','accreditation counter'],
'parking':['parking permit','vehicle gate','parkin permit'],
'booking':['room booking','reservations desk','change my booking'],
'delivery':['furniture deliveries','loading bay','loading slot'],
'audio':['microphone faults','speaker issue','microfone speaker'],
'lost':['lost items','personal items','lost property'],
'wifi':['wifi password','internet password','guest wifi'],
'food':['dietary requirements','catering team','dietary needs'],
'seating':['extra chairs','seating plan','chair setup'],
'refund':['refund request','payment receipt','refund payment']}
for key, query in zip(CASES, ["acess badg", "parkin permt", "reservaton", "loadng baay", "microphne", "missing wallet", "wi-fi passwrd", "dietry", "chairss", "re fund"]):
    CASES[key].append(query)
UNKNOWN = ['airport shuttle','weather tomorrow','payroll rates','swimming pool hours','ticket discounts']

def evaluate(hybrid):
    rr, errors = [], []
    for key, queries in CASES.items():
        for query in queries:
            hits = [k for s,k in rank(query, hybrid) if s >= THRESHOLD]
            rr.append(1/(1+hits.index(key)) if key in hits else 0)
            if rr[-1] != 1:
                errors.append([query,key,hits[:1]])
    false = [q for q in UNKNOWN if any(s >= THRESHOLD for s,_ in rank(q, hybrid))]
    return dict(n=len(rr),top1=rr.count(1),mrr=round(sum(rr)/len(rr),4),
                misses=errors,unsupported_matches=false)

AMBIGUOUS = ['parking or refund', 'booking and seating', 'lost payment receipt']
if __name__ == '__main__':
    print(json.dumps({'word':evaluate(False),'combined':evaluate(True),'ambiguous_top_two':{q:rank(q)[:2] for q in AMBIGUOUS}},indent=2))
