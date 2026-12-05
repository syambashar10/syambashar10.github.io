"""Rebuild portfolio snapshots without mutating the checked-in release."""
import json
import math
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
CASES = (
    ("handover-risk", "train.py", "model.json"),
    ("revenue-intelligence", "build.py", "report.json"),
)

def assert_equal(expected, actual, path="$"):
    if type(expected) in (int, float) and type(actual) in (int, float):
        if (expected != actual if type(expected) is int and type(actual) is int else not math.isclose(expected, actual, rel_tol=1e-6, abs_tol=1e-6)):
            raise AssertionError(f"{path}: {expected!r} != {actual!r}")
    elif isinstance(expected, dict):
        if not isinstance(actual, dict) or expected.keys() != actual.keys():
            raise AssertionError(f"{path}: object keys differ")
        for k in expected:
            assert_equal(expected[k], actual[k], f"{path}.{k}")
    elif isinstance(expected, list):
        if not isinstance(actual, list) or len(expected) != len(actual):
            raise AssertionError(f"{path}: array lengths differ")
        for i, (a, b) in enumerate(zip(expected, actual)):
            assert_equal(a, b, f"{path}[{i}]")
    elif type(expected) is not type(actual) or expected != actual:
        raise AssertionError(f"{path}: {expected!r} != {actual!r}")

def main():
    env = dict(os.environ, OMP_NUM_THREADS="2", OPENBLAS_NUM_THREADS="2", MKL_NUM_THREADS="2")
    for slug, builder, snapshot in CASES:
        expected = json.loads((ROOT / slug / snapshot).read_text())
        with tempfile.TemporaryDirectory(prefix="portfolio-replay-") as tmp:
            dest = Path(tmp) / slug
            shutil.copytree(ROOT / slug, dest, ignore=shutil.ignore_patterns("__pycache__", "exports", "*.png", "*.webp", ".venv"))
            subprocess.run([sys.executable, builder], cwd=dest, env=env, check=True)
            subprocess.run([sys.executable, "-m", "unittest", "-v"], cwd=dest, env=env, check=True)
            assert_equal(expected, json.loads((dest / snapshot).read_text()))
        print(f"{slug}: regenerated snapshot matches release", flush=True)
    print("PASS: both release snapshots reproduced and unit tests passed.")

if __name__ == "__main__":
    main()
