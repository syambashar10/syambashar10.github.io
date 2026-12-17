# Venue search and model monitoring
Two runnable Python projects for event operations. All policies, queries and score windows are synthetic. No credentials, model downloads or guest data required.

## 1. Can a desk agent find the right policy with a misspelled query?
The FastAPI endpoint searches ten fictional policies. It returns the original sentence and its source key, or routes low scores to review. Word and character TF-IDF vectors are L2 normalized separately. Scores combine cosine similarity at weights 0.55 and 0.45. The 0.15 cutoff is a heuristic, not a probability. There is no generative step.

From this directory with Python 3.12 in an active virtual environment:

    python -m pip install -r requirements.txt
    python -m unittest -v
    python evaluate.py
    uvicorn search_api:app --port 8000

In a second terminal:

    curl -X POST http://localhost:8000/search -H 'Content-Type: application/json' -d '{"query":"parkin permt"}'
    curl http://localhost:8000/metrics

Alternatively run `docker build -t venue-search .` and `docker run --rm -p 127.0.0.1:8000:8000 venue-search`. Metrics are per process and exclude query text.

| Search | Correct first result / 40 | MRR | False matches / 5 unrelated requests |
| --- | ---: | ---: | ---: |
| Word only | 30 | 0.75 | 0 |
| Word + character | 34 | 0.85 | 0 |

See report.json for the six misses and three ambiguous examples excluded from scoring. A missing result scores zero. The original 30 simple queries saturated both methods. Ten harder cases exposed the difference. “Missing wallet” still fails because the policy uses “lost personal items”. Multiple intents can also produce a confident single result. Next experiment: evaluate semantic retrieval and a margin-based review rule on independently collected queries. This hand-built smoke test cannot estimate field accuracy.

## 2. Did the score distribution change?
Run `python drift.py` for a seeded comparison of two stable Beta(2,5) windows and a shifted Beta(5,5) window. No packages required. See drift-demo.json for the contributions by bin.

    python drift.py --windows baseline.json recent.json

Each file is a JSON array of at least 50 numeric scores between 0 and 1. Ten equal-width bins include 1 in the last bin. Add 0.5 per count, normalize each window and sum (new - old) × ln(new / old). An alert exits with code 2 for scheduling. Invalid inputs fail separately. The example cutoff of 0.2 needs calibration on historical windows. A shift flags a distribution change only. Check data collection and labeled outcomes before deciding to retrain.
