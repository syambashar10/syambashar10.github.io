# Portfolio v1.0 — release acceptance

**Scope:** Handover Risk Intelligence and Revenue Leakage Observatory are completed, AI-assisted portfolio demonstrations using deterministic synthetic data. This is a scope freeze, not a claim of production readiness or permanent security.

## Public entry points

- [Project index](https://syambashar10.github.io/projects/)
- [Handover Risk Intelligence](https://syambashar10.github.io/projects/handover-risk/) — [source and model card](handover-risk/)
- [Revenue Leakage Observatory](https://syambashar10.github.io/projects/revenue-intelligence/) — [source and KPI definitions](revenue-intelligence/)

## Verified baseline

Immutable implementation revision: [c1538c9](https://github.com/syambashar10/syambashar10.github.io/commit/c1538c967e95c846491e22af922bbb1064ef7ff7).

- [Hosted verification: succeeded](https://github.com/syambashar10/syambashar10.github.io/actions/runs/47564122297) — model training, SQL build, unit tests, FastAPI checks, HTTP-served Chromium interaction tests and desktop/mobile screenshot artifact upload.
- [Pages deployment: succeeded](https://github.com/syambashar10/syambashar10.github.io/actions/runs/47564120724).
- [Actual hosted screenshot and generated-results artifact](https://github.com/syambashar10/syambashar10.github.io/actions/runs/47564122297/artifacts/15951229146) (GitHub login may be required; scheduled expiry 2027-03-05).
- Additional local rerun on 2026-12-05: saved and regenerated model.json and report.json matched as parsed JSON; the published snapshots matched the local snapshots using a normalized six-decimal comparison. Five model unit tests, five warehouse unit tests, four API checks and browser interaction checks passed.

## Acceptance criteria

| Area | Evidence |
|---|---|
| Model | 24,000 synthetic cases; chronological 16k/4k/4k split; 0.8039 ROC-AUC vs 0.6576 baseline |
| Decision support | Validation-only threshold; signed log-odds; capacity-constrained ranking; explicit calibration limitations |
| Data warehouse | 12,000 synthetic invoices, 16,000 lines, 11,349 cash transactions; integer-cent reconciliation |
| BI | Regional drill-down, aging, cash vs. billing distinction, priority queue and CSV export |
| Reproducibility | Deterministic seeds; checked-in snapshots; documented local environment; executable replay |
| Interfaces | Actual browser tests; desktop/mobile screenshot artifacts; no backend required for Pages |
| Documentation | Business problem, code, evaluation, limits and execution steps per project |

## Reproduce the checked-in release

From repository root, with Python 3.13.5:

```bash
python -m venv .venv
# Activate .venv according to your operating system.
python -m pip install -r projects/requirements-replay.txt
python projects/verify_release.py
```

The replay copies each project to a temporary directory, retrains/rebuilds it, runs its unit tests and checks the regenerated JSON against the committed release. It does not overwrite the published model or report. Floating-point values use a small numerical tolerance; integer/string structure must match. This lock records the directly tested local Python packages, not a fully hashed cross-platform dependency graph.

For full browser and API checks, run `python -m playwright install chromium`, serve the repository root with `python -m http.server 8765 --bind 127.0.0.1` in a separate terminal, and run `python projects/browser_checks.py`. Screenshots are written by the test runner. The new replay script is separate from the already-successful baseline workflow.

## Scope exclusions and maintenance

No real employer records; no empirical real-world model performance; no production financial integration; no publicly hosted FastAPI server; no native Power BI report; no independently verified container run or external security audit. GitHub Pages hosts the self-contained frontend. Synthetic findings are not estimates of commercial impact. The browser dashboard is not a substitute for a governed BI platform.

Do not add features merely to increase complexity. Preserve this immutable revision as the reference release. Revisit only if a demo breaks, an important dependency/security issue appears, or a real-world evaluation dataset becomes available. Before interviews, reproduce the work and understand the model, SQL grain, validation, and trade-offs.
