# GateShift
A train unloads near one gate. There are twelve people checking tickets. Is it worth sending two across the venue if they lose a minute getting there?

[Open the replay](https://syambashar10.github.io/projects/gateshift/) or run locally with Node 22+. No keys or npm packages. Run all commands from this directory.

    node api.mjs
    # open http://127.0.0.1:8080

Try **Metro surge**, 12 staff and crowd 42. Drag the slider through minute 35. Switch between the forecast and the last observed minute without changing the arrivals. Try fewer staff, then export one row per gate and minute to CSV.

## Where the difference comes from
The Python model sees five completed minutes and predicts the next five-minute average arrival rate. Ridge regression fits 400 synthetic single-gate days. Another 100 independent days provide 8,100 overlapping test windows. MAE in arrivals/minute was 2.135 for ridge, 2.493 for the last observation and 3.141 for a trailing mean. The exported weights are shared by the browser and the Node server.

Every five minutes the planner enumerates feasible four-gate allocations. Each gate keeps 1–6 staff and at most two staff move. The objective sums projected minute-end queues over five ticks plus five person-minutes per move. Incoming staff spend a minute walking. The planner knows current gate capacity, not the next disruption.

Mean cumulative queue time (person-minutes) over 100 seeds per scenario at 12 staff, using identical arrivals for all policies:

| Synthetic event | Fixed | Replan with last minute | Replan with ridge |
| --- | ---: | ---: | ---: |
| Normal | 2162.67 | 1416.80 | 1342.98 |
| Metro surge | 16781.10 | 7837.55 | 7474.21 |
| West slowdown | 9229.90 | 7532.08 | 7301.52 |
| Late coaches | 7263.80 | 2273.42 | 2102.18 |

Average over all 400 events fell from 8,859 to 4,555 person-minutes. Most of the improvement came from moving staff. Forecasting added 4.4% over reactive planning alone. These are simulated effects. All counts stop at minute 90, so unresolved queues after that time are excluded. No crowd density, evacuation, turnstile outages beyond the scripted slowdown or walking topology is modeled. Do not use for live staffing decisions.

## Reproduce
    node --test test.mjs
    node benchmark.mjs > measured.json
    diff results.json measured.json
    # Optional retraining in a Python 3.12 virtual environment
    pip install scikit-learn==1.8.0
    python train.py
    node benchmark.mjs
    # Optional browser test with the server already running
    pip install playwright
    playwright install chromium
    python smoke.py

## HTTP and deployment
GET `/api/replay?mode=model&seed=42&scenario=1&staff=12` returns 90 frames. Modes: fixed, last, model. Scenario IDs 0–3 follow the menu order. Staff 8–16, seeds 1–100000. Invalid parameters return 400. GET `/health` reports readiness. GET `/metrics` exposes per-process counters for HTTP replays, invalid inputs and engine time. The standalone page runs locally in the browser, so those interactions never increment server counters.

    docker build -t gateshift:local .
    docker run --rm -p 127.0.0.1:8080:8080 gateshift:local
    # Optional local kind cluster with image preloaded
    kind load docker-image gateshift:local
    kubectl apply -f deployment.yaml
    kubectl port-forward service/gateshift 8080:80
